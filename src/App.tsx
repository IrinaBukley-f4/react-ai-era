import { GlobalStyle } from './styles/GlobalStyle';
import Header from './components/Header/Header';
import { AppLayout } from './styles/App.styles';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

export function App() {
  const { units, weather, forecast, isLoading, error, startSearch, handleUnitsChange } =
    useWeatherSearch();
  const {
    locations,
    toggleLocation,
    removeLocation,
    refetchLocation,
    isLocationSaved,
    completeFetchSuccess,
    completeFetchError,
  } = useSavedLocations();

  return (
    <AppLayout>
      <GlobalStyle />
      <Header />
      {/* состояние опсутить в Main */}
      <Main
        units={units}
        onUnitsChange={handleUnitsChange}
        onSearch={startSearch}
        weather={weather}
        forecast={forecast}
        isLoading={isLoading}
        error={error}
        locations={locations}
        isSaved={isLocationSaved(weather)}
        onToggleSave={() => weather && toggleLocation(weather, units)}
        onRemoveLocation={removeLocation}
        onRefetchLocation={refetchLocation}
        onFetchSuccess={completeFetchSuccess}
        onFetchError={completeFetchError}
      />
      <ErrorBoundary>
        <Footer />
      </ErrorBoundary>
    </AppLayout>
  );
}
