import { Link } from 'react-router';
import Container from '../components/atoms/Container';

export default function NotFound() {
  return (
    <Container as="section" className="py-20 text-center">
      <h1 className="text-3xl font-bold text-ink-900">Página no encontrada</h1>
      <p className="mt-2 text-slate-600">La ruta que buscas no existe.</p>
      <Link to="/" className="btn-primary mt-6 inline-block">
        Volver al inicio
      </Link>
    </Container>
  );
}
