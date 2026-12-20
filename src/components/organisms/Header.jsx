import Container from '../atoms/Container';
import NavItem from '../molecules/NavItem';

export default function Header() {
  return (
    <header className="bg-ink-900">
      <Container className="flex flex-col items-center gap-3 py-4 sm:flex-row sm:justify-between">
        <span className="text-xl font-bold tracking-wide text-white">
          <span aria-hidden="true">📚</span> Lecturas para Todos
        </span>
        <nav aria-label="Navegación principal" className="flex gap-6">
          <NavItem to="/" end>
            Inicio
          </NavItem>
          <NavItem to="/usuarios">Usuarios</NavItem>
          <NavItem to="/libros">Libros</NavItem>
        </nav>
      </Container>
    </header>
  );
}
