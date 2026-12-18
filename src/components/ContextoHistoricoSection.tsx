import { useMemo, useState } from 'react';
import {
  Landmark,
  ArrowRight,
  User,
  ZoomIn,
  Anchor,
  Compass,
  Layers,
  Headphones,
  Play,
  Pause,
} from 'lucide-react';
import { PERSONAS } from '../data/genealogia';
import type { Persona, RamaId } from '../data/genealogia';
import { obtenerAudioDeRama } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import {
  INTRO_CONTEXTO,
  TABLA_COMPARATIVA_MIGRACIONES,
  CAPITULOS_CONTEXTO,
} from '../data/contextoHistorico';
import { TEXTOS_SECCIONES } from '../data/relatosArticulados';
import type { DestinoSeccion } from '../data/relatosArticulados';
import { TextoEnlazado } from './TextoEnlazado';
import type { LightboxItem } from './LightboxModal';

interface ContextoHistoricoSectionProps {
  onSelectPersona: (persona: Persona) => void;
  onNavigateSection: (seccion: DestinoSeccion, ramaFiltro?: RamaId) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  audioActivo: EpisodioAudio | null;
  reproduciendoAudio: boolean;
  onPlayAudio: (audio: EpisodioAudio) => void;
}

const FILTROS_RAMA: { id: 'todas' | RamaId; label: string }[] = [
  { id: 'todas', label: 'Todas las ramas (6)' },
  { id: 'galicia', label: 'Galicia' },
  { id: 'italia', label: 'Italia' },
  { id: 'aragon', label: 'Aragón' },
  { id: 'sefarad', label: 'Sefarad' },
  { id: 'alemania', label: 'Alemania' },
  { id: 'convergencia', label: 'Mar del Plata y Retorno' },
];

export function ContextoHistoricoSection({
  onSelectPersona,
  onNavigateSection,
  onOpenLightbox,
  audioActivo,
  reproduciendoAudio,
  onPlayAudio,
}: ContextoHistoricoSectionProps) {
  const [ramaActiva, setRamaActiva] = useState<'todas' | RamaId>('todas');

  const filasFiltradas = useMemo(() => {
    if (ramaActiva === 'todas' || ramaActiva === 'convergencia') {
      return TABLA_COMPARATIVA_MIGRACIONES;
    }
    return TABLA_COMPARATIVA_MIGRACIONES.filter((f) => f.rama === ramaActiva);
  }, [ramaActiva]);

  const capitulosFiltrados = useMemo(() => {
    if (ramaActiva === 'todas') return CAPITULOS_CONTEXTO;
    return CAPITULOS_CONTEXTO.filter((c) => c.rama === ramaActiva);
  }, [ramaActiva]);

  const irACapitulo = (capituloId: string) => {
    if (ramaActiva !== 'todas') {
      setRamaActiva('todas');
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(capituloId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const abrirPersona = (id: string) => {
    const found = PERSONAS.find((p) => p.id === id);
    if (found) onSelectPersona(found);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10 editorial-fade">
      {/* Editorial Header */}
      <header className="border-b border-[#D8CFC2] pb-7 space-y-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
          <Landmark className="w-3.5 h-3.5 text-[#0F5F63]" />
          {TEXTOS_SECCIONES.contexto.eyebrow}
        </span>
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421]">
            {TEXTOS_SECCIONES.contexto.titulo}
          </h1>
          {TEXTOS_SECCIONES.contexto.subtitulo && (
            <p className="font-display italic text-xl sm:text-2xl text-[#0F5F63] mt-1">
              {TEXTOS_SECCIONES.contexto.subtitulo}
            </p>
          )}
        </div>
        <p className="text-base sm:text-lg text-[#1F2421]/85 max-w-4xl leading-relaxed pt-1">
          {INTRO_CONTEXTO}
        </p>
      </header>

      {/* Branch Filter + Quick Chapter Index */}
      <div className="archivo-card rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] mr-1 inline-flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#0F5F63]" />
            Filtrar estudio:
          </span>
          {FILTROS_RAMA.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setRamaActiva(f.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                ramaActiva === f.id
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-[#E4DDD1] flex flex-wrap gap-2">
          {CAPITULOS_CONTEXTO.map((cap) => (
            <button
              key={cap.id}
              type="button"
              onClick={() => irACapitulo(cap.id)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F0] border border-[#E4DDD1] hover:border-[#0F5F63] text-xs font-medium text-[#1F2421]/85 hover:text-[#0F5F63] transition-colors cursor-pointer"
            >
              <span className="font-mono text-[10px] font-semibold text-[#8A6724]">
                {cap.numero}
              </span>
              <span>{cap.etiquetaRama.split('·')[0].trim()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Comparative Matrix: 5 Structural Migrations */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
              Síntesis comparativa
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-0.5">
              El por qué y el cómo de las cinco migraciones
            </h2>
          </div>
          <span className="text-xs text-[#8C7355]">
            Haz clic en cualquier fila para ir a su capítulo detallado
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block archivo-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EFEAE0]/80 border-b border-[#D8CFC2] font-mono text-[11px] uppercase tracking-[0.12em] text-[#1F2421]/80">
                  <th className="py-3.5 px-4 font-semibold w-[16%]">Rama y origen</th>
                  <th className="py-3.5 px-4 font-semibold w-[22%]">
                    Contexto en origen
                  </th>
                  <th className="py-3.5 px-4 font-semibold w-[22%]">
                    Detonante principal (por qué)
                  </th>
                  <th className="py-3.5 px-4 font-semibold w-[20%]">
                    Mecanismo y travesía (cómo)
                  </th>
                  <th className="py-3.5 px-4 font-semibold w-[20%]">
                    Inserción en destino
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD1] text-sm">
                {filasFiltradas.map((fila) => (
                  <tr
                    key={fila.id}
                    onClick={() => irACapitulo(fila.capituloId)}
                    className="hover:bg-[#FAF7F0] transition-colors cursor-pointer align-top"
                  >
                    <td className="py-4 px-4">
                      <span className="font-serif text-base font-semibold text-[#0F5F63] block">
                        {fila.etiquetaRama}
                      </span>
                      <span className="text-xs text-[#8C7355] block mt-0.5">
                        {fila.origen}
                      </span>
                      <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#8A6724] mt-1">
                        {fila.periodo}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-[#1F2421]/85 leading-relaxed">
                      {fila.contextoOrigen}
                    </td>
                    <td className="py-4 px-4 text-[#1F2421]/85 leading-relaxed">
                      {fila.detonante}
                    </td>
                    <td className="py-4 px-4 text-[#1F2421]/85 leading-relaxed">
                      {fila.mecanismoTravesia}
                    </td>
                    <td className="py-4 px-4 text-[#1F2421]/85 leading-relaxed">
                      {fila.insercionDestino}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile / Tablet Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
          {filasFiltradas.map((fila) => (
            <button
              key={fila.id}
              type="button"
              onClick={() => irACapitulo(fila.capituloId)}
              className="archivo-card rounded-xl p-5 text-left space-y-3 hover:border-[#0F5F63] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2 border-b border-[#E4DDD1] pb-2.5">
                <div>
                  <span className="font-serif text-lg font-semibold text-[#0F5F63] block">
                    {fila.etiquetaRama}
                  </span>
                  <span className="text-xs text-[#8C7355]">{fila.origen}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A6724] font-semibold shrink-0">
                  {fila.periodo}
                </span>
              </div>
              <dl className="space-y-2 text-xs sm:text-sm text-[#1F2421]/85">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8C7355]">
                    Contexto en origen
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">{fila.contextoOrigen}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8C7355]">
                    Detonante (por qué)
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">{fila.detonante}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8C7355]">
                    Mecanismo y travesía (cómo)
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">{fila.mecanismoTravesia}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8C7355]">
                    Inserción en destino
                  </dt>
                  <dd className="mt-0.5 leading-relaxed">{fila.insercionDestino}</dd>
                </div>
              </dl>
            </button>
          ))}
        </div>
      </section>

      {/* Six Analytical Chapters */}
      <div className="space-y-8">
        {capitulosFiltrados.map((cap) => {
          const capLightbox: LightboxItem[] = cap.imagenes.map((img) => ({
            src: img.src,
            titulo: img.titulo,
            pie: img.pie,
            anio: img.anio,
            lugar: img.lugar,
          }));
          const audioCap = obtenerAudioDeRama(cap.rama);
          const capSonando =
            audioActivo?.id === audioCap.id && reproduciendoAudio;

          return (
            <article
              key={cap.id}
              id={cap.id}
              className="archivo-card rounded-xl overflow-hidden scroll-mt-24"
            >
              {/* Chapter Header */}
              <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-[#E4DDD1] bg-[#FAF7F0]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em]">
                    <span className="px-2 py-0.5 rounded-sm bg-[#0F5F63] text-[#F7F4EE] font-semibold">
                      Capítulo {cap.numero}
                    </span>
                    <span className="text-[#8A6724] font-semibold">
                      {cap.etiquetaRama}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421] leading-snug pt-1">
                    {cap.titulo}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => onPlayAudio(audioCap)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      capSonando
                        ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                        : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/35 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                    }`}
                    title={`Escuchar: ${audioCap.titulo}`}
                  >
                    {capSonando ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        Pausar audio
                      </>
                    ) : (
                      <>
                        <Headphones className="w-3.5 h-3.5" />
                        <Play className="w-3 h-3 fill-current" />
                        Audio ({audioCap.duracion})
                      </>
                    )}
                  </button>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#0F5F63] bg-[#0F5F63]/10 border border-[#0F5F63]/25 px-3 py-1 rounded-full">
                    <Anchor className="w-3.5 h-3.5" />
                    {cap.periodo}
                  </span>
                </div>
              </div>

              {/* Chapter Content + Side Archival Imagery */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.45fr_0.75fr] gap-8 items-start">
                <div className="space-y-5 text-base sm:text-[17px] text-[#1F2421]/85 leading-relaxed">
                  {cap.parrafosIniciales.map((p, idx) => (
                    <p key={idx}>
                      <TextoEnlazado texto={p} excluirSeccion="contexto" />
                    </p>
                  ))}

                  {cap.subbloques.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-lg border border-[#E4DDD1] bg-[#FAF7F0]/70 p-4 sm:p-5 space-y-3"
                    >
                      {(sub.etiqueta || sub.titulo) && (
                        <div>
                          {sub.etiqueta && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold block">
                              {sub.etiqueta}
                            </span>
                          )}
                          {sub.titulo && (
                            <h3 className="font-serif text-xl text-[#0F5F63] font-semibold mt-0.5">
                              {sub.titulo}
                            </h3>
                          )}
                        </div>
                      )}

                      {sub.parrafos?.map((sp, pIdx) => (
                        <p key={pIdx} className="text-sm sm:text-base leading-relaxed">
                          <TextoEnlazado texto={sp} excluirSeccion="contexto" />
                        </p>
                      ))}

                      {sub.puntos && sub.puntos.length > 0 && (
                        <ul className="space-y-3 pt-1">
                          {sub.puntos.map((pt, ptIdx) => (
                            <li
                              key={ptIdx}
                              className="pl-3.5 border-l-2 border-[#0F5F63]/45 text-sm sm:text-base leading-relaxed"
                            >
                              {pt.titulo && (
                                <strong className="text-[#1F2421] font-semibold">
                                  {pt.titulo}:{' '}
                                </strong>
                              )}
                              <span>
                                <TextoEnlazado texto={pt.texto} excluirSeccion="contexto" />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  {cap.parrafosCierre?.map((pc, idx) => (
                    <p key={idx}>
                      <TextoEnlazado texto={pc} excluirSeccion="contexto" />
                    </p>
                  ))}

                  {/* Linked People & Cross-section CTA */}
                  <div className="pt-4 border-t border-[#E4DDD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {cap.personasVinculadas.map((pv) => (
                        <button
                          key={pv.id}
                          type="button"
                          onClick={() => abrirPersona(pv.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] transition-colors text-xs font-semibold cursor-pointer"
                        >
                          <User className="w-3 h-3" />
                          {pv.nombre}
                        </button>
                      ))}
                    </div>

                    {cap.enlaceRelacionado && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigateSection(
                            cap.enlaceRelacionado!.seccion,
                            cap.enlaceRelacionado!.ramaFiltro
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5F63] hover:underline cursor-pointer shrink-0"
                      >
                        <Compass className="w-4 h-4" />
                        {cap.enlaceRelacionado.etiqueta}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Archival Photographs Column */}
                <aside className="space-y-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C7355] font-semibold block">
                    Testimonios del archivo
                  </span>
                  {cap.imagenes.map((img, iIdx) => (
                    <figure
                      key={img.src}
                      className="rounded-lg overflow-hidden border border-[#D8CFC2] bg-[#FCFBF8] shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(capLightbox, iIdx)}
                        className="group relative block w-full overflow-hidden bg-[#EFEAE0] cursor-pointer"
                      >
                        <img
                          src={img.src}
                          alt={img.titulo}
                          loading="lazy"
                          className={`w-full ${
                            img.esRetratoVertical
                              ? 'aspect-[4/5] object-cover object-top'
                              : 'aspect-[16/10] object-cover object-center'
                          } group-hover:scale-[1.03] transition-transform duration-500`}
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-[11px] font-medium">
                          <ZoomIn className="w-3 h-3" /> Ampliar
                        </span>
                      </button>
                      <figcaption className="p-3 space-y-1">
                        <p className="font-serif text-sm font-semibold text-[#1F2421]">
                          {img.titulo}
                        </p>
                        <p className="text-xs text-[#1F2421]/75 leading-relaxed">
                          {img.pie}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </aside>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
