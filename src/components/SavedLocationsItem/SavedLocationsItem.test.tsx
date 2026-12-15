import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import SavedLocationsItem from './SavedLocationsItem';
import * as weatherApi from '../../utils/weatherApi';
import type { SavedLocation } from '../../utils/types';

vi.mock('../../utils/weatherApi', () => ({
  fetchWeatherByCoords: vi.fn(),
  fetchWeatherByCity: vi.fn(),
}));

const baseLocation: SavedLocation = {
  id: 'loc-1',
  name: 'Минск',
  country: 'Беларусь',
  latitude: 53.9,
  longitude: 27.56,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 20,
    code: 0,
    fetchedAt: new Date(2026, 11, 14, 15, 30).getTime(),
  },
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe('SavedLocationsItem', () => {
  const onRemove = vi.fn();
  const onRefetch = vi.fn();
  const onFetchSuccess = vi.fn();
  const onFetchError = vi.fn();

  it('renders metric weather, timestamp and handles refresh/delete clicks in success state', () => {
    render(
      <SavedLocationsItem
        location={baseLocation}
        onRemove={onRemove}
        onRefetch={onRefetch}
        onFetchSuccess={onFetchSuccess}
        onFetchError={onFetchError}
      />,
    );

    expect(screen.getByText('Минск, Беларусь')).toBeInTheDocument();
    expect(screen.getByText('20°C')).toBeInTheDocument();
    expect(screen.getByText('Ясно')).toBeInTheDocument();
    expect(screen.getByText(/Обновлено в 15:30/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Обновить' }));
    expect(onRefetch).toHaveBeenCalledWith('loc-1');

    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(onRemove).toHaveBeenCalledWith('loc-1');
  });
});

describe('SavedLocationsItem', () => {
  const onRemove = vi.fn();
  const onRefetch = vi.fn();
  const onFetchSuccess = vi.fn();
  const onFetchError = vi.fn();

  it('converts tempC to Fahrenheit when location units are imperial', () => {
    render(
      <SavedLocationsItem
        location={{ ...baseLocation, units: 'imperial' }}
        onRemove={onRemove}
        onRefetch={onRefetch}
        onFetchSuccess={onFetchSuccess}
        onFetchError={onFetchError}
      />,
    );

    expect(screen.getByText('68°F')).toBeInTheDocument();
  });

  it('renders error state and handles retry and delete actions', () => {
    render(
      <SavedLocationsItem
        location={{ ...baseLocation, status: 'error', error: 'Ошибка сети' }}
        onRemove={onRemove}
        onRefetch={onRefetch}
        onFetchSuccess={onFetchSuccess}
        onFetchError={onFetchError}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Ошибка сети');

    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }));
    expect(onRefetch).toHaveBeenCalledWith('loc-1');

    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(onRemove).toHaveBeenCalledWith('loc-1');
  });
});

describe('SavedLocationsItem', () => {
  const onRemove = vi.fn();
  const onRefetch = vi.fn();
  const onFetchSuccess = vi.fn();
  const onFetchError = vi.fn();

  it('fetches weather on loading status and calls onFetchSuccess when resolved', async () => {
    const freshData = { tempC: 23, code: 1, fetchedAt: 1700000000000 };
    vi.mocked(weatherApi.fetchWeatherByCoords).mockResolvedValueOnce(freshData);

    render(
      <SavedLocationsItem
        location={{ ...baseLocation, status: 'loading', weather: undefined }}
        onRemove={onRemove}
        onRefetch={onRefetch}
        onFetchSuccess={onFetchSuccess}
        onFetchError={onFetchError}
      />,
    );

    expect(screen.getByText('Минск')).toBeInTheDocument();

    await waitFor(() => {
      expect(onFetchSuccess).toHaveBeenCalledWith('loc-1', freshData);
    });
  });
});
describe('SavedLocationsItem', () => {
  const onRemove = vi.fn();
  const onRefetch = vi.fn();
  const onFetchSuccess = vi.fn();
  const onFetchError = vi.fn();

  it('calls onFetchError when fetchWeatherByCoords rejects in loading state', async () => {
    vi.mocked(weatherApi.fetchWeatherByCoords).mockRejectedValueOnce(
      new TypeError('Failed to fetch'),
    );

    render(
      <SavedLocationsItem
        location={{ ...baseLocation, status: 'loading', weather: undefined }}
        onRemove={onRemove}
        onRefetch={onRefetch}
        onFetchSuccess={onFetchSuccess}
        onFetchError={onFetchError}
      />,
    );

    await waitFor(() => {
      expect(onFetchError).toHaveBeenCalledWith(
        'loc-1',
        'Ошибка сети. Проверьте подключение к интернету.',
      );
    });
  });
});
