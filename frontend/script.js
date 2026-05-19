// API Base URL
const API_URL = 'http://localhost:5000/api';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadEvents();
    setupEventForm();
});

// Show/Hide Sections
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Add active class to clicked nav link
    event.target.classList.add('active');

    // Reload events when showing events section
    if (sectionId === 'events') {
        loadEvents();
    }

    // Reset form when showing create section
    if (sectionId === 'create') {
        document.getElementById('eventForm').reset();
    }
}

// Load Events from API
async function loadEvents() {
    try {
        const response = await fetch(`${API_URL}/events`);
        const events = await response.json();

        const container = document.getElementById('eventsContainer');
        container.innerHTML = '';

        if (events.length === 0) {
            container.innerHTML = '<p class="loading">No events found. Create one to get started!</p>';
            return;
        }

        events.forEach(event => {
            container.appendChild(createEventCard(event));
        });
    } catch (error) {
        console.error('Error loading events:', error);
        document.getElementById('eventsContainer').innerHTML =
            '<p class="loading">Error loading events. Please try again later.</p>';
    }
}

// Create Event Card
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';

    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    card.innerHTML = `
        <div class="event-header">
            <span class="event-category">${event.category}</span>
            <h3 class="event-title">${event.name}</h3>
        </div>
        <div class="event-body">
            <div class="event-info">
                <div class="event-info-item">
                    📅 ${formattedDate}
                </div>
                <div class="event-info-item">
                    🕐 ${event.time}
                </div>
            </div>
            <div class="event-info">
                <div class="event-info-item">
                    📍 ${event.location}
                </div>
            </div>
            <p class="event-description">${event.description.substring(0, 100)}...</p>
            <div class="event-capacity">
                👥 Capacity: ${event.registrations || 0}/${event.capacity}
            </div>
            <div class="event-actions">
                <button class="btn btn-primary" onclick="viewEventDetail('${event._id}')">View Details</button>
                <button class="btn btn-secondary" onclick="registerEvent('${event._id}')">Register</button>
                <button class="btn btn-danger" onclick="deleteEvent('${event._id}')">Delete</button>
            </div>
        </div>
    `;

    return card;
}

// View Event Details
async function viewEventDetail(eventId) {
    try {
        const response = await fetch(`${API_URL}/events/${eventId}`);
        const event = await response.json();

        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <h2>${event.name}</h2>
            <div class="modal-detail">
                <div class="modal-detail-label">Category</div>
                <div class="modal-detail-value">${event.category}</div>
            </div>
            <div class="modal-detail">
                <div class="modal-detail-label">Description</div>
                <div class="modal-detail-value">${event.description}</div>
            </div>
            <div class="modal-detail">
                <div class="modal-detail-label">Date</div>
                <div class="modal-detail-value">${formattedDate}</div>
            </div>
            <div class="modal-detail">
                <div class="modal-detail-label">Time</div>
                <div class="modal-detail-value">${event.time}</div>
            </div>
            <div class="modal-detail">
                <div class="modal-detail-label">Location</div>
                <div class="modal-detail-value">${event.location}</div>
            </div>
            <div class="modal-detail">
                <div class="modal-detail-label">Capacity</div>
                <div class="modal-detail-value">${event.registrations || 0}/${event.capacity} Registered</div>
            </div>
            <div class="modal-detail">
                <div class="modal-detail-label">Created On</div>
                <div class="modal-detail-value">${new Date(event.createdAt).toLocaleString()}</div>
            </div>
        `;

        document.getElementById('eventModal').classList.add('active');
    } catch (error) {
        console.error('Error loading event details:', error);
        alert('Error loading event details');
    }
}

// Close Modal
function closeModal() {
    document.getElementById('eventModal').classList.remove('active');
}

// Setup Event Form
function setupEventForm() {
    document.getElementById('eventForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const eventData = {
            name: document.getElementById('eventName').value,
            description: document.getElementById('eventDescription').value,
            date: document.getElementById('eventDate').value,
            time: document.getElementById('eventTime').value,
            location: document.getElementById('eventLocation').value,
            capacity: parseInt(document.getElementById('eventCapacity').value),
            category: document.getElementById('eventCategory').value
        };

        try {
            const response = await fetch(`${API_URL}/events`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(eventData)
            });

            if (!response.ok) {
                throw new Error('Failed to create event');
            }

            const newEvent = await response.json();

            // Show success message
            showSuccessMessage('Event created successfully!');

            // Reset form
            document.getElementById('eventForm').reset();

            // Refresh events list
            loadEvents();

            // Switch to events section
            setTimeout(() => {
                showSection('events');
            }, 500);

        } catch (error) {
            console.error('Error creating event:', error);
            alert('Error creating event. Please try again.');
        }
    });
}

// Register for Event
async function registerEvent(eventId) {
    const name = prompt('Enter your name:');
    const email = prompt('Enter your email:');

    if (!name || !email) {
        alert('Please provide both name and email');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/events/${eventId}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email })
        });

        if (!response.ok) {
            throw new Error('Failed to register');
        }

        showSuccessMessage('Registered successfully!');
        loadEvents();
        closeModal();
    } catch (error) {
        console.error('Error registering:', error);
        alert('Error registering for event. The event might be full.');
    }
}

// Delete Event
async function deleteEvent(eventId) {
    if (!confirm('Are you sure you want to delete this event?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/events/${eventId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete event');
        }

        showSuccessMessage('Event deleted successfully!');
        loadEvents();
    } catch (error) {
        console.error('Error deleting event:', error);
        alert('Error deleting event');
    }
}

// Show Success Message
function showSuccessMessage(message) {
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');

    successText.textContent = message;
    successMessage.classList.add('active');

    setTimeout(() => {
        successMessage.classList.remove('active');
    }, 3000);
}

// Close Success Message
function closeSuccessMessage() {
    document.getElementById('successMessage').classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('eventModal');
    if (event.target === modal) {
        closeModal();
    }
});
