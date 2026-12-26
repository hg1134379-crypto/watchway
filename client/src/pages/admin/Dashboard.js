import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { inr } from '../../api/axios';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/admin/orders').then((r) => setOrders(r.data)).catch(() => {});
    api.get('/products').then((r) => setProducts(r.data.products || r.data)).catch(() => {});
  }, []);

  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total), 0);

  return (
    <>
      <h2>Admin dashboard</h2>
      <div className="grid stats">
        <div className="stat"><span className="muted">Revenue</span><strong>{inr(revenue)}</strong></div>
        <div className="stat"><span className="muted">Orders</span><strong>{orders.length}</strong></div>
        <div className="stat"><span className="muted">Watches</span><strong>{products.length}</strong></div>
      </div>
      <div className="row left">
        <Link to="/admin/products" className="btn">Manage watches</Link>
        <Link to="/admin/orders" className="btn ghost">Manage orders</Link>
      </div>
    </>
  );
}
