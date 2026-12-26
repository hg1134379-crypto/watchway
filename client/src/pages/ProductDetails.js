import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { imgUrl, inr } from '../api/axios';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { add } = useCart();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => { api.get(`/products/${id}`).then((r) => setP(r.data)).catch(() => setP(false)); }, [id]);

  if (p === null) return <p className="empty">Loading…</p>;
  if (p === false) return <p className="empty">Watch not found.</p>;

  return (
    <div className="detail">
      <div className="thumb big">{imgUrl(p) ? <img src={imgUrl(p)} alt={p.name} /> : <span>No image</span>}</div>
      <div>
        <p className="muted">{p.brand}</p>
        <h1>{p.name}</h1>
        <h2>{inr(p.price)}</h2>
        <p>{p.description}</p>
        <p className="muted">{p.stock > 0 ? `${p.stock} in stock` : 'Sold out'}</p>
        {p.stock > 0 && (
          <div className="row left">
            <input type="number" min="1" max={p.stock} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="qty" />
            <button className="btn" onClick={() => { add(p, qty); setAdded(true); }}>Add to cart</button>
          </div>
        )}
        {added && <p className="ok">Added to your cart.</p>}
      </div>
    </div>
  );
}
