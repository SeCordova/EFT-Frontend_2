import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Portada from '../components/Portada';
import Estado from '../components/Estado';
import { calcularDisponibilidad, prestamosDeLibro, formatearFecha } from '../utils/biblioteca';

export default function Libro() {
  const { id } = useParams();
  const { libros, usuarios, prestamos, cargaLibros, cargaPrestamos } = useSelector(state => state.biblioteca);
  const libro = libros.find(item => item.id === Number(id));
  if (cargaLibros !== 'success' || cargaPrestamos !== 'success') return <div className="page-wrap"><Estado mensaje="Cargando información del libro..." /></div>;
  if (!libro) return <div className="page-wrap"><Estado mensaje="El libro solicitado no existe."/><Link className="link-back" to="/libros">← Volver al catálogo</Link></div>;
  const estado = calcularDisponibilidad(libro, prestamos);
  const actuales = prestamosDeLibro(libro.id, prestamos);
  return (
    <div className="page-wrap">
      <Link className="link-back" to="/libros">← Volver al catálogo</Link>
      <div className="grid md:grid-cols-[300px_1fr] gap-8 lg:gap-12 mt-8 items-start">
        <Portada libro={libro} grande />
        <div>
          <span className="eyebrow">{libro.genero}</span>
          <h1 className="page-title mt-3">{libro.titulo}</h1>
          <p className="text-lg text-slate-600 mt-2">Por {libro.autor}</p>
          <div className="mt-7 grid sm:grid-cols-2 gap-3">
            <div className="metric"><span>Copias disponibles</span><strong className="text-forest">{estado.disponibles}</strong></div>
            <div className="metric"><span>Copias prestadas</span><strong>{estado.prestadas}</strong></div>
          </div>
          <div className="bg-white border border-stone-200 rounded-2xl mt-5 p-6 grid sm:grid-cols-2 gap-5 text-sm"><div><span className="text-slate-500 block">ISBN</span><strong>{libro.isbn}</strong></div><div><span className="text-slate-500 block">Año de publicación</span><strong>{libro.anio}</strong></div><div><span className="text-slate-500 block">Género</span><strong>{libro.genero}</strong></div><div><span className="text-slate-500 block">Copias totales</span><strong>{libro.copias}</strong></div></div>
        </div>
      </div>
      <section className="mt-14"><span className="eyebrow">Préstamos vigentes</span><h2 className="text-2xl font-black mt-2">Usuarios con copias prestadas</h2><p className="text-slate-600 mt-2">Consulta quién tiene actualmente este título y las fechas de su préstamo.</p>
        {actuales.length ? <div className="grid md:grid-cols-2 gap-4 mt-6">{actuales.map(prestamo => {
          const usuario = usuarios.find(item => item.id === prestamo.usuarioId);
          return <article key={prestamo.id} className="bg-white rounded-2xl border border-stone-200 p-6"><Link className="font-bold text-forest hover:underline" to={`/usuarios/${usuario?.id}`}>{usuario?.nombre || 'Usuario no encontrado'} →</Link><p className="text-sm text-slate-500 mt-2">Préstamo: {formatearFecha(prestamo.fechaPrestamo)}</p><p className="text-sm text-slate-500">Devolución: {formatearFecha(prestamo.fechaDevolucion)}</p></article>;
        })}</div> : <div className="mt-6"><Estado mensaje="No hay copias de este libro prestadas actualmente."/></div>}
      </section>
    </div>
  );
}
