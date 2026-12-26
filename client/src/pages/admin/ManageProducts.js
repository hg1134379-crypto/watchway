import { useEffect, useState } from 'react';
import api, { inr } from '../../api/axios';

const empty = { name: '', brand: '', price: '', stock: '', category: 'men', description: '' };

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.get('/products').then((r) => setProducts(r.data.products || r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append('image', image);
    try {
      if (editId) await api.put(`/products/${editId}`, data);
      else await api.post('/products', data);
      setForm(empty); setImage(null); setEditId(null); setError('');
      e.target.reset();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save this watch.');
    }
  };

  const edit = (p) => {
    setEditId(p.id);
    setForm({ name: p.name, brand: p.brand || '', price: p.price, stock: p.stock, category: p.category || 'men', description: p.description || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const del = async (id) => {
    if (!window.confirm('Delete this watch?')) return;
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <>
      <h2>{editId ? 'Edit watch' : 'Add a watch'}</h2>
      <form className="form wide" onSubmit={submit}>
        <input required placeholder="Name" value={form.name} onChange={set('name')} />
        <input placeholder="Brand" value={form.brand} onChange={set('brand')} />
        <input required type="number" min="0" placeholder="Price in ₹" value={form.price} onChange={set('price')} />
        <input required type="number" min="0" placeholder="Stock" value={form.stock} onChange={set('stock')} />
        <select value={form.category} onChange={set('category')}>
          <option value="men">Men</option><option value="women">Women</option><option value="smart">Smart</option>
        </select>
        <textarea rows="3" placeholder="Description" value={form.description} onChange={set('description')} />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        {error && <p className="err">{error}</p>}
        <div className="row left">
          <button className="btn">{editId ? 'Save changes' : 'Add watch'}</button>
          {editId && <button type="button" className="btn ghost" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
        </div>
      </form>

      <h2>All watches</h2>
      {products.map((p) => (
        <div className="line" key={p.id}>
          <span className="grow">{p.name}<br /><span className="muted">{p.stock} in stock</span></span>
          <strong>{inr(p.price)}</strong>
          <button className="link-btn" onClick={() => edit(p)}>Edit</button>
          <button className="link-btn danger" onClick={() => del(p.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
