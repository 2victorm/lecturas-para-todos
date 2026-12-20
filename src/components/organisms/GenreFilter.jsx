import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGenres } from '../../store/genresSlice';
import ErrorMessage from '../atoms/ErrorMessage';
import Loading from '../atoms/Loading';
import GenreChip from '../molecules/GenreChip';

export default function GenreFilter() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.genres);

  useEffect(() => {
    dispatch(fetchGenres());
  }, [dispatch]);

  if (status === 'failed') {
    return <ErrorMessage message={error} />;
  }

  if (status !== 'succeeded') {
    return <Loading text="Cargando géneros..." />;
  }

  return (
    <nav aria-label="Filtro por género" className="flex flex-wrap gap-2">
      {items.map((genre) => (
        <GenreChip key={genre} genre={genre} />
      ))}
    </nav>
  );
}
