# Lecturas para Todos

Proyecto del examen final de Desarrollo Frontend II.

Hice una página para consultar los libros de una biblioteca, ver cuántas copias están disponibles y revisar los préstamos de los usuarios. La aplicación es solo para consultar información, por lo que no tiene inicio de sesión ni opciones para agregar o modificar datos.

## ¿Qué se puede hacer?

- Ver los libros de la biblioteca.
- Buscar por título, autor o ISBN.
- Filtrar los libros por género literario (hasta 10 por género).
- Entrar al detalle de un libro y ver las copias disponibles y prestadas.
- Revisar los usuarios y los libros que tienen en préstamo.
- Consultar las fechas de préstamo y devolución.

## Tecnologías utilizadas

- React y JavaScript para la página.
- Tailwind CSS para los estilos.
- React Router para navegar entre secciones.
- Redux para manejar los datos y filtros.
- MSW para simular consultas REST y GraphQL.
- Jest y React Testing Library para las pruebas unitarias.
- Cypress para probar la navegación.
- Vite para ejecutar y compilar el proyecto.

Los datos de libros y usuarios son de ejemplo.

## Cómo ejecutar el proyecto

Primero hay que tener instalado Node.js. Después, abrir una terminal en la carpeta del proyecto y ejecutar:

```bash
npm install
npm run dev
```

Abrir en el navegador la dirección que muestra Vite, normalmente `http://localhost:5173/`.

En PowerShell se puede usar `npm.cmd` si `npm` no funciona.

## Pruebas realizadas

Estos fueron los resultados que obtuve al revisar el proyecto:

- ESLint: sin errores.
- Jest: 31 pruebas aprobadas de 31, en 6 suites.
- Cobertura: 96,8 % en sentencias, 88,88 % en ramas, 96,61 % en funciones y 97,8 % en líneas.
- Cypress: 8 pruebas aprobadas de 8.
- Compilación con Vite: terminada correctamente.

Los comandos para repetir las comprobaciones son:

```bash
npm run lint
npm run test:coverage
npm run build
```

Para Cypress hay que dejar `npm run dev` funcionando en otra terminal y ejecutar:

```bash
npm run cy:run
```

## Organización

En `src/pages` están las pantallas, en `src/components` los componentes que se reutilizan y en `src/store` la configuración de Redux. Las consultas están en `src/services` y las respuestas simuladas en `src/mocks`. Las pruebas unitarias están en `src/__tests__` y las de Cypress en `cypress/e2e`.


