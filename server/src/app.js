const express = require('express');
const cors = require('cors');
const path = require('path');

const booksController = require('./controllers/booksController');
const authorsController = require('./controllers/authorsController');
const publishersController = require('./controllers/publishersController');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/books', booksController);
app.use('/api/authors', authorsController);
app.use('/api/publishers', publishersController);

// Serve React build (client/dist) in production
const CLIENT_DIST = path.resolve(__dirname, '../../client/dist');
app.use(express.static(CLIENT_DIST));

// SPA fallback: send index.html for any non-API GET route (Express 5 compatible)
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(CLIENT_DIST, 'index.html'));
});

module.exports = app;
