export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedWeatherSnapshot {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SavedLocation {
  id: string;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: SavedWeatherSnapshot;
  status: Status;
  error?: string;
}

export interface WeatherData {
  cityName: string;
  country?: string;
  latitude: number;
  longitude: number;
  tempC: number;
  apparentTemp: number;
  humidity: number;
  pressure: number;
  wind: number;
  code: number;
}

export interface SearchPayload {
  city: string;
  units: Units;
}

export interface DailyForecastItem {
  date: string;
  code: number;
  maxTemp: number;
  minTemp: number;
}

export type LocationStatus = 'idle' | 'loading' | 'success' | 'error';

export interface StoredLocationMeta {
  id: string;
  cityName: string;
  country: string;
  latitude: number;
  longitude: number;
}
