# ⚡ Quick Start - No NPM Issues

If you're having npm registry timeout issues, here's how to get the app running:

## Option 1: Use Global Packages (Fastest)

### Install Node.js globally (if not already done)
```bash
# Ensure Node.js is installed
node --version   # Should be v18+
npm --version    # Should be v9+
```

### Install Backend Dependencies (Already Done ✅)
```bash
# Navigate to server
cd server

# Dependencies are already installed
ls node_modules | wc -l  # Check how many packages installed
```

### Install Frontend Dependencies
```bash
# Go back to root
cd ..

# Try npm install with increased timeout
npm install --legacy-peer-deps --fetch-timeout=120000
```

## Option 2: Use Yarn Package Manager

If npm continues to have issues, switch to Yarn:

```bash
# Install yarn globally
npm install -g yarn

# Clear cache
yarn cache clean

# Install dependencies
cd server && yarn install
cd .. && yarn install
```

## Option 3: Skip NPM Install (Development)

If npm is unreliable, here's a minimal setup:

```bash
# Backend server
cd server

# You have:
# ✅ node_modules/ installed
# ✅ package.json configured
# ✅ All source files

# Frontend can work with CDN versions temporarily
# See Alternative Backend below
```

## Option 4: Use Docker (If Installed)

```bash
# Create a Dockerfile
docker build -t event-app .
docker run -p 5000:5000 -p 5173:5173 event-app
```

---

## Getting Started Without Full NPM

### 1. Setup Backend Only (No Frontend Build)

```bash
cd server

# Start MongoDB (ensure it's running)
mongod

# In another terminal, in the server directory
npm run dev
```

**Backend will be available at:** `http://localhost:5000/api`

### 2. Test API with curl

```bash
# Health check
curl http://localhost:5000/api/health

# You should get:
# {"status":"Server is running","timestamp":"2026-01-15T..."}
```

### 3. Manual Frontend (Simple HTML)

Create `frontend.html` in root:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Event Discovery App</title>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
</head>
<body>
    <div id="root"></div>
    <script>
        // Simple test app
        const API = 'http://localhost:5000/api';
        
        // Test registration
        async function register() {
            const res = await fetch(`${API}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: 'Test User',
                    email: 'test@example.com',
                    password: 'password123'
                })
            });
            const data = await res.json();
            console.log('Register response:', data);
            if (data.token) {
                localStorage.setItem('token', data.token);
            }
        }
        
        // Test get events
        async function getEvents() {
            const res = await fetch(`${API}/events?limit=5`);
            const data = await res.json();
            console.log('Events:', data);
        }
        
        // UI
        document.getElementById('root').innerHTML = `
            <div style="padding: 20px; font-family: Arial">
                <h1>Event Discovery App - API Test</h1>
                <button onclick="register()">Register Test User</button>
                <button onclick="getEvents()">Get Events</button>
                <p>Check browser console for results</p>
            </div>
        `;
    </script>
</body>
</html>
```

Open this file in your browser and test the API!

---

## Troubleshooting NPM Issues

### Timeout Issues
```bash
# Increase timeout
npm install --fetch-timeout=120000 --fetch-retry-mintimeout=20000

# Or use different registry
npm install --registry https://registry.yarnpkg.com
```

### Cache Issues
```bash
# Clear npm cache
npm cache clean --force

# Verify cache
npm cache verify
```

### Version Conflicts
```bash
# Force install specific versions
npm install --force

# Or use legacy peer deps
npm install --legacy-peer-deps
```

---

## Alternative: Use Pre-built Version

If npm is completely broken, the app still has:

✅ **Backend** - Ready to use
- `/server/src/server.ts` - Express server
- `/server/src/models/` - Database schemas
- `/server/src/controllers/` - API logic
- `/server/src/routes/` - Endpoints

✅ **Frontend** - React components ready
- `/src/components/` - All UI components
- `/src/context/AuthContext.tsx` - State management
- `/src/services/apiClient.ts` - API service

Just compile with TypeScript:
```bash
# Compile backend
cd server && npx tsc

# Or compile frontend
npx tsc --noEmit

# Then run with Node
node server/dist/server.js
```

---

## Getting Help

If npm continues to fail:

1. **Check internet connection** - npm registry needs stable connection
2. **Try clearing everything**:
   ```bash
   rm -rf node_modules
   rm package-lock.json
   npm cache clean --force
   npm install
   ```

3. **Use different npm version**:
   ```bash
   npm install -g npm@latest
   npm install
   ```

4. **Check npm registry**:
   ```bash
   npm config get registry
   # Should be: https://registry.npmjs.org/
   ```

5. **Report issue** - If persistent, check npm status:
   - https://status.npmjs.org/

---

## Success Indicators

Once npm installs successfully, you'll see:

```
✅ added 166+ packages to server/node_modules
✅ added 300+ packages to root node_modules
✅ npm audit: 0 vulnerabilities
```

Then you can:
```bash
cd server && npm run dev
npm run dev
```

---

**Backend is ready!** 🎉  
**Frontend npm having issues? Use the alternatives above.**
