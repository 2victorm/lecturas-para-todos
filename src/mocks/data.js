// Datos de ejemplo (ficticios) de la biblioteca "Lecturas para Todos".
// Este archivo NO depende de MSW para poder probarse con Jest sin configuración extra.

export const genres = ['Ficción', 'Ciencia Ficción', 'Misterio', 'Fantasía', 'Drama', 'Poesía'];

// Género "Poesía" queda sin libros a propósito, para probar el estado vacío.
export const books = [
  { id: 1, title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-956-0001-01-1', genre: 'Ficción', totalCopies: 3 },
  { id: 2, title: 'La casa de los espíritus', author: 'Isabel Allende', isbn: '978-956-0001-02-8', genre: 'Ficción', totalCopies: 2 },
  { id: 3, title: 'Pedro Páramo', author: 'Juan Rulfo', isbn: '978-956-0001-03-5', genre: 'Ficción', totalCopies: 2 },
  { id: 4, title: 'Rayuela', author: 'Julio Cortázar', isbn: '978-956-0001-04-2', genre: 'Ficción', totalCopies: 1 },
  { id: 5, title: 'Ficciones', author: 'Jorge Luis Borges', isbn: '978-956-0001-05-9', genre: 'Ficción', totalCopies: 2 },
  { id: 6, title: 'El túnel', author: 'Ernesto Sabato', isbn: '978-956-0001-06-6', genre: 'Ficción', totalCopies: 1 },
  { id: 7, title: 'La sombra del viento', author: 'Carlos Ruiz Zafón', isbn: '978-956-0001-07-3', genre: 'Ficción', totalCopies: 2 },
  { id: 8, title: 'Los detectives salvajes', author: 'Roberto Bolaño', isbn: '978-956-0001-08-0', genre: 'Ficción', totalCopies: 1 },
  { id: 9, title: 'Aura', author: 'Carlos Fuentes', isbn: '978-956-0001-09-7', genre: 'Ficción', totalCopies: 1 },
  { id: 10, title: 'El Aleph', author: 'Jorge Luis Borges', isbn: '978-956-0001-10-3', genre: 'Ficción', totalCopies: 2 },
  { id: 11, title: 'Crónica de una muerte anunciada', author: 'Gabriel García Márquez', isbn: '978-956-0001-11-0', genre: 'Ficción', totalCopies: 2 },
  { id: 12, title: 'Santa Evita', author: 'Tomás Eloy Martínez', isbn: '978-956-0001-12-7', genre: 'Ficción', totalCopies: 1 },
  { id: 13, title: 'Fahrenheit 451', author: 'Ray Bradbury', isbn: '978-956-0002-01-1', genre: 'Ciencia Ficción', totalCopies: 3 },
  { id: 14, title: 'Dune', author: 'Frank Herbert', isbn: '978-956-0002-02-8', genre: 'Ciencia Ficción', totalCopies: 2 },
  { id: 15, title: 'Neuromante', author: 'William Gibson', isbn: '978-956-0002-03-5', genre: 'Ciencia Ficción', totalCopies: 1 },
  { id: 16, title: 'Fundación', author: 'Isaac Asimov', isbn: '978-956-0002-04-2', genre: 'Ciencia Ficción', totalCopies: 2 },
  { id: 17, title: '1984', author: 'George Orwell', isbn: '978-956-0002-05-9', genre: 'Ciencia Ficción', totalCopies: 3 },
  { id: 18, title: 'Solaris', author: 'Stanisław Lem', isbn: '978-956-0002-06-6', genre: 'Ciencia Ficción', totalCopies: 1 },
  { id: 19, title: 'El nombre de la rosa', author: 'Umberto Eco', isbn: '978-956-0003-01-1', genre: 'Misterio', totalCopies: 2 },
  { id: 20, title: 'Los crímenes de la calle Morgue', author: 'Edgar Allan Poe', isbn: '978-956-0003-02-8', genre: 'Misterio', totalCopies: 1 },
  { id: 21, title: 'Asesinato en el Orient Express', author: 'Agatha Christie', isbn: '978-956-0003-03-5', genre: 'Misterio', totalCopies: 2 },
  { id: 22, title: 'El halcón maltés', author: 'Dashiell Hammett', isbn: '978-956-0003-04-2', genre: 'Misterio', totalCopies: 1 },
  { id: 23, title: 'Los hombres que no amaban a las mujeres', author: 'Stieg Larsson', isbn: '978-956-0003-05-9', genre: 'Misterio', totalCopies: 2 },
  { id: 24, title: 'El hobbit', author: 'J.R.R. Tolkien', isbn: '978-956-0004-01-1', genre: 'Fantasía', totalCopies: 3 },
  { id: 25, title: 'Un mago de Terramar', author: 'Ursula K. Le Guin', isbn: '978-956-0004-02-8', genre: 'Fantasía', totalCopies: 1 },
  { id: 26, title: 'El nombre del viento', author: 'Patrick Rothfuss', isbn: '978-956-0004-03-5', genre: 'Fantasía', totalCopies: 2 },
  { id: 27, title: 'Harry Potter y la piedra filosofal', author: 'J.K. Rowling', isbn: '978-956-0004-04-2', genre: 'Fantasía', totalCopies: 4 },
  { id: 28, title: 'Casa de muñecas', author: 'Henrik Ibsen', isbn: '978-956-0005-01-1', genre: 'Drama', totalCopies: 1 },
  { id: 29, title: 'La casa de Bernarda Alba', author: 'Federico García Lorca', isbn: '978-956-0005-02-8', genre: 'Drama', totalCopies: 2 },
  { id: 30, title: 'Hamlet', author: 'William Shakespeare', isbn: '978-956-0005-03-5', genre: 'Drama', totalCopies: 2 },
];

export const users = [
  { id: 1, name: 'Camila Rojas' },
  { id: 2, name: 'Matías Fuentes' },
  { id: 3, name: 'Valentina Soto' },
  { id: 4, name: 'Joaquín Pérez' },
  { id: 5, name: 'Francisca Muñoz' },
  { id: 6, name: 'Diego Herrera' },
];

// returnDate = fecha de devolución (prevista si returned=false, real si returned=true).
export const loans = [
  { id: 1, userId: 1, bookId: 1, loanDate: '2026-11-20', returnDate: '2026-12-20', returned: false },
  { id: 2, userId: 1, bookId: 14, loanDate: '2026-11-25', returnDate: '2026-12-25', returned: false },
  { id: 3, userId: 2, bookId: 1, loanDate: '2026-12-01', returnDate: '2026-12-31', returned: false },
  { id: 4, userId: 2, bookId: 4, loanDate: '2026-11-10', returnDate: '2026-12-10', returned: true },
  { id: 5, userId: 3, bookId: 4, loanDate: '2026-12-05', returnDate: '2027-01-05', returned: false },
  { id: 6, userId: 3, bookId: 19, loanDate: '2026-12-03', returnDate: '2027-01-03', returned: false },
  { id: 7, userId: 3, bookId: 24, loanDate: '2026-11-15', returnDate: '2026-12-05', returned: true },
  { id: 8, userId: 4, bookId: 13, loanDate: '2026-12-08', returnDate: '2027-01-08', returned: false },
  { id: 9, userId: 4, bookId: 17, loanDate: '2026-12-09', returnDate: '2027-01-09', returned: false },
  { id: 10, userId: 5, bookId: 27, loanDate: '2026-12-10', returnDate: '2027-01-10', returned: false },
  { id: 11, userId: 5, bookId: 24, loanDate: '2026-12-11', returnDate: '2027-01-11', returned: false },
  { id: 12, userId: 6, bookId: 30, loanDate: '2026-12-12', returnDate: '2027-01-12', returned: false },
  { id: 13, userId: 6, bookId: 13, loanDate: '2026-12-02', returnDate: '2027-01-02', returned: false },
  { id: 14, userId: 6, bookId: 21, loanDate: '2026-11-01', returnDate: '2026-11-30', returned: true },
  { id: 15, userId: 1, bookId: 13, loanDate: '2026-12-13', returnDate: '2027-01-13', returned: false },
];
