import { useState } from 'react';
import { MapPin, Ship, Home, ZoomIn, Compass } from 'lucide-react';
import { HITOS_TRAVESIA, BARCOS_MIGRATORIOS, RAMAS } from '../data/genealogia';
import type { RamaId } from '../data/genealogia';
import type { LightboxItem } from './LightboxModal';

interface TravesiasSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function TravesiasSection({ onOpenLightbox }: TravesiasSectionProps) {
  const [filtroRama, setFiltroRama] = useState<RamaId | 'todas'>('todas');

  const hitosFiltrados =
    filtroRama === 'todas'
      ? HITOS_TRAVESIA
      : HITOS_TRAVESIA.filter((h) => h.rama === filtroRama);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">
      {/* Header */}
      <div className="border-b border-[#D8CFC2] pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
          Cartografía y Memoria · Siglo XV – 2025
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] mt-1.5">
          Ruta de las travesías y casas solares
        </h1>
        <p className="text-base sm:text-lg text-[#1F2421]/80 mt-3 max-w-3xl leading-relaxed">
          Desde Girona, Pedraza, Constantinopla y Galípoli hasta Remscheid, Hamburgo,
          Ascara, Santa Cilia, Sant&apos;Angelo in Vado y Pontevedra: el itinerario
          transatlántico hacia Mar del Plata (Saavedra 2337 y 3 de Febrero 4071) y el
          retorno actual a Europa.
        </p>
      </div>

      {/* Stylized SVG Archival Convergence Map */}
      <div className="archivo-card rounded-xl p-5 sm:p-7 bg-[#FAF7F0]">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
            <Compass className="w-4 h-4 text-[#0F5F63]" />
            Esquema geográfico de convergencia atlántica
          </div>
          <span className="text-xs text-[#1F2421]/60">
            5 orígenes europeos y mediterráneos → Mar del Plata → Retorno a España
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 920 340"
            className="w-full min-w-[640px] h-auto"
            role="img"
            aria-label="Esquema de rutas migratorias de la familia Zavaro – Sarasa hacia Mar del Plata y retorno a España"
          >
            <rect width="920" height="340" rx="8" fill="#F3EFE6" />
            {/* Subtle grid lines */}
            <g stroke="#D8CFC2" strokeWidth="0.75" strokeDasharray="3 5">
              <line x1="0" y1="85" x2="920" y2="85" />
              <line x1="0" y1="170" x2="920" y2="170" />
              <line x1="0" y1="255" x2="920" y2="255" />
              <line x1="230" y1="0" x2="230" y2="340" />
              <line x1="460" y1="0" x2="460" y2="340" />
              <line x1="690" y1="0" x2="690" y2="340" />
            </g>

            {/* Curved routes to Mar del Plata (170, 265) */}
            <g fill="none" strokeWidth="2.2" strokeLinecap="round">
              {/* Alemania -> MdP */}
              <path d="M 650 58 Q 410 70 175 260" stroke="#3B596A" strokeDasharray="6 4" />
              {/* Galicia -> MdP */}
              <path d="M 520 128 Q 345 145 175 260" stroke="#2D6A6E" />
              {/* Pedraza & Aragón -> MdP */}
              <path d="M 580 148 Q 375 185 175 260" stroke="#8C5A3C" />
              {/* Italia -> MdP */}
              <path d="M 705 142 Q 450 220 175 260" stroke="#6E5D4F" />
              {/* Sefarad -> Constantinopla -> MdP */}
              <path d="M 580 148 Q 705 178 825 162" stroke="#0F5F63" strokeWidth="2.5" />
              <path d="M 825 162 Q 520 295 175 265" stroke="#0F5F63" strokeWidth="2.5" />
              {/* Retorno MdP -> España (2000-2025) */}
              <path d="M 182 252 Q 375 110 568 140" stroke="#8C7355" strokeWidth="2" strokeDasharray="3 4" />
            </g>

            {/* Nodes */}
            {[
              { x: 650, y: 58, label: 'Remscheid & Hamburgo', sub: '1627 · 1937 · 1951', color: '#3B596A' },
              { x: 520, y: 128, label: 'Pontevedra', sub: 'Galicia (s. XIX)', color: '#2D6A6E' },
              { x: 580, y: 148, label: 'Pedraza · Ascara · Santa Cilia', sub: '1422 · 1910 · Retorno', color: '#8C5A3C' },
              { x: 705, y: 142, label: "Sant'Angelo in Vado", sub: 'Italia (1897)', color: '#6E5D4F' },
              { x: 825, y: 162, label: 'Constantinopla', sub: '1492–1922 (Pincio)', color: '#0F5F63' },
              { x: 170, y: 262, label: 'MAR DEL PLATA', sub: 'Saavedra 2337 · 3 de Febrero 4071', color: '#0F5F63', big: true },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.big ? 9 : 6}
                  fill={node.color}
                  stroke="#F7F4EE"
                  strokeWidth="2.5"
                />
                <text
                  x={node.x}
                  y={node.big ? node.y + 24 : node.y - 14}
                  textAnchor="middle"
                  fill="#1F2421"
                  fontSize={node.big ? '13' : '11.5'}
                  fontWeight="700"
                  fontFamily="Source Sans 3, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.big ? node.y + 39 : node.y - 2}
                  textAnchor="middle"
                  fill="#6E5D4F"
                  fontSize="10"
                  fontFamily="Source Sans 3, sans-serif"
                >
                  {node.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Barcos Migratorios */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Ship className="w-5 h-5 text-[#0F5F63]" />
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421]">
            Los barcos de la emigración
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BARCOS_MIGRATORIOS.map((barco) => (
            <div
              key={barco.id}
              className="archivo-card rounded-lg p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl text-[#0F5F63]">{barco.nombre}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EFEAE0] text-[#8C7355]">
                    {barco.anio}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#1F2421]/80 mt-1">{barco.ruta}</p>
                <p className="text-sm sm:text-base text-[#1F2421]/85 mt-2.5 leading-relaxed">
                  {barco.descripcion}
                </p>
                <p className="text-xs text-[#8C7355] mt-3">
                  <strong className="text-[#1F2421]">Pasajeros:</strong>{' '}
                  {barco.pasajeros.join(' · ')}
                </p>
              </div>
              {barco.imagen && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [
                        {
                          src: barco.imagen!,
                          titulo: barco.nombre,
                          pie: barco.descripcion,
                          anio: barco.anio,
                          lugar: barco.ruta,
                        },
                      ],
                      0
                    )
                  }
                  className="group relative rounded-md overflow-hidden border border-[#D8CFC2] cursor-pointer"
                >
                  <img
                    src={barco.imagen}
                    alt={barco.nombre}
                    loading="lazy"
                    className="w-full h-40 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs inline-flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5" /> Ampliar foto
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filter by branch */}
      <div className="flex flex-wrap gap-2 pt-2">
        <button
          type="button"
          onClick={() => setFiltroRama('todas')}
          className={`px-3.5 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition-colors ${
            filtroRama === 'todas'
              ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
              : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
          }`}
        >
          Recorrido completo ({HITOS_TRAVESIA.length} hitos)
        </button>
        {RAMAS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setFiltroRama(r.id)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border cursor-pointer transition-colors ${
              filtroRama === r.id
                ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            {r.nombre}
          </button>
        ))}
      </div>

      {/* Chronological Timeline of Places & Ancestral Houses */}
      <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-5 before:top-4 before:bottom-4 before:w-px before:bg-[#D8CFC2]">
        {hitosFiltrados.map((hito) => {
          const ramaInfo = RAMAS.find((r) => r.id === hito.rama);
          const lightboxItems: LightboxItem[] = hito.imagenes.map((img) => ({
            src: img.src,
            titulo: hito.titulo,
            pie: img.pie,
            anio: hito.periodo,
            lugar: `${hito.lugar}, ${hito.pais}`,
          }));

          return (
            <article key={hito.id} className="relative md:pl-14">
              {/* Timeline marker */}
              <div className="hidden md:flex absolute left-1 top-6 w-8 h-8 rounded-full bg-[#0F5F63] text-[#F7F4EE] font-serif font-semibold text-sm items-center justify-center shadow-xs">
                {hito.orden}
              </div>

              <div className="archivo-card rounded-xl p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0F5F63]/10 text-[#0F5F63]">
                      {ramaInfo?.nombre}
                    </span>
                    <span className="text-[#8C7355]">{hito.periodo}</span>
                    <span className="text-[#1F2421]/50">· {hito.coordenadasTexto}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1F2421]">
                    {hito.titulo}
                  </h3>
                  <p className="text-sm font-semibold text-[#8C7355] mt-1 inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0F5F63]" />
                    {hito.lugar} · {hito.pais}
                  </p>
                </div>

                <p className="text-base text-[#1F2421]/85 leading-relaxed">
                  {hito.descripcion}
                </p>

                {(hito.casaSolar || hito.barcoVinculado) && (
                  <div className="flex flex-wrap gap-3 text-sm">
                    {hito.casaSolar && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F7F4EE] border border-[#E4DDD1] text-[#1F2421]">
                        <Home className="w-4 h-4 text-[#8C7355] shrink-0" />
                        <span>
                          <strong>Casa solar:</strong> {hito.casaSolar}
                        </span>
                      </span>
                    )}
                    {hito.barcoVinculado && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F5F63]/10 text-[#0F5F63] font-medium">
                        <Ship className="w-4 h-4 shrink-0" />
                        {hito.barcoVinculado}
                      </span>
                    )}
                  </div>
                )}

                {/* Images grid with lightbox trigger */}
                {hito.imagenes.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                    {hito.imagenes.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => onOpenLightbox(lightboxItems, idx)}
                        className="group text-left rounded-md overflow-hidden border border-[#D8CFC2] bg-[#F7F4EE] hover:border-[#0F5F63] transition-colors cursor-pointer flex flex-col"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden relative bg-[#EFEAE0]">
                          <img
                            src={img.src}
                            alt={img.pie}
                            loading="lazy"
                            className={`w-full h-full object-cover ${
                              img.src.includes('retrato_') ? 'object-top' : 'object-center'
                            } group-hover:scale-[1.03] transition-transform duration-500`}
                          />
                          <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE] opacity-90 group-hover:bg-[#0F5F63] transition-colors">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <p className="p-3 text-xs sm:text-sm text-[#1F2421]/80 leading-snug">
                          {img.pie}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
