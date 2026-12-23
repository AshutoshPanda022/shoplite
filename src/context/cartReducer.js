/**
 * Cart state is an array of { id, title, price, thumbnail, quantity }.
 * The reducer is pure: it never changes the old array.
 */
export const MAX_QUANTITY = 10;

export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const existing = items.find((i) => i.id === action.product.id);
      if (existing) {
        return items.map((i) =>
          i.id === action.product.id
            ? { ...i, quantity: Math.min(MAX_QUANTITY, i.quantity + (action.quantity ?? 1)) }
            : i,
        );
      }
      const { id, title, price, thumbnail } = action.product;
      return [...items, { id, title, price, thumbnail, quantity: Math.min(MAX_QUANTITY, action.quantity ?? 1) }];
    }
    case 'setQuantity':
      if (action.quantity <= 0) return items.filter((i) => i.id !== action.id);
      return items.map((i) =>
        i.id === action.id ? { ...i, quantity: Math.min(MAX_QUANTITY, action.quantity) } : i,
      );
    case 'remove':
      return items.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

export const cartCount = (items) => items.reduce((n, i) => n + i.quantity, 0);

/** Rounded to cents so 0.1 + 0.2 style float errors never show. */
export const cartTotal = (items) =>
  Math.round(items.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100) / 100;
