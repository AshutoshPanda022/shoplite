const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatPrice = (value) => currency.format(value);

/** "smartphones" -> "Smartphones", "mens-shirts" -> "Mens Shirts" */
export const formatCategory = (slug) =>
  slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
