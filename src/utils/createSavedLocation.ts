import type { WeatherData, Units, SavedLocation } from './types';

export const createSavedLocation = (weather: WeatherData, units: Units): SavedLocation => {
  const tempC = units === 'imperial' ? ((weather.tempC - 32) * 5) / 9 : weather.tempC;
  return {
    id: crypto.randomUUID(),
    name: weather.cityName,
    country: weather.country,
    latitude: weather.latitude,
    longitude: weather.longitude,
    units,
    status: 'success',
    weather: {
      tempC: Math.round(tempC),
      code: weather.code,
      fetchedAt: Date.now(),
    },
  };
};
