export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface WeatherData {
  cityName: string;
  country?: string;
  temp: number;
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
