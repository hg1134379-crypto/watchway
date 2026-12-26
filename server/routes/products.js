const express = require('express');
const db = require('../config/db');
const { authRequired, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/products?search=&category=&sort=&limit=
router.get('/', async (req, res, next) => {
  try {
    const { search, category, sort } = req.query;
    const where = [];
    const params = [];

    if (search) {
      where.push('(name LIKE ? OR brand LIKE ? OR description LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (category) {
      where.push('category = ?');
      params.push(category);
    }

    const orderBy = {
      price_asc: 'price ASC',
      price_desc: 'price DESC',
      newest: 'created_at DESC, id DESC',
    }[sort] || 'created_at DESC, id DESC';

    let sql = 'SELECT * FROM products';
    if (where.length) sql += ' WHERE ' + where.join(' AND ');
    sql += ` ORDER BY ${orderBy}`;

    const limit = parseInt(req.query.limit, 10);
    if (limit > 0) {
      sql += ' LIMIT ?';
      params.push(limit);
    }

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) { next(err); }
});

// GET /api/products/:id
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Product not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// POST /api/products (admin)
router.post('/', authRequired, adminOnly, async (req, res, next) => {
  try {
    const { name, brand, category, description, price, image, stock } = req.body;
    if (!name || price === undefined || price === '') {
      return res.status(400).json({ message: 'Name and price are required' });
    }
    const [result] = await db.query(
      `INSERT INTO products (name, brand, category, description, price, image, stock)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, brand || 'Watchway', category || 'Automatic', description || '', price, image || '', stock || 0]
    );
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

// PUT /api/products/:id (admin)
router.put('/:id', authRequired, adminOnly, async (req, res, next) => {
  try {
    const { name, brand, category, description, price, image, stock } = req.body;
    const [result] = await db.query(
      `UPDATE products SET name = ?, brand = ?, category = ?, description = ?,
       price = ?, image = ?, stock = ? WHERE id = ?`,
      [name, brand, category, description, price, image, stock, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// DELETE /api/products/:id (admin)
router.delete('/:id', authRequired, adminOnly, async (req, res, next) => {
  try {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
