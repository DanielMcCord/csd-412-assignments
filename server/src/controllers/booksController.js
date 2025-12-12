const express = require('express');
const router = express.Router();
const Books = require('../models/books');

// List all books
router.get('/', (req, res) => {
  res.json(Books.listAll());
});

// Display one book
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = Books.getById(id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

// Create a new book
router.post('/', (req, res) => {
  const { title, authorId, publisherId } = req.body || {};
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (typeof authorId !== 'number' || typeof publisherId !== 'number') {
    return res.status(400).json({ error: 'authorId and publisherId must be numbers' });
  }
  const created = Books.create({ title: title.trim(), authorId, publisherId });
  res.status(201).json(created);
});

module.exports = router;
