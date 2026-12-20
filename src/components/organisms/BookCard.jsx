import CopyBadges from '../molecules/CopyBadges';
import BookLoanItem from '../molecules/BookLoanItem';

export default function BookCard({ book }) {
  return (
    <article className="card" data-testid="book-card">
      <h3 className="text-lg font-semibold text-ink-900">{book.title}</h3>
      <p className="text-slate-600">{book.author}</p>
      <p className="text-sm text-slate-500">ISBN: {book.isbn}</p>

      <CopyBadges
        loaned={book.loanedCopies}
        available={book.availableCopies}
        total={book.totalCopies}
      />

      <div className="mt-3 border-t border-slate-100 pt-3">
        <h4 className="text-sm font-semibold text-slate-700">Prestado a</h4>
        {book.loans.length === 0 ? (
          <p className="text-sm text-slate-500">Sin préstamos activos</p>
        ) : (
          <ul className="mt-1 space-y-1 text-sm text-slate-600">
            {book.loans.map((loan) => (
              <BookLoanItem key={loan.id} loan={loan} />
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
