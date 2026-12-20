export const raiz = document.querySelector('base')?.getAttribute('href') || '/';

export async function obtenerLibros() {
  const respuesta = await fetch(`${raiz}api/libros`);
  if (!respuesta.ok) throw new Error('No se pudo cargar el catálogo de libros.');
  return respuesta.json();
}

export async function consultarGraphQL(query, variables = {}) {
  const respuesta = await fetch(`${raiz}graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables })
  });
  if (!respuesta.ok) throw new Error('No se pudo consultar la información de préstamos.');
  const resultado = await respuesta.json();
  if (resultado.errors?.length) throw new Error(resultado.errors[0].message);
  return resultado.data;
}

export const CONSULTA_PRESTAMOS = `query Prestamos { prestamos { id usuarioId libroId fechaPrestamo fechaDevolucion } usuarios { id nombre correo } }`;
