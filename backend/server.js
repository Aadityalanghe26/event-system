const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/events', require('./routes/events'));

// Welcome route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Event Management System API',
        version: '1.0.0',
        endpoints: {
            'GET /api/events': 'Get all events',
            'GET /api/events/:id': 'Get single event',
            'POST /api/events': 'Create new event',
            'POST /api/events/:id/register': 'Register for event',
            'PATCH /api/events/:id': 'Update event',
            'DELETE /api/events/:id': 'Delete event'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
