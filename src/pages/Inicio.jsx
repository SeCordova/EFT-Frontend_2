import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { calcularDisponibilidad } from '../utils/biblioteca';

export default function Inicio() {
  const { libros, usuarios, prestamos } = useSelector(state => state.biblioteca);
  const disponibles = libros.reduce((suma, libro) => suma + calcularDisponibilidad(libro, prestamos).disponibles, 0);
  return (
    <div>
      <section className="bg-ink text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex text-xs font-bold tracking-[.2em] uppercase text-emerald-200 bg-white/10 px-4 py-2 rounded-full">Biblioteca · Gestión de préstamos</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-7 leading-[1.1] tracking-tight">Cada libro tiene una historia.<br/><span className="text-amber-300">Encuentra la tuya.</span></h1>
            <p className="text-white/75 text-lg leading-relaxed mt-6 max-w-xl">Explora nuestro catálogo, revisa las copias disponibles y consulta quién tiene actualmente libros en préstamo.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/libros" className="btn-light">Explorar catálogo <span aria-hidden="true">→</span></Link>
              <Link to="/usuarios" className="btn-outline-light">Ver usuarios y préstamos</Link>
            </div>
          </div>
          <div aria-hidden="true" className="relative min-h-[320px] flex justify-center items-center">
            <div className="absolute w-72 h-72 rounded-full bg-emerald-600/25 blur-3xl"/>
            <div className="relative rotate-[-12deg] w-44 h-64 rounded-xl bg-gradient-to-br from-amber-300 to-amber-600 shadow-2xl border-l-8 border-amber-100 p-6 flex flex-col justify-between text-ink"><span className="text-xs font-bold tracking-widest">LECTURAS</span><span className="text-5xl">✦</span><span className="text-xl font-black">Un mundo por descubrir</span></div>
            <div className="relative rotate-[9deg] -ml-8 mt-10 w-44 h-64 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-800 shadow-2xl border-l-8 border-emerald-200 p-6 flex flex-col justify-between"><span className="text-xs font-bold tracking-widest">PARA TODOS</span><span className="text-5xl">📚</span><span className="text-xl font-black">Historias que conectan</span></div>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 -mt-7 relative grid sm:grid-cols-3 gap-4">
        {[{ valor: libros.length, titulo: 'Títulos en catálogo' }, { valor: disponibles, titulo: 'Copias disponibles' }, { valor: usuarios.length, titulo: 'Usuarios registrados' }].map(item =>
          <div key={item.titulo} className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm"><p className="text-3xl font-black text-forest">{item.valor}</p><p className="text-slate-600 text-sm mt-1">{item.titulo}</p></div>
        )}
      </section>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <h2 className="text-3xl font-black">Todo lo que necesitas consultar</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-7">
          {[{ icono:'📚', titulo:'Catálogo de libros', texto:'Revisa títulos, autores, ISBN y géneros literarios.', ruta:'/libros', accion:'Ir al catálogo' }, { icono:'🔎', titulo:'Disponibilidad', texto:'Conoce cuántas copias están prestadas y cuántas hay disponibles.', ruta:'/libros', accion:'Consultar copias' }, { icono:'👥', titulo:'Usuarios y préstamos', texto:'Consulta préstamos vigentes con fecha de préstamo y devolución.', ruta:'/usuarios', accion:'Ver préstamos' }].map(item =>
            <div key={item.titulo} className="bg-white p-7 rounded-3xl border border-stone-200"><span className="text-4xl" aria-hidden="true">{item.icono}</span><h3 className="font-bold text-xl mt-4">{item.titulo}</h3><p className="text-slate-600 mt-3 mb-6">{item.texto}</p><Link className="font-bold text-forest hover:underline" to={item.ruta}>{item.accion} →</Link></div>
          )}
        </div>
      </section>
    </div>
  );
}
