import { Link } from 'react-router-dom';

export default function NoEncontrado() {
  return <div className="page-wrap text-center"><p className="text-7xl font-black text-forest">404</p><h1 className="page-title mt-4">Página no encontrada</h1><p className="text-slate-600 mt-3 mb-8">La dirección que buscas no existe.</p><Link className="btn-primary" to="/">Volver al inicio</Link></div>;
}
