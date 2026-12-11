import { GlobalStyle } from './styles/GlobalStyle';
import Header from './components/Header/Header';
import { AppLayout } from './styles/App.styles';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';
import { useState } from 'react';
import type { SearchPayload, Units } from './utils/types';

export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const [searchResult, setSearchResult] = useState<SearchPayload | null>(null);

  const handleSearch = (payload: SearchPayload) => {
    setSearchResult(payload);
    console.log('Ищем погоду:', payload);
  };

  return (
    <AppLayout>
      <GlobalStyle />
      <Header />
      <Main
        units={units}
        onUnitsChange={(newUnits: Units) => setUnits(newUnits)}
        onSearch={handleSearch}
        searchResult={searchResult}
      />
      <Footer />
    </AppLayout>
  );
}
