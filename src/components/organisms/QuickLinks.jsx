import Container from '../atoms/Container';
import { BookIcon, MagnifierIcon, SparkIcon, UsersIcon } from '../atoms/icons';
import QuickLink from '../molecules/QuickLink';

const quickLinks = [
  { to: '/usuarios', label: 'Usuarios y préstamos', Icon: UsersIcon },
  { to: '/libros', label: 'Catálogo por género', Icon: BookIcon },
  { to: '/libros/Ciencia%20Ficci%C3%B3n', label: 'Novedades de ciencia ficción', Icon: SparkIcon },
  { to: '/libros/Misterio', label: 'Libros de misterio', Icon: MagnifierIcon },
];

export default function QuickLinks() {
  return (
    <section className="bg-ink-800" aria-label="Accesos rápidos">
      <Container as="ul" className="grid grid-cols-2 gap-4 py-8 lg:grid-cols-4">
        {quickLinks.map((link) => (
          <li key={link.to}>
            <QuickLink {...link} />
          </li>
        ))}
      </Container>
    </section>
  );
}
