import { screen } from '@testing-library/react';
import { renderApp } from '../test-utils';
import Home from './Home';

test('Home muestra el título y los enlaces a usuarios y libros', () => {
  renderApp(<Home />);

  expect(screen.getByRole('heading', { name: 'Lecturas para Todos' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /ver usuarios y préstamos/i })).toHaveAttribute(
    'href',
    '/usuarios'
  );
  expect(screen.getByRole('link', { name: /ver libros por género/i })).toHaveAttribute(
    'href',
    '/libros'
  );
});
