import { useEffect, useState } from 'react';
import {
  MapPin,
  Ship,
  Home,
  ZoomIn,
  Compass,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  User,
  Headphones,
  Play,
  Pause,
} from 'lucide-react';
import {
  HITOS_TRAVESIA,
  BARCOS_MIGRATORIOS,
  RAMAS,
  PERSONAS,
} from '../data/genealogia';
import type { Persona, RamaId } from '../data/genealogia';
import { AUDIOS_FAMILIA, obtenerAudioDeRama } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import { TEXTOS_SECCIONES } from '../data/relatosArticulados';
import { TextoEnlazado } from './TextoEnlazado';
import { MapaRutasMaritimas } from './MapaRutasMaritimas';
import type { LightboxItem } from './LightboxModal';

interface TravesiasSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onSelectPersona?: (persona: Persona) => void;
  audioActivo?: EpisodioAudio | null;
  reproduciendoAudio?: boolean;
  onPlayAudio?: (audio: EpisodioAudio) => void;
  hitoObjetivo?: string | null;
  onConsumedHitoObjetivo?: () => void;
  rutaObjetivo?: string | null;
  onConsumedRutaObjetivo?: () => void;
  onIrAContexto?: (contextoId?: string) => void;
}

const NODOS_MAPA = [
  {
    id: 'remscheid-hamburgo',
    x: 635,
    y: 62,
    label: 'Remscheid y Hamburgo',
    sub: '1627 · 1937 · 1951',
    color: '#3B596A',
    rama: 'alemania' as RamaId,
  },
  {
    id: 'pontevedra-galicia',
    x: 470,
    y: 132,
    label: 'Pontevedra',
    sub: 'Galicia (s. XIX)',
    color: '#2D6A6E',
    rama: 'galicia' as RamaId,
  },
  {
    id: 'pedraza-aljama',
    x: 565,
    y: 162,
    label: 'Pedraza · Ascara · Santa Cilia',
    sub: '1422 · 1910 · Retorno',
    color: '#8C5A3C',
    rama: 'aragon' as RamaId,
  },
  {
    id: 'sant-angelo-in-vado',
    x: 695,
    y: 140,
    label: "Sant'Angelo in Vado",
    sub: 'Italia (1897)',
    color: '#6E5D4F',
    rama: 'italia' as RamaId,
  },
  {
    id: 'constantinopla-galipoli',
    x: 825,
    y: 170,
    label: 'Constantinopla',
    sub: '1492–1922 (Pincio)',
    color: '#0F5F63',
    rama: 'sefarad' as RamaId,
  },
  {
    id: 'mar-del-plata-convergencia',
    x: 165,
    y: 262,
    label: 'MAR DEL PLATA',
    sub: 'Saavedra 2337 · 3 de Febrero 4071',
    color: '#0F5F63',
    rama: 'convergencia' as RamaId,
    big: true,
  },
];

export function TravesiasSection({
  onOpenLightbox,
  onSelectPersona,
  audioActivo,
  reproduciendoAudio,
  onPlayAudio,
  hitoObjetivo,
  onConsumedHitoObjetivo,
  rutaObjetivo,
  onConsumedRutaObjetivo,
  onIrAContexto,
}: TravesiasSectionProps) {
  const [filtroRama, setFiltroRama] = useState<RamaId | 'todas'>('todas');
  const [nodoActivo, setNodoActivo] = useState<string>('mar-del-plata-convergencia');

  useEffect(() => {
    if (!hitoObjetivo) return;
    setFiltroRama('todas');
    setNodoActivo(hitoObjetivo);
    const timer = setTimeout(() => {
      const el = document.getElementById(`hito-${hitoObjetivo}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onConsumedHitoObjetivo?.();
    }, 80);
    return () => clearTimeout(timer);
  }, [hitoObjetivo, onConsumedHitoObjetivo]);

  const hitosFiltrados =
    filtroRama === 'todas'
      ? HITOS_TRAVESIA
      : HITOS_TRAVESIA.filter((h) => h.rama === filtroRama);

  const indiceHitoActual = Math.max(
    0,
    HITOS_TRAVESIA.findIndex((h) => h.id === nodoActivo)
  );
  const hitoSeleccionado = HITOS_TRAVESIA[indiceHitoActual] || HITOS_TRAVESIA[0];

  const irAParada = (nuevoIndice: number) => {
    const idx =
      (nuevoIndice + HITOS_TRAVESIA.length) % HITOS_TRAVESIA.length;
    setNodoActivo(HITOS_TRAVESIA[idx].id);
  };

  const buscarPersonaEnArchivo = (nombre: string): Persona | undefined => {
    const q = nombre.toLowerCase().trim();
    return PERSONAS.find(
      (p) =>
        p.nombreCorto.toLowerCase() === q ||
        p.nombreCompleto.toLowerCase().includes(q)
    );
  };

  const saltarAHito = (id: string) => {
    setFiltroRama('todas');
    setNodoActivo(id);
    setTimeout(() => {
      const el = document.getElementById(`hito-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12 editorial-fade">
      {/* Header */}
      <div className="border-b border-[#D8CFC2] pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
          {TEXTOS_SECCIONES.travesias.eyebrow} · 1627–2027
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] mt-1.5">
          {TEXTOS_SECCIONES.travesias.titulo}
        </h1>
        <p className="text-base sm:text-lg text-[#1F2421]/80 mt-3 max-w-3xl leading-relaxed">
          {TEXTOS_SECCIONES.travesias.entradilla}
        </p>
      </div>

      {/* Interactive Vintage Nautical Cartographic Map */}
      <MapaRutasMaritimas
        onSelectPersona={onSelectPersona}
        onOpenLightbox={onOpenLightbox}
        onIrAContexto={onIrAContexto}
        rutaObjetivo={rutaObjetivo}
        onConsumedRutaObjetivo={onConsumedRutaObjetivo}
      />

      {/* Interactive Responsive SVG Convergence Map */}
      <div className="archivo-card rounded-xl p-4 sm:p-7 bg-[#FAF7F0] space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
            <Compass className="w-4 h-4 text-[#0F5F63]" />
            Mapa interactivo y recorrido guiado
          </div>
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => irAParada(indiceHitoActual - 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] cursor-pointer"
              aria-label="Parada anterior del recorrido"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Anterior
            </button>
            <span className="font-mono text-[11px] font-semibold text-[#0F5F63]">
              Parada {indiceHitoActual + 1} / {HITOS_TRAVESIA.length}
            </span>
            <button
              type="button"
              onClick={() => irAParada(indiceHitoActual + 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] cursor-pointer"
              aria-label="Siguiente parada del recorrido"
            >
              Siguiente
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="w-full">
          <svg
            viewBox="0 0 940 345"
            className="w-full h-auto block"
            role="img"
            aria-label="Mapa interactivo de rutas migratorias de la familia Zavaro – Sarasa hacia Mar del Plata y retorno a España"
          >
            <rect width="940" height="345" rx="8" fill="#F3EFE6" />
            {/* Subtle cartographic graticule */}
            <g stroke="#D8CFC2" strokeWidth="0.75" strokeDasharray="3 5">
              <line x1="0" y1="86" x2="940" y2="86" />
              <line x1="0" y1="172" x2="940" y2="172" />
              <line x1="0" y1="258" x2="940" y2="258" />
              <line x1="235" y1="0" x2="235" y2="345" />
              <line x1="470" y1="0" x2="470" y2="345" />
              <line x1="705" y1="0" x2="705" y2="345" />
            </g>

            {/* Curved routes to Mar del Plata (165, 262) */}
            <g fill="none" strokeWidth="2.3" strokeLinecap="round">
              <path
                d="M 635 62 Q 395 72 170 258"
                stroke="#3B596A"
                strokeDasharray="6 4"
                opacity={nodoActivo === 'remscheid-hamburgo' ? 1 : 0.55}
              />
              <path
                d="M 470 132 Q 320 150 170 258"
                stroke="#2D6A6E"
                opacity={nodoActivo === 'pontevedra-galicia' ? 1 : 0.55}
              />
              <path
                d="M 565 162 Q 365 195 170 258"
                stroke="#8C5A3C"
                opacity={nodoActivo === 'pedraza-aljama' ? 1 : 0.55}
              />
              <path
                d="M 695 140 Q 445 225 170 258"
                stroke="#6E5D4F"
                opacity={nodoActivo === 'sant-angelo-in-vado' ? 1 : 0.55}
              />
              <path
                d="M 565 162 Q 700 190 825 170"
                stroke="#0F5F63"
                strokeWidth="2.6"
                opacity={nodoActivo === 'constantinopla-galipoli' ? 1 : 0.65}
              />
              <path
                d="M 825 170 Q 515 300 170 264"
                stroke="#0F5F63"
                strokeWidth="2.6"
                opacity={nodoActivo === 'constantinopla-galipoli' ? 1 : 0.65}
              />
              <path
                d="M 178 250 Q 370 112 554 152"
                stroke="#8C7355"
                strokeWidth="2"
                strokeDasharray="3 4"
                opacity={0.75}
              />
            </g>

            {/* Interactive Nodes */}
            {NODOS_MAPA.map((node) => {
              const seleccionado = nodoActivo === node.id;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Seleccionar ${node.label} (${node.sub})`}
                  onClick={() => setNodoActivo(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setNodoActivo(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {seleccionado && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.big ? 16 : 13}
                      fill={node.color}
                      opacity="0.2"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.big ? 9.5 : 7}
                    fill={node.color}
                    stroke="#F7F4EE"
                    strokeWidth="2.5"
                  />
                  <text
                    x={node.x}
                    y={node.big ? node.y + 25 : node.y - 16}
                    textAnchor="middle"
                    fill="#1F2421"
                    fontSize={node.big ? '14' : '12.5'}
                    fontWeight="700"
                    fontFamily="Source Sans 3, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.big ? node.y + 41 : node.y - 3}
                    textAnchor="middle"
                    fill="#6E5D4F"
                    fontSize="10.5"
                    fontFamily="Source Sans 3, sans-serif"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Quick Card */}
        {hitoSeleccionado && (
          <div className="rounded-lg bg-[#FCFBF8] border border-[#D8CFC2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-[#8C7355] font-semibold">
                {hitoSeleccionado.lugar} · {hitoSeleccionado.periodo}
              </p>
              <h3 className="font-serif text-lg sm:text-xl text-[#0F5F63] mt-0.5">
                {hitoSeleccionado.titulo}
              </h3>
              <p className="text-sm text-[#1F2421]/80 mt-1 line-clamp-2">
                {hitoSeleccionado.descripcion}
              </p>
            </div>
            <button
              type="button"
              onClick={() => saltarAHito(hitoSeleccionado.id)}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold hover:bg-[#0A4346] transition-colors cursor-pointer self-start sm:self-center"
            >
              Ver crónica y fotos
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        )}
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

      {/* Contextual branch audio bar */}
      {onPlayAudio && (
        <div className="archivo-card rounded-lg px-4 py-3 bg-[#FCFBF8] flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold mr-1">
            <Headphones className="w-3.5 h-3.5 text-[#0F5F63]" />
            Audios por rama:
          </span>
          {AUDIOS_FAMILIA.filter((a) => a.rama !== 'general').map((ep) => {
            const sonando = audioActivo?.id === ep.id && reproduciendoAudio;
            const resaltado = filtroRama === ep.rama;
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => onPlayAudio(ep)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  sonando
                    ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                    : resaltado
                      ? 'bg-[#0F5F63]/12 text-[#0F5F63] border-[#0F5F63]'
                      : 'bg-[#FAF7F0] text-[#1F2421]/85 border-[#D8CFC2] hover:border-[#0F5F63] hover:text-[#0F5F63]'
                }`}
                title={`${ep.titulo} (${ep.duracion})`}
              >
                {sonando ? (
                  <Pause className="w-3 h-3 fill-current" />
                ) : (
                  <Play className="w-3 h-3 fill-current" />
                )}
                <span>{ep.etiquetaRama}</span>
                <span className="font-mono text-[10px] opacity-75">{ep.duracion}</span>
              </button>
            );
          })}
        </div>
      )}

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
            <article
              key={hito.id}
              id={`hito-${hito.id}`}
              className="relative md:pl-14 scroll-mt-24"
            >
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
                  {onPlayAudio &&
                    hito.rama !== 'convergencia' &&
                    (() => {
                      const ep = obtenerAudioDeRama(hito.rama);
                      const on = audioActivo?.id === ep.id && reproduciendoAudio;
                      return (
                        <button
                          type="button"
                          onClick={() => onPlayAudio(ep)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            on
                              ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                              : 'bg-[#FAF7F0] text-[#0F5F63] border-[#0F5F63]/30 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                          }`}
                          title={`Escuchar ${ep.titulo} (${ep.duracion})`}
                        >
                          {on ? (
                            <Pause className="w-3 h-3 fill-current" />
                          ) : (
                            <Play className="w-3 h-3 fill-current" />
                          )}
                          <span>{on ? 'Pausar audio' : `Audio · ${ep.etiquetaRama}`}</span>
                        </button>
                      );
                    })()}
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
                  <TextoEnlazado texto={hito.descripcion} excluirSeccion="travesias" />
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

                {onSelectPersona && hito.personasVinculadas.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                      Protagonistas:
                    </span>
                    {hito.personasVinculadas.map((nombre) => {
                      const persona = buscarPersonaEnArchivo(nombre);
                      if (!persona) {
                        return (
                          <span
                            key={nombre}
                            className="px-2.5 py-0.5 rounded-full bg-[#F7F4EE] border border-[#E4DDD1] text-xs text-[#1F2421]/75"
                          >
                            {nombre}
                          </span>
                        );
                      }
                      return (
                        <button
                          key={nombre}
                          type="button"
                          onClick={() => onSelectPersona(persona)}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] transition-colors text-xs font-semibold cursor-pointer"
                        >
                          <User className="w-3 h-3" />
                          {nombre}
                        </button>
                      );
                    })}
                  </div>
                )}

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
                              img.src.includes('retrato_') || img.src.includes('_archivo')
                                ? 'object-top'
                                : 'object-center'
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
