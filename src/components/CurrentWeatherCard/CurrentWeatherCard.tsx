import React from 'react';
import { getWeatherInfo } from '../../utils/weather-code';
import {
  CardWrapper,
  MainWeatherRow,
  TemperatureValue,
  ConditionBadge,
  ErrorBox,
} from './CurrentWeatherCard.styles';
import type { Units, WeatherData } from '../../utils/types';
import WeatherMetricGrid from './WeatherMetricGrid';
import CurrentWeatherSkeleton from './CurrentWeatherSkeleton';
import CurrentWeatherHeader from './CurrentWeatherHeader';

interface CurrentWeatherCardProps {
  weather: WeatherData | null;
  units?: Units;
  isSaved?: boolean;
  onToggleSave?: () => void;
  isLoading: boolean;
  error: string | null;
}

const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  weather,
  units = 'metric',
  isSaved = false,
  isLoading,
  error,
  onToggleSave,
}) => {
  if (isLoading) return <CurrentWeatherSkeleton />;
  if (error)
    return (
      <CardWrapper role="alert">
        <ErrorBox>{error}</ErrorBox>
      </CardWrapper>
    );
  if (!weather) return null;

  const { cityName, country, tempC, apparentTemp, humidity, pressure, wind, code } = weather;
  const { label, icon } = getWeatherInfo(code);
  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const windUnit = units === 'imperial' ? 'mph' : 'м/с';

  return (
    <CardWrapper>
      <CurrentWeatherHeader
        cityName={cityName}
        country={country}
        isSaved={isSaved}
        onToggleSave={onToggleSave}
      />
      <MainWeatherRow>
        <TemperatureValue>
          {Math.round(tempC)}
          {tempUnit}
        </TemperatureValue>
        <ConditionBadge>
          <span aria-label={label}> {icon} </span>
          <span>{label}</span>
        </ConditionBadge>
      </MainWeatherRow>
      <WeatherMetricGrid
        apparentTemp={apparentTemp}
        pressureMmHg={Math.round(pressure * 0.750062)}
        humidity={humidity}
        wind={wind}
        tempUnit={tempUnit}
        windUnit={windUnit}
      />
    </CardWrapper>
  );
};

export default CurrentWeatherCard;
