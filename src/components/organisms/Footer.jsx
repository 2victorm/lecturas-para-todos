import Container from '../atoms/Container';
import FooterColumn from '../molecules/FooterColumn';

const columns = [
  {
    title: 'Biblioteca',
    lines: ['Lecturas para Todos', 'Sistema de consulta de préstamos'],
  },
  {
    title: 'Catálogo',
    lines: ['Ficción · Ciencia Ficción · Misterio', 'Fantasía · Drama · Poesía'],
  },
  {
    title: 'Proyecto académico',
    lines: ['Desarrollo Frontend II (PFY2202)', 'Datos de ejemplo'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-slate-300">
      <Container className="grid gap-6 py-8 text-sm sm:grid-cols-3">
        {columns.map((column) => (
          <FooterColumn key={column.title} {...column} />
        ))}
      </Container>
    </footer>
  );
}
