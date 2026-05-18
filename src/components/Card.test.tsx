import { render, screen } from '@testing-library/react';

import { BrowserRouter } from 'react-router-dom';

import { describe, expect, it } from 'vitest';

import Card from './Card';

describe('Card', () => {
  it('renders character info', () => {
    render(
      <BrowserRouter>
        <Card
          character={{
            id: 1,
            name: 'Rick Sanchez',
            species: 'Human',
          }}
          page={1}
        />
      </BrowserRouter>
    );

    expect(
      screen.getByText('Rick Sanchez')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Human')
    ).toBeInTheDocument();
  });
});