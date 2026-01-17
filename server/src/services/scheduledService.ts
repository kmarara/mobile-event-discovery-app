import cron from 'node-cron';
import nodemailer from 'nodemailer';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import Event from '../models/Event.js';
import { runScrapingService } from '../scrapers/eventScraper.js';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

// Initialize email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Send email notifications
async function sendEmailNotification(to: string, subject: string, html: string) {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@eventdiscoveryapp.com',
      to,
      subject,
      html
    });
    logger.info(`Email sent to ${to}`);
  } catch (error) {
    logger.error(`Failed to send email to ${to}:`, error);
  }
}

// Check for new events matching user preferences
async function matchEventsToUsers() {
  try {
    logger.info('Running user preference matching...');

    // Get all active users
    const users = await User.find({ isEmailVerified: true });

    for (const user of users) {
      if (!user.preferences?.interests || user.preferences.interests.length === 0) continue;

      // Find matching events
      const matchingEvents = await Event.find({
        tags: { $in: user.preferences.interests },
        date: { $gte: new Date() },
        isActive: true,
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Events from last 24 hours
      }).limit(5);

      // Create notifications for matching events
      for (const event of matchingEvents) {
        const existingNotification = await Notification.findOne({
          user: user._id,
          event: event._id,
          type: 'event_match'
        });

        if (!existingNotification && matchingEvents.length > 0) {
          const notification = new Notification({
            user: user._id,
            event: event._id,
            type: 'event_match',
            title: `New event matching your interests: ${event.title}`,
            message: `${event.title} matches your interest in ${user.preferences!.interests.join(', ')}`
          });
          await notification.save();

          // Send email if user has enabled it
          if (user.preferences?.sendEmailNotifications) {
            const emailHtml = `
              <h2>New Event Matching Your Interests</h2>
              <p><strong>${event.title}</strong></p>
              <p>${event.description}</p>
              <p><strong>Date:</strong> ${event.date.toDateString()}</p>
              <p><strong>Location:</strong> ${event.venue}</p>
              <a href="${event.externalUrl || '#'}">View Event</a>
            `;
            await sendEmailNotification(user.email, `New Event: ${event.title}`, emailHtml);
          }
        }
      }
    }

    logger.info('User preference matching completed');
  } catch (error) {
    logger.error('Error in user preference matching:', error);
  }
}

// Send reminder notifications for upcoming events
async function sendEventReminders() {
  try {
    logger.info('Running event reminders...');

    // Find events happening in next 24-48 hours
    const inTwoDays = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const upcomingEvents = await Event.find({
      date: { $gte: tomorrow, $lte: inTwoDays },
      isActive: true
    });

    for (const event of upcomingEvents) {
      // Find users who saved this event
      const users = await User.find({ savedEvents: event._id });

      for (const user of users) {
        const notification = new Notification({
          user: user._id,
          event: event._id,
          type: 'event_reminder',
          title: `Reminder: ${event.title} is coming up`,
          message: `${event.title} is happening in ${Math.ceil((event.date.getTime() - Date.now()) / (24 * 60 * 60 * 1000))} days`
        });
        await notification.save();

        // Send email reminder
        if (user.preferences?.sendEmailNotifications) {
          const emailHtml = `
            <h2>Event Reminder</h2>
            <p><strong>${event.title}</strong></p>
            <p>Your saved event is happening soon!</p>
            <p><strong>Date:</strong> ${event.date.toDateString()}</p>
            <p><strong>Time:</strong> ${event.time || 'TBA'}</p>
            <p><strong>Location:</strong> ${event.venue}</p>
            <a href="${event.externalUrl || '#'}">Get Tickets</a>
          `;
          await sendEmailNotification(user.email, `Event Reminder: ${event.title}`, emailHtml);
        }
      }
    }

    logger.info('Event reminders completed');
  } catch (error) {
    logger.error('Error sending event reminders:', error);
  }
}

// Initialize scheduled jobs
export function initializeScheduledJobs() {
  // Run scraping service every 6 hours
  cron.schedule('0 */6 * * *', async () => {
    logger.info('Scheduled scraping starting...');
    try {
      await runScrapingService('Harare', []);
    } catch (error) {
      logger.error('Scheduled scraping failed:', error);
    }
  });

  // Match events to users daily at 9 AM
  cron.schedule('0 9 * * *', matchEventsToUsers);

  // Send event reminders daily at 8 AM
  cron.schedule('0 8 * * *', sendEventReminders);

  // Clean up old notifications weekly
  cron.schedule('0 0 * * 0', async () => {
    logger.info('Cleaning up old notifications...');
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    await Notification.deleteMany({ createdAt: { $lt: thirtyDaysAgo } });
  });

  logger.info('Scheduled jobs initialized');
}

export default {
  initializeScheduledJobs,
  matchEventsToUsers,
  sendEventReminders,
  sendEmailNotification
};
