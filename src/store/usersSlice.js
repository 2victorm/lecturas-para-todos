import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Obtiene los usuarios con sus préstamos desde el backend mock (REST).
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    const response = await fetch('/api/users');
    if (!response.ok) {
      return rejectWithValue(`Error ${response.status} al obtener los usuarios`);
    }
    return response.json();
  },
  {
    // Evita repetir la llamada si ya se está cargando o ya se cargó.
    condition: (_, { getState }) => {
      const { status } = getState().users;
      return status !== 'loading' && status !== 'succeeded';
    },
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export default usersSlice.reducer;
