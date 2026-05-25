import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';

const mockFetch = (
    ok: boolean,
    status: number,
    results: unknown[] = []
) => {
    globalThis.fetch = vi.fn(() =>
        Promise.resolve({
            ok,
            status,
            json: () => Promise.resolve({ results }),
        } as Response)
    );
};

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

        render(
            <ThemeProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ThemeProvider>
        );

        expect(screen.getByDisplayValue('Rick')).toBeInTheDocument();

        expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    });

    it('saves trimmed search term and fetches new data', async () => {
        mockFetch(true, 200, [
            {
                id: 2,
                name: 'Morty Smith',
                species: 'Human',
            },
        ]);

        render(
            <ThemeProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ThemeProvider>
        );

        const input = screen.getByPlaceholderText('Search character...');

        await userEvent.type(input, '  Morty  ');

        await userEvent.click(
            screen.getByRole('button', { name: 'Search' })
        );

        await waitFor(() => {
            expect(localStorage.getItem('search')).toBe('Morty');
        });

        expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    });

    it('shows no characters when API returns 404', async () => {
        mockFetch(false, 404);

        render(
            <ThemeProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ThemeProvider>
        );

        expect(
            await screen.findByText('No characters found')
        ).toBeInTheDocument();
    });

    it('shows error message when API request fails', async () => {
        globalThis.fetch = vi.fn(() =>
            Promise.reject(new Error('Network error'))
        );

        render(
            <ThemeProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ThemeProvider>
        );

        expect(
            await screen.findByText('Something went wrong')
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

        render(
            <ThemeProvider>
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ThemeProvider>
        );

        await userEvent.click(
            screen.getByRole('button', { name: 'Search' })
        );

        expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    });
});