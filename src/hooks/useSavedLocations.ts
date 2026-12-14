import { useCallback, useEffect, useReducer } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { SavedLocation, SavedWeatherSnapshot, Units, WeatherData } from '../utils/types';
import { createSavedLocation } from '../utils/createSavedLocation';

const STORAGE_KEY = 'weather_saved_locations';

type LocationsAction =
  | { type: 'ADD'; payload: SavedLocation }
  | { type: 'REMOVE'; payload: string }
  | { type: 'START_FETCH'; payload: string }
  | { type: 'REQUEST_REFETCH'; payload: string }
  | { type: 'FETCH_SUCCESS'; payload: { id: string; weather: SavedWeatherSnapshot } }
  | { type: 'FETCH_ERROR'; payload: { id: string; error: string } };

const isSameCoords = (
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): boolean =>
  Math.abs(a.latitude - b.latitude) < 0.01 && Math.abs(a.longitude - b.longitude) < 0.01;

const hydrateLocations = (stored: SavedLocation[]): SavedLocation[] =>
  stored.map((item) => ({
    ...item,
    status: 'loading',
    weather: undefined,
    error: undefined,
  }));

const locationsReducer = (state: SavedLocation[], action: LocationsAction): SavedLocation[] => {
  switch (action.type) {
    case 'ADD':
      if (state.some((item) => isSameCoords(item, action.payload))) {
        return state;
      }
      return [action.payload, ...state];

    case 'REMOVE':
      return state.filter((item) => item.id !== action.payload);

    case 'REQUEST_REFETCH':
      return state.map((item) =>
        item.id === action.payload ? { ...item, status: 'loading', error: undefined } : item,
      );

    case 'FETCH_SUCCESS':
      return state.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              status: 'success',
              weather: action.payload.weather,
              error: undefined,
            }
          : item,
      );

    case 'FETCH_ERROR':
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, status: 'error', error: action.payload.error }
          : item,
      );

    default:
      return state;
  }
};

const checkLocationSaved = (locations: SavedLocation[], weather: WeatherData | null): boolean =>
  Boolean(weather && locations.some((item) => isSameCoords(item, weather)));

const handleToggleLocation = (
  locations: SavedLocation[],
  weather: WeatherData,
  units: Units,
  dispatch: React.Dispatch<LocationsAction>,
) => {
  const existing = locations.find((item) => isSameCoords(item, weather));
  if (existing) {
    dispatch({ type: 'REMOVE', payload: existing.id });
    return;
  }
  dispatch({ type: 'ADD', payload: createSavedLocation(weather, units) });
};

export const useSavedLocations = () => {
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(STORAGE_KEY, []);

  const [locations, dispatch] = useReducer(locationsReducer, storedLocations, hydrateLocations);

  useEffect(() => {
    setStoredLocations(locations);
  }, [locations, setStoredLocations]);

  const isLocationSaved = useCallback(
    (weather: WeatherData | null) => checkLocationSaved(locations, weather),
    [locations],
  );

  const toggleLocation = useCallback(
    (weather: WeatherData, units: Units) =>
      handleToggleLocation(locations, weather, units, dispatch),
    [locations],
  );

  const removeLocation = useCallback((id: string) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  const refetchLocation = useCallback((id: string) => {
    dispatch({ type: 'REQUEST_REFETCH', payload: id });
  }, []);

  const completeFetchSuccess = useCallback((id: string, weather: SavedWeatherSnapshot) => {
    dispatch({ type: 'FETCH_SUCCESS', payload: { id, weather } });
  }, []);

  const completeFetchError = useCallback((id: string, error: string) => {
    dispatch({ type: 'FETCH_ERROR', payload: { id, error } });
  }, []);

  return {
    locations,
    isLocationSaved,
    toggleLocation,
    removeLocation,
    refetchLocation,
    completeFetchSuccess,
    completeFetchError,
  };
};
