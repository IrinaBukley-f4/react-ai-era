import type { DailyForecastItem, SearchPayload, Units, WeatherData } from '../../utils/types';
import CurrentWeatherCard from '../CurrentWeatherCard/CurrentWeatherCard';
import DailyForecastCard from '../DailyForecastCard/DailyForecastCard';
import SavedLocationsList from '../SavedLocationsList/SavedLocationsList';
import SearchBar from '../SearchBar/SearchBar';
import { LeftColumn, MainContainer, MainWrapper, RightColumn } from './Main.styles';

interface MainProps {
  onSearch: (payload: SearchPayload) => void;
  units: Units;
  onUnitsChange: (units: Units) => void;
  weather: WeatherData | null;
  forecast: DailyForecastItem[];
  isLoading: boolean;
  error: string | null;
}

const Main = ({
  onSearch,
  units,
  onUnitsChange,
  weather,
  forecast,
  isLoading,
  error,
}: MainProps) => {
  return (
    <MainWrapper>
      <MainContainer>
        <LeftColumn>
          <SearchBar onSearch={onSearch} units={units} onUnitsChange={onUnitsChange} />
          <CurrentWeatherCard
            weather={weather}
            units={units}
            isLoading={isLoading}
            error={error}
            onToggleSave={() => {}}
          />
          <DailyForecastCard forecast={forecast} units={units} isLoading={isLoading} />
        </LeftColumn>
        <RightColumn>
          <SavedLocationsList />
        </RightColumn>
      </MainContainer>
    </MainWrapper>
  );
};

export default Main;
