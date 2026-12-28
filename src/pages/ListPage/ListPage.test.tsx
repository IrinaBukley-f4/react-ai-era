import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ListPage } from './ListPage';

function renderList(initial = '/') {
  return render(
    <MemoryRouter initialEntries={[initial]}>
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/character/:id" element={<div>detail</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ListPage', () => {
  it('renders list, search, and pagination', async () => {
    renderList();

    await waitFor(() => expect(screen.getByText(/bulbasaur/iu)).toBeInTheDocument());

    const input = screen.getByPlaceholderText(/поиск/iu);
    await userEvent.type(input, 'pika');
    await waitFor(() => expect(screen.getByText(/pikachu/iu)).toBeInTheDocument());

    await userEvent.clear(input);
    await waitFor(() => expect(screen.getByText(/bulbasaur/iu)).toBeInTheDocument());

    await userEvent.click(screen.getByRole('button', { name: /вперёд/iu }));
    await waitFor(() => expect(screen.getByText(/pokemon-13/iu)).toBeInTheDocument());

    await userEvent.click(screen.getByRole('button', { name: /назад/iu }));
    await waitFor(() => expect(screen.getByText(/bulbasaur/iu)).toBeInTheDocument());
  });
});
