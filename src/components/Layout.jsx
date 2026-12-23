import { Suspense } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { useCart } from '../context/CartContext';
import Spinner from './Spinner';

export default function Layout() {
  const { count } = useCart();
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo">ShopLite</Link>
          <nav>
            <NavLink to="/" end>Shop</NavLink>
            <NavLink to="/cart" aria-label={`Cart, ${count} items`}>
              Cart <span className="badge">{count}</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="site-footer">Demo store. Product data from DummyJSON. No real orders.</footer>
    </>
  );
}
