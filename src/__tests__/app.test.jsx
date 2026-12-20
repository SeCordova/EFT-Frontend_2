import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { crearStore } from '../store';
import App from '../App';

test('inicia la biblioteca con navegación y datos obtenidos desde ambos servicios', async () => {
  window.history.pushState({}, '', '/');
  render(<Provider store={crearStore()}><App /></Provider>);
  expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
  await waitFor(() => expect(screen.getByText('17')).toBeInTheDocument());
  expect(screen.getByRole('link', { name: 'Catálogo' })).toBeInTheDocument();
});
