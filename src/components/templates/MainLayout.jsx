import { Outlet } from 'react-router';
import Footer from '../organisms/Footer';
import Header from '../organisms/Header';

// Plantilla común: encabezado con navegación, contenido de la página (Outlet) y pie.
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
