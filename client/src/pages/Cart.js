import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { inr } from '../api/axios';

export default function Cart() {
  const { items, setQty, remove, total } = useCart();

  if (items.length === 0) {
    return <div className="empty"><p>Your cart is empty.</p><Link to="/products" className="btn">Browse watches</Link></div>;
  }

  return (
    <>
      <h2>Your cart</h2>
      {items.map(({ product, quantity }) => (
        <div className="line" key={product.id}>
          <span className="grow">{product.name}</span>
          <input type="number" min="1" max={product.stock} value={quantity} className="qty" onChange={(e) => setQty(product.id, Number(e.target.value))} />
          <strong>{inr(product.price * quantity)}</strong>
          <button className="link-btn" onClick={() => remove(product.id)}>Remove</button>
        </div>
      ))}
      <div className="line total"><span className="grow">Total</span><strong>{inr(total)}</strong></div>
      <Link to="/checkout" className="btn">Go to checkout</Link>
    </>
  );
}
