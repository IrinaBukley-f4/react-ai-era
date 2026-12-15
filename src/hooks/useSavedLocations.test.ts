import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSavedLocations } from './useSavedLocations';
import type { SavedLocation, WeatherData } from '../utils/types';

const STORAGE_KEY = 'weather_saved_locations';

const mockWeatherMinsk: WeatherData = {
  cityName: 'Минск',
  country: 'Беларусь',
  latitude: 53.9,
  longitude: 27.56,
  tempC: 20,
  apparentTemp: 19,
  humidity: 60,
  pressure: 1015,
  wind: 4,
  code: 0,
};

const mockWeatherImperial: WeatherData = {
  cityName: 'Нью-Йорк',
  country: 'США',
  latitude: 40.71,
  longitude: -74.0,
  tempC: 68,
  apparentTemp: 66,
  humidity: 55,
  pressure: 1012,
  wind: 8,
  code: 1,
};

beforeEach(() => {
  window.localStorage.clear();
  vi.spyOn(crypto, 'randomUUID').mockReturnValue('11111111-1111-1111-1111-111111111111');
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useSavedLocations — hydration & lookup', () => {
  it('hydrates stored locations from localStorage with loading status and cleared weather', () => {
    const stored: SavedLocation[] = [
      {
        id: 'saved-1',
        name: 'Минск',
        country: 'Беларусь',
        latitude: 53.9,
        longitude: 27.56,
        units: 'metric',
        status: 'success',
        weather: { tempC: 18, code: 0, fetchedAt: 1700000000000 },
      },
    ];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));

    const { result } = renderHook(() => useSavedLocations());

    expect(result.current.locations).toEqual([
      {
        ...stored[0],
        status: 'loading',
        weather: undefined,
        error: undefined,
      },
    ]);
  });

  it('adds location on toggleLocation when not saved, converts imperial temp to tempC, and syncs localStorage', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.toggleLocation(mockWeatherImperial, 'imperial');
    });

    expect(result.current.locations).toHaveLength(1);
    expect(result.current.locations[0]).toMatchObject({
      id: '11111111-1111-1111-1111-111111111111',
      name: 'Нью-Йорк',
      units: 'imperial',
      status: 'success',
      weather: {
        tempC: 20,
        code: 1,
      },
    });

    const persisted = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    expect(persisted).toHaveLength(1);
    expect(persisted[0].name).toBe('Нью-Йорк');
  });
});

describe('useSavedLocations — toggle & remove', () => {
  it('removes location on second toggleLocation call when coordinates match', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.toggleLocation(mockWeatherMinsk, 'metric');
    });
    expect(result.current.locations).toHaveLength(1);

    act(() => {
      result.current.toggleLocation(
        { ...mockWeatherMinsk, latitude: 53.902, longitude: 27.562 },
        'metric',
      );
    });

    expect(result.current.locations).toEqual([]);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')).toEqual([]);
  });

  it('removes location by id via removeLocation and updates localStorage', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.toggleLocation(mockWeatherMinsk, 'metric');
    });
    const addedId = result.current.locations[0].id;

    act(() => {
      result.current.removeLocation(addedId);
    });

    expect(result.current.locations).toEqual([]);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')).toEqual([]);
  });
});
describe('useSavedLocations — fetch lifecycle', () => {
  it('checks whether weather coordinates are saved via isLocationSaved', () => {
    const { result } = renderHook(() => useSavedLocations());

    expect(result.current.isLocationSaved(null)).toBe(false);
    expect(result.current.isLocationSaved(mockWeatherMinsk)).toBe(false);

    act(() => {
      result.current.toggleLocation(mockWeatherMinsk, 'metric');
    });

    expect(result.current.isLocationSaved(mockWeatherMinsk)).toBe(true);
    expect(result.current.isLocationSaved(mockWeatherImperial)).toBe(false);
  });

  it('transitions status through refetchLocation, completeFetchSuccess, and completeFetchError', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.toggleLocation(mockWeatherMinsk, 'metric');
    });
    const id = result.current.locations[0].id;

    act(() => {
      result.current.refetchLocation(id);
    });
    expect(result.current.locations[0].status).toBe('loading');

    const updatedWeather = { tempC: 25, code: 2, fetchedAt: 1700000099999 };
    act(() => {
      result.current.completeFetchSuccess(id, updatedWeather);
    });
    expect(result.current.locations[0].status).toBe('success');
    expect(result.current.locations[0].weather).toEqual(updatedWeather);

    const persistedAfterSuccess = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    expect(persistedAfterSuccess[0].weather).toEqual(updatedWeather);

    act(() => {
      result.current.completeFetchError(id, 'Ошибка сети');
    });
    expect(result.current.locations[0].status).toBe('error');
    expect(result.current.locations[0].error).toBe('Ошибка сети');
  });
});
