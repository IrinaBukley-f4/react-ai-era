import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DetailOverlay } from './components/DetailOverlay/DetailOverlay';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { Layout } from './pages/Layout/Layout';
import { ListPage } from './pages/ListPage/ListPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<ListPage />} />
        <Route path="/character/:id" element={<DetailOverlay />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}
