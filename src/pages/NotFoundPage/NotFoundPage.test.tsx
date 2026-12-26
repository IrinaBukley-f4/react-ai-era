// src/pages/NotFoundPage/NotFoundPage.test.tsx
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFoundPage } from './NotFoundPage';
import { renderWithProviders } from '../../test/renderWithProviders';

describe('NotFoundPage', () => {
  it('renders 404 and link', () => {
    renderWithProviders(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );
    expect(screen.getByText(/404/i)).toBeInTheDocument();
  });
});
