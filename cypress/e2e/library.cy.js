/* eslint-disable no-undef */
describe('Lecturas para Todos - Pruebas E2E con MSW', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la página de inicio con el título y el menú de navegación', () => {
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.get('nav[aria-label="Navegación principal"]').within(() => {
      cy.contains('Inicio').should('be.visible');
      cy.contains('Usuarios').should('be.visible');
      cy.contains('Libros').should('be.visible');
    });
  });

  it('lista los usuarios con los libros que tienen en préstamo (REST)', () => {
    cy.contains('a', 'Ver usuarios y préstamos').click();

    cy.url().should('include', '/usuarios');
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible');
    cy.get('[data-testid="user-card"]').should('have.length', 6);

    cy.contains('[data-testid="user-card"]', 'Camila Rojas').within(() => {
      cy.contains('Cien años de soledad').should('be.visible');
      cy.contains('Gabriel García Márquez').should('be.visible');
      cy.contains('ISBN: 978-956-0001-01-1').should('be.visible');
      cy.contains('Préstamo: 20-11-2026').should('be.visible');
      cy.contains('Devolución: 20-12-2026').should('be.visible');
      cy.contains('Prestado').should('be.visible');
    });

    cy.contains('[data-testid="user-card"]', 'Matías Fuentes').contains('Devuelto').should('be.visible');
  });

  it('filtra los libros por género y muestra copias prestadas y disponibles (GraphQL)', () => {
    cy.contains('a', 'Ver libros por género').click();
    cy.contains('Selecciona un género para ver sus libros.').should('be.visible');

    cy.contains('a', 'Ficción').click();

    cy.url().should('include', '/libros/');
    cy.contains('h2', 'Libros de Ficción').should('be.visible');
    cy.get('[data-testid="book-card"]').first().within(() => {
      cy.contains('Cien años de soledad').should('be.visible');
      cy.contains('ISBN: 978-956-0001-01-1').should('be.visible');
      cy.contains('Prestadas: 2').should('be.visible');
      cy.contains('Disponibles: 1').should('be.visible');
      cy.contains('Camila Rojas').should('be.visible');
      cy.contains('Matías Fuentes').should('be.visible');
    });
  });

  it('muestra como máximo 10 libros por género', () => {
    cy.visit('/libros');
    cy.contains('a', 'Ficción').click();

    cy.get('[data-testid="book-card"]').should('have.length', 10);
  });

  it('permite cambiar de género y actualiza la lista', () => {
    cy.visit('/libros');
    cy.contains('a', 'Ciencia Ficción').click();

    cy.contains('h2', 'Libros de Ciencia Ficción').should('be.visible');
    cy.get('[data-testid="book-card"]').should('have.length', 6);
    cy.contains('Fahrenheit 451').should('be.visible');

    cy.contains('a', 'Misterio').click();

    cy.contains('h2', 'Libros de Misterio').should('be.visible');
    cy.get('[data-testid="book-card"]').should('have.length', 5);
    cy.contains('El nombre de la rosa').should('be.visible');
  });

  it('muestra un mensaje cuando el género no tiene libros', () => {
    cy.visit('/libros');
    cy.contains('a', 'Poesía').click();

    cy.contains('No hay libros disponibles para el género Poesía.').should('be.visible');
    cy.get('[data-testid="book-card"]').should('not.exist');
  });

  it('muestra un error cuando el backend GraphQL responde con error', () => {
    cy.visit('/libros/Cocina');

    cy.get('[role="alert"]').should('contain', 'El género "Cocina" no existe');
  });

  it('permite entrar directamente a la URL de un género', () => {
    cy.visit('/libros/Drama');

    cy.contains('h2', 'Libros de Drama').should('be.visible');
    cy.get('[data-testid="book-card"]').should('have.length', 3);
  });

  it('muestra la página 404 para rutas inexistentes y permite volver al inicio', () => {
    cy.visit('/ruta-que-no-existe');

    cy.contains('h1', 'Página no encontrada').should('be.visible');
    cy.contains('a', 'Volver al inicio').click();
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
  });

  it('es usable en un viewport móvil', () => {
    cy.viewport('iphone-6');
    cy.visit('/libros');

    cy.get('nav[aria-label="Navegación principal"]').should('be.visible');
    cy.contains('a', 'Fantasía').click();
    cy.get('[data-testid="book-card"]').should('have.length', 4);
  });

  it('recuerda el último género consultado después de recargar la página (localStorage)', () => {
    cy.visit('/libros/Drama');
    cy.contains('h2', 'Libros de Drama').should('be.visible');
    cy.window().its('localStorage').invoke('getItem', 'lecturas-para-todos:ultimo-genero').should('eq', 'Drama');

    cy.visit('/libros');
    cy.contains('Último género consultado').should('be.visible');
    cy.contains('Último género consultado').find('a').should('have.attr', 'href', '/libros/Drama');
  });
});
