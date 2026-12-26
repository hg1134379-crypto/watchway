import { useEffect, useState } from 'react';
import api, { CATEGORIES } from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    const t = setTimeout(() => {
      api.get('/products', { params: { search, category, sort } })
        .then((r) => setProducts(r.data.products || r.data))
        .catch(() => setProducts([]));
    }, 300);
    return () => clearTimeout(t);
  }, [search, category, sort]);

  return (
    <>
      <h2>All watches</h2>
      <div className="filters">
        <input placeholder="Search watches" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>
      {products.length === 0 ? <p className="empty">No watches match your search.</p> : (
        <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </>
  );
}