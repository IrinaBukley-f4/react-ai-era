import { describe, expect, it } from 'vitest';
import { getWeatherInfo } from './weather-code';

describe('getWeatherInfo', () => {
  it('returns clear sky info for code 0', () => {
    expect(getWeatherInfo(0)).toEqual({ label: 'Ясно', icon: '☀️' });
  });

  it.each([1, 2, 3])('returns cloudy info for code %i', (code) => {
    const info = getWeatherInfo(code);
    expect(info.label).toBe('Облачно');
    expect(info.icon).toBeTruthy();
  });

  it.each([51, 53, 55, 61, 63, 65, 80, 81, 82])('returns rain info for code %i', (code) => {
    const info = getWeatherInfo(code);
    expect(info.label).toBe('Дождь');
    expect(info.icon).toBeTruthy();
  });

  it.each([71, 73, 75, 77, 85, 86])('returns snow info for code %i', (code) => {
    const info = getWeatherInfo(code);
    expect(info.label).toBe('Снег');
    expect(info.icon).toBeTruthy();
  });

  it.each([95, 96, 99])('returns thunderstorm info for code %i', (code) => {
    const info = getWeatherInfo(code);
    expect(info.label).toBe('Гроза');
    expect(info.icon).toBeTruthy();
  });

  it('returns fallback info for unknown weather code', () => {
    const info = getWeatherInfo(999);
    expect(info.label).toBe('Переменная облачность');
    expect(info.icon).toBeTruthy();
  });
});
