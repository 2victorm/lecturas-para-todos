import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import Loading from '../components/atoms/Loading';
import MainLayout from '../components/templates/MainLayout';

// Lazy loading: cada página se descarga solo cuando se visita su ruta.
const Home = lazy(() => import('../pages/Home'));
const UsersPage = lazy(() => import('../pages/UsersPage'));
const BooksPage = lazy(() => import('../pages/BooksPage'));
const NotFound = lazy(() => import('../pages/NotFound'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading text="Cargando página..." />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/libros" element={<BooksPage />} />
          <Route path="/libros/:genre" element={<BooksPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
