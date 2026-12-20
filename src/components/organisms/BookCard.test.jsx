import { render, screen } from '@testing-library/react';
import BookCard from './BookCard';

const baseBook = {
  id: 1,
  title: 'Cien años de soledad',
  author: 'Gabriel García Márquez',
  isbn: '978-956-0001-01-1',
  totalCopies: 3,
  loanedCopies: 1,
  availableCopies: 2,
  loans: [
    {
      id: 10,
      loanDate: '2026-11-20',
      returnDate: '2026-12-20',
      user: { id: 1, name: 'Camila Rojas' },
    },
  ],
};

describe('BookCard', () => {
  test('muestra título, autor, ISBN y número de copias', () => {
    render(<BookCard book={baseBook} />);

    expect(screen.getByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument();
    expect(screen.getByText('Gabriel García Márquez')).toBeInTheDocument();
    expect(screen.getByText('ISBN: 978-956-0001-01-1')).toBeInTheDocument();
    expect(screen.getByText('Prestadas: 1')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 2')).toBeInTheDocument();
    expect(screen.getByText('Total: 3')).toBeInTheDocument();
  });

  test('lista los usuarios con copias actualmente prestadas y sus fechas', () => {
    render(<BookCard book={baseBook} />);

    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText(/20-11-2026/)).toBeInTheDocument();
    expect(screen.getByText(/20-12-2026/)).toBeInTheDocument();
  });

  test('indica cuando no hay préstamos activos', () => {
    render(<BookCard book={{ ...baseBook, loans: [], loanedCopies: 0, availableCopies: 3 }} />);
    expect(screen.getByText('Sin préstamos activos')).toBeInTheDocument();
  });
});
