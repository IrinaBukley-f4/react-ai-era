import type { WeatherData, Units, SavedLocation } from './types';

export const createSavedLocation = (weather: WeatherData, units: Units): SavedLocation => ({
  id: crypto.randomUUID(),
  name: weather.cityName,
  country: weather.country,
  latitude: weather.latitude,
  longitude: weather.longitude,
  units,
  status: 'success',
  weather: {
    tempC: Math.round(weather.temp),
    code: weather.code,
    fetchedAt: Date.now(),
  },
});
