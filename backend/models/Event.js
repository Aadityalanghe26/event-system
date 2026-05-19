const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        date: {
            type: Date,
            required: true
        },
        time: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        capacity: {
            type: Number,
            required: true,
            min: 1
        },
        category: {
            type: String,
            enum: ['Conference', 'Workshop', 'Seminar', 'Party', 'Sports', 'Music', 'Other'],
            required: true
        },
        registrations: {
            type: Number,
            default: 0,
            min: 0
        },
        attendees: [
            {
                name: String,
                email: String,
                registeredAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Event', eventSchema);
