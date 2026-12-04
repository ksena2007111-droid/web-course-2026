const express = require('express');
const db = require('../db');
const router = express.Router();

// GET /categories
router.get('/', (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM categories ORDER BY id').all());
  } catch (e) {
    res.status(500).json({ error: 'Не удалось получить категории: ' + e.message });
  }
});

// POST /categories
router.post('/', (req, res) => {
  try {
    const { name, type } = req.body;
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'name обязателен' });
    }
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: "type должен быть 'income' или 'expense'" });
    }
    const info = db
      .prepare('INSERT INTO categories (name, type) VALUES (?, ?)')
      .run(name.trim(), type);
    res.status(201).json({ id: info.lastInsertRowid, name: name.trim(), type });
  } catch (e) {
    res.status(500).json({ error: 'Не удалось создать категорию: ' + e.message });
  }
});

module.exports = router;
