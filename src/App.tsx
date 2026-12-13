import { GlobalStyle } from './styles/GlobalStyle';
import Header from './components/Header/Header';
import { AppLayout } from './styles/App.styles';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';
import { useWeatherSearch } from './hooks/useWeatherSearch';

export function App() {
  const { units, weather, forecast, isLoading, error, startSearch, handleUnitsChange } =
    useWeatherSearch();

  return (
    <AppLayout>
      <GlobalStyle />
      <Header />
      <Main
        units={units}
        onUnitsChange={handleUnitsChange}
        onSearch={startSearch}
        weather={weather}
        forecast={forecast}
        isLoading={isLoading}
        error={error}
      />
      <Footer />
    </AppLayout>
  );
}
