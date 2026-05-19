# Event Management System - Project Structure

## Complete Directory Tree

```
Event System/
│
├── frontend/
│   ├── index.html
│   │   ├── Navigation bar with logo and menu
│   │   ├── Home section with hero content
│   │   ├── Events section with grid layout
│   │   ├── Create Event form section
│   │   ├── Event detail modal
│   │   └── Success message notification
│   │
│   ├── styles.css
│   │   ├── CSS variables for theming
│   │   ├── Responsive grid and flexbox layouts
│   │   ├── Navigation styling
│   │   ├── Form component styles
│   │   ├── Event card designs
│   │   ├── Modal styling
│   │   ├── Animation and transitions
│   │   └── Mobile responsive breakpoints
│   │
│   └── script.js
│       ├── API configuration (API_URL)
│       ├── DOM manipulation functions
│       ├── Event loading and display
│       ├── Event creation handler
│       ├── Event registration logic
│       ├── Event deletion functionality
│       ├── Modal management
│       ├── Section navigation
│       ├── Success message handling
│       └── Error handling and logging
│
├── backend/
│   ├── server.js
│   │   ├── Express app initialization
│   │   ├── MongoDB connection setup
│   │   ├── Middleware configuration (CORS, bodyParser)
│   │   ├── Route registration
│   │   ├── Welcome endpoint
│   │   ├── Error handling middleware
│   │   ├── 404 handler
│   │   └── Server startup
│   │
│   ├── models/
│   │   └── Event.js
│   │       ├── Event schema definition
│   │       ├── Field validations
│   │       ├── Category enum
│   │       ├── Attendees array schema
│   │       ├── Timestamps configuration
│   │       └── Model export
│   │
│   ├── routes/
│   │   └── events.js
│   │       ├── GET /events - List all events
│   │       ├── GET /events/:id - Get single event
│   │       ├── POST /events - Create new event
│   │       ├── POST /events/:id/register - Register for event
│   │       ├── PATCH /events/:id - Update event
│   │       ├── DELETE /events/:id - Delete event
│   │       ├── Error handling per route
│   │       └── Validation logic
│   │
│   ├── package.json
│   │   ├── Project metadata
│   │   ├── Dependencies (express, mongoose, cors, dotenv, body-parser)
│   │   ├── Dev dependencies (nodemon)
│   │   ├── Scripts (start, dev)
│   │   └── Version information
│   │
│   ├── .env
│   │   ├── PORT=5000
│   │   ├── MONGODB_URI=mongodb://localhost:27017/event-management
│   │   └── NODE_ENV=development
│   │
│   └── node_modules/
│       └── (Dependencies installed via npm install)
│
├── README.md
│   ├── Project overview
│   ├── Features description
│   ├── Tech stack details
│   ├── Installation guide
│   ├── API endpoints documentation
│   ├── Event categories
│   ├── Usage guide
│   ├── Data validation rules
│   ├── Error handling
│   ├── Security considerations
│   ├── Performance optimization
│   ├── Future enhancements
│   ├── Troubleshooting section
│   ├── Evaluation criteria
│   ├── Project compliance checklist
│   └── Getting started quick reference
│
├── SETUP.md
│   ├── Prerequisites check
│   ├── Step-by-step installation
│   ├── MongoDB configuration (local and cloud options)
│   ├── Backend setup instructions
│   ├── Frontend setup options (Python, Node.js, VS Code)
│   ├── Access instructions
│   ├── Verification checklist
│   ├── Troubleshooting guide
│   ├── File structure overview
│   ├── Running full application
│   ├── Development mode setup
│   ├── Database seeding guide
│   ├── Performance tips
│   ├── Security notes
│   └── Deployment information
│
├── PROJECT_SYNOPSIS.md
│   ├── 1. Title of Project
│   ├── 2. Introduction (5-6 lines)
│   ├── 3. Problem Statement
│   ├── 4. Objective of the Project
│   ├── 5. Proposed Solution
│   ├── 6. Scope of the Project
│   ├── 7. Technology Used
│   ├── 8. System Architecture (Diagram & Explanation)
│   ├── 9. Expected Outcome
│   ├── 10. Conclusion
│   └── Formatting according to guidelines
│
├── PROJECT_STRUCTURE.md
│   └── (This file - complete directory overview)
│
└── .gitignore
    ├── node_modules/
    ├── .env
    ├── npm debug logs
    ├── IDE configurations
    ├── OS specific files
    └── Build/dist directories
```

## File Descriptions

### Frontend Files

#### index.html
- **Purpose**: Main HTML structure for the entire application
- **Sections**: 
  - Navbar with navigation
  - Home/Hero section
  - Events listing section
  - Event creation form section
  - Event detail modal
  - Success notification
  - Footer
- **Connections**: Links to styles.css and script.js

#### styles.css
- **Purpose**: Complete styling for the application
- **Content**:
  - CSS custom properties (variables) for colors
  - Responsive grid and flexbox layouts
  - Component-specific styles (navbar, forms, cards, modal)
  - Animations and transitions
  - Mobile-first responsive design
  - Accessibility considerations
- **Size**: ~600 lines

#### script.js
- **Purpose**: Frontend logic and API communication
- **Functions**:
  - `loadEvents()` - Fetch all events from API
  - `showSection()` - Navigate between sections
  - `createEventCard()` - Generate event card HTML
  - `viewEventDetail()` - Show event details in modal
  - `setupEventForm()` - Handle form submission
  - `registerEvent()` - Register for an event
  - `deleteEvent()` - Delete an event
  - `showSuccessMessage()` - Display success notifications
- **API Calls**: Communicates with backend at http://localhost:5000/api

### Backend Files

#### server.js
- **Purpose**: Main entry point for the backend server
- **Responsibilities**:
  - Initialize Express application
  - Setup MongoDB connection
  - Configure middleware (CORS, body parser)
  - Register routes
  - Error handling
  - Server startup on port 5000
- **Lines**: ~50

#### models/Event.js
- **Purpose**: Define MongoDB Event schema
- **Schema Fields**:
  - `name` (String, required)
  - `description` (String, required)
  - `date` (Date, required)
  - `time` (String, required)
  - `location` (String, required)
  - `capacity` (Number, required)
  - `category` (String, enum, required)
  - `registrations` (Number, default: 0)
  - `attendees` (Array with nested objects)
  - `timestamps` (createdAt, updatedAt)
- **Validations**: Field requirements and constraints

#### routes/events.js
- **Purpose**: Define all REST API endpoints
- **Endpoints**:
  1. `GET /` - Get all events
  2. `GET /:id` - Get single event
  3. `POST /` - Create new event
  4. `POST /:id/register` - Register for event
  5. `PATCH /:id` - Update event
  6. `DELETE /:id` - Delete event
- **Error Handling**: Comprehensive error responses
- **Validation**: Input and business logic validation

#### package.json
- **Purpose**: Define project metadata and dependencies
- **Key Dependencies**:
  - `express` (4.18.2) - Web framework
  - `mongoose` (7.0.0) - MongoDB ODM
  - `cors` (2.8.5) - Cross-origin requests
  - `dotenv` (16.0.3) - Environment variables
  - `body-parser` (1.20.2) - Request body parsing
- **Dev Dependencies**:
  - `nodemon` (2.0.20) - Auto-reload during development

#### .env
- **Purpose**: Environment configuration
- **Variables**:
  - `PORT` - Server port (default: 5000)
  - `MONGODB_URI` - Database connection string
  - `NODE_ENV` - Environment mode

### Documentation Files

#### README.md
- **Purpose**: Comprehensive project documentation
- **Sections**: 15+ sections covering all aspects
- **Length**: ~500 lines
- **Audience**: Developers and users

#### SETUP.md
- **Purpose**: Detailed installation and setup guide
- **Sections**: 20+ sections with step-by-step instructions
- **Length**: ~400 lines
- **Audience**: First-time users

#### PROJECT_SYNOPSIS.md
- **Purpose**: Academic project report/synopsis
- **Sections**: 10 sections per project guidelines
- **Format**: Follows specified formatting rules
- **Length**: ~300 lines
- **Audience**: Evaluators and reviewers

#### PROJECT_STRUCTURE.md
- **Purpose**: This file - explaining the complete structure
- **Content**: Directory tree and file descriptions

#### .gitignore
- **Purpose**: Specify files to exclude from git
- **Contents**: Dependencies, environment files, IDE configs, build files

## Technology Stack Breakdown

### Frontend Stack
```
HTML5
  ├── Semantic markup
  ├── Form elements
  └── Accessibility features

CSS3
  ├── Flexbox layout
  ├── CSS Grid
  ├── CSS Variables
  ├── Media queries
  └── Animations/Transitions

JavaScript (ES6+)
  ├── Fetch API
  ├── DOM manipulation
  ├── Event handling
  ├── Error handling
  └── Async/await
```

### Backend Stack
```
Node.js
  └── Runtime environment

Express.js
  ├── Server
  ├── Routing
  ├── Middleware
  └── Error handling

Mongoose
  ├── Schema definition
  ├── Validation
  ├── Query building
  └── Data modeling

MongoDB
  ├── Document storage
  ├── Collections
  ├── Queries
  └── Indexes
```

## Data Flow Architecture

### Event Creation Flow
```
1. User Input (Frontend)
     ↓
2. Form Validation (JavaScript)
     ↓
3. HTTP POST Request (Fetch API)
     ↓
4. Express Middleware Processing
     ↓
5. Route Handler (events.js)
     ↓
6. Mongoose Schema Validation
     ↓
7. MongoDB Insert Operation
     ↓
8. Success Response
     ↓
9. Frontend UI Update
     ↓
10. Success Message Display
```

### Event Retrieval Flow
```
1. Page Load / Navigation (Frontend)
     ↓
2. HTTP GET Request (Fetch API)
     ↓
3. Express Route Handler
     ↓
4. MongoDB Query
     ↓
5. Data Sorting (by date)
     ↓
6. JSON Response
     ↓
7. Frontend DOM Manipulation
     ↓
8. Event Cards Rendering
```

## API Endpoints Reference

```
Base URL: http://localhost:5000/api

GET    /events              - List all events
GET    /events/:id          - Get single event details
POST   /events              - Create new event
PATCH  /events/:id          - Update event details
DELETE /events/:id          - Delete event
POST   /events/:id/register - Register for event
```

## Dependencies Overview

### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | 4.18.2 | Web framework for Node.js |
| mongoose | 7.0.0 | MongoDB object modeling |
| cors | 2.8.5 | Enable cross-origin requests |
| dotenv | 16.0.3 | Load environment variables |
| body-parser | 1.20.2 | Parse request bodies |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| nodemon | 2.0.20 | Auto-restart on file changes |

## Folder Structure Best Practices

The project follows these conventions:

1. **Separation of Concerns**: Frontend and backend are separate folders
2. **Modular Structure**: Routes in separate files
3. **Model Organization**: Database schemas in dedicated models folder
4. **Environment Configuration**: .env file for sensitive data
5. **Documentation**: Multiple doc files for different purposes
6. **Version Control**: .gitignore properly configured

## Scalability Considerations

The current structure allows for easy expansion:

1. **Adding Routes**: Create new route files in `backend/routes/`
2. **Adding Models**: Create new model files in `backend/models/`
3. **Frontend Pages**: Add new sections to HTML
4. **Styling**: Organized CSS with variables for easy theming
5. **Middleware**: Can add authentication, logging middleware easily

## File Size Estimates

```
frontend/
  ├── index.html ........... ~5 KB
  ├── styles.css ........... ~15 KB
  └── script.js ............ ~12 KB

backend/
  ├── server.js ............ ~2 KB
  ├── models/Event.js ...... ~1.5 KB
  ├── routes/events.js ..... ~4 KB
  ├── package.json ......... ~0.5 KB
  └── .env ................. ~0.1 KB

docs/
  ├── README.md ............ ~20 KB
  ├── SETUP.md ............. ~15 KB
  └── PROJECT_SYNOPSIS.md .. ~12 KB

Total (excluding node_modules): ~87 KB
```

## Git Repository Structure

When pushed to GitHub, the structure remains the same with node_modules excluded via .gitignore:

```
event-management-system/
├── frontend/
├── backend/
├── README.md
├── SETUP.md
├── PROJECT_SYNOPSIS.md
├── PROJECT_STRUCTURE.md
├── .gitignore
└── LICENSE (optional)
```

---

This structure ensures:
✅ Clean organization
✅ Easy maintenance
✅ Scalability
✅ Professional appearance
✅ Clear documentation
✅ Easy onboarding for new developers
