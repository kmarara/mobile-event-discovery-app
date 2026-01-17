import { Request, Response } from 'express';
import Event from '../models/Event.js';
import User from '../models/User.js';

export async function getEvents(req: Request, res: Response): Promise<void> {
  try {
    const { tags, maxDistance, latitude, longitude, page = 1, limit = 20, search } = req.query;
    const pageNum = Math.max(1, parseInt(page as string) || 1);
    const limitNum = Math.min(100, parseInt(limit as string) || 20);
    const skip = (pageNum - 1) * limitNum;

    // Build filter
    const filter: any = { isActive: true, date: { $gte: new Date() } };

    if (tags) {
      const tagArray = (tags as string).split(',').map(t => t.trim());
      filter.tags = { $in: tagArray };
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Geospatial query if coordinates provided
    if (latitude && longitude) {
      const lat = parseFloat(latitude as string);
      const lon = parseFloat(longitude as string);
      const distance = maxDistance ? Math.min(parseInt(maxDistance as string) * 1000, 50000) : 50000;

      filter.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lon, lat]
          },
          $maxDistance: distance
        }
      };
    }

    // Execute query with pagination
    const events = await Event.find(filter)
      .sort({ date: 1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Event.countDocuments(filter);

    res.json({
      events,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ message: 'Failed to fetch events', error });
  }
}

export async function getEventById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);

    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }

    res.json(event);
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ message: 'Failed to fetch event', error });
  }
}

export async function getRecommendedEvents(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user?.id;
    const { latitude, longitude, limit = 10 } = req.query;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const filter: any = { isActive: true, date: { $gte: new Date() } };

    // Filter by user interests (with null check)
    if (user.preferences?.interests && user.preferences.interests.length > 0) {
      filter.tags = { $in: user.preferences.interests };
    }

    // Geospatial query if user location available
    if (user.location?.latitude && user.location?.longitude && latitude === undefined) {
      filter.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [user.location.longitude, user.location.latitude]
          },
          $maxDistance: (user.preferences?.maxDistance || 50) * 1000
        }
      };
    } else if (latitude && longitude) {
      const lat = parseFloat(latitude as string);
      const lon = parseFloat(longitude as string);
      filter.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lon, lat]
          },
          $maxDistance: (user.preferences?.maxDistance || 50) * 1000
        }
      };
    }

    const events = await Event.find(filter)
      .sort({ date: 1 })
      .limit(parseInt(limit as string) || 10);

    res.json(events);
  } catch (error) {
    console.error('Get recommended events error:', error);
    res.status(500).json({ message: 'Failed to fetch recommendations', error });
  }
}

export async function saveEvent(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user?.id;
    const { eventId } = req.params;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const event = await Event.findById(eventId);
    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }

    // Add event to saved list if not already present
    if (!user.savedEvents.includes(event._id)) {
      user.savedEvents.push(event._id);
      await user.save();
    }

    res.json({ message: 'Event saved successfully' });
  } catch (error) {
    console.error('Save event error:', error);
    res.status(500).json({ message: 'Failed to save event', error });
  }
}

export async function unsaveEvent(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user?.id;
    const { eventId } = req.params;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    user.savedEvents = user.savedEvents.filter(id => id.toString() !== eventId);
    await user.save();

    res.json({ message: 'Event removed from saved' });
  } catch (error) {
    console.error('Unsave event error:', error);
    res.status(500).json({ message: 'Failed to unsave event', error });
  }
}

export async function getSavedEvents(req: Request, res: Response): Promise<void> {
  try {
    const userId = (req as any).user?.id;
    const { page = 1, limit = 20 } = req.query;

    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const user = await User.findById(userId).populate('savedEvents');
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const pageNum = Math.max(1, parseInt(page as string) || 1);
    const limitNum = Math.min(100, parseInt(limit as string) || 20);
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;

    const paginatedEvents = (user.savedEvents as any[]).slice(start, end);

    res.json({
      events: paginatedEvents,
      pagination: {
        total: user.savedEvents.length,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(user.savedEvents.length / limitNum)
      }
    });
  } catch (error) {
    console.error('Get saved events error:', error);
    res.status(500).json({ message: 'Failed to fetch saved events', error });
  }
}
