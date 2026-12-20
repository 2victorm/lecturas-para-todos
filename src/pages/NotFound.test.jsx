import { screen } from '@testing-library/react';
import { renderApp } from '../test-utils';
import NotFound from './NotFound';

test('NotFound avisa que la ruta no existe y permite volver al inicio', () => {
  renderApp(<NotFound />);

  expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
});
