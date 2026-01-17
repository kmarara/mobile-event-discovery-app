import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    index: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Event date is required'],
    index: true
  },
  endDate: Date,
  time: String,
  venue: {
    type: String,
    required: true
  },
  address: String,
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
      index: '2dsphere'
    }
  },
  distance: Number,
  tags: {
    type: [String],
    index: true,
    default: [],
    enum: ['tech', 'ai', 'startup', 'fashion', 'design', 'business', 'ted', 'hackathon', 'networking', 'innovation']
  },
  attendees: {
    type: Number,
    default: 0
  },
  imageUrl: String,
  source: {
    type: String,
    enum: ['eventbrite', 'ticketmaster', 'manual', 'scraper'],
    default: 'manual'
  },
  externalId: String,
  externalUrl: String,
  ticketUrl: String,
  price: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'ZWL'
    }
  },
  organizer: {
    name: String,
    email: String,
    phone: String
  },
  capacity: Number,
  registeredAttendees: {
    type: Number,
    default: 0
  },
  category: String,
  isFeatured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  lastScrapedAt: Date,
  scrapedCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Index for geospatial queries
eventSchema.index({ location: '2dsphere' });
eventSchema.index({ date: 1, isActive: 1 });
eventSchema.index({ tags: 1, date: 1 });

// Method to get distance from a point
eventSchema.methods.getDistance = function(latitude: number, longitude: number) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371; // Earth's radius in km
  const dLat = toRad(this.location.coordinates[1] - latitude);
  const dLon = toRad(this.location.coordinates[0] - longitude);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(latitude)) * Math.cos(toRad(this.location.coordinates[1])) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default mongoose.model('Event', eventSchema);
