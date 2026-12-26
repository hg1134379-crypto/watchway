import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products', { params: { limit: 100 } }).then((r) => setProducts(r.data.products || r.data)).catch(() => {});
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Watches worth wearing every day</h1>
        <p>Automatic, chronograph and everyday classics. Free shipping above ₹5,000.</p>
        <Link to="/products" className="btn">Shop watches</Link>
      </section>
      <h2>New arrivals</h2>
      {products.length === 0 ? <p className="empty">No watches yet. Add some from the admin panel.</p> : (
        <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </>
  );
}
