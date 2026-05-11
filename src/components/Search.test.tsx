import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Search from './Search';

describe('Search', () => {
    it('renders input and button', () => {
        render(<Search value="" onChange={vi.fn()} onSearch={vi.fn()} />);

        expect(screen.getByPlaceholderText('Search character...')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
    });

    it('calls onChange when user types', async () => {
        const onChange = vi.fn();

        render(<Search value="" onChange={onChange} onSearch={vi.fn()} />);

        await userEvent.type(screen.getByPlaceholderText('Search character...'), 'Rick');

        expect(onChange).toHaveBeenCalled();
    });

    it('calls onSearch when button is clicked', async () => {
        const onSearch = vi.fn();

        render(<Search value="Rick" onChange={vi.fn()} onSearch={onSearch} />);

        await userEvent.click(screen.getByRole('button', { name: 'Search' }));

        expect(onSearch).toHaveBeenCalledTimes(1);
    });
});