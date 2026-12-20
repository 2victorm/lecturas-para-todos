import UserLoanItem from '../molecules/UserLoanItem';

export default function UserCard({ user }) {
  return (
    <article className="card" data-testid="user-card">
      <h3 className="text-lg font-semibold text-ink-900">{user.name}</h3>

      {user.loans.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">Sin préstamos registrados</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {user.loans.map((loan) => (
            <UserLoanItem key={loan.id} loan={loan} />
          ))}
        </ul>
      )}
    </article>
  );
}
