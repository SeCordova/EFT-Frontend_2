import { rest, graphql } from 'msw';
import { server } from '../mocks/server';
import { obtenerLibros, consultarGraphQL, CONSULTA_PRESTAMOS } from '../services/api';

describe('Servicios mock REST y GraphQL', () => {
  test('obtiene el catálogo mediante REST', async () => {
    const libros = await obtenerLibros();
    expect(libros.length).toBeGreaterThan(10);
    expect(libros[0]).toEqual(expect.objectContaining({ titulo: expect.any(String), isbn: expect.any(String), copias: expect.any(Number) }));
  });
  test('consulta los usuarios y préstamos mediante GraphQL', async () => {
    const datos = await consultarGraphQL(CONSULTA_PRESTAMOS);
    expect(datos.usuarios.length).toBeGreaterThan(0);
    expect(datos.prestamos[0]).toEqual(expect.objectContaining({ fechaPrestamo: expect.any(String), fechaDevolucion: expect.any(String) }));
  });
  test('muestra un mensaje controlado si REST falla', async () => {
    server.use(rest.get('*/api/libros', (req, res, ctx) => res(ctx.status(503))));
    await expect(obtenerLibros()).rejects.toThrow('No se pudo cargar');
  });
  test('muestra un error controlado si GraphQL falla', async () => {
    server.use(graphql.query('Prestamos', (req, res, ctx) => res(ctx.errors([{ message: 'Error simulado' }]))));
    await expect(consultarGraphQL(CONSULTA_PRESTAMOS)).rejects.toThrow('Error simulado');
  });
  test('rechaza fallos de conexión HTTP con GraphQL', async () => {
    server.use(graphql.query('Prestamos', (req, res, ctx) => res(ctx.status(500))));
    await expect(consultarGraphQL(CONSULTA_PRESTAMOS)).rejects.toThrow('No se pudo consultar');
  });
});
