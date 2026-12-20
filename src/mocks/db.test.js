import { books, genres } from './data';
import { getBooksByGenre, getGenres, getUsersWithLoans, MAX_BOOKS_PER_GENRE } from './db';

describe('db del backend mock', () => {
  test('getGenres devuelve todos los géneros', () => {
    expect(getGenres()).toEqual(genres);
  });

  test('getUsersWithLoans incluye el detalle del libro y las fechas de cada préstamo', () => {
    const users = getUsersWithLoans();
    const camila = users.find((user) => user.name === 'Camila Rojas');

    expect(camila.loans.length).toBeGreaterThan(0);
    expect(camila.loans[0]).toEqual(
      expect.objectContaining({
        loanDate: expect.any(String),
        returnDate: expect.any(String),
        book: { title: expect.any(String), author: expect.any(String), isbn: expect.any(String) },
      })
    );
  });

  test('getBooksByGenre limita a 10 libros por género', () => {
    const fictionInData = books.filter((book) => book.genre === 'Ficción').length;
    expect(fictionInData).toBeGreaterThan(MAX_BOOKS_PER_GENRE);
    expect(getBooksByGenre('Ficción')).toHaveLength(MAX_BOOKS_PER_GENRE);
  });

  test('calcula copias prestadas y disponibles solo con préstamos activos', () => {
    const [cienAnos] = getBooksByGenre('Ficción');

    expect(cienAnos.title).toBe('Cien años de soledad');
    expect(cienAnos.loanedCopies).toBe(2);
    expect(cienAnos.availableCopies).toBe(1);
    expect(cienAnos.loans.map((loan) => loan.user.name)).toEqual(['Camila Rojas', 'Matías Fuentes']);
  });

  test('un libro cuyo préstamo fue devuelto no cuenta como prestado', () => {
    const rayuela = getBooksByGenre('Ficción').find((book) => book.title === 'Rayuela');
    expect(rayuela.loanedCopies).toBe(1);
    expect(rayuela.loans).toHaveLength(1);
  });

  test('devuelve lista vacía para un género sin libros y null para uno inexistente', () => {
    expect(getBooksByGenre('Poesía')).toEqual([]);
    expect(getBooksByGenre('Cocina')).toBeNull();
  });
});
