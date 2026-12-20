// Persistencia en localStorage: solo se guarda el último género consultado.
// Los datos traídos del backend (géneros, usuarios) NO se guardan: siempre se piden de nuevo.
export const STORAGE_KEY = 'lecturas-para-todos:ultimo-genero';

export function loadSelectedGenre(storage = window.localStorage) {
  try {
    return storage.getItem(STORAGE_KEY);
  } catch {
    return null; // localStorage bloqueado o no disponible
  }
}

export function saveSelectedGenre(genre, storage = window.localStorage) {
  try {
    storage.setItem(STORAGE_KEY, genre);
  } catch {
    // Sin espacio o sin permisos: la app sigue funcionando sin persistir.
  }
}

// Estado inicial del store a partir de lo guardado (undefined si no hay nada guardado).
export function loadPreloadedState(storage = window.localStorage) {
  const selected = loadSelectedGenre(storage);
  if (!selected) {
    return undefined;
  }
  return { genres: { items: [], status: 'idle', error: null, selected } };
}

// Guarda en localStorage cada vez que cambia el género seleccionado en el store.
export function persistSelectedGenre(store, storage = window.localStorage) {
  let previous = store.getState().genres.selected;
  return store.subscribe(() => {
    const current = store.getState().genres.selected;
    if (current && current !== previous) {
      saveSelectedGenre(current, storage);
    }
    previous = current;
  });
}
