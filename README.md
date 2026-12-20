# Lecturas para Todos

Sistema web de consulta para la biblioteca **Lecturas para Todos**: permite ver los usuarios con los libros que tienen en préstamo y filtrar los libros por género, con el detalle de copias prestadas y disponibles. Proyecto de la **Evaluación Final Transversal** de Desarrollo Frontend II (PFY2202).

> Solo lista información (sin login ni operaciones de creación, modificación o eliminación). Los datos son de ejemplo.

## Tecnologías

| Área | Tecnología |
|---|---|
| Frontend | React 19 + Vite, HTML, JavaScript (JSX), CSS |
| Navegación | `react-router` v7 (rutas anidadas, `MainLayout` con `Outlet`, lazy loading con `Suspense`, rutas dinámicas) |
| Estado global | Redux Toolkit + React Redux; el último género consultado se persiste en `localStorage` |
| Estilos | Tailwind CSS 3 (responsivo, clases reutilizables con `@apply`, tema `brand` en `tailwind.config.js`) |
| Backend mock | MSW (Mock Service Worker) 2 |
| Comunicación | REST (`fetch`) y GraphQL (Apollo Client) |
| Organización | Atomic Design (átomos, moléculas, organismos, plantillas y páginas) |
| Pruebas unitarias | Jest + React Testing Library |
| Pruebas E2E | Cypress |

## Requisitos previos

- Node.js 18 o superior y npm.

## Instalación y ejecución

```bash
npm install
npm start        # equivale a: npm run dev (Vite)
npm run build    # genera la carpeta dist/
```

La aplicación queda en http://localhost:3000. El backend mock (MSW) se activa solo en modo desarrollo, así que **no hace falta levantar ningún servidor adicional**.

## Backend mock (MSW)

Definido en `src/mocks/handlers.js`; los datos están en `src/mocks/data.js` y la lógica de consulta en `src/mocks/db.js`.

| Tipo | Operación | Descripción |
|---|---|---|
| REST | `GET /api/genres` | Lista de géneros literarios |
| REST | `GET /api/users` | Usuarios con sus préstamos: libro (título, autor, ISBN), fecha de préstamo, fecha de devolución y estado |
| GraphQL | `query GetBooksByGenre($genre)` en `/graphql` | Hasta 10 libros del género con copias totales, prestadas y disponibles, y los usuarios con préstamos activos. Si el género no existe responde con un error GraphQL |

Los géneros y usuarios llegan por REST (se guardan en el store de Redux); los libros llegan por GraphQL (Apollo Client).

## Pantallas y rutas

| Ruta | Pantalla |
|---|---|
| `/` | Inicio |
| `/usuarios` | Usuarios y libros prestados |
| `/libros` | Filtro de géneros (sin género seleccionado; ofrece volver al último género consultado) |
| `/libros/:genre` | Libros del género (máx. 10), copias y usuarios con préstamos |
| `*` | Página 404 |

## Pruebas unitarias (Jest + React Testing Library)

```bash
npm run test:coverage
```

Genera el reporte de cobertura (carpeta `coverage/`). El umbral mínimo configurado en `jest.config.cjs` es 70 % y la ejecución falla si no se cumple. Los archivos excluidos del cálculo son los que no contienen lógica propia: `src/main.jsx`, `src/setupTests.js`, `src/test-utils.jsx`, `src/mocks/browser.js` y `src/mocks/handlers.js` (el contenido que consultan los handlers sí se prueba en `src/mocks/db.js`).

## Pruebas end-to-end (Cypress)

Se necesitan **dos terminales**:

```bash
# Terminal 1: la aplicación (con el backend mock activo)
npm start

# Terminal 2: Cypress
npm run cy:open   # modo interactivo (E2E Testing > Chrome > library.cy.js)
npm run cy:run    # modo consola
```

Los escenarios están en `cypress/e2e/library.cy.js` y cubren: inicio y menú, listado de usuarios con préstamos (REST), filtro por género con copias y usuarios (GraphQL), máximo de 10 libros por género, cambio de género, género sin libros, persistencia del último género en `localStorage`, error GraphQL, acceso directo por URL, página 404 y vista móvil.

## Persistencia del estado (localStorage)

El género que el usuario consulta por última vez se guarda en `localStorage` (clave `lecturas-para-todos:ultimo-genero`) desde el store de Redux (`src/store/persist.js`). Al recargar la página el store parte con ese valor y en `/libros` aparece el enlace «Último género consultado». Los datos que llegan del backend (géneros, usuarios, libros) **no** se persisten: se vuelven a pedir en cada carga, para que siempre estén actualizados.

## Estructura del proyecto

```
index.html                   Punto de entrada de Vite
vite.config.mjs              Configuración de Vite (puerto 3000)
jest.config.cjs              Configuración de Jest (+ babel.config.cjs)
cypress/e2e/library.cy.js    Pruebas E2E
docs/capturas/               Capturas de pantalla de la aplicación
public/mockServiceWorker.js  Service worker de MSW
src/
  main.jsx                   Arranque: Redux, Apollo y BrowserRouter
  components/                Atomic Design
    atoms/                   Loading, ErrorMessage, EmptyMessage, Badge, PageTitle, Container, CardGrid, icons
    molecules/               NavItem, GenreChip, FooterColumn, QuickLink, CopyBadges, BookLoanItem, UserLoanItem, LastGenreLink
    organisms/               Header, Footer, Hero, QuickLinks, BookCard, UserCard, GenreFilter
    templates/               MainLayout (Header + Outlet + Footer)
  pages/                     Home, UsersPage, BooksPage, NotFound
  routes/AppRoutes.jsx       Rutas centralizadas con lazy loading
  graphql/                   Cliente Apollo y consultas
  mocks/                     Backend mock: data, db, handlers, browser
  store/                     Redux: genresSlice, usersSlice, persist (localStorage)
  utils/                     Utilidades (formatDate)
```
