import { useEffect, useState } from 'react';
import api, { inr } from '../api/axios';

export default function Orders() {
  const [orders, setOrders] = useState(null);

  useEffect(() => { api.get('/orders').then((r) => setOrders(r.data)).catch(() => setOrders([])); }, []);

  if (orders === null) return <p className="empty">Loading…</p>;
  if (orders.length === 0) return <p className="empty">You haven't placed any orders yet.</p>;

  return (
    <>
      <h2>Your orders</h2>
      {orders.map((o) => (
        <div className="line" key={o.id}>
          <span className="grow">Order #{o.id}<br /><span className="muted">{new Date(o.created_at).toLocaleDateString('en-IN')}</span></span>
          <span className={`tag ${o.status}`}>{o.status}</span>
          <strong>{inr(o.total)}</strong>
        </div>
      ))}
    </>
  );
}
