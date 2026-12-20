import { useQuery } from '@apollo/client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import CardGrid from '../components/atoms/CardGrid';
import Container from '../components/atoms/Container';
import EmptyMessage from '../components/atoms/EmptyMessage';
import ErrorMessage from '../components/atoms/ErrorMessage';
import Loading from '../components/atoms/Loading';
import PageTitle from '../components/atoms/PageTitle';
import LastGenreLink from '../components/molecules/LastGenreLink';
import BookCard from '../components/organisms/BookCard';
import GenreFilter from '../components/organisms/GenreFilter';
import { GET_BOOKS_BY_GENRE } from '../graphql/queries';
import { setSelectedGenre } from '../store/genresSlice';

export default function BooksPage() {
  const { genre } = useParams();
  const dispatch = useDispatch();
  const lastGenre = useSelector((state) => state.genres.selected);

  // Solo se guarda cuando hay género en la ruta: así /libros no borra el último consultado.
  useEffect(() => {
    if (genre) {
      dispatch(setSelectedGenre(genre));
    }
  }, [dispatch, genre]);

  const { data, loading, error } = useQuery(GET_BOOKS_BY_GENRE, {
    variables: { genre },
    skip: !genre,
  });

  const books = data?.booksByGenre ?? [];

  return (
    <Container as="section" className="py-8">
      <PageTitle>Libros por género</PageTitle>
      <GenreFilter />

      <div className="mt-6">
        {!genre && (
          <>
            <EmptyMessage text="Selecciona un género para ver sus libros." />
            {lastGenre && <LastGenreLink genre={lastGenre} />}
          </>
        )}
        {genre && loading && <Loading text="Cargando libros..." />}
        {genre && error && <ErrorMessage message={error.message} />}
        {genre && !loading && !error && books.length === 0 && (
          <EmptyMessage text={`No hay libros disponibles para el género ${genre}.`} />
        )}
        {genre && !loading && !error && books.length > 0 && (
          <>
            <h2 className="mb-4 text-xl font-semibold text-slate-800">Libros de {genre}</h2>
            <CardGrid>
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </CardGrid>
          </>
        )}
      </div>
    </Container>
  );
}
