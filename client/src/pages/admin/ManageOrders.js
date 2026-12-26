import { useEffect, useState } from 'react';
import api, { inr } from '../../api/axios';

const STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);

  const load = () => api.get('/orders/all').then((r) => setOrders(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const update = async (id, status) => { await api.put('/orders/${id}/status', { status }); load(); };

  if (orders.length === 0) return <p className="empty">No orders yet.</p>;

  return (
    <>
      <h2>Orders</h2>
      {orders.map((o) => (
        <div className="line" key={o.id}>
          <span className="grow">#{o.id} · {o.customer_name || 'Customer'}<br /><span className="muted">{o.address}</span></span>
          <strong>{inr(o.total)}</strong>
          <select value={o.status} onChange={(e) => update(o.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </>
  );
}
