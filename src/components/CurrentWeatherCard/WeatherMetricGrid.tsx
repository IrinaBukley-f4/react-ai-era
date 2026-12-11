import { MetricBox, MetricLabel, MetricsGrid, MetricValue } from './CurrentWeatherCard.styles';

interface WeatherMetricGridProps {
  apparentTemp: number;
  pressureMmHg: number;
  humidity: number;
  wind: number;
  tempUnit: string;
  windUnit: string;
}

const WeatherMetricGrid: React.FC<WeatherMetricGridProps> = ({
  apparentTemp,
  pressureMmHg,
  humidity,
  wind,
  tempUnit,
  windUnit,
}) => {
  return (
    <MetricsGrid>
      <MetricBox>
        <MetricLabel>Ощущается как</MetricLabel>
        <MetricValue>
          {Math.round(apparentTemp)}
          {tempUnit}
        </MetricValue>
      </MetricBox>

      <MetricBox>
        <MetricLabel>Давление</MetricLabel>
        <MetricValue>{pressureMmHg} мм рт. ст.</MetricValue>
      </MetricBox>

      <MetricBox>
        <MetricLabel>Влажность</MetricLabel>
        <MetricValue>{humidity}%</MetricValue>
      </MetricBox>

      <MetricBox>
        <MetricLabel>Ветер</MetricLabel>
        <MetricValue>
          {Math.round(wind)} {windUnit}
        </MetricValue>
      </MetricBox>
    </MetricsGrid>
  );
};

export default WeatherMetricGrid;
