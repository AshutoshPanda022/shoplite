import { queryCatalog, getCategories, PAGE_SIZE } from './catalog';
import { PRODUCTS } from '../test/fixtures';

describe('queryCatalog', () => {
  it('searches title and brand', () => {
    expect(queryCatalog(PRODUCTS, { q: 'phone' }).total).toBe(2);
    expect(queryCatalog(PRODUCTS, { q: 'dell' }).items[0].title).toBe('Laptop Pro');
  });

  it('filters by category and sorts by price', () => {
    const { items } = queryCatalog(PRODUCTS, { category: 'smartphones', sort: 'price-asc' });
    expect(items.map((p) => p.id)).toEqual([4, 1]);
  });

  it('sorts by rating without changing the input array', () => {
    const copy = [...PRODUCTS];
    expect(queryCatalog(PRODUCTS, { sort: 'rating' }).items[0].id).toBe(2);
    expect(PRODUCTS).toEqual(copy);
  });

  it('paginates and clamps an out-of-range page', () => {
    const many = Array.from({ length: 30 }, (_, i) => ({ ...PRODUCTS[0], id: i }));
    const last = queryCatalog(many, { page: 99 });
    expect(last.page).toBe(3);
    expect(last.totalPages).toBe(3);
    expect(last.items).toHaveLength(30 - 2 * PAGE_SIZE);
  });

  it('lists unique categories', () => {
    expect(getCategories(PRODUCTS)).toEqual(['beauty', 'laptops', 'smartphones']);
  });
});
