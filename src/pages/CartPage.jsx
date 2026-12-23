import { useState } from 'react';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { MAX_QUANTITY } from '../context/cartReducer';
import { formatPrice } from '../utils/format';

export default function CartPage() {
  const { items, total, count, setQuantity, remove, clear } = useCart();
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="center-message">
        <h1>Thanks for your order!</h1>
        <p>This is a demo store, so nothing was charged or shipped.</p>
        <Link to="/" className="btn btn-primary">Keep shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="center-message">
        <h1>Your cart is empty</h1>
        <Link to="/" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">Cart ({count})</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.thumbnail} alt="" width="80" height="80" />
            <div className="cart-item-info">
              <Link to={`/product/${item.id}`}>{item.title}</Link>
              <span>{formatPrice(item.price)}</span>
            </div>
            <select
              aria-label={`Quantity of ${item.title}`}
              value={item.quantity}
              onChange={(e) => setQuantity(item.id, Number(e.target.value))}
            >
              {Array.from({ length: MAX_QUANTITY }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
            <span className="line-total">{formatPrice(item.price * item.quantity)}</span>
            <button className="btn btn-small" onClick={() => remove(item.id)} aria-label={`Remove ${item.title}`}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="cart-summary">
        <p>Subtotal: <strong>{formatPrice(total)}</strong></p>
        <div className="cart-actions">
          <button className="btn" onClick={clear}>Clear cart</button>
          <button
            className="btn btn-primary"
            onClick={() => {
              clear();
              setOrdered(true);
            }}
          >
            Place order
          </button>
        </div>
      </div>
    </div>
  );
}
