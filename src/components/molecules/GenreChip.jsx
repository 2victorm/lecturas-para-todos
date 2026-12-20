import { NavLink } from 'react-router';

export default function GenreChip({ genre }) {
  return (
    <NavLink
      to={`/libros/${encodeURIComponent(genre)}`}
      className={({ isActive }) => `chip ${isActive ? 'chip-active' : ''}`}
    >
      {genre}
    </NavLink>
  );
}
