import { formatDate } from '../../utils/formatDate';
import Badge from '../atoms/Badge';

// Fila con el libro prestado a un usuario y el estado del préstamo.
export default function UserLoanItem({ loan }) {
  return (
    <li className="rounded-lg bg-slate-50 p-3 text-sm">
      <p className="font-medium text-slate-800">{loan.book.title}</p>
      <p className="text-slate-600">
        {loan.book.author} · ISBN: {loan.book.isbn}
      </p>
      <p className="mt-1 text-slate-500">
        Préstamo: {formatDate(loan.loanDate)} · Devolución: {formatDate(loan.returnDate)}
      </p>
      <Badge variant={loan.returned ? 'success' : 'warning'} className="mt-2">
        {loan.returned ? 'Devuelto' : 'Prestado'}
      </Badge>
    </li>
  );
}
