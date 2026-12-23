import { lazy } from 'react';
import Layout from './components/Layout';
import ProductsPage from './pages/ProductsPage';
import NotFoundPage from './pages/NotFoundPage';

// Code splitting: these pages are downloaded only when first visited.
const ProductPage = lazy(() => import('./pages/ProductPage'));
const CartPage = lazy(() => import('./pages/CartPage'));

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <ProductsPage /> },
      { path: 'product/:id', element: <ProductPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
