import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { fetchProducts } from '../api/products';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { getCategories, queryCatalog } from '../utils/catalog';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

/**
 * Search, category, sort and page live in the URL (?q=&category=&sort=&page=),
 * so a filtered view can be bookmarked or shared and the Back button works.
 */
export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const [retry, setRetry] = useState(0);
  const { data: products, error, loading } = useFetch((signal) => fetchProducts(signal), [retry]);

  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const sort = params.get('sort') ?? 'relevance';
  const page = Number(params.get('page') ?? 1);

  // The input updates instantly; the URL (and the filtering) waits until typing pauses.
  const [search, setSearch] = useState(q);
  const debouncedSearch = useDebounce(search, 300);

  // Keep the box in sync when the URL changes from outside (Back button, a shared link).
  useEffect(() => setSearch(q), [q]);

  function update(changes) {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [key, value] of Object.entries(changes)) {
        if (value === '' || value == null) next.delete(key);
        else next.set(key, String(value));
      }
      return next;
    });
  }

  useEffect(() => {
    if (debouncedSearch !== q) update({ q: debouncedSearch, page: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const categories = useMemo(() => (products ? getCategories(products) : []), [products]);
  const result = useMemo(
    () => (products ? queryCatalog(products, { q, category, sort, page }) : null),
    [products, q, category, sort, page],
  );

  if (error) return <ErrorMessage error={error} onRetry={() => setRetry((n) => n + 1)} />;

  return (
    <>
      <h1 className="page-title">Shop</h1>
      <Filters
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={(c) => update({ category: c, page: null })}
        sort={sort}
        onSort={(s) => update({ sort: s === 'relevance' ? null : s, page: null })}
        categories={categories}
      />
      {loading || !result ? (
        <Spinner />
      ) : result.total === 0 ? (
        <p className="empty">No products match your search.</p>
      ) : (
        <>
          <p className="result-count">{result.total} products</p>
          <div className="product-grid">
            {result.items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            onChange={(n) => {
              update({ page: n === 1 ? null : n });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </>
      )}
    </>
  );
}
