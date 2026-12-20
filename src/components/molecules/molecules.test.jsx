import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { UsersIcon } from '../atoms/icons';
import BookLoanItem from './BookLoanItem';
import CopyBadges from './CopyBadges';
import FooterColumn from './FooterColumn';
import GenreChip from './GenreChip';
import LastGenreLink from './LastGenreLink';
import NavItem from './NavItem';
import QuickLink from './QuickLink';
import UserLoanItem from './UserLoanItem';

const inRouter = (ui, route = '/') => render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);

describe('moléculas', () => {
  test('NavItem marca el enlace activo según la ruta', () => {
    inRouter(
      <>
        <NavItem to="/" end>
          Inicio
        </NavItem>
        <NavItem to="/usuarios">Usuarios</NavItem>
      </>,
      '/usuarios'
    );
    expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveClass('border-white');
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveClass('border-transparent');
  });

  test('GenreChip codifica el género en la URL', () => {
    inRouter(<GenreChip genre="Ciencia Ficción" />);
    expect(screen.getByRole('link', { name: 'Ciencia Ficción' })).toHaveAttribute(
      'href',
      '/libros/Ciencia%20Ficci%C3%B3n'
    );
  });

  test('FooterColumn muestra el título y cada línea', () => {
    render(<FooterColumn title="Catálogo" lines={['Línea 1', 'Línea 2']} />);
    expect(screen.getByText('Catálogo')).toBeInTheDocument();
    expect(screen.getByText('Línea 1')).toHaveClass('mt-2');
    expect(screen.getByText('Línea 2')).not.toHaveClass('mt-2');
  });

  test('QuickLink muestra el texto y apunta a la ruta', () => {
    inRouter(<QuickLink to="/usuarios" label="Usuarios" Icon={UsersIcon} />);
    expect(screen.getByRole('link', { name: 'Usuarios' })).toHaveAttribute('href', '/usuarios');
  });

  test('CopyBadges muestra prestadas, disponibles y total', () => {
    render(<CopyBadges loaned={1} available={2} total={3} />);
    expect(screen.getByText('Prestadas: 1')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 2')).toBeInTheDocument();
    expect(screen.getByText('Total: 3')).toBeInTheDocument();
  });

  test('BookLoanItem muestra usuario y fechas formateadas', () => {
    render(
      <ul>
        <BookLoanItem
          loan={{ id: 1, loanDate: '2026-11-20', returnDate: '2026-12-20', user: { name: 'Ana' } }}
        />
      </ul>
    );
    expect(screen.getByText('Ana')).toBeInTheDocument();
    expect(screen.getByRole('listitem')).toHaveTextContent('desde 20-11-2026 · devuelve 20-12-2026');
  });

  test('UserLoanItem distingue préstamos vigentes y devueltos', () => {
    const loan = {
      id: 1,
      loanDate: '2026-11-20',
      returnDate: '2026-12-20',
      returned: false,
      book: { title: 'Dune', author: 'Frank Herbert', isbn: '1' },
    };
    const { rerender } = render(
      <ul>
        <UserLoanItem loan={loan} />
      </ul>
    );
    expect(screen.getByText('Prestado')).toBeInTheDocument();

    rerender(
      <ul>
        <UserLoanItem loan={{ ...loan, returned: true }} />
      </ul>
    );
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });

  test('LastGenreLink enlaza al último género consultado', () => {
    inRouter(<LastGenreLink genre="Misterio" />);
    expect(screen.getByRole('link', { name: 'Misterio' })).toHaveAttribute('href', '/libros/Misterio');
  });
});
