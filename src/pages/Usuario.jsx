import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { prestamosDeUsuario, formatearFecha } from '../utils/biblioteca';
import Estado from '../components/Estado';

export default function Usuario() {
  const { id } = useParams();
  const { usuarios, libros, prestamos, cargaLibros, cargaPrestamos } = useSelector(state => state.biblioteca);
  if (cargaLibros !== 'success' || cargaPrestamos !== 'success') return <div className="page-wrap"><Estado mensaje="Cargando ficha del usuario..."/></div>;
  const usuario = usuarios.find(item => item.id === Number(id));
  if (!usuario) return <div className="page-wrap"><Estado mensaje="El usuario no existe."/><Link to="/usuarios" className="link-back">← Volver a usuarios</Link></div>;
  const actuales = prestamosDeUsuario(usuario.id, prestamos);
  return <div className="page-wrap"><Link to="/usuarios" className="link-back">← Volver a usuarios</Link><span className="eyebrow block mt-8">Ficha de usuario</span><h1 className="page-title mt-3">{usuario.nombre}</h1><p className="text-slate-600 mt-2">{usuario.correo}</p><div className="bg-white rounded-3xl p-7 border border-stone-200 mt-8"><h2 className="text-2xl font-black">Libros actualmente prestados ({actuales.length})</h2>{actuales.length ? <div className="divide-y divide-stone-200 mt-5">{actuales.map(prestamo => {
    const libro = libros.find(item => item.id === prestamo.libroId);
    return <div key={prestamo.id} className="py-5 flex flex-wrap gap-4 justify-between items-center"><div><Link className="text-lg font-bold text-forest hover:underline" to={`/libros/${libro?.id}`}>{libro?.titulo || 'Libro no encontrado'}</Link><p className="text-sm text-slate-500">{libro?.autor} · ISBN: {libro?.isbn}</p><p className="text-sm text-slate-500 mt-2">Préstamo: {formatearFecha(prestamo.fechaPrestamo)} · Devolución: {formatearFecha(prestamo.fechaDevolucion)}</p></div><span className="badge-soft">Vigente</span></div>;
  })}</div> : <div className="mt-5"><Estado mensaje="Este usuario no tiene préstamos vigentes."/></div>}</div></div>;
}
