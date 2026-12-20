import { createStore } from './index';
import { setSelectedGenre } from './genresSlice';
import {
  loadPreloadedState,
  loadSelectedGenre,
  persistSelectedGenre,
  saveSelectedGenre,
  STORAGE_KEY,
} from './persist';

// Almacenamiento falso que siempre falla (localStorage bloqueado).
const brokenStorage = {
  getItem: () => {
    throw new Error('bloqueado');
  },
  setItem: () => {
    throw new Error('bloqueado');
  },
};

beforeEach(() => window.localStorage.clear());

describe('persistencia en localStorage', () => {
  test('guarda y recupera el último género', () => {
    saveSelectedGenre('Drama');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('Drama');
    expect(loadSelectedGenre()).toBe('Drama');
  });

  test('sin nada guardado no hay estado inicial', () => {
    expect(loadSelectedGenre()).toBeNull();
    expect(loadPreloadedState()).toBeUndefined();
  });

  test('con un género guardado arma el estado inicial de géneros', () => {
    saveSelectedGenre('Misterio');
    expect(loadPreloadedState()).toEqual({
      genres: { items: [], status: 'idle', error: null, selected: 'Misterio' },
    });
  });

  test('si localStorage falla, la app no se rompe', () => {
    expect(loadSelectedGenre(brokenStorage)).toBeNull();
    expect(() => saveSelectedGenre('Drama', brokenStorage)).not.toThrow();
    expect(loadPreloadedState(brokenStorage)).toBeUndefined();
  });

  test('el store guarda el género cada vez que cambia y no guarda null', () => {
    const store = createStore();
    persistSelectedGenre(store);

    store.dispatch(setSelectedGenre('Fantasía'));
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('Fantasía');

    store.dispatch(setSelectedGenre(null));
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('Fantasía');
  });

  test('el store creado con lo guardado parte con el género y sin datos del backend', () => {
    saveSelectedGenre('Poesía');
    const store = createStore(loadPreloadedState());
    expect(store.getState().genres).toEqual({
      items: [],
      status: 'idle',
      error: null,
      selected: 'Poesía',
    });
  });
});
