export function calcularDisponibilidad(libro, prestamos) {
  const prestadas = prestamos.filter(prestamo => prestamo.libroId === libro.id).length;
  return { prestadas, disponibles: Math.max(0, libro.copias - prestadas) };
}

export function filtrarLibros(libros, genero, busqueda, limite = 10) {
  const texto = busqueda.trim().toLocaleLowerCase('es');
  const lista = libros.filter(libro =>
    (genero === 'Todos' || libro.genero === genero) &&
    (`${libro.titulo} ${libro.autor} ${libro.isbn}`.toLocaleLowerCase('es').includes(texto))
  );
  if (genero !== 'Todos') return lista.slice(0, limite);
  const contadores = {};
  return lista.filter(libro => {
    contadores[libro.genero] = (contadores[libro.genero] || 0) + 1;
    return contadores[libro.genero] <= limite;
  });
}

export function prestamosDeUsuario(usuarioId, prestamos) {
  return prestamos.filter(prestamo => prestamo.usuarioId === usuarioId);
}

export function prestamosDeLibro(libroId, prestamos) {
  return prestamos.filter(prestamo => prestamo.libroId === libroId);
}

export function formatearFecha(fecha) {
  return new Intl.DateTimeFormat('es-CL', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${fecha}T12:00:00Z`));
}
