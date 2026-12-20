export default function Portada({ libro, grande = false }) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-gradient-to-br ${libro.tono} text-white flex flex-col justify-between p-5 ${grande ? 'w-full max-w-xs aspect-[3/4] rounded-[24px]' : 'w-full aspect-[4/3] rounded-[18px]'}`}>
      <span className="text-white/70 text-xs tracking-[.25em] uppercase">Lecturas</span>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(35deg, transparent, transparent 23px, rgba(255,255,255,.28) 24px, transparent 25px)' }} />
      <div className="relative">
        <div className={`${grande ? 'text-7xl' : 'text-5xl'} mb-4 text-white/70 font-black`}>{libro.sigla}</div>
        <p className={`font-bold leading-tight ${grande ? 'text-2xl' : 'text-xl'}`}>{libro.titulo}</p>
        <p className="mt-2 text-white/85 text-xs">{libro.autor}</p>
      </div>
    </div>
  );
}
