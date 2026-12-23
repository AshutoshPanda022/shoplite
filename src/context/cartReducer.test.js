import { cartReducer, cartCount, cartTotal, MAX_QUANTITY } from './cartReducer';

const phone = { id: 1, title: 'Phone', price: 0.1, thumbnail: 't.jpg', rating: 4 };

describe('cartReducer', () => {
  it('adds a new product with only the fields the cart needs', () => {
    const items = cartReducer([], { type: 'add', product: phone });
    expect(items).toEqual([{ id: 1, title: 'Phone', price: 0.1, thumbnail: 't.jpg', quantity: 1 }]);
  });

  it('increases quantity for an existing product, up to the maximum', () => {
    let items = cartReducer([], { type: 'add', product: phone, quantity: 2 });
    items = cartReducer(items, { type: 'add', product: phone, quantity: 3 });
    expect(items[0].quantity).toBe(5);
    items = cartReducer(items, { type: 'add', product: phone, quantity: 50 });
    expect(items[0].quantity).toBe(MAX_QUANTITY);
  });

  it('removes an item when quantity is set to 0', () => {
    const items = cartReducer([{ ...phone, quantity: 2 }], { type: 'setQuantity', id: 1, quantity: 0 });
    expect(items).toEqual([]);
  });

  it('counts items and totals without float errors', () => {
    const items = [
      { id: 1, price: 0.1, quantity: 1 },
      { id: 2, price: 0.2, quantity: 1 },
    ];
    expect(cartCount(items)).toBe(2);
    expect(cartTotal(items)).toBe(0.3);
  });

  it('throws on an unknown action', () => {
    expect(() => cartReducer([], { type: 'nope' })).toThrow('Unknown cart action');
  });
});
