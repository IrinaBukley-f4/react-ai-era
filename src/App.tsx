import { GlobalStyle } from './styles/GlobalStyle';
import Header from './components/Header/Header';
import { AppLayout } from './styles/App.styles';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';

export function App() {
  return (
    <AppLayout>
      <GlobalStyle />
      <Header />
      <Main />
      <Footer />
    </AppLayout>
  );
}
