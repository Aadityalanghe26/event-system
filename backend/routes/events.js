const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// Get all events
router.get('/', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single event by ID
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new event
router.post('/', async (req, res) => {
    const event = new Event({
        name: req.body.name,
        description: req.body.description,
        date: new Date(req.body.date),
        time: req.body.time,
        location: req.body.location,
        capacity: req.body.capacity,
        category: req.body.category,
        registrations: 0,
        attendees: []
    });

    try {
        const newEvent = await event.save();
        res.status(201).json(newEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Register for event
router.post('/:id/register', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.registrations >= event.capacity) {
            return res.status(400).json({ message: 'Event is full' });
        }

        // Check if attendee already registered
        const alreadyRegistered = event.attendees.some(
            attendee => attendee.email === req.body.email
        );

        if (alreadyRegistered) {
            return res.status(400).json({ message: 'Already registered for this event' });
        }

        event.attendees.push({
            name: req.body.name,
            email: req.body.email
        });

        event.registrations += 1;
        const updatedEvent = await event.save();

        res.json(updatedEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update event
router.patch('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (req.body.name) event.name = req.body.name;
        if (req.body.description) event.description = req.body.description;
        if (req.body.date) event.date = new Date(req.body.date);
        if (req.body.time) event.time = req.body.time;
        if (req.body.location) event.location = req.body.location;
        if (req.body.capacity) event.capacity = req.body.capacity;
        if (req.body.category) event.category = req.body.category;

        const updatedEvent = await event.save();
        res.json(updatedEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete event
router.delete('/:id', async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json({ message: 'Event deleted successfully', event });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
