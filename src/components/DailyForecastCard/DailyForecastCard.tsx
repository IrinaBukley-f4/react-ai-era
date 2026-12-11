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

const MOCK_FORECAST = [
  { id: '1', label: 'Сегодня', code: 1, max: 18, min: 11 },
  { id: '2', label: 'Завтра', code: 0, max: 21, min: 13 },
  { id: '3', label: 'Вс, 13 дек.', code: 61, max: 15, min: 9 },
];

const DailyForecastCard: React.FC = () => {
  return (
    <ForecastWrapper>
      <ForecastTitle>Прогноз на 3 дня</ForecastTitle>

      <DaysList>
        {MOCK_FORECAST.map((day) => {
          const { label, icon } = getWeatherInfo(day.code);
          return (
            <DayCard key={day.id}>
              <DayName>{day.label}</DayName>
              <DayIcon aria-label={label} title={label}>
                {icon}
              </DayIcon>
              <TempRange>
                <MaxTemp>{day.max}°</MaxTemp>
                <MinTemp>{day.min}°</MinTemp>
              </TempRange>
            </DayCard>
          );
        })}
      </DaysList>
    </ForecastWrapper>
  );
};

export default DailyForecastCard;
