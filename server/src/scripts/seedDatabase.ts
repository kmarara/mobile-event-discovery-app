import 'dotenv/config';
import connectDB from '../config/database.js';
import Event from '../models/Event.js';

const seedEvents = [
  {
    title: 'Econet E-Novate Hackathon 2026',
    description: 'Join Zimbabwe\'s biggest tech hackathon! Build innovative solutions for real-world problems and win amazing prizes.',
    date: new Date('2026-02-15T09:00:00'),
    time: '9:00 AM',
    venue: 'Econet Headquarters, Harare',
    address: 'Econet Headquarters, Harare, Zimbabwe',
    location: {
      type: 'Point',
      coordinates: [31.0335, -17.8252]
    },
    tags: ['tech', 'hackathon', 'innovation'],
    attendees: 250,
    source: 'manual',
    isActive: true,
    isFeatured: true,
    category: 'Hackathon'
  },
  {
    title: 'Harare Tech Expo 2026',
    description: 'Experience the latest in technology, meet industry leaders, and discover cutting-edge innovations from local and international tech companies.',
    date: new Date('2026-02-18T10:00:00'),
    time: '10:00 AM',
    venue: 'Rainbow Towers, Harare',
    address: 'Rainbow Towers, Harare, Zimbabwe',
    location: {
      type: 'Point',
      coordinates: [31.0467, -17.8247]
    },
    tags: ['tech', 'networking', 'innovation'],
    attendees: 500,
    source: 'manual',
    isActive: true,
    isFeatured: true,
    category: 'Tech Conference'
  },
  {
    title: 'AI & Machine Learning Workshop',
    description: 'Learn the fundamentals of AI and ML from industry experts. Hands-on sessions with real-world datasets and applications.',
    date: new Date('2026-02-20T14:00:00'),
    time: '2:00 PM',
    venue: 'Zimbabwe Innovation Hub',
    address: 'Zimbabwe Innovation Hub, Harare',
    location: {
      type: 'Point',
      coordinates: [31.0335, -17.8165]
    },
    tags: ['ai', 'tech', 'innovation'],
    attendees: 80,
    source: 'manual',
    isActive: true,
    category: 'Workshop'
  },
  {
    title: 'TEDx Harare: Innovation Africa',
    description: 'Inspiring talks from African innovators, entrepreneurs, and thought leaders shaping the continent\'s future.',
    date: new Date('2026-02-22T17:00:00'),
    time: '5:00 PM',
    venue: 'The Venue, Avondale',
    address: 'The Venue, Avondale, Harare',
    location: {
      type: 'Point',
      coordinates: [31.0289, -17.8476]
    },
    tags: ['ted', 'innovation', 'business'],
    attendees: 300,
    source: 'manual',
    isActive: true,
    isFeatured: true,
    category: 'Talk'
  },
  {
    title: 'Startup Weekend Harare',
    description: '54 hours to build your startup idea! Pitch, form teams, and launch your minimum viable product with mentorship from successful entrepreneurs.',
    date: new Date('2026-03-10T18:00:00'),
    time: '6:00 PM',
    venue: 'Emerald Hill, Harare',
    address: 'Emerald Hill, Harare',
    location: {
      type: 'Point',
      coordinates: [31.0067, -17.8412]
    },
    tags: ['startup', 'business', 'networking'],
    attendees: 120,
    source: 'manual',
    isActive: true,
    category: 'Startup Event'
  },
  {
    title: 'Fashion Tech Summit',
    description: 'Where fashion meets technology. Explore AR fitting rooms, sustainable fashion tech, and digital fashion design.',
    date: new Date('2026-03-15T11:00:00'),
    time: '11:00 AM',
    venue: 'Meikles Hotel, Harare',
    address: 'Meikles Hotel, Harare',
    location: {
      type: 'Point',
      coordinates: [31.0427, -17.8297]
    },
    tags: ['fashion', 'tech', 'innovation'],
    attendees: 200,
    source: 'manual',
    isActive: true,
    isFeatured: true,
    category: 'Summit'
  },
  {
    title: 'Zimbabwe Design Festival',
    description: 'Celebrating creativity in design! Workshops, exhibitions, and networking with Zimbabwe\'s top designers and creatives.',
    date: new Date('2026-03-20T09:00:00'),
    time: '9:00 AM',
    venue: 'National Gallery, Harare',
    address: 'National Gallery, Harare',
    location: {
      type: 'Point',
      coordinates: [31.0357, -17.8283]
    },
    tags: ['design', 'networking'],
    attendees: 150,
    source: 'manual',
    isActive: true,
    category: 'Festival'
  },
  {
    title: 'FinTech Innovation Conference',
    description: 'Discover the future of financial technology in Zimbabwe. Mobile money, blockchain, and digital banking innovations.',
    date: new Date('2026-03-25T08:30:00'),
    time: '8:30 AM',
    venue: 'Cresta Oasis, Harare',
    address: 'Cresta Oasis, Harare',
    location: {
      type: 'Point',
      coordinates: [31.0512, -17.8456]
    },
    tags: ['tech', 'business', 'innovation'],
    attendees: 250,
    source: 'manual',
    isActive: true,
    category: 'Conference'
  }
];

async function seedDatabase() {
  try {
    await connectDB();

    // Clear existing events
    await Event.deleteMany({});

    // Insert seed events
    const savedEvents = await Event.insertMany(seedEvents);
    console.log(`Successfully seeded ${savedEvents.length} events`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
