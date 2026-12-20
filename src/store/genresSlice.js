import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Obtiene los géneros literarios desde el backend mock (REST).
export const fetchGenres = createAsyncThunk(
  'genres/fetchGenres',
  async (_, { rejectWithValue }) => {
    const response = await fetch('/api/genres');
    if (!response.ok) {
      return rejectWithValue(`Error ${response.status} al obtener los géneros`);
    }
    return response.json();
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().genres;
      return status !== 'loading' && status !== 'succeeded';
    },
  }
);

const genresSlice = createSlice({
  name: 'genres',
  initialState: { items: [], status: 'idle', error: null, selected: null },
  reducers: {
    // Género seleccionado actualmente en el filtro.
    setSelectedGenre: (state, action) => {
      state.selected = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setSelectedGenre } = genresSlice.actions;
export default genresSlice.reducer;
