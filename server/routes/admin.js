const express = require('express');
const db = require('../config/db');
const { authRequired, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/admin/stats
router.get('/stats', authRequired, adminOnly, async (req, res, next) => {
  try {
    const [[users]] = await db.query("SELECT COUNT(*) AS n FROM users WHERE role = 'customer'");
    const [[products]] = await db.query('SELECT COUNT(*) AS n FROM products');
    const [[orders]] = await db.query('SELECT COUNT(*) AS n FROM orders');
    const [[revenue]] = await db.query(
      "SELECT COALESCE(SUM(total), 0) AS total FROM orders WHERE status <> 'cancelled'"
    );
    const [lowStock] = await db.query(
      'SELECT id, name, stock FROM products WHERE stock <= 3 ORDER BY stock ASC LIMIT 5'
    );

    res.json({
      users: users.n,
      products: products.n,
      orders: orders.n,
      revenue: Number(revenue.total),
      lowStock,
    });
  } catch (err) { next(err); }
});

module.exports = router;
