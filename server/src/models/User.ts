import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  location?: {
    latitude?: number;
    longitude?: number;
    city?: string;
    country?: string;
  };
  preferences?: {
    interests: string[];
    maxDistance: number;
    notificationFrequency: 'daily' | 'weekly' | 'never';
    sendEmailNotifications: boolean;
  };
  savedEvents: mongoose.Types.ObjectId[];
  isEmailVerified: boolean;
  emailVerificationToken?: string;
  emailVerificationExpires?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(enteredPassword: string): Promise<boolean>;
  getPublicProfile(): object;
}

const userSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false
  },
  location: {
    latitude: Number,
    longitude: Number,
    city: String,
    country: String
  },
  preferences: {
    interests: {
      type: [String],
      default: [],
      enum: ['tech', 'ai', 'startup', 'fashion', 'design', 'business', 'ted', 'hackathon', 'networking', 'innovation']
    },
    maxDistance: {
      type: Number,
      default: 50 // in kilometers
    },
    notificationFrequency: {
      type: String,
      enum: ['daily', 'weekly', 'never'],
      default: 'weekly'
    },
    sendEmailNotifications: {
      type: Boolean,
      default: true
    }
  },
  savedEvents: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: 'Event',
    default: []
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  emailVerificationExpires: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const bcrypt = await import('bcryptjs').then(m => m.default);
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function(enteredPassword: string) {
  const bcrypt = await import('bcryptjs').then(m => m.default);
  return await bcrypt.compare(enteredPassword, this.password);
};

// Method to get public profile
userSchema.methods.getPublicProfile = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.emailVerificationToken;
  delete obj.passwordResetToken;
  return obj;
};

export default mongoose.model<IUser>('User', userSchema);
