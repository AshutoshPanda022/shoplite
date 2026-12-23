# ShopLite

A responsive e-commerce storefront built with React. Browse about 200 products, search, filter by category, sort, page through results, open a product page with an image gallery, and manage a cart that survives a page refresh.

**Live demo:** _added after the first deploy (GitHub Pages)_

## Features

- Product grid loaded from the [DummyJSON](https://dummyjson.com/docs/products) REST API
- **Debounced search** (by title or brand), **category filter**, **sorting** and **pagination**
- Filters live in the **URL** (`?q=phone&category=smartphones&sort=price-asc&page=2`), so views can be shared and the Back button works
- Product page with gallery, discount price, stock status and quantity picker
- **Cart with Context API + useReducer**, saved to localStorage, with quantity limits and a subtotal
- Loading spinner, error message with retry, empty states and a 404 page
- **Code splitting**: the product and cart pages load only when first opened (`React.lazy`)
- Images lazy-load; layout works on phones; automatic dark mode
- **16 tests** with Vitest and React Testing Library (API mocked), run by GitHub Actions on every push

## Tech stack

React 19 · React Router · JavaScript (ES2022) · Vite · Vitest · React Testing Library · CSS Grid/Flexbox · GitHub Actions · GitHub Pages

## How it works

```
main.jsx            CartProvider wraps the router so every page can use the cart
routes.jsx          URL → page map; ProductPage and CartPage are lazy-loaded
api/products.js     fetch calls to DummyJSON with a small in-memory cache
hooks/useFetch      { data, error, loading } + AbortController cleanup
hooks/useDebounce   delays the search value until typing pauses
utils/catalog.js    pure function: filter → sort → paginate
context/
  cartReducer.js    pure function: (cart, action) → new cart
  CartContext.jsx   useReducer + localStorage + useCart() hook
pages/              ProductsPage, ProductPage, CartPage, NotFoundPage
components/         Layout (header + Outlet), ProductCard, Filters, Pagination…
```

1. **Data loading.** `ProductsPage` calls `useFetch(fetchProducts)`. The hook sets `loading`, runs the request and stores the result or the error. If the page unmounts first, the `AbortController` cancels the request.
2. **Filtering.** All products are fetched once. `queryCatalog` filters, sorts and slices them in the browser, which makes combining search + category + sort instant. It is a pure function with its own tests.
3. **URL as state.** Search, category, sort and page are read with `useSearchParams`. Changing a filter writes to the URL, and the page re-renders from it.
4. **Debounce.** The search box updates on every key, but `useDebounce` only passes the value on after 300 ms without typing, so the URL is not rewritten on every keystroke.
5. **Cart.** `CartProvider` holds the cart with `useReducer(cartReducer)`. Any component calls `useCart()` to get `items`, `count`, `total`, `add`, `setQuantity`, `remove`, `clear`. A `useEffect` saves the cart to localStorage whenever it changes.
6. **Routing on GitHub Pages.** It uses a hash router (`/#/cart`) because GitHub Pages can't send every path to `index.html`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: install, test, build, then publish `dist/` to GitHub Pages. Set **Settings → Pages → Source** to **GitHub Actions** once.

## Ideas to extend

- Wishlist, or "recently viewed" products
- Checkout form with validation (React Hook Form + Zod)
- Rewrite in TypeScript, or move server state to TanStack Query
- Real backend for orders (Node/Express + MongoDB)
