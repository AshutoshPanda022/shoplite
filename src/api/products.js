// Product data comes from DummyJSON, a free fake REST API.
const BASE_URL = 'https://dummyjson.com';

// Simple in-memory cache: each URL is fetched at most once per page load,
// so going back to the list does not show the spinner again.
const cache = new Map();

async function getJson(path, signal) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(BASE_URL + path, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  cache.set(path, data);
  return data;
}

/** All products in one request (about 200), with only the fields the grid needs. */
export async function fetchProducts(signal) {
  const fields = 'title,price,thumbnail,category,rating,discountPercentage,brand,stock';
  const data = await getJson(`/products?limit=0&select=${fields}`, signal);
  return data.products;
}

export function fetchProduct(id, signal) {
  return getJson(`/products/${encodeURIComponent(id)}`, signal);
}

/** Test helper: forget cached responses between tests. */
export function clearCache() {
  cache.clear();
}
