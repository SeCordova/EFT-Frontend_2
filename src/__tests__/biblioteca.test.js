import { libros, prestamos } from '../data/biblioteca';
import { calcularDisponibilidad, filtrarLibros, prestamosDeLibro, prestamosDeUsuario, formatearFecha } from '../utils/biblioteca';

describe('Catálogo y disponibilidad', () => {
  test('calcula copias prestadas y disponibles con los préstamos vigentes', () => {
    expect(calcularDisponibilidad(libros[0], prestamos)).toEqual({ prestadas: 2, disponibles: 3 });
  });
  test('no permite disponibilidad negativa', () => {
    expect(calcularDisponibilidad({ id: 1, copias: 0 }, prestamos).disponibles).toBe(0);
  });
  test('filtra por género y no muestra más de diez títulos por género', () => {
    const muchos = Array.from({ length: 15 }, (_, i) => ({ titulo: `Libro ${i}`, autor: 'Autor', isbn: `${i}`, genero: 'Novela' }));
    expect(filtrarLibros(muchos, 'Novela', '')).toHaveLength(10);
    expect(filtrarLibros(muchos, 'Todos', '')).toHaveLength(10);
  });
  test('busca sin distinguir mayúsculas y admite el autor', () => {
    expect(filtrarLibros(libros, 'Todos', 'SALVATIERRA')).toHaveLength(1);
    expect(filtrarLibros(libros, 'Todos', '9789561000066')[0].titulo).toBe('Órbita lejana');
  });
  test('devuelve cero cuando no hay coincidencias', () => {
    expect(filtrarLibros(libros, 'Misterio', 'xxxxxxxx')).toEqual([]);
  });
  test('busca correctamente préstamos por usuario y libro', () => {
    expect(prestamosDeLibro(1, prestamos)).toHaveLength(2);
    expect(prestamosDeUsuario(1, prestamos)).toHaveLength(2);
  });
  test('presenta la fecha en español', () => {
    expect(formatearFecha('2026-12-03')).toMatch(/2026/);
  });
});
