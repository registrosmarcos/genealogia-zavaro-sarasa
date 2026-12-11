interface MonogramaPersonaProps {
  nombre: string;
  fechas?: string;
  lugar?: string;
  hebreo?: string;
  compacto?: boolean;
}

function obtenerIniciales(nombre: string): string {
  const limpio = nombre
    .replace(/\([^)]*\)/g, '')
    .replace(/«[^»]*»/g, '')
    .trim();
  const partes = limpio.split(/\s+/).filter(Boolean);
  if (partes.length === 0) return 'ZS';
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

export function MonogramaPersona({
  nombre,
  fechas,
  lugar,
  hebreo,
  compacto = false,
}: MonogramaPersonaProps) {
  const iniciales = obtenerIniciales(nombre);

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#F4EFE6] to-[#EAE2D3] border border-[#D8CFC2] relative overflow-hidden ${
        compacto ? 'p-4' : 'p-6'
      }`}
    >
      {/* Marco tipográfico interior */}
      <div className="absolute inset-2.5 border border-[#8C7355]/35 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C7355] mb-1.5">
          Archivo documental
        </span>
        <div
          className={`font-serif font-semibold tracking-wider text-[#0F5F63] ${
            compacto ? 'text-4xl' : 'text-5xl'
          }`}
        >
          {iniciales}
        </div>
        {hebreo && (
          <p className="mt-1 text-sm text-[#8C7355] font-medium" dir="rtl">
            {hebreo}
          </p>
        )}
        <div className="w-8 h-px bg-[#8C7355]/50 my-2" />
        {fechas && (
          <p className="text-xs font-semibold tracking-wide text-[#1F2421]/85">
            {fechas}
          </p>
        )}
        {lugar && (
          <p className="text-xs text-[#1F2421]/65 mt-0.5 max-w-[190px] line-clamp-2">
            {lugar}
          </p>
        )}
      </div>
    </div>
  );
}
