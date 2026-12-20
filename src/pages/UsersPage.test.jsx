import { screen } from '@testing-library/react';
import { getUsersWithLoans } from '../mocks/db';
import { mockFetchNetworkError, mockFetchOk, mockFetchStatus, renderApp } from '../test-utils';
import UsersPage from './UsersPage';

describe('UsersPage', () => {
  test('muestra el estado de carga y luego los usuarios con sus libros', async () => {
    mockFetchOk(getUsersWithLoans());
    renderApp(<UsersPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando usuarios...');

    expect(await screen.findByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getAllByTestId('user-card')).toHaveLength(6);
    expect(screen.getAllByText('Dune').length).toBeGreaterThan(0);
  });

  test('muestra un mensaje cuando no hay usuarios', async () => {
    mockFetchOk([]);
    renderApp(<UsersPage />);

    expect(await screen.findByText('No hay usuarios registrados.')).toBeInTheDocument();
  });

  test('muestra el error cuando el backend responde con falla', async () => {
    mockFetchStatus(500);
    renderApp(<UsersPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Error 500 al obtener los usuarios');
  });

  test('muestra el error cuando falla la red', async () => {
    mockFetchNetworkError('Sin conexión');
    renderApp(<UsersPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Sin conexión');
  });
});
