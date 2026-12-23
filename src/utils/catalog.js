export const PAGE_SIZE = 12;

export const SORT_OPTIONS = {
  relevance: 'Relevance',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  rating: 'Top rated',
};

/**
 * Turns the full product list into what one page shows:
 * filter by search text and category, sort, then cut out the current page.
 * Pure function, so it is tested directly.
 */
export function queryCatalog(products, { q = '', category = '', sort = 'relevance', page = 1 }) {
  const text = q.trim().toLowerCase();

  let result = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!text || p.title.toLowerCase().includes(text) || (p.brand ?? '').toLowerCase().includes(text)),
  );

  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
  };
  if (sorters[sort]) result = [...result].sort(sorters[sort]);

  const totalPages = Math.max(1, Math.ceil(result.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * PAGE_SIZE;

  return {
    items: result.slice(start, start + PAGE_SIZE),
    total: result.length,
    page: current,
    totalPages,
  };
}

/** Unique, sorted category slugs from the product list. */
export const getCategories = (products) => [...new Set(products.map((p) => p.category))].sort();
