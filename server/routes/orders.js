const express = require('express');
const db = require('../config/db');
const { authRequired, adminOnly } = require('../middleware/auth');

const router = express.Router();

const STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

// Packaging options: yahan price badal sakte ho
const PACKAGING = {
  bag: { key: 'bag', label: 'Normal bag', price: 49 },
  gift_box: { key: 'gift_box', label: 'Gift box', price: 299 },
};

async function withItems(orders) {
  if (!orders.length) return orders;
  const ids = orders.map((o) => o.id);
  const [items] = await db.query('SELECT * FROM order_items WHERE order_id IN (?)', [ids]);
  return orders.map((o) => ({ ...o, items: items.filter((i) => i.order_id === o.id) }));
}

// GET /api/orders/packaging  (checkout page options)
router.get('/packaging', (req, res) => {
  res.json(Object.values(PACKAGING));
});

// POST /api/orders
router.post('/', authRequired, async (req, res, next) => {
  const body = req.body || {};

  const items = body.items || body.cart || body.products;
  const customerName = String(body.name || body.fullName || body.customerName || body.customer_name || '').trim();
  const phone = String(body.phone || body.mobile || body.mobileNo || '').replace(/\D/g, '');
  const pincode = String(body.pincode || body.pinCode || body.pin || '').trim();
  const address = String(
    body.shippingAddress || body.shipping_address || body.address || body.deliveryAddress || ''
  ).trim();
  const packaging = PACKAGING[body.packaging] || PACKAGING.bag;

  if (!Array.isArray(items) || !items.length) {
    return res.status(400).json({ message: 'Your cart is empty' });
  }
  if (!customerName) return res.status(400).json({ message: 'Name is required' });
  if (!/^[6-9]\d{9}$/.test(phone.slice(-10)) || phone.length < 10) {
    return res.status(400).json({ message: 'Enter a valid 10 digit mobile number' });
  }
  if (!/^\d{6}$/.test(pincode)) {
    return res.status(400).json({ message: 'Enter a valid 6 digit PIN code' });
  }
  if (!address) return res.status(400).json({ message: 'Address is required' });

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    let itemsTotal = 0;
    const lines = [];

    for (const item of items) {
      const productId = item.productId || item.product_id || item.id || (item.product && item.product.id);
      const qty = parseInt(item.quantity ?? item.qty ?? 1, 10);
      if (!productId || !(qty > 0)) {
        throw Object.assign(new Error('Invalid cart item'), { status: 400 });
      }

      const [rows] = await conn.query('SELECT * FROM products WHERE id = ? FOR UPDATE', [productId]);
      const product = rows[0];
      if (!product) {
        throw Object.assign(new Error('A product in your cart no longer exists'), { status: 404 });
      }
      if (product.stock < qty) {
        throw Object.assign(new Error(`Only ${product.stock} left of ${product.name}`), { status: 400 });
      }

      itemsTotal += Number(product.price) * qty;
      lines.push({ product, qty });
    }

    const total = itemsTotal + packaging.price;

    const [orderResult] = await conn.query(
      `INSERT INTO orders
         (user_id, customer_name, phone, total, shipping_address, pincode, packaging, packaging_price)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, customerName, phone.slice(-10), total, address, pincode, packaging.key, packaging.price]
    );

    for (const { product, qty } of lines) {
      await conn.query(
        'INSERT INTO order_items (order_id, product_id, name, price, quantity) VALUES (?, ?, ?, ?, ?)',
        [orderResult.insertId, product.id, product.name, product.price, qty]
      );
      await conn.query('UPDATE products SET stock = stock - ? WHERE id = ?', [qty, product.id]);
    }

    await conn.commit();
    res.status(201).json({
      id: orderResult.insertId,
      itemsTotal,
      packaging: packaging.label,
      packagingPrice: packaging.price,
      total,
      status: 'pending',
      message: 'Order placed',
    });
  } catch (err) {
    await conn.rollback();
    if (err.status) return res.status(err.status).json({ message: err.message });
    next(err);
  } finally {
    conn.release();
  }
});

// GET /api/orders  (my orders)
router.get('/', authRequired, async (req, res, next) => {
  try {
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC, id DESC',
      [req.user.id]
    );
    res.json(await withItems(orders));
  } catch (err) { next(err); }
});

// GET /api/orders/all  (admin)
router.get('/all', authRequired, adminOnly, async (req, res, next) => {
  try {
    const [orders] = await db.query(
      `SELECT o.*, u.name AS account_name, u.email AS customer_email
       FROM orders o JOIN users u ON u.id = o.user_id
       ORDER BY o.created_at DESC, o.id DESC`
    );
    res.json(await withItems(orders));
  } catch (err) { next(err); }
});

// PUT /api/orders/:id/status  (admin)
router.put('/:id/status', authRequired, adminOnly, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${STATUSES.join(', ')}` });
    }
    const [result] = await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Order not found' });
    res.json({ id: Number(req.params.id), status });
  } catch (err) { next(err); }
});

// GET /api/orders/:id  (owner or admin)
router.get('/:id', authRequired, async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
    const order = rows[0];
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not your order' });
    }
    res.json((await withItems([order]))[0]);
  } catch (err) { next(err); }
});

module.exports = router;