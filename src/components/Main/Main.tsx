import CurrentWeatherCard from '../CurrentWeatherCard/CurrentWeatherCard';
import DailyForecastCard from '../DailyForecastCard/DailyForecastCard';
import SavedLocationsList from '../SavedLocationsList/SavedLocationsList';
import SearchBar from '../SearchBar/SearchBar';
import { LeftColumn, MainContainer, MainWrapper, RightColumn } from './Main.styles';

const Main = () => {
  return (
    <MainWrapper>
      <MainContainer>
        <LeftColumn>
          <SearchBar />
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
    </MainWrapper>
  );
};

export default Main;
