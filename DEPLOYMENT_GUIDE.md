# Deployment Guide

## Overview
This guide covers deploying the Mobile Event Discovery App to production.

---

## Part 1: Backend Deployment (Node.js + Express)

### Option A: Deploy to Heroku (Recommended for beginners)

#### Prerequisites
- Heroku account (create at heroku.com)
- Heroku CLI installed
- Git repository initialized

#### Steps
```bash
# 1. Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# 2. Login to Heroku
heroku login

# 3. Create Heroku app
heroku create your-app-name

# 4. Configure environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_production_secret
heroku config:set MONGODB_URI=your_atlas_connection_string
heroku config:set CORS_ORIGIN=your_frontend_domain
heroku config:set SMTP_HOST=smtp.gmail.com
heroku config:set SMTP_PORT=587
heroku config:set SMTP_USER=your-email@gmail.com
heroku config:set SMTP_PASS=your-app-password

# 5. Create Procfile (in root server directory)
echo "web: node dist/server.js" > Procfile

# 6. Deploy
git push heroku main

# 7. View logs
heroku logs --tail
```

#### Post-Deployment
```bash
# Monitor app
heroku ps

# Scale dynos (optional)
heroku ps:scale web=2

# Check app URL
heroku open
```

---

### Option B: Deploy to Railway (Modern alternative)

#### Steps
```bash
# 1. Create Railway project at railway.app
# 2. Connect GitHub repo
# 3. Add environment variables in Railway dashboard
# 4. Auto-deploys on git push
```

---

### Option C: Deploy to DigitalOcean App Platform

#### Steps
1. Go to DigitalOcean App Platform
2. Create new app
3. Connect GitHub repo
4. Set environment variables
5. Deploy (auto-deploys on push)

---

## Part 2: Frontend Deployment (React + Vite)

### Option A: Deploy to Vercel (Recommended)

#### Prerequisites
- Vercel account (create at vercel.com)
- GitHub repo connected

#### Steps
```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy (from project root)
vercel

# 3. Set production URL when prompted

# 4. Add environment variable
# In Vercel dashboard → Settings → Environment Variables
VITE_API_URL=your_production_backend_url
```

#### Auto-Deploy
- Vercel auto-deploys on each git push
- Configure in project settings

---

### Option B: Deploy to Netlify

#### Steps
1. Connect GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variable:
   - Key: `VITE_API_URL`
   - Value: `your_production_backend_url`
5. Deploy

---

### Option C: Deploy to GitHub Pages

#### Steps
```bash
# 1. Update vite.config.ts
# Add: base: '/repo-name/'

# 2. Build
npm run build

# 3. Deploy (requires gh-pages setup)
npm run deploy
```

---

## Part 3: Database Setup (MongoDB)

### MongoDB Atlas (Cloud - Recommended)

#### Steps
1. Go to mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Set up network access:
   - Add IP address (0.0.0.0/0 for testing, restrict for production)
4. Create database user
5. Get connection string
6. Update MONGODB_URI environment variable

#### Connection String Format
```
mongodb+srv://username:password@cluster.mongodb.net/eventdb?retryWrites=true&w=majority
```

#### Security
- Enable IP whitelist
- Use strong passwords
- Enable encryption at rest
- Enable encryption in transit (TLS)

### Local MongoDB (Development)

```bash
# Install MongoDB Community
# https://docs.mongodb.com/manual/installation/

# Start MongoDB
mongod

# Connection string
mongodb://localhost:27017/eventdb
```

---

## Part 4: Email Service Setup

### Option A: Gmail + App Password (Free)

#### Steps
1. Enable 2-factor authentication on Gmail
2. Create app password:
   - https://myaccount.google.com/apppasswords
3. Use 16-character password
4. Set environment variables:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=16-character-app-password
   ```

### Option B: SendGrid (Professional)

#### Steps
1. Create SendGrid account (free tier available)
2. Create API key
3. Set environment variables:
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=your_sendgrid_api_key
   ```

### Option C: Mailgun (Professional)

#### Steps
1. Create Mailgun account
2. Set up domain
3. Get SMTP credentials
4. Configure environment variables

---

## Part 5: Domain & SSL Configuration

### Get a Domain
- Namecheap, GoDaddy, Google Domains, etc.
- ~$10-15/year

### Configure DNS
1. Update nameservers to your hosting provider
2. Point A record to hosting IP
3. Add CNAME for www subdomain

### Enable HTTPS
- Heroku: Automatic
- Vercel: Automatic
- DigitalOcean: Enable via dashboard
- Custom: Use Let's Encrypt (free)

---

## Part 6: Deployment Checklist

### Before Deployment
- [ ] Test locally (npm run dev)
- [ ] Update environment variables
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas
- [ ] Set up email service
- [ ] Update CORS_ORIGIN
- [ ] Set strong JWT_SECRET
- [ ] Review .gitignore
- [ ] Remove debug logs
- [ ] Verify API endpoints
- [ ] Test authentication flow
- [ ] Test email sending
- [ ] Optimize images
- [ ] Minify CSS/JS

### Deployment
- [ ] Build frontend (npm run build)
- [ ] Test production build locally
- [ ] Push to git repository
- [ ] Deploy backend
- [ ] Deploy frontend
- [ ] Configure custom domain
- [ ] Enable HTTPS
- [ ] Test production app
- [ ] Monitor logs
- [ ] Set up alerts

### Post-Deployment
- [ ] Test all features
- [ ] Monitor error logs
- [ ] Check performance
- [ ] Set up analytics
- [ ] Configure backups
- [ ] Monitor uptime
- [ ] Gather user feedback

---

## Part 7: Monitoring & Maintenance

### Error Tracking
```bash
# Sentry (free tier available)
1. Create account at sentry.io
2. Create project
3. Add to package.json:
   npm install @sentry/node
4. Initialize in server.ts
```

### Performance Monitoring
```bash
# New Relic, Datadog, or Elastic
# Set up APM for your platform
```

### Uptime Monitoring
```bash
# UptimeRobot (free)
1. Create account
2. Add monitoring URL
3. Get email alerts if down
```

### Log Aggregation
```bash
# Papertrail, Splunk, or ELK
# Useful for debugging production issues
```

---

## Part 8: Environment Variables Reference

### Production Backend
```ini
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster...
JWT_SECRET=long_random_secure_string
JWT_EXPIRE=7d
CORS_ORIGIN=https://yourdomain.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=app-password
SMTP_FROM=noreply@yourdomain.com
EVENTBRITE_API_KEY=your_key
TICKETMASTER_API_KEY=your_key
```

### Production Frontend
```ini
VITE_API_URL=https://api.yourdomain.com
```

---

## Part 9: Scaling Strategy

### Phase 1: MVP (0-1000 users)
- Single Heroku dyno
- Shared MongoDB
- Vercel for frontend
- Basic monitoring

### Phase 2: Growth (1000-10000 users)
- Multiple backend dynos
- Dedicated MongoDB cluster
- CDN for static assets (Cloudflare)
- Advanced monitoring

### Phase 3: Enterprise (10000+ users)
- Load balanced backend
- MongoDB sharding
- Redis caching
- Dedicated support

---

## Part 10: Rollback Plan

### If Deployment Fails
```bash
# Heroku
heroku releases
heroku rollback v10

# Vercel
Go to Deployments → Select previous → Promote to Production

# GitHub
git revert <commit-hash>
git push
```

---

## Part 11: Testing Production Deployment

### Health Check
```bash
curl https://your-api.com/api/health
# Should return: {"status":"Server is running",...}
```

### Test Auth
```bash
# Register
curl -X POST https://your-api.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"123456"}'

# Login
curl -X POST https://your-api.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

### Test Events
```bash
curl https://your-api.com/api/events
```

---

## Part 12: Troubleshooting

### Frontend Won't Load
- Check browser console for errors
- Verify VITE_API_URL is correct
- Check backend is running
- Clear browser cache

### API Returns 401 Unauthorized
- Token expired: User needs to login again
- Token invalid: Check JWT_SECRET
- Check Authorization header in requests

### Emails Not Sending
- Verify SMTP credentials
- Check spam folder
- Gmail: Enable "Less secure apps" or use app password
- Test with hardcoded email first

### Slow Performance
- Check database indexes
- Monitor server CPU/memory
- Enable caching
- Use CDN for static assets

### Database Connection Issues
- Verify connection string
- Check MongoDB Atlas IP whitelist
- Verify username/password
- Check network connectivity

---

## Useful Commands

```bash
# View deployed app
vercel ls                    # Vercel deployments
heroku apps                  # Heroku apps
heroku logs --app app-name  # View logs

# Update production variables
heroku config:set KEY=value
vercel env add KEY value

# View env variables
heroku config
vercel env ls
```

---

## Final Checklist

- ✅ Backend deployed and running
- ✅ Frontend deployed and running
- ✅ Database configured
- ✅ Email service working
- ✅ Domain configured
- ✅ HTTPS enabled
- ✅ Monitoring enabled
- ✅ Backups configured
- ✅ Team has access
- ✅ Documentation updated

---

## Support Resources

- Heroku: https://devcenter.heroku.com
- Vercel: https://vercel.com/docs
- MongoDB: https://docs.mongodb.com
- Express: https://expressjs.com
- React: https://react.dev

---

**Your app is ready for production deployment! 🚀**
