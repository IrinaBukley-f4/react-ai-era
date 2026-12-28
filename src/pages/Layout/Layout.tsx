import { Outlet } from 'react-router-dom';
import { Header } from '../../components/Header/Header.tsx';
import { Footer } from '../../components/Footer/Footer.tsx';
import { Page, Main } from './Layout.style.ts';

export const Layout = () => {
  return (
    <Page>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </Page>
  );
};
