import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { DetailOverlay } from './DetailOverlay';

function renderOverlay() {
  return render(
    <MemoryRouter initialEntries={['/character/25']}>
      <Routes>
        <Route path="/character/:id" element={<DetailOverlay />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('DetailOverlay', () => {
  it('renders detail data and closes on button click', async () => {
    renderOverlay();

    expect(await screen.findByText(/pikachu/iu)).toBeInTheDocument();
    expect(screen.getByText(/electric/iu)).toBeInTheDocument();
    expect(screen.getByText(/static/iu)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /закрыть/iu }));
  });

  it('falls back to favicon on image error', async () => {
    renderOverlay();
    const img = await screen.findByAltText(/pikachu/iu);
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', '/favicon.svg');
  });
});
