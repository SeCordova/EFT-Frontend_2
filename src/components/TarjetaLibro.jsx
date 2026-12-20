import { Link } from 'react-router-dom';
import Portada from './Portada';
import { calcularDisponibilidad } from '../utils/biblioteca';

export default function TarjetaLibro({ libro, prestamos }) {
  const { prestadas, disponibles } = calcularDisponibilidad(libro, prestamos);
  return (
    <article className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col">
      <div className="p-3"><Portada libro={libro} /></div>
      <div className="px-5 pb-5 flex-1 flex flex-col">
        <span className="text-xs font-semibold text-forest uppercase tracking-wider">{libro.genero}</span>
        <h3 className="text-lg font-bold mt-2 leading-snug">{libro.titulo}</h3>
        <p className="text-sm text-slate-500 mt-1">{libro.autor}</p>
        <p className="text-xs text-slate-500 mt-2">ISBN: {libro.isbn}</p>
        <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <span className="text-forest font-bold">{disponibles} disponibles</span>
          <span className="text-slate-500">{prestadas} prestadas</span>
        </div>
        <Link to={`/libros/${libro.id}`} className="btn-primary text-center mt-5 block">Ver detalles</Link>
      </div>
    </article>
  );
}
