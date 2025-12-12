const express = require('express');
const router = express.Router();
const { Publisher, ready } = require('../db/sequelize');

// List all publishers
router.get('/', async (req, res) => {
  try {
    await ready;
    const publishers = await Publisher.findAll({ order: [['id', 'ASC']] });
    res.json(publishers);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Display one publisher
router.get('/:id', async (req, res) => {
  try {
    await ready;
    const id = parseInt(req.params.id, 10);
    const publisher = await Publisher.findByPk(id);
    if (!publisher) return res.status(404).json({ error: 'Publisher not found' });
    res.json(publisher);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create a new publisher
router.post('/', async (req, res) => {
  try {
    await ready;
    const { name } = req.body || {};
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ error: 'Name is required' });
    }
    const created = await Publisher.create({ name: name.trim() });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
