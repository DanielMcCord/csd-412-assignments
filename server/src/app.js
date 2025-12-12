const express = require('express');
const cors = require('cors');

const booksController = require('./controllers/booksController');
const authorsController = require('./controllers/authorsController');
const publishersController = require('./controllers/publishersController');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

app.use('/api/books', booksController);
app.use('/api/authors', authorsController);
app.use('/api/publishers', publishersController);

module.exports = app;
