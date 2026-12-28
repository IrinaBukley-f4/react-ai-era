import { render, screen } from '@testing-library/react';
import { AppRoutes } from './App';
import { MemoryRouter } from 'react-router-dom';

describe('App', () => {
  it('renders the starting heading', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: /каталог/iu })).toBeInTheDocument();
  });
});
