const express = require('express');
const db = require('../db');
const router = express.Router();

const BASE_SELECT = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id
`;

// Серверная валидация тела запроса. Возвращает текст ошибки или null
function validate(body) {
  const { amount, category_id, date } = body;
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
    return 'amount должен быть числом больше 0';
  }
  const cat = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
  if (!cat) return 'Категории с таким category_id не существует';
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return 'date должна быть в формате YYYY-MM-DD';
  }
  return null;
}

// GET /transactions?category_id=&type=&from=&to=  — фильтрация в SQL (WHERE)
router.get('/', (req, res) => {
  try {
    const { category_id, type, from, to } = req.query;
    const where = [];
    const params = [];

    if (category_id) { where.push('t.category_id = ?'); params.push(category_id); }
    if (type)        { where.push('c.type = ?');        params.push(type); }
    if (from)        { where.push('t.date >= ?');       params.push(from); }
    if (to)          { where.push('t.date <= ?');       params.push(to); }

    const sql =
      BASE_SELECT +
      (where.length ? ' WHERE ' + where.join(' AND ') : '') +
      ' ORDER BY t.date DESC, t.id DESC';

    res.json(db.prepare(sql).all(...params));
  } catch (e) {
    res.status(500).json({ error: 'Не удалось получить операции: ' + e.message });
  }
});

// POST /transactions
router.post('/', (req, res) => {
  try {
    const err = validate(req.body);
    if (err) return res.status(400).json({ error: err });

    const { amount, category_id, date, comment } = req.body;
    const info = db
      .prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(amount, category_id, date, comment || null);

    const created = db.prepare(BASE_SELECT + ' WHERE t.id = ?').get(info.lastInsertRowid);
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: 'Не удалось создать операцию: ' + e.message });
  }
});

// PUT /transactions/:id
router.put('/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const exists = db.prepare('SELECT id FROM transactions WHERE id = ?').get(id);
    if (!exists) return res.status(404).json({ error: 'Операция не найдена' });

    const err = validate(req.body);
    if (err) return res.status(400).json({ error: err });

    const { amount, category_id, date, comment } = req.body;
    db.prepare(
      'UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?'
    ).run(amount, category_id, date, comment || null, id);

    res.json(db.prepare(BASE_SELECT + ' WHERE t.id = ?').get(id));
  } catch (e) {
    res.status(500).json({ error: 'Не удалось обновить операцию: ' + e.message });
  }
});

// DELETE /transactions/:id
router.delete('/:id', (req, res) => {
  try {
    const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(Number(req.params.id));
    if (info.changes === 0) return res.status(404).json({ error: 'Операция не найдена' });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Не удалось удалить операцию: ' + e.message });
  }
});

module.exports = router;
