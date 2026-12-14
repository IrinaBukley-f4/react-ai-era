import type { DailyForecastItem, Units, WeatherData } from './types';
import { createHttpError } from './error-mes';

const GEO_API_URL = ['https://', 'geocoding-api.', 'open-meteo.com', '/v1/search?'].join('');
const WEATHER_API_URL = ['https://', 'api.', 'open-meteo.com', '/v1/forecast?'].join('');

const fetchCityCoords = async (city: string, signal: AbortSignal) => {
  const params = new URLSearchParams({ name: city, count: '1', language: 'ru', format: 'json' });
  const response = await fetch(GEO_API_URL + params.toString(), { signal });
  if (!response.ok) throw createHttpError(response.status);

  const data = await response.json();
  if (!data.results?.length) throw createHttpError(404);
  return data.results[0] as { latitude: number; longitude: number; name: string; country?: string };
};

const mapForecastData = (daily: {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}): DailyForecastItem[] =>
  daily.time.map((date, i) => ({
    date,
    code: daily.weather_code[i],
    maxTemp: Math.round(daily.temperature_2m_max[i]),
    minTemp: Math.round(daily.temperature_2m_min[i]),
  }));

export const fetchWeatherByCity = async (
  city: string,
  units: Units,
  signal: AbortSignal,
): Promise<{ weather: WeatherData; forecast: DailyForecastItem[] }> => {
  const { latitude, longitude, name, country } = await fetchCityCoords(city, signal);
  const isImperial = units === 'imperial';

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    forecast_days: '3',
    timezone: 'auto',
    ...(isImperial
      ? { temperature_unit: 'fahrenheit', wind_speed_unit: 'mph', precipitation_unit: 'inch' }
      : { wind_speed_unit: 'ms' }),
  });

  const response = await fetch(WEATHER_API_URL + params.toString(), { signal });
  if (!response.ok) throw createHttpError(response.status);

  const { current, daily } = await response.json();

  return {
    weather: {
      cityName: name,
      country: country ?? '',
      latitude: latitude,
      longitude: longitude,
      tempC: Math.round(current.temperature_2m),
      apparentTemp: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      wind: Math.round(current.wind_speed_10m),
      pressure: Math.round(current.surface_pressure),
      code: current.weather_code,
    },
    forecast: mapForecastData(daily),
  };
};
export const fetchWeatherByCoords = async (
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<{ tempC: number; code: number; fetchedAt: number }> => {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    timezone: 'auto',
    ...(units === 'imperial' ? { temperature_unit: 'fahrenheit' } : {}),
  });

  const response = await fetch(WEATHER_API_URL + params.toString(), { signal });
  if (!response.ok) throw createHttpError(response.status);

  const { current } = await response.json();

  return {
    tempC: Math.round(current.temperature_2m),
    code: current.weather_code,
    fetchedAt: Date.now(),
  };
};
