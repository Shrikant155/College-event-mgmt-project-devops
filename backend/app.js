// backend/app.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Use a simple JSON file as database
const DB_FILE = path.join(__dirname, 'events.json');

// Helper functions
function readEvents() {
    if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeEvents(events) {
    fs.writeFileSync(DB_FILE, JSON.stringify(events, null, 2));
}

// Routes
app.get('/events', (req, res) => {
    const events = readEvents();
    res.json(events);
});

app.post('/events', (req, res) => {
    const { title, date, venue, description } = req.body;
    if (!title || !date || !venue) {
        return res.status(400).json({ message: 'Title, date, and venue are required' });
    }
    const events = readEvents();
    const newEvent = {
        id: Date.now(),
        title,
        date,
        venue,
        description: description || ''
    };
    events.push(newEvent);
    writeEvents(events);
    res.status(201).json(newEvent);
});

app.delete('/events/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let events = readEvents();
    const filtered = events.filter(event => event.id !== id);
    if (filtered.length === events.length) {
        return res.status(404).json({ message: 'Event not found' });
    }
    writeEvents(filtered);
    res.json({ message: 'Event deleted successfully' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
