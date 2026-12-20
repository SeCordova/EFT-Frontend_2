import { crearStore, cambiarBusqueda, cambiarGenero, cargarLibros, cargarPrestamos } from '../store';
import { rest, graphql } from 'msw';
import { server } from '../mocks/server';

describe('Estado global con Redux', () => {
  test('cambia los filtros de búsqueda y género', () => {
    const store = crearStore();
    store.dispatch(cambiarBusqueda('faro'));
    store.dispatch(cambiarGenero('Misterio'));
    expect(store.getState().biblioteca).toEqual(expect.objectContaining({ busqueda: 'faro', genero: 'Misterio' }));
  });
  test('carga libros mediante un thunk REST', async () => {
    const store = crearStore();
    await store.dispatch(cargarLibros());
    expect(store.getState().biblioteca.cargaLibros).toBe('success');
    expect(store.getState().biblioteca.libros.length).toBeGreaterThan(0);
  });
  test('carga usuarios y préstamos mediante un thunk GraphQL', async () => {
    const store = crearStore();
    await store.dispatch(cargarPrestamos());
    expect(store.getState().biblioteca.cargaPrestamos).toBe('success');
    expect(store.getState().biblioteca.usuarios.length).toBeGreaterThan(0);
  });
  test('conserva estado de error si REST falla', async () => {
    server.use(rest.get('*/api/libros', (req, res, ctx) => res(ctx.status(500))));
    const store = crearStore();
    await store.dispatch(cargarLibros());
    expect(store.getState().biblioteca.cargaLibros).toBe('error');
  });
  test('conserva estado de error si GraphQL falla', async () => {
    server.use(graphql.query('Prestamos', (req, res, ctx) => res(ctx.errors([{ message: 'No disponible' }]))));
    const store = crearStore();
    await store.dispatch(cargarPrestamos());
    expect(store.getState().biblioteca.cargaPrestamos).toBe('error');
  });
});
