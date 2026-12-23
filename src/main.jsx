import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createHashRouter } from 'react-router';
import { CartProvider } from './context/CartContext';
import { routes } from './routes';
import './index.css';

// Hash URLs (/#/cart) work on GitHub Pages, which has no server to
// send every path back to index.html.
const router = createHashRouter(routes);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>,
);
