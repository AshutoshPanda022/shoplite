export const PRODUCTS = [
  { id: 1, title: 'Phone X', price: 499, rating: 4.2, category: 'smartphones', brand: 'Apple', thumbnail: 'p1.jpg', discountPercentage: 10, stock: 5 },
  { id: 2, title: 'Laptop Pro', price: 1299, rating: 4.8, category: 'laptops', brand: 'Dell', thumbnail: 'p2.jpg', discountPercentage: 0, stock: 3 },
  { id: 3, title: 'Lipstick', price: 12.5, rating: 3.9, category: 'beauty', brand: 'Glow', thumbnail: 'p3.jpg', discountPercentage: 5, stock: 0 },
  { id: 4, title: 'Phone Mini', price: 299, rating: 4.5, category: 'smartphones', brand: 'Samsung', thumbnail: 'p4.jpg', discountPercentage: 0, stock: 9 },
];

/** Replaces global fetch with one that answers from the fixtures. */
export function mockFetch(vi) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
    const u = String(url);
    const match = u.match(/\/products\/(\d+)$/);
    const body = match
      ? { ...PRODUCTS.find((p) => p.id === Number(match[1])), description: 'A great product.', images: ['a.jpg', 'b.jpg'] }
      : { products: PRODUCTS, total: PRODUCTS.length };
    return { ok: true, status: 200, json: async () => body };
  });
}
