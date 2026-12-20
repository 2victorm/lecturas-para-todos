import { render, screen } from '@testing-library/react';
import Badge from './Badge';
import CardGrid from './CardGrid';
import Container from './Container';
import EmptyMessage from './EmptyMessage';
import ErrorMessage from './ErrorMessage';
import { BookIcon, MagnifierIcon, SparkIcon, UsersIcon } from './icons';
import Loading from './Loading';
import PageTitle from './PageTitle';

describe('átomos', () => {
  test('Loading muestra el texto por defecto y uno personalizado', () => {
    const { rerender } = render(<Loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');

    rerender(<Loading text="Cargando libros..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando libros...');
  });

  test('ErrorMessage se anuncia como alerta con el mensaje', () => {
    render(<ErrorMessage message="Falló la API" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Falló la API');
  });

  test('EmptyMessage muestra el texto recibido', () => {
    render(<EmptyMessage text="Sin datos" />);
    expect(screen.getByText('Sin datos')).toBeInTheDocument();
  });

  test('Badge aplica el color según la variante', () => {
    const { rerender } = render(<Badge>Neutro</Badge>);
    expect(screen.getByText('Neutro')).toHaveClass('badge', 'bg-slate-100');

    rerender(
      <Badge variant="success" className="mt-2">
        Ok
      </Badge>
    );
    expect(screen.getByText('Ok')).toHaveClass('bg-emerald-100', 'mt-2');

    rerender(<Badge variant="warning">Aviso</Badge>);
    expect(screen.getByText('Aviso')).toHaveClass('bg-amber-100');
  });

  test('PageTitle es un encabezado de nivel 1', () => {
    render(<PageTitle>Título</PageTitle>);
    expect(screen.getByRole('heading', { level: 1, name: 'Título' })).toHaveClass('page-title');
  });

  test('Container y CardGrid envuelven a sus hijos', () => {
    render(
      <Container as="section" className="py-8">
        <CardGrid>
          <p>Hijo</p>
        </CardGrid>
      </Container>
    );
    expect(screen.getByText('Hijo').parentElement).toHaveClass('grid');
    expect(screen.getByText('Hijo').parentElement.parentElement).toHaveClass('max-w-6xl', 'py-8');
  });

  test('Container usa un div por defecto', () => {
    const { container } = render(<Container>Contenido</Container>);
    expect(container.firstChild.tagName).toBe('DIV');
  });

  test('los íconos son decorativos (aria-hidden)', () => {
    const { container } = render(
      <>
        <UsersIcon />
        <BookIcon />
        <SparkIcon />
        <MagnifierIcon />
      </>
    );
    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(4);
    svgs.forEach((svg) => expect(svg).toHaveAttribute('aria-hidden', 'true'));
  });
});
