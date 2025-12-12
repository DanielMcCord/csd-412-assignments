const express = require('express');
const router = express.Router();
const Publishers = require('../models/publishers');

// List all publishers
router.get('/', (req, res) => {
  res.json(Publishers.listAll());
});

// Display one publisher
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const publisher = Publishers.getById(id);
  if (!publisher) return res.status(404).json({ error: 'Publisher not found' });
  res.json(publisher);
});

// Create a new publisher
router.post('/', (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }
  const created = Publishers.create({ name: name.trim() });
  res.status(201).json(created);
});

module.exports = router;
