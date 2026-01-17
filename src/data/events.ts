export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  distance: number;
  tags: string[];
  attendees: number;
  imageUrl?: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Econet E-Novate Hackathon 2024',
    description: 'Join Zimbabwe\'s biggest tech hackathon! Build innovative solutions for real-world problems and win amazing prizes.',
    date: 'Dec 15, 2024',
    time: '9:00 AM',
    venue: 'Econet Headquarters, Harare',
    distance: 2.3,
    tags: ['tech', 'hackathon', 'innovation'],
    attendees: 250,
  },
  {
    id: '2',
    title: 'Harare Tech Expo 2024',
    description: 'Experience the latest in technology, meet industry leaders, and discover cutting-edge innovations from local and international tech companies.',
    date: 'Dec 18, 2024',
    time: '10:00 AM',
    venue: 'Rainbow Towers, Harare',
    distance: 3.5,
    tags: ['tech', 'networking', 'innovation'],
    attendees: 500,
  },
  {
    id: '3',
    title: 'AI & Machine Learning Workshop',
    description: 'Learn the fundamentals of AI and ML from industry experts. Hands-on sessions with real-world datasets and applications.',
    date: 'Dec 20, 2024',
    time: '2:00 PM',
    venue: 'Zimbabwe Innovation Hub',
    distance: 1.8,
    tags: ['ai', 'tech', 'innovation'],
    attendees: 80,
  },
  {
    id: '4',
    title: 'TEDx Harare: Innovation Africa',
    description: 'Inspiring talks from African innovators, entrepreneurs, and thought leaders shaping the continent\'s future.',
    date: 'Dec 22, 2024',
    time: '5:00 PM',
    venue: 'The Venue, Avondale',
    distance: 4.2,
    tags: ['ted', 'innovation', 'business'],
    attendees: 300,
  },
  {
    id: '5',
    title: 'Startup Weekend Harare',
    description: '54 hours to build your startup idea! Pitch, form teams, and launch your minimum viable product with mentorship from successful entrepreneurs.',
    date: 'Jan 10, 2025',
    time: '6:00 PM',
    venue: 'Emerald Hill',
    distance: 5.1,
    tags: ['startup', 'business', 'networking'],
    attendees: 120,
  },
  {
    id: '6',
    title: 'Fashion Tech Summit',
    description: 'Where fashion meets technology. Explore AR fitting rooms, sustainable fashion tech, and digital fashion design.',
    date: 'Jan 15, 2025',
    time: '11:00 AM',
    venue: 'Meikles Hotel, Harare',
    distance: 2.7,
    tags: ['fashion', 'tech', 'innovation'],
    attendees: 200,
  },
  {
    id: '7',
    title: 'Zimbabwe Design Festival',
    description: 'Celebrating creativity in design! Workshops, exhibitions, and networking with Zimbabwe\'s top designers and creatives.',
    date: 'Jan 20, 2025',
    time: '9:00 AM',
    venue: 'National Gallery, Harare',
    distance: 3.0,
    tags: ['design', 'networking'],
    attendees: 150,
  },
  {
    id: '8',
    title: 'FinTech Innovation Conference',
    description: 'Discover the future of financial technology in Zimbabwe. Mobile money, blockchain, and digital banking innovations.',
    date: 'Jan 25, 2025',
    time: '8:30 AM',
    venue: 'Cresta Oasis, Harare',
    distance: 6.2,
    tags: ['tech', 'business', 'innovation'],
    attendees: 180,
  },
  {
    id: '9',
    title: 'Women in Tech Networking Event',
    description: 'Empowering women in technology through networking, mentorship, and skill-sharing. Open to all experience levels.',
    date: 'Feb 1, 2025',
    time: '5:30 PM',
    venue: 'iHub Zimbabwe',
    distance: 2.1,
    tags: ['tech', 'networking'],
    attendees: 90,
  },
  {
    id: '10',
    title: 'CodeFest 2025',
    description: 'A celebration of coding! Competitions, workshops, and networking for developers of all skill levels.',
    date: 'Feb 8, 2025',
    time: '10:00 AM',
    venue: 'University of Zimbabwe',
    distance: 7.5,
    tags: ['tech', 'hackathon'],
    attendees: 220,
  },
];
