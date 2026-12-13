import React from 'react';
import { getWeatherInfo } from '../../utils/weather-code';
import {
  CardWrapper,
  CardHeader,
  LocationInfo,
  CityTitle,
  CountryText,
  SaveButton,
  MainWeatherRow,
  TemperatureValue,
  ConditionBadge,
  ErrorBox,
} from './CurrentWeatherCard.styles';
import type { Units, WeatherData } from '../../utils/types';
import WeatherMetricGrid from './WeatherMetricGrid';
import CurrentWeatherSkeleton from './CurrentWeatherSkeleton';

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

  const { cityName, country, temp, apparentTemp, humidity, pressure, wind, code } = weather;
  const { label, icon } = getWeatherInfo(code);
  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const windUnit = units === 'imperial' ? 'mph' : 'м/с';

  return (
    <CardWrapper>
      <CardHeader>
        <LocationInfo>
          <CityTitle>
            {cityName}
            {country ? `, ${country}` : ''}
          </CityTitle>
          {country && <CountryText>{country}</CountryText>}
        </LocationInfo>
        <SaveButton type="button" $isSaved={isSaved} onClick={onToggleSave}>
          {isSaved ? '★ Сохранено' : '☆ Сохранить'}
        </SaveButton>
      </CardHeader>
      <MainWeatherRow>
        <TemperatureValue>
          {Math.round(temp)}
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
