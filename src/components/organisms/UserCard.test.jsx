import { render, screen } from '@testing-library/react';
import UserCard from './UserCard';

const user = {
  id: 1,
  name: 'Camila Rojas',
  loans: [
    {
      id: 1,
      loanDate: '2026-11-20',
      returnDate: '2026-12-20',
      returned: false,
      book: { title: 'Dune', author: 'Frank Herbert', isbn: '978-956-0002-02-8' },
    },
    {
      id: 2,
      loanDate: '2026-10-01',
      returnDate: '2026-10-30',
      returned: true,
      book: { title: 'Fundación', author: 'Isaac Asimov', isbn: '978-956-0002-04-2' },
    },
  ],
};

describe('UserCard', () => {
  test('muestra el nombre del usuario y el detalle de cada libro prestado', () => {
    render(<UserCard user={user} />);

    expect(screen.getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByText('Dune')).toBeInTheDocument();
    expect(screen.getByText(/Frank Herbert · ISBN: 978-956-0002-02-8/)).toBeInTheDocument();
    expect(screen.getByText(/Préstamo: 20-11-2026 · Devolución: 20-12-2026/)).toBeInTheDocument();
  });

  test('distingue préstamos vigentes de devueltos', () => {
    render(<UserCard user={user} />);

    expect(screen.getByText('Prestado')).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });

  test('indica cuando el usuario no tiene préstamos', () => {
    render(<UserCard user={{ ...user, loans: [] }} />);
    expect(screen.getByText('Sin préstamos registrados')).toBeInTheDocument();
  });
});
