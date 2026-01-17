import axios from 'axios';
import * as cheerio from 'cheerio';
import Event from '../models/Event.js';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

interface ScrapedEvent {
  title: string;
  description: string;
  date: Date;
  venue: string;
  location: {
    type: string;
    coordinates: [number, number]; // [lon, lat]
  };
  tags: string[];
  imageUrl?: string;
  externalUrl?: string;
  source: string;
}

// Eventbrite scraper
export async function scrapeEventbrite(city: string = 'Harare', interests: string[] = []) {
  try {
    const API_KEY = process.env.EVENTBRITE_API_KEY;
    if (!API_KEY) {
      logger.warn('Eventbrite API key not configured');
      return [];
    }

    const response = await axios.get('https://www.eventbriteapi.com/v3/events/search/', {
      params: {
        'location.address': city,
        'sort_by': 'date',
        token: API_KEY
      }
    });

    const events: ScrapedEvent[] = response.data.events?.map((event: any) => ({
      title: event.name.text,
      description: event.description?.text || '',
      date: new Date(event.start.utc),
      venue: event.venue?.name || 'TBA',
      location: {
        type: 'Point',
        coordinates: [
          event.venue?.longitude || 31.0335,
          event.venue?.latitude || -17.8252
        ]
      },
      tags: interests.length > 0 ? interests : ['tech', 'business'],
      imageUrl: event.logo?.url,
      externalUrl: event.url,
      source: 'eventbrite'
    })) || [];

    return events;
  } catch (error) {
    logger.error('Eventbrite scraping error:', error);
    return [];
  }
}

// Ticketmaster scraper
export async function scrapeTicketmaster(city: string = 'Harare', interests: string[] = []) {
  try {
    const API_KEY = process.env.TICKETMASTER_API_KEY;
    if (!API_KEY) {
      logger.warn('Ticketmaster API key not configured');
      return [];
    }

    const response = await axios.get('https://app.ticketmaster.com/discovery/v2/events', {
      params: {
        city,
        apikey: API_KEY,
        sort: 'date,asc'
      }
    });

    const events: ScrapedEvent[] = response.data._embedded?.events?.map((event: any) => ({
      title: event.name,
      description: event.info || '',
      date: new Date(event.dates.start.dateTime),
      venue: event._embedded?.venues?.[0]?.name || 'TBA',
      location: {
        type: 'Point',
        coordinates: [
          parseFloat(event._embedded?.venues?.[0]?.location?.longitude || '31.0335'),
          parseFloat(event._embedded?.venues?.[0]?.location?.latitude || '-17.8252')
        ]
      },
      tags: interests.length > 0 ? interests : ['business', 'entertainment'],
      imageUrl: event.images?.[0]?.url,
      externalUrl: event.url,
      source: 'ticketmaster'
    })) || [];

    return events;
  } catch (error) {
    logger.error('Ticketmaster scraping error:', error);
    return [];
  }
}

// Web scraper for local event websites
export async function scrapeLocalEvents(urls: string[] = []): Promise<ScrapedEvent[]> {
  const events: ScrapedEvent[] = [];

  const defaultUrls = [
    'https://www.events.co.zw',
    'https://zimbabweeventz.com'
  ];

  const urlsToScrape = urls.length > 0 ? urls : defaultUrls;

  for (const url of urlsToScrape) {
    try {
      const response = await axios.get(url, { timeout: 5000 });
      const $ = cheerio.load(response.data);

      // Generic event selector - adjust based on website structure
      $('[data-event], .event, .event-card').each((_index, element) => {
        const $element = $(element);
        const title = $element.find('h2, .title, .event-title').text().trim();
        const description = $element.find('p, .description').text().trim();
        const dateStr = $element.find('[data-date], .date, .event-date').text().trim();
        const venue = $element.find('[data-venue], .venue, .location').text().trim();

        if (title && dateStr) {
          events.push({
            title,
            description: description || 'No description available',
            date: new Date(dateStr),
            venue: venue || 'To Be Announced',
            location: {
              type: 'Point',
              coordinates: [31.0335, -17.8252] // Default Harare coordinates
            },
            tags: ['local', 'community'],
            source: url
          });
        }
      });
    } catch (error) {
      logger.warn(`Failed to scrape ${url}:`, error);
    }
  }

  return events;
}

// Save scraped events to database
export async function saveScrapedevents(events: ScrapedEvent[]) {
  let savedCount = 0;

  for (const eventData of events) {
    try {
      // Check if event already exists
      const existingEvent = await Event.findOne({
        title: eventData.title,
        date: {
          $gte: new Date(eventData.date.getTime() - 24 * 60 * 60 * 1000),
          $lte: new Date(eventData.date.getTime() + 24 * 60 * 60 * 1000)
        }
      });

      if (!existingEvent) {
        const event = new Event({
          ...eventData,
          isActive: true,
          lastScrapedAt: new Date()
        });
        await event.save();
        savedCount++;
      } else {
        // Update existing event
        existingEvent.lastScrapedAt = new Date();
        existingEvent.scrapedCount = (existingEvent.scrapedCount || 0) + 1;
        await existingEvent.save();
      }
    } catch (error) {
      logger.error('Error saving scraped event:', error);
    }
  }

  return { totalProcessed: events.length, saved: savedCount };
}

// Main scraping function to run on schedule
export async function runScrapingService(city: string = 'Harare', interests: string[] = []) {
  logger.info('Starting event scraping service...');

  try {
    // Fetch from multiple sources
    const [eventbriteEvents, ticketmasterEvents, localEvents] = await Promise.all([
      scrapeEventbrite(city, interests),
      scrapeTicketmaster(city, interests),
      scrapeLocalEvents()
    ]);

    const allEvents = [...eventbriteEvents, ...ticketmasterEvents, ...localEvents];
    const result = await saveScrapedevents(allEvents);

    logger.info(`Scraping completed: ${result.saved} new events saved, ${result.totalProcessed - result.saved} updated`);
    return result;
  } catch (error) {
    logger.error('Scraping service error:', error);
    throw error;
  }
}

export default {
  scrapeEventbrite,
  scrapeTicketmaster,
  scrapeLocalEvents,
  saveScrapedevents,
  runScrapingService
};
