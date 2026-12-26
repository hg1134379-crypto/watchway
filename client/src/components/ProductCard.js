import { Link } from 'react-router-dom';
import { imgUrl, inr } from '../api/axios';
import { useCart } from '../context/CartContext';

function WatchIcon() {
  return (
    <svg
      width="90"
      height="90"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#cdb98a"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Watch"
    >
      <circle cx="12" cy="12" r="6" />
      <path d="M12 9v3l2 1.5" />
      <path d="M9 6.8 9.6 2h4.8l.6 4.8" />
      <path d="M9 17.2 9.6 22h4.8l.6-4.8" />
      <path d="M18 11v2" />
    </svg>
  );
}

export default function ProductCard({ product }) {
  const { add } = useCart();
  const src = imgUrl(product);
  const link = `/products/${product.id}`;
  const soldOut = product.stock < 1;
  const lowStock = product.stock <= 5;

  let stockText = 'In stock';
  if (soldOut) stockText = 'Out of stock';
  else if (lowStock) stockText = `Only ${product.stock} left`;

  return (
    <article className="card">
      <Link to={link} className="thumb">
        {src ? <img src={src} alt={product.name} /> : <WatchIcon />}
      </Link>
      <div className="card-body">
        <p className="muted">
          {product.brand}
          {product.category && ` · ${product.category}`}
        </p>
        <h3><Link to={link}>{product.name}</Link></h3>

        {product.description && <p className="desc">{product.description}</p>}

        <div className="info">
          <span className={lowStock ? 'stock low' : 'stock'}>{stockText}</span>
          {Number(product.price) > 5000 && <span>Free shipping</span>}
        </div>

        <div className="row">
          <strong>{inr(product.price)}</strong>
          <button className="btn small" disabled={soldOut} onClick={() => add(product)}>
            {soldOut ? 'Sold out' : 'Add to cart'}
          </button>
        </div>

        <Link to={link} className="details">View details →</Link>
      </div>
    </article>
  );
}