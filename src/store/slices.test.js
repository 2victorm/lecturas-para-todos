import { mockFetchNetworkError, mockFetchOk, mockFetchStatus } from '../test-utils.jsx';
import { createStore } from './index';
import { fetchGenres, setSelectedGenre } from './genresSlice';
import { fetchUsers } from './usersSlice';

describe('genresSlice', () => {
  test('carga los géneros correctamente', async () => {
    mockFetchOk(['Ficción', 'Drama']);
    const store = createStore();

    await store.dispatch(fetchGenres());

    expect(global.fetch).toHaveBeenCalledWith('/api/genres');
    expect(store.getState().genres).toMatchObject({ status: 'succeeded', items: ['Ficción', 'Drama'] });
  });

  test('queda en estado loading mientras espera la respuesta', () => {
    mockFetchOk([]);
    const store = createStore();

    store.dispatch(fetchGenres());

    expect(store.getState().genres.status).toBe('loading');
  });

  test('guarda el error cuando el servidor responde con un código de falla', async () => {
    mockFetchStatus(500);
    const store = createStore();

    await store.dispatch(fetchGenres());

    expect(store.getState().genres).toMatchObject({
      status: 'failed',
      error: 'Error 500 al obtener los géneros',
    });
  });

  test('guarda el error cuando falla la red', async () => {
    mockFetchNetworkError('Sin conexión');
    const store = createStore();

    await store.dispatch(fetchGenres());

    expect(store.getState().genres).toMatchObject({ status: 'failed', error: 'Sin conexión' });
  });

  test('no repite la llamada si los géneros ya fueron cargados', async () => {
    mockFetchOk(['Ficción']);
    const store = createStore();

    await store.dispatch(fetchGenres());
    await store.dispatch(fetchGenres());

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test('setSelectedGenre guarda el género seleccionado', () => {
    const store = createStore();
    store.dispatch(setSelectedGenre('Misterio'));
    expect(store.getState().genres.selected).toBe('Misterio');
  });
});

describe('usersSlice', () => {
  test('carga los usuarios correctamente', async () => {
    const users = [{ id: 1, name: 'Camila Rojas', loans: [] }];
    mockFetchOk(users);
    const store = createStore();

    await store.dispatch(fetchUsers());

    expect(global.fetch).toHaveBeenCalledWith('/api/users');
    expect(store.getState().users).toMatchObject({ status: 'succeeded', items: users });
  });

  test('guarda el error cuando el servidor falla', async () => {
    mockFetchStatus(404);
    const store = createStore();

    await store.dispatch(fetchUsers());

    expect(store.getState().users).toMatchObject({
      status: 'failed',
      error: 'Error 404 al obtener los usuarios',
    });
  });

  test('guarda el error cuando falla la red', async () => {
    mockFetchNetworkError('Red caída');
    const store = createStore();

    await store.dispatch(fetchUsers());

    expect(store.getState().users.error).toBe('Red caída');
  });

  test('no repite la llamada mientras está cargando', () => {
    mockFetchOk([]);
    const store = createStore();

    store.dispatch(fetchUsers());
    store.dispatch(fetchUsers());

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
