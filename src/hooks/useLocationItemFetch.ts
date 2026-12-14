import { useEffect } from 'react';
import type { SavedLocation, SavedWeatherSnapshot } from '../utils/types';
import { getErrorMessage } from '../utils/error-mes';
import { fetchWeatherByCoords } from '../utils/weatherApi';

export const useLocationItemFetch = (
  location: SavedLocation,
  onFetchSuccess: (id: string, weather: SavedWeatherSnapshot) => void,
  onFetchError: (id: string, error: string) => void,
) => {
  const { id, latitude, longitude, units, status } = location;

  useEffect(() => {
    if (status !== 'loading') return;

    const controller = new AbortController();

    fetchWeatherByCoords(latitude, longitude, units, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) onFetchSuccess(id, data);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) onFetchError(id, getErrorMessage(err));
      });

    return () => controller.abort();
  }, [id, latitude, longitude, units, status, onFetchSuccess, onFetchError]);
};
