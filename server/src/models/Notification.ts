import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  type: {
    type: String,
    enum: ['event_match', 'event_reminder', 'event_cancelled', 'new_event'],
    required: true
  },
  title: String,
  message: String,
  read: {
    type: Boolean,
    default: false,
    index: true
  },
  sent: {
    type: Boolean,
    default: false
  },
  sentAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
    expires: 30 * 24 * 60 * 60 // Auto-delete after 30 days
  }
}, { timestamps: true });

notificationSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model('Notification', notificationSchema);
