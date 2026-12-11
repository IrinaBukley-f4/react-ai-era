import type { SearchPayload, Units } from '../../utils/types';
import CurrentWeatherCard from '../CurrentWeatherCard/CurrentWeatherCard';
import DailyForecastCard from '../DailyForecastCard/DailyForecastCard';
import SavedLocationsList from '../SavedLocationsList/SavedLocationsList';
import SearchBar from '../SearchBar/SearchBar';
import { LeftColumn, MainContainer, MainWrapper, RightColumn } from './Main.styles';

interface MainProps {
  onSearch: (payload: SearchPayload) => void;
  units: Units;
  onUnitsChange: (units: Units) => void;
  searchResult: SearchPayload | null;
}

const Main = ({ onSearch, units, onUnitsChange, searchResult }: MainProps) => {
  return (
    <MainWrapper>
      <MainContainer>
        <LeftColumn>
          <SearchBar onSearch={onSearch} units={units} onUnitsChange={onUnitsChange} />
          <CurrentWeatherCard
            weather={{
              cityName: 'Минск',
              country: 'Беларусь',
              temp: 18,
              humidity: 62,
              wind: 12,
              code: 1,
              pressure: 1015,
              apparentTemp: 20,
            }}
            onToggleSave={() => {}}
          />
          <DailyForecastCard />
        </LeftColumn>
        <RightColumn>
          <SavedLocationsList />
        </RightColumn>
      </MainContainer>
      <pre>{JSON.stringify(searchResult)}</pre>
    </MainWrapper>
  );
};

export default Main;
