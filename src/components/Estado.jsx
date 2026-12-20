export default function Estado({ tipo, mensaje, onRetry }) {
  return (
    <div role={tipo === 'error' ? 'alert' : 'status'} className={`rounded-2xl p-6 border ${tipo === 'error' ? 'bg-red-50 border-red-200 text-red-900' : 'bg-white border-stone-200 text-slate-600'}`}>
      <p>{mensaje}</p>
      {tipo === 'error' && onRetry && <button type="button" className="btn-primary mt-4" onClick={onRetry}>Intentar nuevamente</button>}
    </div>
  );
}
