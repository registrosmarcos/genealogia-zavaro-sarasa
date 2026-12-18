import {
  Headphones,
  Play,
  Pause,
  Clock,
  GitBranch,
  Landmark,
  Volume2,
  Sparkles,
} from 'lucide-react';
import { AUDIOS_FAMILIA, AUDIO_INTRODUCCION } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import type { RamaId } from '../data/genealogia';
import { TEXTOS_SECCIONES } from '../data/relatosArticulados';
import type { DestinoSeccion } from '../data/relatosArticulados';
import { TextoEnlazado } from './TextoEnlazado';

interface AudiotecaSectionProps {
  audioActivo: EpisodioAudio | null;
  reproduciendo: boolean;
  onPlayAudio: (audio: EpisodioAudio) => void;
  onNavigateSection: (seccion: DestinoSeccion, ramaFiltro?: RamaId) => void;
}

export function AudiotecaSection({
  audioActivo,
  reproduciendo,
  onPlayAudio,
  onNavigateSection,
}: AudiotecaSectionProps) {
  const episodiosRamas = AUDIOS_FAMILIA.filter((a) => !a.esIntroduccion);

  const esActivo = (audio: EpisodioAudio) => audioActivo?.id === audio.id;
  const estaSonando = (audio: EpisodioAudio) => esActivo(audio) && reproduciendo;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10 editorial-fade">
      {/* Editorial Header */}
      <header className="border-b border-[#D8CFC2] pb-6 space-y-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
          <Headphones className="w-3.5 h-3.5 text-[#0F5F63]" />
          {TEXTOS_SECCIONES.audioteca.eyebrow} · {AUDIOS_FAMILIA.length} EPISODIOS
        </span>
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421]">
            {TEXTOS_SECCIONES.audioteca.titulo}
          </h1>
          {TEXTOS_SECCIONES.audioteca.subtitulo && (
            <p className="font-display italic text-xl sm:text-2xl text-[#0F5F63] mt-1">
              {TEXTOS_SECCIONES.audioteca.subtitulo}
            </p>
          )}
        </div>
        <p className="text-base sm:text-lg text-[#1F2421]/80 max-w-3xl leading-relaxed">
          {TEXTOS_SECCIONES.audioteca.entradilla}
        </p>
      </header>

      {/* Featured Introductory Episode */}
      <div className="rounded-xl overflow-hidden bg-[#1A1E1C] text-[#F7F4EE] border border-[#8C7355]/45 shadow-md grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
        <div className="relative bg-black min-h-[220px]">
          <img
            src={AUDIO_INTRODUCCION.portada}
            alt={AUDIO_INTRODUCCION.titulo}
            className="w-full h-full object-cover object-center opacity-90"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#1F2421]/90 text-[#7FD1D6] font-mono text-[10px] uppercase tracking-[0.14em] border border-white/15">
            <Sparkles className="w-3 h-3" />
            Episodio introductorio · {AUDIO_INTRODUCCION.duracion}
          </span>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8CFC2]">
              {AUDIO_INTRODUCCION.etiquetaRama} · {AUDIO_INTRODUCCION.periodo}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F7F4EE] leading-snug">
              {AUDIO_INTRODUCCION.titulo}
            </h2>
            <p className="text-sm text-[#7FD1D6] font-medium">
              {AUDIO_INTRODUCCION.subtitulo}
            </p>
            <p className="text-sm sm:text-base text-[#EFEAE0]/85 leading-relaxed pt-1">
              {AUDIO_INTRODUCCION.descripcion}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onPlayAudio(AUDIO_INTRODUCCION)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F5F63] hover:bg-[#13797E] text-[#F7F4EE] text-sm font-semibold transition-colors cursor-pointer shadow-sm"
            >
              {estaSonando(AUDIO_INTRODUCCION) ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  Pausar introducción
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  {esActivo(AUDIO_INTRODUCCION)
                    ? 'Continuar introducción'
                    : 'Escuchar introducción'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('contexto')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-white/20 text-[#F7F4EE] hover:bg-white/10 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Landmark className="w-4 h-4 text-[#D8CFC2]" />
              Leer Contexto histórico
            </button>
          </div>
        </div>
      </div>

      {/* 5 Branch Episodes Grid */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
              Un relato por cada linaje
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-0.5">
              Los cinco episodios por rama familiar
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8C7355]">
            Puedes seguir escuchando en segundo plano mientras recorres el Árbol, Travesías o Galería.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {episodiosRamas.map((ep) => {
            const sonando = estaSonando(ep);
            const activo = esActivo(ep);

            return (
              <article
                key={ep.id}
                className={`archivo-card rounded-xl overflow-hidden flex flex-col transition-all ${
                  activo
                    ? 'border-[#0F5F63] ring-2 ring-[#0F5F63]/20 shadow-md'
                    : 'hover:border-[#0F5F63] hover:shadow-md'
                }`}
              >
                <div className="relative h-44 bg-[#EFEAE0] overflow-hidden">
                  <img
                    src={ep.portada}
                    alt={ep.titulo}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      ep.esRetratoVertical ? 'object-top' : 'object-center'
                    }`}
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#1F2421]/85 text-[#F7F4EE] font-mono text-[10px] uppercase tracking-wider">
                    Episodio {ep.numero}
                  </span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-[#1F2421]/85 text-[#D8CFC2] font-mono text-[11px]">
                    <Clock className="w-3 h-3" />
                    {ep.duracion}
                  </span>
                  <button
                    type="button"
                    onClick={() => onPlayAudio(ep)}
                    className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    aria-label={sonando ? `Pausar ${ep.titulo}` : `Escuchar ${ep.titulo}`}
                  >
                    {sonando ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-[#0F5F63] font-semibold">
                        {ep.etiquetaRama}
                      </span>
                      <span className="text-[#8A6724]">{ep.periodo}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#1F2421] mt-1.5 leading-snug">
                      {ep.titulo}
                    </h3>
                    <p className="text-xs font-semibold text-[#8A6724] mt-0.5">
                      {ep.subtitulo}
                    </p>
                    <p className="text-sm text-[#1F2421]/80 mt-2.5 leading-relaxed">
                      <TextoEnlazado texto={ep.descripcion} excluirSeccion="audioteca" />
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E4DDD1] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onPlayAudio(ep)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        sonando
                          ? 'bg-[#0F5F63] text-[#F7F4EE]'
                          : 'bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                      }`}
                    >
                      {sonando ? (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Reproduciendo…
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Escuchar ({ep.duracion})
                        </>
                      )}
                    </button>

                    {ep.rama !== 'general' && (
                      <button
                        type="button"
                        onClick={() => onNavigateSection('arbol', ep.rama as RamaId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C7355] hover:text-[#0F5F63] cursor-pointer"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                        Ver rama en el Árbol
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Editorial Note */}
      <div className="rounded-xl border border-dashed border-[#D8CFC2] bg-[#FAF7F0] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-[#1F2421]/75 leading-relaxed">
          <strong className="text-[#1F2421]">Nota editorial:</strong> estos episodios son
          narraciones sonoras divulgativas creadas con NotebookLM a partir de la investigación
          genealógica de Rafael Zavaro Böcker (1998–2025) y el contexto histórico del archivo.
        </p>
        <span className="font-mono text-xs text-[#0F5F63] font-semibold shrink-0">
          {AUDIOS_FAMILIA.length} audios disponibles
        </span>
      </div>
    </section>
  );
}
