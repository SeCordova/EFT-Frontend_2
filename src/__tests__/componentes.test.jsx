import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Estado from '../components/Estado';
import Portada from '../components/Portada';
import TarjetaLibro from '../components/TarjetaLibro';
import { libros, prestamos } from '../data/biblioteca';

describe('Componentes reutilizables', () => {
  test('muestra estado de carga', () => {
    render(<Estado mensaje="Cargando datos..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando datos');
  });
  test('muestra estado de error y botón de reintento', () => {
    render(<Estado tipo="error" mensaje="Falló el servicio" onRetry={() => {}} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Falló');
    expect(screen.getByRole('button', { name: /Intentar nuevamente/i })).toBeInTheDocument();
  });
  test('renderiza la portada con título y autor', () => {
    render(<Portada libro={libros[0]} />);
    expect(screen.getByText(libros[0].titulo)).toBeInTheDocument();
  });
  test('muestra datos y acceso al detalle del libro', () => {
    render(<MemoryRouter><TarjetaLibro libro={libros[0]} prestamos={prestamos} /></MemoryRouter>);
    expect(screen.getByText('3 disponibles')).toBeInTheDocument();
    expect(screen.getByText('2 prestadas')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalles' })).toHaveAttribute('href', '/libros/1');
  });
});
