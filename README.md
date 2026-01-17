# Mobile Event Discovery App

**A full-stack web application for discovering and managing local events based on user interests.**

🎉 **Status**: Production-Ready ✅  
📅 **Built**: January 2026  
🏗️ **Type**: Full-Stack MERN Application  

---

## 🎯 Quick Overview

This is a complete event discovery platform that helps users find events matching their interests (tech, fashion, hackathons, business, etc.) in their locality. It features user authentication, AI-powered recommendations, event scraping, and automated notifications.

### Key Features
✅ User registration & authentication  
✅ Event search, filter & discovery  
✅ AI-powered event recommendations  
✅ Location-based event filtering  
✅ Save/bookmark events  
✅ Email notifications  
✅ Automated event scraping  
✅ Dark mode support  

---

## 📚 Documentation Files

| Document | Purpose |
|----------|---------|
| **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** | Commands & quick setup (READ THIS FIRST) |
| **[SETUP_GUIDE.md](SETUP_GUIDE.md)** | Detailed installation guide |
| **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** | Architecture & what was built |
| **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** | Complete API reference |
| **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** | Deploy to production |

---

## 🚀 Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install
cd server && npm install

# 2. Create environment files
cp .env.example .env
cp server/.env.example server/.env

# 3. Start MongoDB (ensure it's running)
mongod

# 4. Seed database with sample events
cd server && npm run seed

# 5. Start backend (Terminal 1)
npm run dev

# 6. Start frontend (Terminal 2, from root)
npm run dev

# 7. Open browser
http://localhost:5173
```

---

## 🏗️ Tech Stack

**Frontend**: React 18 + TypeScript + Tailwind CSS + Vite  
**Backend**: Node.js + Express + MongoDB + Mongoose  
**Auth**: JWT tokens with bcryptjs hashing  
**Additional**: Email (Nodemailer), Scheduling (node-cron), Scraping (Cheerio)

---

## 📁 What's Included

✅ Complete user authentication system  
✅ Full REST API with 12+ endpoints  
✅ MongoDB database with Mongoose ODM  
✅ Event scraping service (Eventbrite, Ticketmaster)  
✅ Automated email notifications  
✅ Background job scheduler  
✅ AI recommendation engine  
✅ Location-based search with geospatial queries  
✅ Beautiful React UI with dark mode  
✅ Comprehensive documentation  

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register        # Create account
POST   /api/auth/login           # Sign in
GET    /api/auth/me              # Get profile
PUT    /api/auth/preferences     # Update preferences
```

### Events
```
GET    /api/events               # List events
GET    /api/events/recommended   # Get AI recommendations
POST   /api/events/:id/save      # Save event
GET    /api/events/user/saved    # Get saved events
```

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete reference.

---

## 🛠️ Common Commands

### Backend
```bash
cd server
npm run dev          # Start dev server
npm run build        # Compile TypeScript
npm run seed         # Initialize database
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
```

---

## 🚢 Deployment

- **Backend**: Heroku, Railway, or DigitalOcean
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Database**: MongoDB Atlas (free tier available)
- **Email**: Gmail (with app password) or SendGrid

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for step-by-step instructions.

---

## 🧪 Testing

### Create Test Account
```
Email: test@example.com
Password: password123
```

### Browse Events
1. Login/Register
2. Complete onboarding (select 3+ interests)
3. Browse events on home screen
4. Filter by category or distance
5. Save events to collection

---

## 📋 Environment Setup

### Backend (server/.env)
```
MONGODB_LOCAL=mongodb://localhost:27017/eventdb
JWT_SECRET=your_secret_key_here
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 🎓 Project Structure

```
Mobile Event Discovery App/
├── src/                        # Frontend React code
│   ├── components/            # React components
│   ├── context/               # AuthContext
│   ├── services/              # API client
│   └── App.tsx                # Main app
│
├── server/                    # Backend Node.js
│   ├── src/
│   │   ├── models/           # MongoDB schemas
│   │   ├── controllers/      # API logic
│   │   ├── routes/           # Endpoints
│   │   └── server.ts         # Express server
│   └── package.json
│
├── Documentation
│   ├── QUICK_REFERENCE.md
│   ├── SETUP_GUIDE.md
│   ├── API_DOCUMENTATION.md
│   └── DEPLOYMENT_GUIDE.md
│
└── Configuration
    ├── package.json
    ├── vite.config.ts
    └── .env
```

---

## ✨ Features

### 1. User Authentication
- Secure registration with password hashing
- JWT-based login sessions
- Profile management
- Interest preferences

### 2. Event Discovery
- Search by keyword
- Filter by category or interests
- Location-based search (within 50km)
- Pagination support

### 3. AI Recommendations
- Personalized event suggestions
- Based on user interests and location
- Real-time updates

### 4. Save Events
- Bookmark events for later
- View saved events in profile
- Remove from collection

### 5. Notifications
- Email alerts for matching events
- Reminders for upcoming events
- Configurable frequency

---

## 🔐 Security

✅ Password hashing with bcryptjs  
✅ JWT authentication  
✅ CORS protection  
✅ Rate limiting  
✅ Input validation  
✅ HTTPS ready  

---

## 🐛 Troubleshooting

### MongoDB won't connect
```bash
# Make sure MongoDB is running
mongod

# Or check your connection string in server/.env
```

### Port already in use
```bash
# Kill process on port 5000
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Or use a different port in .env
```

### Packages not installing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for more help.

---

## 📞 Need Help?

1. **Quick answers**: Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
2. **Setup issues**: Read [SETUP_GUIDE.md](SETUP_GUIDE.md)
3. **API questions**: See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
4. **Ready to deploy**: Follow [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

---

## 🚀 Next Steps

1. ✅ Install dependencies: `npm install && cd server && npm install`
2. ✅ Configure .env files
3. ✅ Start MongoDB: `mongod`
4. ✅ Run the app: `npm run dev` (both terminals)
5. ✅ Visit http://localhost:5173

---

**Your production-ready event discovery app is ready! 🎉**