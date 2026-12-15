import React from 'react';
import { getWeatherInfo } from '../../utils/weather-code';
import {
  ForecastWrapper,
  ForecastTitle,
  DaysList,
  DayCard,
  DayName,
  DayIcon,
  TempRange,
  MaxTemp,
  MinTemp,
} from './DailyForecastCard.styles';
import type { DailyForecastItem, Units } from '../../utils/types';

interface DailyForecastCardProps {
  forecast: DailyForecastItem[];
  units?: Units;
  isLoading?: boolean;
}

const formatDayLabel = (dateStr: string, index: number): string => {
  if (index === 0) return 'Сегодня';
  if (index === 1) return 'Завтра';

  const date = new Date(dateStr);
  return date.toLocaleDateString('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
};

const DailyForecastCard: React.FC<DailyForecastCardProps> = ({
  forecast,
  units = 'metric',
  isLoading = false,
}) => {
  if (isLoading || forecast.length === 0) {
    return null;
  }

  const tempUnit = units === 'imperial' ? '°F' : '°C';

  return (
    <ForecastWrapper>
      <ForecastTitle>Прогноз на 3 дня</ForecastTitle>
      <DaysList>
        {forecast.map((day, index) => {
          const { icon, label } = getWeatherInfo(day.code);
          return (
            <DayCard key={day.date}>
              <DayName>{formatDayLabel(day.date, index)}</DayName>
              <DayIcon aria-label={label}>{icon}</DayIcon>
              <TempRange>
                <MaxTemp>
                  {day.maxTemp}
                  {tempUnit}
                </MaxTemp>
                <MinTemp>
                  {day.minTemp}
                  {tempUnit}
                </MinTemp>
              </TempRange>
            </DayCard>
          );
        })}
      </DaysList>
    </ForecastWrapper>
  );
};

export default DailyForecastCard;
