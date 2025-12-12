const express = require('express');
const router = express.Router();
const { Author, ready } = require('../db/sequelize');

// List all authors
router.get('/', async (req, res) => {
  try {
    await ready;
    const authors = await Author.findAll({ order: [['id', 'ASC']] });
    res.json(authors);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Display one author
router.get('/:id', async (req, res) => {
  try {
    await ready;
    const id = parseInt(req.params.id, 10);
    const author = await Author.findByPk(id);
    if (!author) return res.status(404).json({ error: 'Author not found' });
    res.json(author);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create a new author
router.post('/', async (req, res) => {
  try {
    await ready;
    const { name } = req.body || {};
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ error: 'Name is required' });
    }
    const created = await Author.create({ name: name.trim() });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
