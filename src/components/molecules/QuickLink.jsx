import { Link } from 'react-router';

export default function QuickLink({ to, label, Icon }) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center gap-3 rounded-lg p-3 text-center text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
    >
      <Icon />
      {label}
    </Link>
  );
}
