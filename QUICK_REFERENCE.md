# Quick Reference Guide

## 🚀 Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install
cd server && npm install

# 2. Setup MongoDB locally or use MongoDB Atlas

# 3. Create .env files
cp .env.example .env
cp server/.env.example server/.env

# 4. Edit server/.env with:
MONGODB_LOCAL=mongodb://localhost:27017/eventdb
JWT_SECRET=your_secret_key

# 5. Seed database
cd server && npm run seed

# 6. Start in separate terminals
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend  
npm run dev

# 7. Open browser
http://localhost:5173
```

---

## 📚 Project Files Reference

### Frontend Files to Know
| File | Purpose |
|------|---------|
| `src/App.tsx` | Main app with routing & auth |
| `src/main.tsx` | Entry point with AuthProvider |
| `src/components/LoginScreen.tsx` | Login form |
| `src/components/RegisterScreen.tsx` | Registration form |
| `src/components/Home.tsx` | Event discovery (fetches from API) |
| `src/components/Onboarding.tsx` | Preference selection |
| `src/context/AuthContext.tsx` | Auth state management |
| `src/services/apiClient.ts` | API communication layer |

### Backend Files to Know
| File | Purpose |
|------|---------|
| `server/src/server.ts` | Express server setup |
| `server/src/models/User.ts` | User database schema |
| `server/src/models/Event.ts` | Event database schema |
| `server/src/controllers/authController.ts` | Auth logic (register/login) |
| `server/src/controllers/eventController.ts` | Event logic |
| `server/src/scrapers/eventScraper.ts` | Event data collection |
| `server/src/services/scheduledService.ts` | Automated tasks |

---

## 🔌 API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/register       # Create account
POST   /api/auth/login          # Sign in
GET    /api/auth/me             # Get current user
PUT    /api/auth/profile        # Update profile
PUT    /api/auth/preferences    # Update preferences
```

### Events
```
GET    /api/events              # List events
GET    /api/events/:id          # Get event details
GET    /api/events/recommended  # Get recommendations
POST   /api/events/:id/save     # Save event
DELETE /api/events/:id/save     # Unsave event
GET    /api/events/user/saved   # Get saved events
```

---

## 🛠️ Common Commands

### Backend
```bash
npm run dev          # Start development server
npm run build        # Compile TypeScript
npm start           # Run compiled code
npm run seed        # Seed initial event data
```

### Frontend
```bash
npm run dev         # Start dev server with HMR
npm run build       # Build for production
npm run preview     # Preview production build
```

---

## 📝 Sample API Calls (curl)

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
# Returns: { "token": "...", "user": {...} }
```

### Get Events with Filters
```bash
# By category
curl "http://localhost:5000/api/events?tags=tech"

# By location (within 50km)
curl "http://localhost:5000/api/events?latitude=-17.8&longitude=31.0&maxDistance=50"

# Search
curl "http://localhost:5000/api/events?search=hackathon"

# Combined
curl "http://localhost:5000/api/events?tags=tech,startup&search=harare&page=1&limit=20"
```

### Get Recommendations (Protected)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/events/recommended
```

### Save Event (Protected)
```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/events/EVENT_ID/save
```

---

## 🗄️ Database Schema Quick View

### User Document
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  location: {
    latitude: Number,
    longitude: Number,
    city: String,
    country: String
  },
  preferences: {
    interests: [String], // ['tech', 'fashion', 'startup']
    maxDistance: Number, // 50 km
    notificationFrequency: String, // 'daily', 'weekly', 'never'
    sendEmailNotifications: Boolean
  },
  savedEvents: [ObjectId], // References to Event documents
  isEmailVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Event Document
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  date: Date,
  time: String,
  venue: String,
  location: {
    type: "Point",
    coordinates: [longitude, latitude] // GeoJSON format
  },
  tags: [String], // ['tech', 'hackathon', 'innovation']
  attendees: Number,
  imageUrl: String,
  source: String, // 'eventbrite', 'ticketmaster', 'manual'
  externalUrl: String,
  isActive: Boolean,
  isFeatured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔑 Environment Variables

### Backend (.env)
```ini
MONGODB_LOCAL=mongodb://localhost:27017/eventdb
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Frontend (.env)
```ini
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Feature Checklist

### Core Features
- ✅ User Registration & Login
- ✅ Event Search & Filtering
- ✅ Save/Bookmark Events
- ✅ AI Recommendations
- ✅ Location-Based Search
- ✅ Dark Mode

### Backend Features
- ✅ JWT Authentication
- ✅ MongoDB Integration
- ✅ API Rate Limiting
- ✅ CORS Protection
- ✅ Event Scraping Service
- ✅ Email Notifications
- ✅ Scheduled Background Jobs

### Not Yet Implemented (Future)
- ⬜ Real-time Notifications (WebSockets)
- ⬜ Social Features (Follow, Share)
- ⬜ Calendar Integration
- ⬜ Payment Processing
- ⬜ Mobile App (React Native)

---

## 🐛 Quick Fixes

### Port Already in Use
```bash
# Backend running on 5000
lsof -i :5000
kill -9 PID

# Frontend running on 5173
lsof -i :5173
kill -9 PID
```

### MongoDB Connection Error
```bash
# Start MongoDB
mongod

# Or check connection string:
mongodb://localhost:27017/eventdb
```

### Clear Node Modules
```bash
rm -rf node_modules
npm install
```

### Reset Database
```bash
cd server
npm run seed  # Deletes old data and seeds fresh
```

---

## 📱 Testing Accounts (After Seeding)

Create test accounts:
```bash
# Account 1
Email: user1@example.com
Password: password123

# Account 2
Email: user2@example.com
Password: password123
```

---

## 🚀 Production Deployment

### Environment Variables for Production
```ini
# Backend
NODE_ENV=production
MONGODB_URI=your_atlas_connection_string
JWT_SECRET=strong_random_secret
CORS_ORIGIN=your_production_domain
SMTP_USER=your_email_service
```

### Frontend Production Build
```bash
npm run build          # Creates optimized build
npm run preview        # Test production build locally
```

### Deploy to Vercel (Frontend)
```bash
npm install -g vercel
vercel
```

### Deploy to Heroku (Backend)
```bash
heroku login
heroku create app-name
git push heroku main
```

---

## 📖 Documentation Files

| File | Contains |
|------|----------|
| `SETUP_GUIDE.md` | Detailed setup & deployment |
| `IMPLEMENTATION_SUMMARY.md` | What was built & how |
| `README.md` | Project overview |
| This File | Quick reference |

---

## 💡 Tips & Tricks

1. **Use Postman** for API testing instead of curl
2. **MongoDB Compass** for visual database browsing
3. **Check console** for detailed error messages
4. **Use DevTools** (F12) for frontend debugging
5. **Check server logs** when API returns errors
6. **Seed database** if you need fresh data
7. **Clear localStorage** if state gets stuck
8. **Use VS Code extensions**: Thunder Client, MongoDB

---

## 📞 Getting Help

1. **Check SETUP_GUIDE.md** for detailed instructions
2. **Review error messages** in terminal/console
3. **Check database** with MongoDB Compass
4. **Test with Postman** to isolate frontend vs backend
5. **Verify environment variables** are set correctly
6. **Check network tab** in DevTools for API calls

---

**Last Updated:** January 2026  
**Version:** 1.0.0  
**Status:** Production Ready ✅
