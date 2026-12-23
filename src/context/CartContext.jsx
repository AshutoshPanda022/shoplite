import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { cartReducer, cartCount, cartTotal } from './cartReducer';

const STORAGE_KEY = 'shoplite:cart';
const CartContext = createContext(null);

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

/**
 * Wraps the app so any component can read or change the cart
 * without passing props through every level ("prop drilling").
 */
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // useMemo keeps the same object between renders unless items change,
  // so components using the cart don't re-render for no reason.
  const value = useMemo(
    () => ({
      items,
      count: cartCount(items),
      total: cartTotal(items),
      add: (product, quantity = 1) => dispatch({ type: 'add', product, quantity }),
      setQuantity: (id, quantity) => dispatch({ type: 'setQuantity', id, quantity }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
