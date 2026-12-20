import { configureStore } from '@reduxjs/toolkit';
import genresReducer from './genresSlice';
import { loadPreloadedState, persistSelectedGenre } from './persist';
import usersReducer from './usersSlice';

// Crea un store nuevo; las pruebas lo usan para partir siempre con un estado limpio.
export const createStore = (preloadedState) =>
  configureStore({
    reducer: { genres: genresReducer, users: usersReducer },
    preloadedState,
  });

// Store real de la aplicación: arranca con lo guardado y persiste el género seleccionado.
export const store = createStore(loadPreloadedState());
persistSelectedGenre(store);
