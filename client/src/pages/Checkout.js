import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { inr } from '../api/axios';
import { useCart } from '../context/CartContext';

const PAYMENT_OPTIONS = [
  ['cod', ' Cash on Delivery'],
  ['upi', ' UPI (demo)'],
  ['card', ' Card (demo)'],
];

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '', pincode: '' });
  const [payment, setPayment] = useState('cod');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const row = { display: 'flex', justifyContent: 'space-between', gap: 12 };

  const optionStyle = (selected) => ({
    display: 'flex',
    justifyContent: 'space-between',
    padding: '14px 16px',
    border: '1px solid #d0b98d',
    borderRadius: 6,
    background: selected ? '#d0b98d' : 'transparent',
    color: selected ? '#0c1a16' : '#e8e2d0',
    cursor: 'pointer',
    font: 'inherit',
  });

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError('Sahi 10 digit mobile number daalo.');
    if (!/^\d{6}$/.test(form.pincode)) return setError('Sahi 6 digit pincode daalo.');
    setBusy(true);
    try {
      await api.post('/orders', {
        ...form,
        customer_name: form.name,
        customerName: form.name,
        shipping_address: form.address,
        payment_method: payment,
        items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
      });
      clear();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place your order. Try again.');
    } finally {
      setBusy(false);
    }
  };

  if (items.length === 0) return <p className="empty">Your cart is empty.</p>;

  return (
    <form className="form" onSubmit={placeOrder}>
      <h2>Checkout</h2>

      <label>Full name</label>
      <input required name="name" value={form.name} onChange={change} />
      <label>Mobile number</label>
      <input required name="phone" type="tel" maxLength="10" value={form.phone} onChange={change} />
      <label>Address</label>
      <textarea required name="address" rows="3" value={form.address} onChange={change} />
      <label>Pincode</label>
      <input required name="pincode" inputMode="numeric" maxLength="6" value={form.pincode} onChange={change} />

      <h3>Order summary</h3>
      {items.map((i) => (
        <div key={i.product.id} style={row}>
          <span>{i.product.name} × {i.quantity}</span>
          <span>{inr(Number(i.product.price) * i.quantity)}</span>
        </div>
      ))}
      <div style={row}><span>Delivery</span><span>{total > 5000 ? 'Free' : 'Extra'}</span></div>
      <div style={row}><strong>Total</strong><strong>{inr(total)}</strong></div>

      <h3>Payment method</h3>
      <div style={{ display: 'grid', gap: 10, marginBottom: 20 }}>
        {PAYMENT_OPTIONS.map(([value, text]) => (
          <button
            key={value}
            type="button"
            aria-pressed={payment === value}
            onClick={() => setPayment(value)}
            style={optionStyle(payment === value)}
          >
            <span>{text}</span>
            <span>{payment === value ? '✓' : ''}</span>
          </button>
        ))}
      </div>

      {error && <p className="err">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
    </form>
  );
}