import { screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { GET_BOOKS_BY_GENRE } from '../graphql/queries';
import { getBooksByGenre } from '../mocks/db';
import { booksResult, mockFetchOk, renderApp } from '../test-utils';
import { createStore } from '../store';
import BooksPage from './BooksPage';

const genres = ['Ficción', 'Ciencia Ficción', 'Poesía', 'Drama'];

const booksMock = (genre, result) => ({
  request: { query: GET_BOOKS_BY_GENRE, variables: { genre } },
  result,
});

function renderBooks(route, mocks = []) {
  mockFetchOk(genres);
  return renderApp(
    <Routes>
      <Route path="/libros" element={<BooksPage />} />
      <Route path="/libros/:genre" element={<BooksPage />} />
    </Routes>,
    { route, mocks }
  );
}

describe('BooksPage', () => {
  test('sin género seleccionado pide elegir uno y no consulta libros', async () => {
    renderBooks('/libros');

    expect(screen.getByText('Selecciona un género para ver sus libros.')).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Drama' })).toBeInTheDocument();
  });

  test('muestra el estado de carga y luego los libros del género (máx. 10)', async () => {
    const books = getBooksByGenre('Ficción');
    renderBooks('/libros/Ficción', [booksMock('Ficción', booksResult(books))]);

    expect(screen.getByText('Cargando libros...')).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Libros de Ficción' })).toBeInTheDocument();
    const cards = screen.getAllByTestId('book-card');
    expect(cards).toHaveLength(10);

    const first = within(cards[0]);
    expect(first.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(first.getByText('Prestadas: 2')).toBeInTheDocument();
    expect(first.getByText('Disponibles: 1')).toBeInTheDocument();
    expect(first.getByText('Camila Rojas')).toBeInTheDocument();
  });

  test('guarda el género seleccionado en el store de Redux', async () => {
    const { store } = renderBooks('/libros/Drama', [
      booksMock('Drama', booksResult(getBooksByGenre('Drama'))),
    ]);

    await screen.findByRole('heading', { name: 'Libros de Drama' });
    expect(store.getState().genres.selected).toBe('Drama');
  });

  test('muestra un mensaje cuando el género no tiene libros', async () => {
    renderBooks('/libros/Poesía', [booksMock('Poesía', booksResult([]))]);

    expect(
      await screen.findByText('No hay libros disponibles para el género Poesía.')
    ).toBeInTheDocument();
  });

  test('muestra el error cuando la consulta GraphQL falla', async () => {
    renderBooks('/libros/Ficción', [
      { request: { query: GET_BOOKS_BY_GENRE, variables: { genre: 'Ficción' } }, error: new Error('Error al obtener los datos') },
    ]);

    expect(await screen.findByRole('alert')).toHaveTextContent('Error al obtener los datos');
  });

  test('en /libros ofrece volver al último género consultado', async () => {
    const store = createStore({
      genres: { items: [], status: 'idle', error: null, selected: 'Misterio' },
    });
    mockFetchOk(genres);
    renderApp(
      <Routes>
        <Route path="/libros" element={<BooksPage />} />
      </Routes>,
      { route: '/libros', store }
    );

    expect(await screen.findByRole('link', { name: 'Misterio' })).toHaveAttribute(
      'href',
      '/libros/Misterio'
    );
    expect(screen.getByText(/Último género consultado/)).toBeInTheDocument();
    // /libros no borra el género guardado
    expect(store.getState().genres.selected).toBe('Misterio');
  });
});
