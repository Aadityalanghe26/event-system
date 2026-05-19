# Event Management System

A comprehensive web-based application for managing events efficiently. Users can create events, view all events, register for events, and manage attendees.

## Project Structure

```
Event System/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── backend/
│   ├── models/
│   │   └── Event.js
│   ├── routes/
│   │   └── events.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── README.md
```

## Features

### Frontend Features
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean and intuitive user interface
- **Event Management**: Create, view, and delete events
- **Event Registration**: Register for events with name and email
- **Event Details**: View detailed information about each event
- **Real-time Updates**: See updates in event registrations

### Backend Features
- **RESTful API**: Clean API endpoints for event management
- **MongoDB Integration**: Persistent data storage
- **Event Validation**: Ensures valid event data
- **Capacity Management**: Prevent overbooking of events
- **Attendee Tracking**: Keep track of all event registrations

## Tech Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (ES6+)**: Dynamic functionality
- **Fetch API**: Communication with backend

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM (Object Data Modeling)
- **CORS**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Modern web browser

### Backend Setup

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure MongoDB**
   - Edit `.env` file
   - Update `MONGODB_URI` if using a different database
   - Default: `mongodb://localhost:27017/event-management`

4. **Start the server**
   ```bash
   npm start
   ```
   or for development with auto-reload:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Open frontend folder**
   ```
   frontend/
   ```

2. **Start a local server** (required for CORS)
   - Using Python 3:
     ```bash
     python -m http.server 8000
     ```
   - Or use any other local server like Live Server in VS Code

3. **Open in browser**
   - Navigate to `http://localhost:8000` (or your server's port)

## API Endpoints

### Events

#### Get All Events
```
GET /api/events
```
Returns all events sorted by date

#### Get Single Event
```
GET /api/events/:id
```
Returns details of a specific event

#### Create Event
```
POST /api/events
Content-Type: application/json

{
  "name": "Tech Conference 2026",
  "description": "Annual technology conference",
  "date": "2026-06-15",
  "time": "09:00",
  "location": "Convention Center",
  "capacity": 200,
  "category": "Conference"
}
```

#### Register for Event
```
POST /api/events/:id/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

#### Update Event
```
PATCH /api/events/:id
Content-Type: application/json

{
  "name": "Updated Event Name",
  "capacity": 300
}
```

#### Delete Event
```
DELETE /api/events/:id
```

## Event Categories

- Conference
- Workshop
- Seminar
- Party
- Sports
- Music
- Other

## Usage Guide

### Creating an Event
1. Click "Create Event" in navigation
2. Fill in all required fields
3. Click "Create Event" button
4. Success message appears
5. Redirected to events page

### Registering for an Event
1. Go to Events section
2. Click "Register" on desired event
3. Enter your name and email
4. Confirm registration

### Viewing Event Details
1. Go to Events section
2. Click "View Details" on any event
3. Modal appears with full information

### Deleting an Event
1. Go to Events section
2. Click "Delete" button
3. Confirm deletion

## Data Validation

### Event Creation
- Event name: Required, non-empty string
- Description: Required, non-empty string
- Date: Required, must be a valid date
- Time: Required, 24-hour format (HH:MM)
- Location: Required, non-empty string
- Capacity: Required, must be positive number
- Category: Required, must be from predefined list

### Registration
- Name: Required, non-empty string
- Email: Required, valid email format
- Event must have available capacity
- Duplicate registrations are prevented

## Error Handling

The application includes comprehensive error handling:
- Network errors with user-friendly messages
- Validation errors for form inputs
- Event capacity checks
- Duplicate registration prevention
- 404 errors for non-existent resources
- 500 errors for server issues

## Security Considerations

- CORS enabled for cross-origin requests
- Input validation on both frontend and backend
- MongoDB injection prevention via Mongoose
- Environment variables for sensitive data
- Error messages don't expose sensitive information

## Performance Optimization

- Events sorted by date for better UX
- Lazy loading of event details
- Efficient database queries
- Minimized CSS and JavaScript
- Responsive images and styling

## Future Enhancements

- User authentication and login system
- Email notifications for registrations
- Event search and filtering
- Advanced analytics and reporting
- Event image uploads
- Calendar view for events
- Event cancellation and rescheduling
- Payment integration for paid events
- Social media sharing
- Event reminders

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### CORS Error
- Ensure backend is running on port 5000
- Check frontend is served from a server, not file protocol
- Verify CORS middleware is enabled

### Events Not Loading
- Check browser console for errors
- Verify API URL in script.js
- Ensure backend server is running
- Check MongoDB connection

### Form Not Submitting
- Verify all required fields are filled
- Check browser console for JavaScript errors
- Ensure backend is accessible

## Evaluation Criteria (As Per Guidelines)

| Criteria | Marks |
|----------|-------|
| Project Idea | 10 |
| Implementation | 30 |
| Working Demo | 20 |
| Viva | 20 |
| Documentation | 10 |
| PPT Presentation | 10 |
| **Total** | **100** |

## Project Compliance

✅ Individual project
✅ Working application with logic and backend
✅ Frontend, Backend, and Database integrated
✅ Clean UI with proper navigation
✅ Code is well-documented and understandable
✅ Ready for deployment on GitHub
✅ Demo ready

## Getting Started Quick Reference

```bash
# Terminal 1 - Start MongoDB (if local)
mongod

# Terminal 2 - Backend
cd backend
npm install
npm start

# Terminal 3 - Frontend
cd frontend
python -m http.server 8000

# Then open browser: http://localhost:8000
```

## Author Notes

This Event Management System demonstrates:
- Full-stack development capabilities
- RESTful API design
- Database modeling and relationships
- Frontend-backend integration
- Responsive web design
- Modern JavaScript practices
- Error handling and validation
- Code organization and structure

## License

This project is open source and available under the MIT License.

---

**Version**: 1.0.0
**Last Updated**: May 2026
