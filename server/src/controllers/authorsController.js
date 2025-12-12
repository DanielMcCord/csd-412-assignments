const express = require('express');
const router = express.Router();
const Authors = require('../models/authors');

// List all authors
router.get('/', (req, res) => {
  res.json(Authors.listAll());
});

// Display one author
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const author = Authors.getById(id);
  if (!author) return res.status(404).json({ error: 'Author not found' });
  res.json(author);
});

// Create a new author
router.post('/', (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }
  const created = Authors.create({ name: name.trim() });
  res.status(201).json(created);
});

module.exports = router;
