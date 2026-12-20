import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { crearStore } from './store';
import App from './App';
import './styles.css';

async function iniciar() {
  if (import.meta.env.VITE_USE_MOCKS !== 'false') {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass', serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` } });
  }
  createRoot(document.getElementById('root')).render(
    <React.StrictMode><Provider store={crearStore()}><App /></Provider></React.StrictMode>
  );
}

iniciar().catch(error => {
  document.getElementById('root').textContent = `No se pudo iniciar la aplicación: ${error.message}`;
});
