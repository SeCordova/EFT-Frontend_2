import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { prestamosDeUsuario } from '../utils/biblioteca';
import Estado from '../components/Estado';

export default function Usuarios() {
  const { usuarios, prestamos, cargaPrestamos } = useSelector(state => state.biblioteca);
  return (
    <div className="page-wrap"><span className="eyebrow">Registro de lectores</span><h1 className="page-title mt-3">Usuarios y préstamos</h1><p className="text-slate-600 mt-3">Revisa qué usuarios tienen libros en préstamo y consulta sus fechas de devolución.</p>
      {cargaPrestamos !== 'success' ? <div className="mt-8"><Estado mensaje="Cargando usuarios y préstamos..." /></div> : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{usuarios.map(usuario => {
        const total = prestamosDeUsuario(usuario.id, prestamos).length;
        return <article key={usuario.id} className="bg-white border border-stone-200 rounded-3xl p-6"><div className="w-12 h-12 rounded-2xl bg-green-50 text-forest flex items-center justify-center font-black text-xl" aria-hidden="true">{usuario.nombre.charAt(0)}</div><h2 className="font-bold text-lg mt-4">{usuario.nombre}</h2><p className="text-sm text-slate-500 break-words">{usuario.correo}</p><p className="badge-soft mt-4 inline-block">{total} {total === 1 ? 'préstamo vigente' : 'préstamos vigentes'}</p><Link to={`/usuarios/${usuario.id}`} className="btn-primary block text-center mt-5">Ver préstamos</Link></article>;
      })}</div>}
    </div>
  );
}
