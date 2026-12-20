import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { crearStore, cargarLibros, cargarPrestamos } from '../store';
import Inicio from '../pages/Inicio';
import Catalogo from '../pages/Catalogo';
import Libro from '../pages/Libro';
import Usuarios from '../pages/Usuarios';
import Usuario from '../pages/Usuario';
import NoEncontrado from '../pages/NoEncontrado';

async function preparar(ruta, elemento, rutaDeclarada = ruta) {
  const store = crearStore();
  await store.dispatch(cargarLibros());
  await store.dispatch(cargarPrestamos());
  return render(<Provider store={store}><MemoryRouter initialEntries={[ruta]}><Routes><Route path={rutaDeclarada} element={elemento}/></Routes></MemoryRouter></Provider>);
}

describe('Pantallas de la biblioteca', () => {
  test('muestra el inicio y el enlace al catálogo', async () => {
    await preparar('/', <Inicio />);
    expect(screen.getByText(/Cada libro tiene una historia/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar catálogo/i })).toHaveAttribute('href', '/libros');
  });
  test('muestra el catálogo y filtra por género', async () => {
    await preparar('/libros', <Catalogo />);
    expect(screen.getByRole('heading', { name: 'El jardín de las cartas' })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Género literario'), { target: { value: 'Misterio' } });
    expect(screen.getAllByText('El misterio del faro').length).toBeGreaterThan(0);
    expect(screen.queryByText('El jardín de las cartas')).not.toBeInTheDocument();
  });
  test('busca libros y presenta el estado sin resultados', async () => {
    await preparar('/libros', <Catalogo />);
    fireEvent.change(screen.getByLabelText('Buscar libros'), { target: { value: 'No existe este libro' } });
    expect(screen.getByText(/No encontramos libros/i)).toBeInTheDocument();
  });
  test('muestra detalles, ISBN y usuario prestatario', async () => {
    await preparar('/libros/1', <Libro />, '/libros/:id');
    expect(screen.getByText('9789561000011')).toBeInTheDocument();
    expect(screen.getByText(/Camila González/)).toBeInTheDocument();
  });
  test('muestra detalle sin préstamos actuales', async () => {
    await preparar('/libros/3', <Libro />, '/libros/:id');
    expect(screen.getByText(/No hay copias de este libro prestadas/i)).toBeInTheDocument();
  });
  test('muestra ficha de usuarios con préstamos', async () => {
    await preparar('/usuarios', <Usuarios />);
    expect(screen.getByText('Camila González')).toBeInTheDocument();
  });
  test('muestra libros y fechas de préstamo del usuario', async () => {
    await preparar('/usuarios/1', <Usuario />, '/usuarios/:id');
    expect(screen.getByText('Camila González')).toBeInTheDocument();
    expect(screen.getByText('El jardín de las cartas')).toBeInTheDocument();
  });
  test('muestra estado inexistente de libro y usuario', async () => {
    const { unmount } = await preparar('/libros/999', <Libro />, '/libros/:id');
    expect(screen.getByText(/El libro solicitado no existe/i)).toBeInTheDocument();
    unmount();
    await preparar('/usuarios/999', <Usuario />, '/usuarios/:id');
    expect(screen.getByText(/El usuario no existe/i)).toBeInTheDocument();
  });
  test('muestra página 404', () => {
    render(<MemoryRouter><NoEncontrado /></MemoryRouter>);
    expect(screen.getByText('Página no encontrada')).toBeInTheDocument();
  });
});
