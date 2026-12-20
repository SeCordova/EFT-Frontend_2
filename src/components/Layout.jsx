import { useEffect } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { cargarLibros, cargarPrestamos } from '../store';

export default function Layout() {
  const dispatch = useDispatch();
  const { cargaLibros, cargaPrestamos } = useSelector(state => state.biblioteca);
  useEffect(() => {
    if (cargaLibros === 'idle') dispatch(cargarLibros());
    if (cargaPrestamos === 'idle') dispatch(cargarPrestamos());
  }, [dispatch, cargaLibros, cargaPrestamos]);
  const clase = ({ isActive }) => `px-4 py-2 rounded-xl font-semibold text-sm transition ${isActive ? 'bg-forest text-white shadow-sm' : 'text-slate-600 hover:text-forest hover:bg-green-50'}`;
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4 flex-wrap">
          <Link to="/" aria-label="Ir al inicio" className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-forest text-white flex items-center justify-center text-2xl" aria-hidden="true">📖</span>
            <span><strong className="block text-lg leading-tight tracking-tight">Lecturas para Todos</strong><span className="block text-xs tracking-wide text-slate-500">Sistema de biblioteca</span></span>
          </Link>
          <nav aria-label="Navegación principal" className="flex flex-wrap gap-1">
            <NavLink to="/" end className={clase}>Inicio</NavLink>
            <NavLink to="/libros" className={clase}>Catálogo</NavLink>
            <NavLink to="/usuarios" className={clase}>Usuarios y préstamos</NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 text-sm text-slate-500 flex flex-wrap gap-2 justify-between">
          <span>Lecturas para Todos · Biblioteca</span><span>Consulta de catálogo, copias y préstamos</span>
        </div>
      </footer>
    </div>
  );
}
