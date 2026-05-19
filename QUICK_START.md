# Event Management System - Quick Start Guide

## ⚡ Quick Start in 5 Minutes

### Prerequisites Installed?
- ✅ Node.js installed
- ✅ MongoDB running (local or cloud)

### Step 1: Install Backend Dependencies (1 minute)

```bash
cd backend
npm install
```

### Step 2: Start Backend (30 seconds)

```bash
npm start
```

**Expected Output:**
```
MongoDB connected successfully
Server is running on http://localhost:5000
```

### Step 3: Start Frontend (30 seconds)

Open a new terminal/command prompt:

```bash
cd frontend
python -m http.server 8000
```

### Step 4: Open Browser (30 seconds)

Navigate to:
```
http://localhost:8000
```

**Done!** ✅ Application is running!

---

## 🎯 Common Tasks

### Create an Event
1. Click "Create Event" in navigation
2. Fill in form fields:
   - Event Name
   - Description
   - Date (picker)
   - Time (24-hour format)
   - Location
   - Capacity (number)
   - Category (dropdown)
3. Click "Create Event" button
4. Success! Event created and listed

### Register for an Event
1. Go to "Events" section
2. Click "Register" on event card
3. Enter Name and Email
4. Confirm
5. Success! You're registered

### View Event Details
1. Go to "Events" section
2. Click "View Details" button
3. Modal opens with full information

### Delete an Event
1. Go to "Events" section
2. Click "Delete" button
3. Confirm deletion
4. Event removed from list

---

## 🛠️ Troubleshooting Quick Fixes

### Problem: Backend won't start

**Check**:
```bash
node --version  # Should be v14+
npm --version   # Should be v6+
```

**Port 5000 in use?**
- Check `.env` file, change `PORT=5001`
- Or stop other process using port 5000

**MongoDB not running?**
```bash
# Start MongoDB (Windows)
mongod

# Or use MongoDB Atlas (Cloud)
# Update .env with connection string
```

### Problem: Frontend shows blank page

**Check**:
- Is `http://localhost:8000` accessible?
- Is backend running on port 5000?
- Check browser console (F12) for errors

**Solution**:
```bash
# Stop current server
# cd frontend
python -m http.server 8000  # or different port
```

### Problem: Can't create events

**Check**:
- Backend running? (http://localhost:5000)
- All form fields filled?
- MongoDB connected?

**Check browser console (F12) for specific errors**

### Problem: Events not loading

**Check**:
- Backend running?
- MongoDB connection OK?
- API URL correct in script.js

**Verify**:
```bash
# Open in browser
http://localhost:5000/api/events
# Should return JSON array
```

---

## 📋 Terminal Commands Reference

### Backend Commands

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Check Node version
node --version

# Check npm version
npm --version
```

### Frontend Commands

```bash
# Python 3 - Start server on port 8000
python -m http.server 8000

# Python 2 - Start server on port 8000
python -m SimpleHTTPServer 8000

# Change port (use any available port)
python -m http.server 3000

# HTTP Server (if installed globally)
http-server -p 8000
```

### MongoDB Commands

```bash
# Start MongoDB service (Windows)
mongod

# Connect to MongoDB
mongosh

# View all databases
show databases

# Use event-management database
use event-management

# View all events
db.events.find()

# View event count
db.events.countDocuments()

# Clear all events
db.events.deleteMany({})
```

---

## 🔗 Important URLs

| Purpose | URL |
|---------|-----|
| Frontend | http://localhost:8000 |
| Backend | http://localhost:5000 |
| API Docs | http://localhost:5000 (GET /) |
| All Events API | http://localhost:5000/api/events |

---

## 📁 Project Folders

```
Event System/
├── frontend/     → Open in browser (index.html)
├── backend/      → Run: npm start
├── README.md     → Full documentation
├── SETUP.md      → Detailed setup guide
└── PROJECT_SYNOPSIS.md → Academic report
```

---

## 🚀 Development Workflow

### Setup (First time only)

```bash
# 1. Backend setup
cd backend
npm install

# 2. Create .env file with MongoDB URI
# (Already created, just verify)

# 3. Frontend is ready to go (no installation needed)
```

### Running (Every time)

```bash
# Terminal 1: MongoDB (if using local)
mongod

# Terminal 2: Backend
cd backend
npm start

# Terminal 3: Frontend
cd frontend
python -m http.server 8000

# Terminal 4: Browser
# Open: http://localhost:8000
```

### Development (With auto-reload)

```bash
# Terminal 2 (Backend with nodemon)
cd backend
npm install --save-dev nodemon
npm run dev

# Frontend auto-reloads on save with Live Server
# (VS Code extension)
```

---

## ✅ Verification Checklist

Before running, verify:

- [ ] Node.js installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] MongoDB running (check with mongosh)
- [ ] .env file configured
- [ ] No processes on port 5000 and 8000

Before first use:

- [ ] `npm install` completed in backend folder
- [ ] Backend starts without errors
- [ ] Frontend accessible in browser
- [ ] Can view events page (even if empty)
- [ ] Can see create event form

---

## 🎓 For Presentation/Viva

### Demo Steps (5 minutes)

1. **Show Frontend**
   - Navigate to http://localhost:8000
   - Show all three pages (Home, Events, Create)

2. **Create an Event**
   - Fill form with sample data
   - Click create
   - Show success message

3. **View Events**
   - Show event appears in list
   - Click view details
   - Show modal with full info

4. **Register for Event**
   - Click register
   - Enter name and email
   - Show confirmation

5. **Show Backend** (Optional)
   - Open browser: http://localhost:5000/api/events
   - Show JSON response

### Key Points to Explain

1. **Architecture**: Frontend (HTML/CSS/JS) → Backend (Express/Node) → Database (MongoDB)

2. **Features**:
   - CRUD operations on events
   - Registration system with capacity management
   - Responsive design
   - Real-time updates

3. **Tech Stack**:
   - Frontend: HTML5, CSS3, Vanilla JavaScript
   - Backend: Node.js, Express, Mongoose
   - Database: MongoDB

4. **Key Files**:
   - Frontend: index.html, styles.css, script.js
   - Backend: server.js, models/Event.js, routes/events.js

---

## 📚 File Reference

| File | Purpose | Size |
|------|---------|------|
| index.html | Main page structure | 5 KB |
| styles.css | Styling and layout | 15 KB |
| script.js | Frontend logic | 12 KB |
| server.js | Backend server | 2 KB |
| Event.js | Database schema | 1.5 KB |
| events.js | API routes | 4 KB |
| package.json | Dependencies | 0.5 KB |

---

## 🔐 Important Notes

⚠️ **Before Submission**:

- [ ] Code is commented and clean
- [ ] No hardcoded sensitive data
- [ ] .env file has placeholder values
- [ ] node_modules in .gitignore
- [ ] README.md is comprehensive
- [ ] Project synopsis is complete
- [ ] Ready for GitHub push

⚠️ **For Production** (Future):

- [ ] Add user authentication
- [ ] Add input validation (both ends)
- [ ] Add rate limiting
- [ ] Use HTTPS instead of HTTP
- [ ] Add logging and monitoring
- [ ] Add email notifications
- [ ] Use environment-specific configs

---

## 🆘 Need Help?

1. **Check browser console**: F12 → Console tab
2. **Check backend logs**: Terminal where `npm start` runs
3. **Check MongoDB**: `mongosh` → `use event-management` → `db.events.find()`
4. **Read docs**: Check README.md and SETUP.md

---

## 📞 Common Questions

**Q: How do I stop the servers?**
A: Press `Ctrl + C` in the terminal running the server

**Q: Can I change the port?**
A: Yes, edit `.env` file for backend, pass port argument for frontend

**Q: How do I reset the database?**
A: Delete documents: `db.events.deleteMany({})`

**Q: Is my data saved?**
A: Yes, all data is in MongoDB. Persists even after restart.

**Q: Can I add more features?**
A: Yes! See README.md "Future Enhancements" section

---

## 🎉 Success Indicators

✅ Working application when:
- Frontend loads without errors
- Can create events successfully
- Events appear in list immediately
- Can view event details
- Can register for events
- Success messages appear
- Browser console has no errors
- Backend logs show requests

---

**You're all set!** 🚀

Start with: `npm install` → `npm start` (backend) → `python -m http.server 8000` (frontend)

Open browser to: **http://localhost:8000**
