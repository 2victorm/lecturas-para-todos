import { screen } from '@testing-library/react';
import { mockFetchNetworkError, mockFetchOk, renderApp } from '../../test-utils';
import GenreFilter from './GenreFilter';

describe('GenreFilter', () => {
  test('muestra un enlace por cada género con la ruta esperada', async () => {
    mockFetchOk(['Ficción', 'Ciencia Ficción']);
    renderApp(<GenreFilter />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando géneros...');

    const ficcion = await screen.findByRole('link', { name: 'Ficción' });
    expect(ficcion).toHaveAttribute('href', '/libros/Ficci%C3%B3n');
    expect(screen.getByRole('link', { name: 'Ciencia Ficción' })).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith('/api/genres');
  });

  test('marca como activo el género de la ruta actual', async () => {
    mockFetchOk(['Ficción', 'Drama']);
    renderApp(<GenreFilter />, { route: '/libros/Drama' });

    const drama = await screen.findByRole('link', { name: 'Drama' });
    expect(drama).toHaveClass('chip-active');
    expect(screen.getByRole('link', { name: 'Ficción' })).not.toHaveClass('chip-active');
  });

  test('muestra un mensaje de error si no se pueden obtener los géneros', async () => {
    mockFetchNetworkError('Sin conexión');
    renderApp(<GenreFilter />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Error: Sin conexión');
  });
});
