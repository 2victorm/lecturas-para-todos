import { graphql, http, HttpResponse, delay } from 'msw';
import { getBooksByGenre, getGenres, getUsersWithLoans } from './db';

export const handlers = [
  // REST: géneros disponibles
  http.get('/api/genres', async () => {
    await delay(400);
    return HttpResponse.json(getGenres());
  }),

  // REST: usuarios con los libros que han pedido en préstamo
  http.get('/api/users', async () => {
    await delay(600);
    return HttpResponse.json(getUsersWithLoans());
  }),

  // GraphQL: libros de un género (máx. 10) con copias y usuarios con préstamos activos
  graphql.query('GetBooksByGenre', async ({ variables }) => {
    await delay(600);
    const books = getBooksByGenre(variables.genre);

    if (books === null) {
      return HttpResponse.json({
        errors: [{ message: `El género "${variables.genre}" no existe` }],
      });
    }

    return HttpResponse.json({ data: { booksByGenre: books } });
  }),
];
