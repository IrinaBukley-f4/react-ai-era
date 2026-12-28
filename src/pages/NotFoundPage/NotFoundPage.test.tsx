import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFoundPage } from './NotFoundPage';
import { renderWithProviders } from '../../test/renderWithProviders';

describe('NotFoundPage', () => {
  it('renders 404 with link to catalog', () => {
    renderWithProviders(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
    expect(screen.getByText(/Страница не найдена/iu)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Перейти в каталог/iu });
    expect(link).toHaveAttribute('href', '/catalog');
  });
});
