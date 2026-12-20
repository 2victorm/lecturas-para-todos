import { NavLink } from 'react-router';

const linkClass = ({ isActive }) =>
  `border-b-2 px-1 py-2 text-sm font-semibold ${
    isActive ? 'border-white text-white' : 'border-transparent text-slate-300 hover:text-white'
  }`;

export default function NavItem({ to, end = false, children }) {
  return (
    <NavLink to={to} end={end} className={linkClass}>
      {children}
    </NavLink>
  );
}
