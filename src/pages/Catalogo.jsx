import { useDispatch, useSelector } from 'react-redux';
import { cambiarBusqueda, cambiarGenero, cargarLibros, cargarPrestamos } from '../store';
import { filtrarLibros } from '../utils/biblioteca';
import TarjetaLibro from '../components/TarjetaLibro';
import Estado from '../components/Estado';

export default function Catalogo() {
  const dispatch = useDispatch();
  const { libros, prestamos, genero, busqueda, cargaLibros, cargaPrestamos, errorLibros, errorPrestamos } = useSelector(state => state.biblioteca);
  const generos = ['Todos', ...new Set(libros.map(libro => libro.genero))];
  const resultado = filtrarLibros(libros, genero, busqueda);
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
      <span className="eyebrow">Nuestra colección</span>
      <h1 className="page-title">Catálogo de libros</h1>
      <p className="text-slate-600 mt-3 max-w-2xl">Busca libros por título, autor o ISBN, filtra por género y consulta la disponibilidad de cada ejemplar.</p>
      <div className="bg-white border border-stone-200 shadow-sm rounded-3xl p-5 sm:p-7 mt-8 grid md:grid-cols-[1fr_260px] gap-4">
        <label className="block"><span className="label-text">Buscar libros</span><input aria-label="Buscar libros" className="field" value={busqueda} onChange={e => dispatch(cambiarBusqueda(e.target.value))} placeholder="Título, autor o ISBN..." /></label>
        <label className="block"><span className="label-text">Género literario</span><select aria-label="Género literario" className="field" value={genero} onChange={e => dispatch(cambiarGenero(e.target.value))}>{generos.map(opcion => <option key={opcion} value={opcion}>{opcion === 'Todos' ? 'Todos los géneros' : opcion}</option>)}</select></label>
      </div>
      {cargaLibros === 'error' && <div className="mt-6"><Estado tipo="error" mensaje={errorLibros} onRetry={() => dispatch(cargarLibros())} /></div>}
      {cargaPrestamos === 'error' && <div className="mt-6"><Estado tipo="error" mensaje={errorPrestamos} onRetry={() => dispatch(cargarPrestamos())} /></div>}
      {(cargaLibros === 'loading' || cargaLibros === 'idle' || cargaPrestamos === 'loading' || cargaPrestamos === 'idle') && <div className="mt-6"><Estado mensaje="Cargando catálogo y disponibilidad..." /></div>}
      {cargaLibros === 'success' && cargaPrestamos === 'success' && <>
        <div className="flex items-end justify-between gap-3 flex-wrap mt-8 mb-5"><div><h2 className="text-xl font-bold">Libros encontrados</h2><p className="text-sm text-slate-500">Mostrando {resultado.length} libros · máximo 10 por género</p></div><span className="badge-soft">{genero === 'Todos' ? 'Todos los géneros' : genero}</span></div>
        {resultado.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">{resultado.map(libro => <TarjetaLibro key={libro.id} libro={libro} prestamos={prestamos}/>)}</div> : <Estado mensaje="No encontramos libros con esos filtros. Prueba otra búsqueda." />}
      </>}
    </div>
  );
}
