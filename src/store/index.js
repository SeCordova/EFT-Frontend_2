import { configureStore, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { obtenerLibros, consultarGraphQL, CONSULTA_PRESTAMOS } from '../services/api';

export const cargarLibros = createAsyncThunk('biblioteca/cargarLibros', obtenerLibros);
export const cargarPrestamos = createAsyncThunk('biblioteca/cargarPrestamos', async () => consultarGraphQL(CONSULTA_PRESTAMOS));

const estadoInicial = {
  libros: [], prestamos: [], usuarios: [], genero: 'Todos', busqueda: '',
  cargaLibros: 'idle', cargaPrestamos: 'idle', errorLibros: '', errorPrestamos: ''
};

const bibliotecaSlice = createSlice({
  name: 'biblioteca', initialState: estadoInicial,
  reducers: {
    cambiarGenero: (state, action) => { state.genero = action.payload; },
    cambiarBusqueda: (state, action) => { state.busqueda = action.payload; }
  },
  extraReducers: builder => {
    builder
      .addCase(cargarLibros.pending, state => { state.cargaLibros = 'loading'; state.errorLibros = ''; })
      .addCase(cargarLibros.fulfilled, (state, action) => { state.cargaLibros = 'success'; state.libros = action.payload; })
      .addCase(cargarLibros.rejected, (state, action) => { state.cargaLibros = 'error'; state.errorLibros = action.error.message; })
      .addCase(cargarPrestamos.pending, state => { state.cargaPrestamos = 'loading'; state.errorPrestamos = ''; })
      .addCase(cargarPrestamos.fulfilled, (state, action) => {
        state.cargaPrestamos = 'success';
        state.prestamos = action.payload.prestamos;
        state.usuarios = action.payload.usuarios;
      })
      .addCase(cargarPrestamos.rejected, (state, action) => { state.cargaPrestamos = 'error'; state.errorPrestamos = action.error.message; });
  }
});

export const { cambiarGenero, cambiarBusqueda } = bibliotecaSlice.actions;
export const crearStore = () => configureStore({ reducer: { biblioteca: bibliotecaSlice.reducer } });
export default bibliotecaSlice.reducer;
