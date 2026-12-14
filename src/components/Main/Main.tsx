import type {
  DailyForecastItem,
  SavedLocation,
  SavedWeatherSnapshot,
  SearchPayload,
  Units,
  WeatherData,
} from '../../utils/types';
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
  isSaved: boolean;
  onToggleSave: () => void;
  locations: SavedLocation[];
  onRemoveLocation: (id: string) => void;
  onRefetchLocation: (id: string) => void;
  onStartFetchLocation: (id: string) => void;
  onFetchSuccess: (id: string, weather: SavedWeatherSnapshot) => void;
  onFetchError: (id: string, error: string) => void;
}

const Main = ({
  onSearch,
  onUnitsChange,
  weather,
  units,
  forecast,
  isLoading,
  error,
  isSaved,
  onToggleSave,
  locations,
  onRemoveLocation,
  onRefetchLocation,
  onStartFetchLocation,
  onFetchSuccess,
  onFetchError,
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
            isSaved={isSaved}
            onToggleSave={onToggleSave}
          />
          <DailyForecastCard forecast={forecast} units={units} isLoading={isLoading} />
        </LeftColumn>
        <RightColumn>
          <SavedLocationsList
            locations={locations}
            onRemove={onRemoveLocation}
            onRefetch={onRefetchLocation}
            onStartFetch={onStartFetchLocation}
            onFetchSuccess={onFetchSuccess}
            onFetchError={onFetchError}
          />
        </RightColumn>
      </MainContainer>
    </MainWrapper>
  );
};

export default Main;
