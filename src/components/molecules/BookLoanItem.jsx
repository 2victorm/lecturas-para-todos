import { formatDate } from '../../utils/formatDate';

// Fila "usuario · desde · devuelve" dentro de la tarjeta de un libro.
export default function BookLoanItem({ loan }) {
  return (
    <li>
      <span className="font-medium">{loan.user.name}</span> · desde {formatDate(loan.loanDate)} ·
      devuelve {formatDate(loan.returnDate)}
    </li>
  );
}
