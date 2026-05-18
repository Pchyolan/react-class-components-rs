import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Results from './Results';
import { BrowserRouter } from 'react-router-dom';

describe('Results', () => {
    it('renders no results message when characters list is empty', () => {
        render(
            <BrowserRouter>
                <Results
                    characters={[]}
                    page={1}
                />
            </BrowserRouter>
        );

        expect(screen.getByText('No characters found')).toBeInTheDocument();
    });

    it('renders character cards', () => {
        render(
            <BrowserRouter>
                <Results
                    characters={[
                        { id: 1, name: 'Rick Sanchez', species: 'Human' },
                        { id: 2, name: 'Morty Smith', species: 'Human' },
                    ]}
                    page={1}
                />
            </BrowserRouter>
        );

        expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
        expect(screen.getByText('Morty Smith')).toBeInTheDocument();
    });
});