const express = require('express');
const router = express.Router();
const { Book, ready } = require('../db/sequelize');

// List all books
router.get('/', async (req, res) => {
  try {
    await ready;
    const books = await Book.findAll({ order: [['id', 'ASC']] });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Display one book
router.get('/:id', async (req, res) => {
  try {
    await ready;
    const id = parseInt(req.params.id, 10);
    const book = await Book.findByPk(id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create a new book
router.post('/', async (req, res) => {
  try {
    await ready;
    const { title, authorId, publisherId } = req.body || {};
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }
    if (typeof authorId !== 'number' || typeof publisherId !== 'number') {
      return res.status(400).json({ error: 'authorId and publisherId must be numbers' });
    }
    const created = await Book.create({ title: title.trim(), authorId, publisherId });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
