# Event Management System - Setup Guide

## Prerequisites

Before you start, make sure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB** (Local or Cloud)
   - **Option A - Local MongoDB**: https://www.mongodb.com/try/download/community
   - **Option B - MongoDB Cloud (Atlas)**: https://www.mongodb.com/cloud/atlas

3. **Git** (optional but recommended)
   - Download from: https://git-scm.com/

4. **Text Editor/IDE**
   - VS Code (recommended): https://code.visualstudio.com/
   - or any code editor of your choice

## Step-by-Step Installation

### Step 1: Verify Node.js and npm Installation

Open Command Prompt or PowerShell and run:
```cmd
node --version
npm --version
```

You should see version numbers for both.

### Step 2: Install Backend Dependencies

1. Open Command Prompt/PowerShell
2. Navigate to the backend folder:
   ```cmd
   cd "C:\Users\HP\OneDrive\Desktop\Event system\backend"
   ```

3. Install dependencies:
   ```cmd
   npm install
   ```

This will install:
- Express.js
- Mongoose
- CORS
- dotenv
- Body-parser

### Step 3: Configure MongoDB Connection

#### Option A: Using Local MongoDB

1. **Install MongoDB Community**
   - Download: https://www.mongodb.com/try/download/community
   - Run the installer
   - Choose "Install MongoDB as a Service"

2. **Start MongoDB Service**
   - Open Services app in Windows
   - Find "MongoDB Server"
   - Right-click → Start

3. **Verify Connection**
   ```cmd
   mongosh
   ```
   If you see a connection message, MongoDB is running.

#### Option B: Using MongoDB Atlas (Cloud)

1. Create a MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `.env` file in backend folder:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-management
   ```

### Step 4: Start the Backend Server

1. Open Command Prompt/PowerShell
2. Navigate to backend folder:
   ```cmd
   cd "C:\Users\HP\OneDrive\Desktop\Event system\backend"
   ```

3. Start the server:
   ```cmd
   npm start
   ```

You should see:
```
MongoDB connected successfully
Server is running on http://localhost:5000
```

### Step 5: Set Up Frontend

The frontend is static files (HTML, CSS, JS), so you need to serve them locally.

#### Option A: Using Python (Built-in on most systems)

1. Open a new Command Prompt/PowerShell
2. Navigate to frontend folder:
   ```cmd
   cd "C:\Users\HP\OneDrive\Desktop\Event system\frontend"
   ```

3. Start local server:
   - **Python 3** (recommended):
     ```cmd
     python -m http.server 8000
     ```
   
   - **Python 2**:
     ```cmd
     python -m SimpleHTTPServer 8000
     ```

#### Option B: Using Node.js HTTP Server

1. Open a new Command Prompt/PowerShell
2. Navigate to frontend folder:
   ```cmd
   cd "C:\Users\HP\OneDrive\Desktop\Event system\frontend"
   ```

3. Install http-server:
   ```cmd
   npm install -g http-server
   ```

4. Start server:
   ```cmd
   http-server -p 8000
   ```

#### Option C: Using VS Code Live Server

1. Open the frontend folder in VS Code
2. Install "Live Server" extension
3. Right-click on index.html → "Open with Live Server"

### Step 6: Access the Application

Open your web browser and navigate to:
```
http://localhost:8000
```

You should see the Event Management System homepage!

## Verification Checklist

Check all items to ensure everything is working:

- [ ] Node.js and npm are installed
- [ ] MongoDB is running (either locally or cloud connection)
- [ ] Backend dependencies installed
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 8000
- [ ] Browser shows the application homepage
- [ ] Can create new events
- [ ] Can view all events
- [ ] Can register for events

## Troubleshooting

### MongoDB Connection Error

**Error**: `Error connecting to MongoDB`

**Solutions**:
1. Ensure MongoDB service is running
2. Check `.env` file for correct connection string
3. If using local MongoDB:
   ```cmd
   mongosh
   ```
   Should connect without errors

### Backend Won't Start

**Error**: `Port 5000 already in use`

**Solution**: 
- Stop the process using port 5000
- Or change port in `.env`: `PORT=5001`

### Frontend CORS Error

**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Solutions**:
1. Ensure backend is running on port 5000
2. Frontend must be served from server (not file://)
3. Check CORS is enabled in server.js

### Can't Load Events

**Error**: `Error loading events. Please try again later.`

**Solutions**:
1. Check browser console (F12)
2. Verify backend is running
3. Check API URL in script.js: `const API_URL = 'http://localhost:5000/api';`

## Project File Structure

```
Event System/
├── frontend/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Styling
│   ├── script.js           # Frontend logic
│   └── [all static files]
│
├── backend/
│   ├── models/
│   │   └── Event.js        # Database schema
│   ├── routes/
│   │   └── events.js       # API endpoints
│   ├── server.js           # Main server file
│   ├── package.json        # Dependencies
│   └── .env                # Configuration
│
├── README.md               # Full documentation
├── SETUP.md               # This file
└── .gitignore             # Git configuration
```

## Running the Full Application

### All in One (Quick Start)

**Terminal 1 - MongoDB** (if using local):
```cmd
mongod
```

**Terminal 2 - Backend**:
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Event system\backend"
npm start
```

**Terminal 3 - Frontend**:
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Event system\frontend"
python -m http.server 8000
```

**Terminal 4 - Browser**:
```
Open http://localhost:8000
```

## Development Mode

For active development with auto-reload:

**Backend with Nodemon**:
```cmd
cd backend
npm install --save-dev nodemon
npm run dev
```

This will restart the backend automatically when you make changes.

## Database Seeding (Optional)

If you want to start with sample data, connect to MongoDB and run:

```javascript
db.events.insertMany([
  {
    name: "Tech Conference 2026",
    description: "Annual technology conference",
    date: new Date("2026-06-15"),
    time: "09:00",
    location: "Convention Center",
    capacity: 200,
    category: "Conference",
    registrations: 0,
    attendees: []
  },
  {
    name: "JavaScript Workshop",
    description: "Learn modern JavaScript",
    date: new Date("2026-05-20"),
    time: "14:00",
    location: "Tech Hub",
    capacity: 50,
    category: "Workshop",
    registrations: 0,
    attendees: []
  }
])
```

## Performance Tips

1. **Backend**: Run on port 5000 (as configured)
2. **Frontend**: Use port 8000 or any available port
3. **Database**: Use cloud MongoDB for better performance
4. **Browser**: Use modern browser (Chrome, Firefox, Safari, Edge)

## Security Notes

⚠️ **Before Production Deployment**:

1. Update `.env` with environment-specific variables
2. Add authentication/authorization
3. Add input validation and sanitization
4. Use HTTPS instead of HTTP
5. Add rate limiting
6. Add request logging
7. Hide sensitive data from error messages

## Need Help?

1. Check browser console (F12) for errors
2. Check backend console for error messages
3. Verify all ports are correct (5000 for backend, 8000 for frontend)
4. Ensure MongoDB is running
5. Check network tab in browser dev tools

## Next Steps

Once everything is running:

1. **Create some events** through the UI
2. **Register for events** to test functionality
3. **Delete events** to test deletion
4. **Check database** with MongoDB client to verify data

## Deployment (Optional)

When ready to deploy:

1. **Frontend**: Deploy to Netlify, Vercel, or GitHub Pages
2. **Backend**: Deploy to Heroku, AWS, or DigitalOcean
3. **Database**: Use MongoDB Atlas for cloud hosting

## Version Info

- Node.js: v14+
- Express: 4.18.2
- MongoDB: 5.0+
- Mongoose: 7.0.0

---

**Setup Complete!** Your Event Management System is ready to use.
