import { Link } from 'react-router';

// Atajo al último género consultado (guardado en localStorage).
export default function LastGenreLink({ genre }) {
  return (
    <p className="mt-2 text-center text-sm text-slate-500">
      Último género consultado:{' '}
      <Link
        to={`/libros/${encodeURIComponent(genre)}`}
        className="font-semibold text-brand-700 underline"
      >
        {genre}
      </Link>
    </p>
  );
}
