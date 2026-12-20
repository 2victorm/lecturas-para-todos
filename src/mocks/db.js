import { books, genres, loans, users } from './data';

// Máximo de libros que se muestran por género (requisito del caso).
export const MAX_BOOKS_PER_GENRE = 10;

export function getGenres() {
  return [...genres];
}

// Devuelve cada usuario con sus préstamos y el detalle del libro prestado.
export function getUsersWithLoans() {
  return users.map((user) => ({
    ...user,
    loans: loans
      .filter((loan) => loan.userId === user.id)
      .map((loan) => {
        const { title, author, isbn } = books.find((book) => book.id === loan.bookId);
        return {
          id: loan.id,
          loanDate: loan.loanDate,
          returnDate: loan.returnDate,
          returned: loan.returned,
          book: { title, author, isbn },
        };
      }),
  }));
}

// Devuelve null si el género no existe; lista vacía si existe pero no tiene libros.
export function getBooksByGenre(genre) {
  if (!genres.includes(genre)) {
    return null;
  }

  return books
    .filter((book) => book.genre === genre)
    .slice(0, MAX_BOOKS_PER_GENRE)
    .map((book) => {
      const activeLoans = loans.filter((loan) => loan.bookId === book.id && !loan.returned);
      return {
        id: book.id,
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        totalCopies: book.totalCopies,
        loanedCopies: activeLoans.length,
        availableCopies: book.totalCopies - activeLoans.length,
        loans: activeLoans.map((loan) => ({
          id: loan.id,
          loanDate: loan.loanDate,
          returnDate: loan.returnDate,
          user: users.find((user) => user.id === loan.userId),
        })),
      };
    });
}
