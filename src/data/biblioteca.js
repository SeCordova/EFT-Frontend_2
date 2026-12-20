export const libros = [
  { id: 1, titulo: 'El jardín de las cartas', autor: 'Lucía Salvatierra', isbn: '9789561000011', genero: 'Novela', anio: 2018, copias: 5, tono: 'from-emerald-800 to-emerald-500', sigla: 'JC' },
  { id: 2, titulo: 'La ciudad invisible', autor: 'Tomás Riquelme', isbn: '9789561000028', genero: 'Novela', anio: 2020, copias: 4, tono: 'from-sky-800 to-sky-500', sigla: 'CI' },
  { id: 3, titulo: 'El último verano', autor: 'Carolina Vidal', isbn: '9789561000035', genero: 'Novela', anio: 2016, copias: 3, tono: 'from-orange-700 to-amber-400', sigla: 'UV' },
  { id: 4, titulo: 'Un lugar para volver', autor: 'Mariana Torres', isbn: '9789561000042', genero: 'Novela', anio: 2022, copias: 6, tono: 'from-indigo-800 to-violet-500', sigla: 'LV' },
  { id: 5, titulo: 'La casa de los días', autor: 'Daniel Moreno', isbn: '9789561000059', genero: 'Novela', anio: 2019, copias: 2, tono: 'from-rose-800 to-rose-500', sigla: 'CD' },
  { id: 6, titulo: 'Órbita lejana', autor: 'Valeria Montes', isbn: '9789561000066', genero: 'Ciencia ficción', anio: 2021, copias: 5, tono: 'from-blue-950 to-blue-600', sigla: 'OL' },
  { id: 7, titulo: 'Código de estrellas', autor: 'Nicolás Fuentes', isbn: '9789561000073', genero: 'Ciencia ficción', anio: 2017, copias: 4, tono: 'from-purple-950 to-fuchsia-600', sigla: 'CE' },
  { id: 8, titulo: 'Planeta de cristal', autor: 'Ana Paredes', isbn: '9789561000080', genero: 'Ciencia ficción', anio: 2023, copias: 3, tono: 'from-cyan-900 to-teal-500', sigla: 'PC' },
  { id: 9, titulo: 'La estación del futuro', autor: 'Pablo Cifuentes', isbn: '9789561000097', genero: 'Ciencia ficción', anio: 2015, copias: 2, tono: 'from-slate-900 to-blue-500', sigla: 'EF' },
  { id: 10, titulo: 'El misterio del faro', autor: 'Isabel Contreras', isbn: '9789561000103', genero: 'Misterio', anio: 2018, copias: 6, tono: 'from-zinc-900 to-slate-500', sigla: 'MF' },
  { id: 11, titulo: 'Sombras en el puerto', autor: 'Gabriel Soto', isbn: '9789561000110', genero: 'Misterio', anio: 2020, copias: 4, tono: 'from-stone-900 to-amber-700', sigla: 'SP' },
  { id: 12, titulo: 'La llave perdida', autor: 'Paula Rojas', isbn: '9789561000127', genero: 'Misterio', anio: 2017, copias: 3, tono: 'from-slate-800 to-cyan-700', sigla: 'LP' },
  { id: 13, titulo: 'Cartas desde la niebla', autor: 'Rodrigo Escobar', isbn: '9789561000134', genero: 'Misterio', anio: 2022, copias: 4, tono: 'from-gray-800 to-purple-700', sigla: 'CN' },
  { id: 14, titulo: 'Historias de la cordillera', autor: 'Elena Araya', isbn: '9789561000141', genero: 'Historia', anio: 2019, copias: 5, tono: 'from-amber-950 to-yellow-700', sigla: 'HC' },
  { id: 15, titulo: 'Viajes del siglo XIX', autor: 'Roberto Núñez', isbn: '9789561000158', genero: 'Historia', anio: 2016, copias: 3, tono: 'from-lime-900 to-emerald-600', sigla: 'VS' },
  { id: 16, titulo: 'Memorias del Pacífico', autor: 'Fernanda Vega', isbn: '9789561000165', genero: 'Historia', anio: 2021, copias: 4, tono: 'from-indigo-950 to-sky-700', sigla: 'MP' },
  { id: 17, titulo: 'Crónicas de la ciudad', autor: 'Javier Molina', isbn: '9789561000172', genero: 'Historia', anio: 2024, copias: 2, tono: 'from-red-900 to-orange-600', sigla: 'CC' }
];

export const usuarios = [
  { id: 1, nombre: 'Camila González', correo: 'camila.gonzalez@ejemplo.cl' },
  { id: 2, nombre: 'Matías Herrera', correo: 'matias.herrera@ejemplo.cl' },
  { id: 3, nombre: 'Valentina Rojas', correo: 'valentina.rojas@ejemplo.cl' },
  { id: 4, nombre: 'Sebastián Muñoz', correo: 'sebastian.munoz@ejemplo.cl' },
  { id: 5, nombre: 'Josefa Díaz', correo: 'josefa.diaz@ejemplo.cl' },
  { id: 6, nombre: 'Benjamín Pizarro', correo: 'benjamin.pizarro@ejemplo.cl' },
  { id: 7, nombre: 'Antonia Pérez', correo: 'antonia.perez@ejemplo.cl' },
  { id: 8, nombre: 'Vicente Silva', correo: 'vicente.silva@ejemplo.cl' }
];

export const prestamos = [
  { id: 101, usuarioId: 1, libroId: 1, fechaPrestamo: '2026-12-03', fechaDevolucion: '2026-12-23' },
  { id: 102, usuarioId: 2, libroId: 1, fechaPrestamo: '2026-12-05', fechaDevolucion: '2026-12-26' },
  { id: 103, usuarioId: 3, libroId: 2, fechaPrestamo: '2026-12-07', fechaDevolucion: '2026-12-27' },
  { id: 104, usuarioId: 4, libroId: 4, fechaPrestamo: '2026-12-02', fechaDevolucion: '2026-12-22' },
  { id: 105, usuarioId: 5, libroId: 5, fechaPrestamo: '2026-12-06', fechaDevolucion: '2026-12-29' },
  { id: 106, usuarioId: 6, libroId: 6, fechaPrestamo: '2026-12-04', fechaDevolucion: '2026-12-24' },
  { id: 107, usuarioId: 7, libroId: 6, fechaPrestamo: '2026-12-08', fechaDevolucion: '2026-12-30' },
  { id: 108, usuarioId: 8, libroId: 8, fechaPrestamo: '2026-12-09', fechaDevolucion: '2026-12-31' },
  { id: 109, usuarioId: 1, libroId: 10, fechaPrestamo: '2026-12-10', fechaDevolucion: '2027-01-02' },
  { id: 110, usuarioId: 2, libroId: 11, fechaPrestamo: '2026-12-11', fechaDevolucion: '2027-01-03' },
  { id: 111, usuarioId: 3, libroId: 14, fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-21' },
  { id: 112, usuarioId: 4, libroId: 16, fechaPrestamo: '2026-12-04', fechaDevolucion: '2026-12-25' },
  { id: 113, usuarioId: 5, libroId: 17, fechaPrestamo: '2026-12-07', fechaDevolucion: '2026-12-28' }
];
