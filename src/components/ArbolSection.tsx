import { useMemo, useState } from 'react';
import {
  Search,
  X,
  MapPin,
  Briefcase,
  Ship,
  Layers,
  Network,
  Headphones,
  Play,
  Pause,
  Volume2,
  ZoomIn,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
} from 'lucide-react';
import { PERSONAS, RAMAS } from '../data/genealogia';
import type { Persona, RamaId } from '../data/genealogia';
import { AUDIOS_FAMILIA, obtenerAudioDeRama } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import { INFOGRAFIA_GENEALOGIA } from '../data/notebooklmMedia';
import {
  TEXTOS_SECCIONES,
  obtenerParentescoLegible,
} from '../data/relatosArticulados';
import { MonogramaPersona } from './MonogramaPersona';
import type { LightboxItem } from './LightboxModal';

interface ArbolSectionProps {
  ramaActiva: RamaId | 'todas';
  onChangeRama: (rama: RamaId | 'todas') => void;
  onSelectPersona: (persona: Persona) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  audioActivo: EpisodioAudio | null;
  reproduciendoAudio: boolean;
  onPlayAudio: (audio: EpisodioAudio) => void;
  onIrAAudioteca: () => void;
}

function NodoLinaje({
  id,
  onSelect,
}: {
  id: string;
  onSelect: (p: Persona) => void;
}) {
  const persona = PERSONAS.find((p) => p.id === id);
  if (!persona) return null;
  const fechas = [persona.nacimientoFecha, persona.fallecimientoFecha]
    .filter(Boolean)
    .join(' – ');

  return (
    <button
      type="button"
      onClick={() => onSelect(persona)}
      className="group w-full text-left flex items-center gap-3 p-2.5 rounded-lg bg-[#FCFBF8] border border-[#D8CFC2] hover:border-[#0F5F63] hover:shadow-sm transition-all cursor-pointer"
    >
      <div className="w-12 h-14 rounded-sm overflow-hidden shrink-0 border border-[#D8CFC2] bg-[#EFEAE0]">
        {persona.foto ? (
          <img
            src={persona.foto}
            alt={persona.nombreCorto}
            loading="lazy"
            className={`w-full h-full object-cover ${
              persona.esRetratoVertical ? 'object-top' : 'object-center'
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-serif text-sm font-semibold text-[#0F5F63] bg-[#F2EDE3]">
            {persona.nombreCorto
              .split(' ')
              .slice(0, 2)
              .map((s) => s[0])
              .join('')}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className="font-serif text-sm font-semibold text-[#1F2421] group-hover:text-[#0F5F63] truncate">
          {persona.nombreCorto}
        </p>
        {fechas && <p className="text-[11px] text-[#0F5F63] font-medium">{fechas}</p>}
        {persona.nacimientoLugar && (
          <p className="text-[11px] text-[#8C7355] truncate">{persona.nacimientoLugar}</p>
        )}
      </div>
    </button>
  );
}

export function ArbolSection({
  ramaActiva,
  onChangeRama,
  onSelectPersona,
  onOpenLightbox,
  audioActivo,
  reproduciendoAudio,
  onPlayAudio,
  onIrAAudioteca,
}: ArbolSectionProps) {
  const [busqueda, setBusqueda] = useState('');
  const [vista, setVista] = useState<'generacion' | 'rama' | 'linaje'>('generacion');
  const [infografiaAbierta, setInfografiaAbierta] = useState(true);

  const audioDeEstaRama = obtenerAudioDeRama(ramaActiva);
  const audioRamaSonando =
    audioActivo?.id === audioDeEstaRama.id && reproduciendoAudio;

  const personasFiltradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PERSONAS.filter((p) => {
      if (ramaActiva !== 'todas' && p.rama !== ramaActiva) return false;
      if (!q) return true;
      const texto = [
        p.nombreCompleto,
        p.apellidoPrincipal,
        p.oficio,
        p.nacimientoLugar,
        p.fallecimientoLugar,
        p.barco,
        p.biografia,
        ...(p.lugaresClave || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return texto.includes(q);
    });
  }, [ramaActiva, busqueda]);

  const grupos = useMemo(() => {
    if (vista === 'generacion') {
      const map = new Map<
        number,
        {
          titulo: string;
          romano: string;
          contexto: string;
          items: Persona[];
        }
      >();
      for (const p of personasFiltradas) {
        if (!map.has(p.generacion)) {
          const infoGen = obtenerParentescoLegible(p.generacion);
          map.set(p.generacion, {
            titulo: `${infoGen.romano} · ${infoGen.parentesco}`,
            romano: infoGen.romano,
            contexto: infoGen.contexto,
            items: [],
          });
        }
        map.get(p.generacion)!.items.push(p);
      }
      return Array.from(map.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([key, val]) => ({ key: `gen-${key}`, genNum: key, ...val }));
    }

    const order: RamaId[] = [
      'sefarad',
      'alemania',
      'aragon',
      'italia',
      'galicia',
      'convergencia',
    ];
    return order
      .map((rid) => {
        const info = RAMAS.find((r) => r.id === rid)!;
        const items = personasFiltradas
          .filter((p) => p.rama === rid)
          .sort((a, b) => a.generacion - b.generacion);
        return {
          key: rid,
          genNum: undefined as number | undefined,
          romano: '',
          contexto: info.origenes,
          titulo: `${info.nombre} — ${info.subtitulo}`,
          items,
        };
      })
      .filter((g) => g.items.length > 0);
  }, [personasFiltradas, vista]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8 editorial-fade">
      {/* Header */}
      <div className="border-b border-[#D8CFC2] pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
          {TEXTOS_SECCIONES.arbol.eyebrow} · 1627–2027
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] mt-1.5">
          {TEXTOS_SECCIONES.arbol.titulo}
        </h1>
        <p className="text-base sm:text-lg text-[#1F2421]/80 mt-3 max-w-3xl leading-relaxed">
          {TEXTOS_SECCIONES.arbol.entradilla}
        </p>
      </div>

      {/* Infografía panorámica de la genealogía familiar */}
      <div className="archivo-card rounded-xl overflow-hidden bg-[#FCFBF8] border border-[#D8CFC2]">
        <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD1] bg-[#FAF7F0]">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="w-4 h-4 text-[#0F5F63] shrink-0" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold">
                Lámina panorámica · Cinco ramas y buques migratorios
              </p>
              <h2 className="font-serif text-lg sm:text-xl text-[#1F2421]">
                {INFOGRAFIA_GENEALOGIA.titulo}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenLightbox([INFOGRAFIA_GENEALOGIA], 0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              Ampliar lámina
            </button>
            <button
              type="button"
              onClick={() => setInfografiaAbierta((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421]/80 hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
            >
              {infografiaAbierta ? (
                <>
                  Ocultar <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Ver lámina <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
        {infografiaAbierta && (
          <div className="p-3 sm:p-4">
            <button
              type="button"
              onClick={() => onOpenLightbox([INFOGRAFIA_GENEALOGIA], 0)}
              className="group relative block w-full overflow-hidden rounded-lg border border-[#E4DDD1] cursor-pointer"
            >
              <img
                src={INFOGRAFIA_GENEALOGIA.src}
                alt={INFOGRAFIA_GENEALOGIA.titulo}
                loading="lazy"
                className="w-full h-auto object-contain bg-[#F7F4EE] group-hover:scale-[1.01] transition-transform duration-300"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-semibold">
                <ZoomIn className="w-3.5 h-3.5" />
                Ver en alta resolución
              </span>
            </button>
            <p className="mt-2.5 text-xs sm:text-sm text-[#8C7355] leading-relaxed">
              {INFOGRAFIA_GENEALOGIA.pie}
            </p>
          </div>
        )}
      </div>

      {/* Controls: Search + View Mode */}
      <div className="archivo-card rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#8C7355] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                if (vista === 'linaje' && e.target.value.trim()) setVista('generacion');
              }}
              placeholder="Buscar por nombre, apellido, oficio, barco o ciudad (ej. Pedraza, Remscheid, Sarasa, Yapeyú)…"
              className="w-full pl-11 pr-10 py-3 rounded-md bg-[#F7F4EE] border border-[#D8CFC2] text-base text-[#1F2421] placeholder:text-[#1F2421]/50 focus:outline-none focus:border-[#0F5F63] focus:ring-2 focus:ring-[#0F5F63]/15"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#1F2421]/60 hover:text-[#1F2421] cursor-pointer"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="inline-flex flex-wrap rounded-md border border-[#D8CFC2] bg-[#F7F4EE] p-1 self-start">
            <button
              type="button"
              onClick={() => setVista('generacion')}
              className={`px-3 py-2 rounded-sm text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                vista === 'generacion'
                  ? 'bg-[#0F5F63] text-[#F7F4EE]'
                  : 'text-[#1F2421]/75 hover:text-[#0F5F63]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Generaciones
            </button>
            <button
              type="button"
              onClick={() => setVista('rama')}
              className={`px-3 py-2 rounded-sm text-sm font-semibold transition-colors cursor-pointer ${
                vista === 'rama'
                  ? 'bg-[#0F5F63] text-[#F7F4EE]'
                  : 'text-[#1F2421]/75 hover:text-[#0F5F63]'
              }`}
            >
              Por rama
            </button>
            <button
              type="button"
              onClick={() => setVista('linaje')}
              className={`px-3 py-2 rounded-sm text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                vista === 'linaje'
                  ? 'bg-[#0F5F63] text-[#F7F4EE]'
                  : 'text-[#1F2421]/75 hover:text-[#0F5F63]'
              }`}
            >
              <Network className="w-4 h-4" />
              Diagrama de linaje
            </button>
          </div>
        </div>

        {/* Branch filter pills */}
        {vista !== 'linaje' && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onChangeRama('todas')}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                ramaActiva === 'todas'
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
            >
              Todas las ramas ({PERSONAS.length})
            </button>
            {RAMAS.map((r) => {
              const count = PERSONAS.filter((p) => p.rama === r.id).length;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onChangeRama(r.id)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                    ramaActiva === r.id
                      ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                      : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
                  }`}
                >
                  {r.nombre} ({count})
                </button>
              );
            })}
          </div>
        )}
        {/* Contextual Audio Bar for the active branch */}
        <div className="pt-3 border-t border-[#E4DDD1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] flex items-center justify-center shrink-0">
              <Headphones className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold block">
                {ramaActiva === 'todas' || ramaActiva === 'convergencia'
                  ? 'Audio introductorio general'
                  : `Audio de la rama · ${audioDeEstaRama.etiquetaRama}`}
              </span>
              <p className="text-sm font-serif font-semibold text-[#1F2421] truncate">
                {audioDeEstaRama.titulo}{' '}
                <span className="font-mono text-xs font-normal text-[#8C7355]">
                  ({audioDeEstaRama.duracion})
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onPlayAudio(audioDeEstaRama)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer"
            >
              {audioRamaSonando ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  Pausar relato
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Escuchar relato
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onIrAAudioteca}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#D8CFC2] bg-[#FAF7F0] text-xs font-semibold text-[#1F2421]/80 hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Audioteca
            </button>
          </div>
        </div>

        {/* Direct audio shortcuts for all 5 branches */}
        <div className="pt-2.5 border-t border-[#EFEAE0] flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold mr-1">
            Audios de las 5 ramas:
          </span>
          {AUDIOS_FAMILIA.filter((a) => a.rama !== 'general').map((ep) => {
            const sonando = audioActivo?.id === ep.id && reproduciendoAudio;
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => onPlayAudio(ep)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  sonando
                    ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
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
      </div>

      {/* VISTA DIAGRAMA DE LINAJE INTERACTIVO */}
      {vista === 'linaje' ? (
        <div className="archivo-card rounded-xl p-5 sm:p-8 bg-[#FAF7F0] space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
              Convergencia de las cinco ramas
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0F5F63] mt-1">
              De los bisabuelos a la generación actual
            </h2>
            <p className="text-sm text-[#1F2421]/75 mt-1.5">
              Pulsa cualquier retrato para abrir su ficha histórica y navegar hasta los
              ancestros de 1627.
            </p>
          </div>

          {/* Nivel 1: Bisabuelos (4 parejas) */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-[#8C7355] font-semibold text-center">
              Bisabuelos · Las cinco raíces
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-3 rounded-lg bg-[#F3EFE6] border border-[#D8CFC2] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#0F5F63]">
                    Sefarad / Constantinopla
                  </p>
                  {(() => {
                    const ep = obtenerAudioDeRama('sefarad');
                    const on = audioActivo?.id === ep.id && reproduciendoAudio;
                    return (
                      <button
                        type="button"
                        onClick={() => onPlayAudio(ep)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer transition-colors ${
                          on
                            ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                            : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/30 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                        }`}
                        title={ep.titulo}
                      >
                        {on ? <Pause className="w-2.5 h-2.5 fill-current" /> : <Play className="w-2.5 h-2.5 fill-current" />}
                        Audio
                      </button>
                    );
                  })()}
                </div>
                <NodoLinaje id="avraham-zavaro" onSelect={onSelectPersona} />
                <NodoLinaje id="sinyoru-nahamias" onSelect={onSelectPersona} />
              </div>
              <div className="p-3 rounded-lg bg-[#F3EFE6] border border-[#D8CFC2] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#3B596A]">
                    Alemania (Remscheid / Hamburgo)
                  </p>
                  {(() => {
                    const ep = obtenerAudioDeRama('alemania');
                    const on = audioActivo?.id === ep.id && reproduciendoAudio;
                    return (
                      <button
                        type="button"
                        onClick={() => onPlayAudio(ep)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer transition-colors ${
                          on
                            ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                            : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/30 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                        }`}
                        title={ep.titulo}
                      >
                        {on ? <Pause className="w-2.5 h-2.5 fill-current" /> : <Play className="w-2.5 h-2.5 fill-current" />}
                        Audio
                      </button>
                    );
                  })()}
                </div>
                <NodoLinaje id="max-krusse" onSelect={onSelectPersona} />
                <NodoLinaje id="johanna-aline-bocker" onSelect={onSelectPersona} />
              </div>
              <div className="p-3 rounded-lg bg-[#F3EFE6] border border-[#D8CFC2] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#8C5A3C]">
                    Aragón (Ascara / Santa Cilia)
                  </p>
                  {(() => {
                    const ep = obtenerAudioDeRama('aragon');
                    const on = audioActivo?.id === ep.id && reproduciendoAudio;
                    return (
                      <button
                        type="button"
                        onClick={() => onPlayAudio(ep)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer transition-colors ${
                          on
                            ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                            : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/30 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                        }`}
                        title={ep.titulo}
                      >
                        {on ? <Pause className="w-2.5 h-2.5 fill-current" /> : <Play className="w-2.5 h-2.5 fill-current" />}
                        Audio
                      </button>
                    );
                  })()}
                </div>
                <NodoLinaje id="antonio-gregorio-sarasa" onSelect={onSelectPersona} />
                <NodoLinaje id="valentina-garos-sieso" onSelect={onSelectPersona} />
              </div>
              <div className="p-3 rounded-lg bg-[#F3EFE6] border border-[#D8CFC2] space-y-2">
                <div className="flex items-center justify-between gap-1.5 flex-wrap">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#6E5D4F]">
                    Italia + Galicia
                  </p>
                  <div className="flex items-center gap-1">
                    {(['italia', 'galicia'] as const).map((rid) => {
                      const ep = obtenerAudioDeRama(rid);
                      const on = audioActivo?.id === ep.id && reproduciendoAudio;
                      return (
                        <button
                          key={rid}
                          type="button"
                          onClick={() => onPlayAudio(ep)}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer transition-colors ${
                            on
                              ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                              : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/30 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                          }`}
                          title={ep.titulo}
                        >
                          {on ? <Pause className="w-2.5 h-2.5 fill-current" /> : <Play className="w-2.5 h-2.5 fill-current" />}
                          {rid === 'italia' ? 'Italia' : 'Galicia'}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <NodoLinaje id="giuseppe-tiribelli" onSelect={onSelectPersona} />
                <NodoLinaje id="josefa-sueyro" onSelect={onSelectPersona} />
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-px h-7 bg-[#8C7355]/60" />
          </div>

          {/* Nivel 2: Abuelos (2 parejas) */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-[#8C7355] font-semibold text-center">
              Abuelos · Mar del Plata
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="p-4 rounded-lg bg-[#F3EFE6] border-2 border-[#0F5F63]/30 space-y-2">
                <p className="text-xs font-semibold text-[#0F5F63]">
                  Saavedra 2337 · Zavaro – Böcker
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <NodoLinaje id="roberto-zavaro" onSelect={onSelectPersona} />
                  <NodoLinaje id="johanna-herta-bocker" onSelect={onSelectPersona} />
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[#F3EFE6] border-2 border-[#8C7355]/40 space-y-2">
                <p className="text-xs font-semibold text-[#8C5A3C]">
                  3 de Febrero 4071 · Sarasa – Tiribelli
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <NodoLinaje id="antonio-sarasa" onSelect={onSelectPersona} />
                  <NodoLinaje id="mirta-esther-tiribelli" onSelect={onSelectPersona} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-px h-7 bg-[#8C7355]/60" />
          </div>

          {/* Nivel 3: Padres */}
          <div className="space-y-2 max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-widest text-[#8C7355] font-semibold text-center">
              Convergencia · Matrimonio 17/12/1970
            </p>
            <div className="p-4 rounded-lg bg-[#0F5F63]/8 border-2 border-[#0F5F63]/40 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <NodoLinaje id="carlos-david-zavaro" onSelect={onSelectPersona} />
              <NodoLinaje id="maria-teresa-sarasa" onSelect={onSelectPersona} />
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-px h-7 bg-[#8C7355]/60" />
          </div>

          {/* Nivel 4: Los 5 hijos */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-[#8C7355] font-semibold text-center">
              Los cinco hermanos Zavaro – Sarasa
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <NodoLinaje id="eva-bocker" onSelect={onSelectPersona} />
              <NodoLinaje id="marcos-bocker" onSelect={onSelectPersona} />
              <NodoLinaje id="rafael-zavaro-bocker" onSelect={onSelectPersona} />
              <NodoLinaje id="alejo-zavaro" onSelect={onSelectPersona} />
              <NodoLinaje id="ana-zavaro" onSelect={onSelectPersona} />
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Results count + Quick generation jump bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-[#8C7355] font-medium">
              Mostrando {personasFiltradas.length} de {PERSONAS.length} fichas documentadas
            </div>
            {vista === 'generacion' && grupos.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {grupos.map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(`grupo-${g.key}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="px-2.5 py-1 rounded bg-[#EFEAE0] hover:bg-[#0F5F63] hover:text-[#F7F4EE] text-[11px] font-mono font-semibold text-[#1F2421]/80 transition-colors cursor-pointer"
                  >
                    {g.romano.replace('Generación ', 'Gen. ')}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Grouped cards */}
          {grupos.length === 0 ? (
            <div className="archivo-card rounded-lg p-10 text-center">
              <p className="font-serif text-2xl text-[#1F2421]">
                No se encontraron personas con ese criterio
              </p>
              <p className="text-base text-[#1F2421]/70 mt-2">
                Prueba buscando otro apellido, ciudad o limpia los filtros activos.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBusqueda('');
                  onChangeRama('todas');
                }}
                className="mt-4 px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold cursor-pointer"
              >
                Mostrar todo el árbol
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {grupos.map((grupo) => (
                <div
                  key={grupo.key}
                  id={`grupo-${grupo.key}`}
                  className="space-y-4 scroll-mt-24"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-serif text-2xl text-[#0F5F63]">{grupo.titulo}</h2>
                      <div className="flex-1 h-px bg-[#D8CFC2] min-w-[2rem]" />
                      {vista === 'rama' &&
                        grupo.key !== 'convergencia' &&
                        (() => {
                          const ep = obtenerAudioDeRama(grupo.key as RamaId);
                          const on = audioActivo?.id === ep.id && reproduciendoAudio;
                          return (
                            <button
                              type="button"
                              onClick={() => onPlayAudio(ep)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                                on
                                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                                  : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/35 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                              }`}
                              title={ep.titulo}
                            >
                              {on ? (
                                <Pause className="w-3 h-3 fill-current" />
                              ) : (
                                <Play className="w-3 h-3 fill-current" />
                              )}
                              <span>
                                {on ? 'Pausar audio' : `Audio de la rama (${ep.duracion})`}
                              </span>
                            </button>
                          );
                        })()}
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7355]">
                        {grupo.items.length} {grupo.items.length === 1 ? 'ficha' : 'fichas'}
                      </span>
                    </div>
                    {grupo.contexto && (
                      <p className="text-xs text-[#8C7355]">{grupo.contexto}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {grupo.items.map((persona) => {
                      const ramaObj = RAMAS.find((r) => r.id === persona.rama);
                      const fechas = [persona.nacimientoFecha, persona.fallecimientoFecha]
                        .filter(Boolean)
                        .join(' – ');

                      return (
                        <button
                          key={persona.id}
                          type="button"
                          onClick={() => onSelectPersona(persona)}
                          className="group text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] hover:shadow-md transition-all flex flex-col cursor-pointer"
                        >
                          <div className="aspect-[4/3] w-full bg-[#EFEAE0] overflow-hidden relative">
                            {persona.foto ? (
                              <img
                                src={persona.foto}
                                alt={persona.nombreCompleto}
                                loading="lazy"
                                className={`w-full h-full ${
                                  persona.esRetratoVertical
                                    ? 'object-cover object-top'
                                    : 'object-cover object-center'
                                } group-hover:scale-[1.03] transition-transform duration-500`}
                              />
                            ) : (
                              <MonogramaPersona
                                nombre={persona.nombreCorto}
                                fechas={fechas || undefined}
                                lugar={persona.nacimientoLugar}
                                hebreo={persona.hebreo}
                                compacto
                              />
                            )}
                            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium">
                              {ramaObj?.nombre}
                            </span>
                          </div>

                          <div className="p-4 sm:p-5 flex-1 flex flex-col">
                            <h3 className="font-serif text-xl text-[#1F2421] group-hover:text-[#0F5F63] transition-colors leading-snug">
                              {persona.nombreCompleto}
                            </h3>
                            {persona.hebreo && (
                              <p className="text-sm text-[#8C7355] mt-0.5" dir="rtl">
                                {persona.hebreo}
                              </p>
                            )}
                            {fechas && (
                              <p className="text-sm font-semibold text-[#0F5F63] mt-1.5">
                                {fechas}
                              </p>
                            )}
                            {persona.nacimientoLugar && (
                              <p className="text-sm text-[#1F2421]/75 mt-1 flex items-start gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-[#8C7355] mt-1 shrink-0" />
                                <span>{persona.nacimientoLugar}</span>
                              </p>
                            )}
                            {persona.oficio && (
                              <p className="text-sm text-[#1F2421]/80 mt-1.5 flex items-start gap-1.5 line-clamp-2">
                                <Briefcase className="w-3.5 h-3.5 text-[#8C7355] mt-1 shrink-0" />
                                <span>{persona.oficio}</span>
                              </p>
                            )}
                            {persona.barco && (
                              <p className="text-xs font-medium text-[#0F5F63] bg-[#0F5F63]/10 px-2.5 py-1 rounded-sm mt-2.5 inline-flex items-center gap-1.5 self-start">
                                <Ship className="w-3.5 h-3.5 shrink-0" />
                                {persona.barco}
                              </p>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
