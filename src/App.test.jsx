import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { CartProvider } from './context/CartContext';
import { routes } from './routes';
import { mockFetch } from './test/fixtures';

function renderApp(path = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>,
  );
  return router;
}

describe('ShopLite', () => {
  it('loads products and filters by category through the URL', async () => {
    mockFetch(vi);
    const user = userEvent.setup();
    const router = renderApp();

    expect(await screen.findByText('Phone X')).toBeInTheDocument();
    expect(screen.getByText('4 products')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Category'), 'laptops');
    expect(screen.getByText('1 products')).toBeInTheDocument();
    expect(router.state.location.search).toBe('?category=laptops');
  });

  it('searches after typing pauses', async () => {
    mockFetch(vi);
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Phone X');
    await user.type(screen.getByLabelText('Search products'), 'mini');
    expect(await screen.findByText('1 products')).toBeInTheDocument();
    expect(screen.queryByText('Laptop Pro')).not.toBeInTheDocument();
  });

  it('adds to the cart from the product page and updates the badge', async () => {
    mockFetch(vi);
    const user = userEvent.setup();
    renderApp('/product/1');

    expect(await screen.findByRole('heading', { name: 'Phone X' })).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Qty'), '2');
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(screen.getByLabelText('Cart, 2 items')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'View cart' }));
    await screen.findByRole('heading', { name: 'Cart (2)' });
    const item = screen.getByText('Phone X').closest('li');
    expect(within(item).getByText('$998.00')).toBeInTheDocument();
  });

  it('shows an error with a retry button when the API fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 500 });
    renderApp();
    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed (500)');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('shows a not found page for unknown routes', async () => {
    renderApp('/nowhere');
    expect(await screen.findByText('Page not found')).toBeInTheDocument();
  });
});
