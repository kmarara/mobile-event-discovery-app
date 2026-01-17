# Mobile Event Discovery App - Complete Setup Guide

A full-stack event discovery application that helps users find local events based on their interests. Built with React, Node.js, Express, and MongoDB.

## Features

✅ **User Authentication**: Secure registration and login with JWT tokens  
✅ **Event Discovery**: Search, filter, and explore events by interests and location  
✅ **AI Recommendations**: Personalized event suggestions based on user preferences  
✅ **Location-Based Filtering**: Find events near you with geospatial queries  
✅ **Event Scraping**: Automatically fetch events from external sources  
✅ **Email Notifications**: Get notified about events matching your interests  
✅ **Save Events**: Bookmark events for later viewing  
✅ **Dark Mode**: Toggle between light and dark themes  

## Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons
- **Radix UI** - Component library

### Backend
- **Node.js + Express** - Server framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Axios** - HTTP client
- **Cheerio** - Web scraping
- **Nodemailer** - Email sending
- **node-cron** - Scheduled tasks

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Backend Setup

```bash
cd server
npm install

# Create .env file with variables from .env.example
cp .env.example .env

# Edit .env with your configuration
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# SMTP credentials for email notifications

# Seed initial event data
npm run seed

# Start development server
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
# In project root
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/eventdb
MONGODB_LOCAL=mongodb://localhost:27017/eventdb
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EVENTBRITE_API_KEY=your_key
TICKETMASTER_API_KEY=your_key
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Sign in
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)
- `PUT /api/auth/preferences` - Update preferences (protected)

### Events
- `GET /api/events` - List events with filters
- `GET /api/events/:id` - Get event details
- `GET /api/events/recommended` - Get AI recommendations (protected)
- `POST /api/events/:eventId/save` - Save event (protected)
- `DELETE /api/events/:eventId/save` - Unsave event (protected)
- `GET /api/events/user/saved` - Get saved events (protected)

## Database Schema

### User
- Personal info (name, email, password)
- Location (latitude, longitude, city, country)
- Preferences (interests, notification settings)
- Saved events
- Email verification status

### Event
- Title, description, date, time
- Venue details with geolocation
- Tags/categories
- Images, links
- Attendee count
- Source (Eventbrite, Ticketmaster, manual)

### Notification
- User reference
- Event reference
- Type (match, reminder, cancellation)
- Read status
- Auto-expires after 30 days

## Scheduled Tasks

The backend automatically:
1. **Scrapes events** every 6 hours from multiple sources
2. **Matches events to users** daily at 9 AM
3. **Sends reminders** for upcoming saved events
4. **Cleans up old notifications** weekly

## Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy 'build' directory
```

### Backend (Heroku/Railway/DigitalOcean)
```bash
npm run build
npm start
# Set environment variables in platform
```

### MongoDB (Atlas)
1. Create free cluster at mongodb.com/cloud/atlas
2. Set connection string in environment variables
3. Whitelist IP addresses

## Features in Detail

### User Authentication Flow
1. User registers with email and password
2. Password is hashed with bcryptjs
3. JWT token is generated for session management
4. User completes onboarding by selecting interests
5. Preferences are saved and used for recommendations

### Event Recommendation Algorithm
- Analyzes user interests and past event interactions
- Considers location proximity
- Filters by user's distance preferences
- Returns events sorted by relevance and date

### Email Notifications
- Automatic event matching: New events matching user interests
- Reminder notifications: 24-48 hours before saved events
- Configurable frequency: Daily, weekly, or never
- Opt-in/out via user preferences

### Web Scraping
- Supports Eventbrite and Ticketmaster APIs
- Custom HTML scraping for local event websites
- Prevents duplicate event entries
- Tracks event source and update frequency

## Testing

### Manual API Testing
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"123456"}'

# Get events
curl http://localhost:5000/api/events?tags=tech
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or connection string is valid
- Check IP whitelist for MongoDB Atlas
- Verify credentials in .env

### CORS Errors
- Update CORS_ORIGIN in backend .env
- Ensure frontend URL matches exactly

### Email Not Sending
- Verify SMTP credentials
- For Gmail, use app-specific password
- Check firewall/network restrictions

### Event Scraping Not Working
- Verify API keys for Eventbrite/Ticketmaster
- Check network connectivity
- Review scraper logs for errors

## Security Considerations

- ✅ Passwords hashed with bcryptjs
- ✅ JWT token authentication
- ✅ Rate limiting on API
- ✅ CORS protection
- ✅ Helmet.js for HTTP headers
- ✅ Input validation with Joi
- ✅ MongoDB injection prevention via Mongoose

## Performance Optimizations

- Geospatial indexes for location queries
- Pagination for large datasets
- Caching of event data
- Lazy loading of event images
- Database query optimization

## Future Enhancements

- [ ] Real-time notifications with WebSockets
- [ ] Social features (follow users, share events)
- [ ] Calendar integration
- [ ] QR code for event check-in
- [ ] Mobile app (React Native)
- [ ] Payment processing for tickets
- [ ] Analytics dashboard for organizers
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Support

For issues and questions, open an issue on GitHub or contact support@eventdiscoveryapp.com
