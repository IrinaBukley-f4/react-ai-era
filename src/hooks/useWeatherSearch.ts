import { useEffect, useState } from 'react';
import type { DailyForecastItem, SearchPayload, Units, WeatherData } from '../utils/types';
import { getErrorMessage } from '../utils/error-mes';
import { fetchWeatherByCity } from '../utils/weatherApi';

interface SearchRequest extends SearchPayload {
  requestId: number;
}

export const useWeatherSearch = () => {
  const [units, setUnits] = useState<Units>('metric');
  const [searchResult, setSearchResult] = useState<SearchRequest | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<DailyForecastItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startSearch = (payload: SearchPayload) => {
    setWeather(null);
    setForecast([]);
    setError(null);
    setIsLoading(true);
    setSearchResult((prev) => ({
      ...payload,
      requestId: (prev?.requestId ?? 0) + 1,
    }));
  };

  const handleUnitsChange = (newUnits: Units) => {
    setUnits(newUnits);
    if (searchResult?.city && newUnits !== searchResult.units) {
      startSearch({ city: searchResult.city, units: newUnits });
    }
  };

  useEffect(() => {
    if (!searchResult?.city) return;
    const controller = new AbortController();

    fetchWeatherByCity(searchResult.city, searchResult.units, controller.signal)
      .then((res) => {
        setWeather(res.weather);
        setForecast(res.forecast);
      })
      .catch((err) => {
        if (!(err instanceof DOMException && err.name === 'AbortError')) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [searchResult?.city, searchResult?.units, searchResult?.requestId]);

  return { units, weather, forecast, isLoading, error, startSearch, handleUnitsChange };
};
