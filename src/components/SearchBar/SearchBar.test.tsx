import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SearchBar from './SearchBar';

describe('SearchBar', () => {
  it('submits trimmed city with selected units and clears input', () => {
    const onSearch = vi.fn();
    const onUnitsChange = vi.fn();

    render(<SearchBar onSearch={onSearch} units="metric" onUnitsChange={onUnitsChange} />);

    const input = screen.getByLabelText('Поиск города');
    fireEvent.change(input, { target: { value: '  Минск  ' } });

    const submitBtn = screen.getByRole('button', { name: 'Найти' });
    fireEvent.click(submitBtn);

    expect(onSearch).toHaveBeenCalledWith({ city: 'Минск', units: 'metric' });
    expect(input).toHaveValue('');
  });

  it('does not submit when city input is empty or whitespace only', () => {
    const onSearch = vi.fn();

    render(<SearchBar onSearch={onSearch} units="metric" onUnitsChange={vi.fn()} />);

    const input = screen.getByLabelText('Поиск города');
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Найти' }));

    expect(onSearch).not.toHaveBeenCalled();
  });

  it('calls onUnitsChange when measurement units select changes', () => {
    const onUnitsChange = vi.fn();

    render(<SearchBar onSearch={vi.fn()} units="metric" onUnitsChange={onUnitsChange} />);

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'imperial' } });

    expect(onUnitsChange).toHaveBeenCalledWith('imperial');
  });
});
