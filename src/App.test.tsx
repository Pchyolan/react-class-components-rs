import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { BrowserRouter } from 'react-router-dom';

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

import App from './App';
import { ThemeProvider } from './context/ThemeContext';

const mockFetch = (
  ok: boolean,
  status: number,
  results: unknown[] = [],
) => {
  globalThis.fetch = vi.fn(() =>
    Promise.resolve({
      ok,
      status,
      json: () =>
        Promise.resolve({ results }),
    } as Response),
  );
};

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>,
  );
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads saved search from localStorage and fetches characters', async () => {
    localStorage.setItem('search', 'Rick');

    mockFetch(true, 200, [
      {
        id: 1,
        name: 'Rick Sanchez',
        species: 'Human',
      },
    ]);

    renderApp();

    expect(
      screen.getByDisplayValue('Rick'),
    ).toBeInTheDocument();

    expect(
      await screen.findByText(
        'Rick Sanchez',
      ),
    ).toBeInTheDocument();
  });

  it('saves trimmed search term and fetches new data', async () => {
    mockFetch(true, 200, [
      {
        id: 2,
        name: 'Morty Smith',
        species: 'Human',
      },
    ]);

    renderApp();

    const input =
      screen.getByPlaceholderText(
        'Search character...',
      );

    await userEvent.type(
      input,
      '  Morty  ',
    );

    await userEvent.click(
      screen.getByRole('button', {
        name: 'Search',
      }),
    );

    await waitFor(() => {
      expect(
        localStorage.getItem('search'),
      ).toBe('Morty');
    });

    expect(
      await screen.findByText(
        'Morty Smith',
      ),
    ).toBeInTheDocument();
  });

  it('shows no characters when API returns 404', async () => {
    mockFetch(false, 404);

    renderApp();

    expect(
      await screen.findByText(
        'No characters found',
      ),
    ).toBeInTheDocument();
  });

  it('shows error message when API request fails', async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.reject(
        new Error('Network error'),
      ),
    );

    renderApp();

    expect(
      await screen.findByText(
        'Something went wrong',
      ),
    ).toBeInTheDocument();
  });

  it('does not search again when trimmed value is the same as last search', async () => {
    localStorage.setItem('search', 'Rick');

    mockFetch(true, 200, [
      {
        id: 1,
        name: 'Rick Sanchez',
        species: 'Human',
      },
    ]);

    renderApp();

    await userEvent.click(
      screen.getByRole('button', {
        name: 'Search',
      }),
    );

    expect(
      globalThis.fetch,
    ).toHaveBeenCalledTimes(1);
  });
});