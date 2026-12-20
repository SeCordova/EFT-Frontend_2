import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Libro from './pages/Libro';
import Usuarios from './pages/Usuarios';
import Usuario from './pages/Usuario';
import NoEncontrado from './pages/NoEncontrado';

export default function App() {
  return (
    <BrowserRouter basename={document.querySelector('base')?.getAttribute('href') || '/'}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="libros" element={<Catalogo />} />
          <Route path="libros/:id" element={<Libro />} />
          <Route path="usuarios" element={<Usuarios />} />
          <Route path="usuarios/:id" element={<Usuario />} />
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
