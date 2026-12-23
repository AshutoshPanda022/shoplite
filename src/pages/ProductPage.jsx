import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { fetchProduct } from '../api/products';
import { useFetch } from '../hooks/useFetch';
import { useCart } from '../context/CartContext';
import { MAX_QUANTITY } from '../context/cartReducer';
import { formatCategory, formatPrice } from '../utils/format';
import StarRating from '../components/StarRating';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

// The key makes React start fresh (quantity, image) when you open another product.
export default function ProductPage() {
  const { id } = useParams();
  return <ProductDetails key={id} id={id} />;
}

function ProductDetails({ id }) {
  const { data: product, error, loading } = useFetch((signal) => fetchProduct(id, signal), [id]);
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const [added, setAdded] = useState(false);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;

  const images = product.images?.length ? product.images : [product.thumbnail];
  const originalPrice = product.price / (1 - product.discountPercentage / 100);

  return (
    <div className="product-page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="product-detail">
        <div className="gallery">
          <img src={images[imageIndex]} alt={product.title} className="gallery-main" />
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, i) => (
                <button
                  key={src}
                  className={i === imageIndex ? 'thumb active' : 'thumb'}
                  onClick={() => setImageIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="info">
          <p className="eyebrow">{formatCategory(product.category)}{product.brand && ` · ${product.brand}`}</p>
          <h1>{product.title}</h1>
          <StarRating rating={product.rating} />
          <p className="detail-price">
            {formatPrice(product.price)}
            {product.discountPercentage > 0 && (
              <>
                <s>{formatPrice(originalPrice)}</s>
                <span className="discount">-{Math.round(product.discountPercentage)}%</span>
              </>
            )}
          </p>
          <p>{product.description}</p>
          <p className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
            {product.stock > 0 ? `In stock (${product.stock})` : 'Out of stock'}
          </p>
          <div className="buy-row">
            <label>
              Qty
              <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                {Array.from({ length: Math.min(MAX_QUANTITY, Math.max(1, product.stock)) }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </label>
            <button
              className="btn btn-primary"
              disabled={product.stock === 0}
              onClick={() => {
                add(product, quantity);
                setAdded(true);
              }}
            >
              Add to cart
            </button>
          </div>
          {added && (
            <p className="added" role="status">
              Added to cart. <Link to="/cart">View cart</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
