import { memo } from 'react';
import { Link } from 'react-router';
import { formatPrice } from '../utils/format';
import { useCart } from '../context/CartContext';
import StarRating from './StarRating';

// memo: skip re-rendering a card when its product hasn't changed.
function ProductCard({ product }) {
  const { add } = useCart();
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <img src={product.thumbnail} alt={product.title} loading="lazy" width="300" height="300" />
        <h3>{product.title}</h3>
      </Link>
      <StarRating rating={product.rating} />
      <div className="product-bottom">
        <span className="price">{formatPrice(product.price)}</span>
        <button
          className="btn btn-primary btn-small"
          onClick={() => add(product)}
          aria-label={`Add ${product.title} to cart`}
        >
          Add
        </button>
      </div>
    </article>
  );
}

export default memo(ProductCard);
