import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import { GET_BOOKS_BY_GENRE } from '../graphql/queries';
import { getBooksByGenre, getGenres, getUsersWithLoans } from '../mocks/db';
import { booksResult, mockFetchOk, renderApp } from '../test-utils';

// Responde según la URL, igual que lo haría el backend mock.
function mockBackend() {
  global.fetch = jest.fn(async (url) => ({
    ok: true,
    status: 200,
    json: async () => (url === '/api/users' ? getUsersWithLoans() : getGenres()),
  }));
}

describe('Rutas de la aplicación', () => {
  test('la ruta / muestra la página de inicio dentro del layout', async () => {
    mockFetchOk([]);
    renderApp(<App />, { route: '/' });

    expect(await screen.findByRole('heading', { name: 'Lecturas para Todos' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    expect(screen.getByText(/Sistema de consulta de préstamos/)).toBeInTheDocument();
  });

  test('una ruta inexistente muestra la página 404', async () => {
    mockFetchOk([]);
    renderApp(<App />, { route: '/no-existe' });

    expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });

  test('navega de inicio a usuarios y a libros usando el menú', async () => {
    mockBackend();
    renderApp(<App />, { route: '/' });

    await userEvent.click(await screen.findByRole('link', { name: 'Usuarios' }));
    expect(await screen.findByRole('heading', { name: 'Usuarios y libros prestados' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Diego Herrera' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Libros' }));
    expect(await screen.findByRole('heading', { name: 'Libros por género' })).toBeInTheDocument();
  });

  test('al elegir un género en el filtro se listan sus libros', async () => {
    mockBackend();
    const mocks = [
      {
        request: { query: GET_BOOKS_BY_GENRE, variables: { genre: 'Misterio' } },
        result: booksResult(getBooksByGenre('Misterio')),
      },
    ];
    renderApp(<App />, { route: '/libros', mocks });

    await userEvent.click(await screen.findByRole('link', { name: 'Misterio' }));

    expect(await screen.findByRole('heading', { name: 'Libros de Misterio' })).toBeInTheDocument();
    expect(screen.getByText('El nombre de la rosa')).toBeInTheDocument();
  });
});
