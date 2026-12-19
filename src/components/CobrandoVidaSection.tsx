import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Sparkles,
  Film,
  MapPin,
  User,
  Repeat,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Loader2,
} from 'lucide-react';
import { VIDEOS_COBRANDO_VIDA, PERSONAS, RAMAS } from '../data/genealogia';
import type { Persona, RamaId, VideoCobrandoVida } from '../data/genealogia';
import { TEXTOS_SECCIONES } from '../data/relatosArticulados';

interface CobrandoVidaSectionProps {
  onSelectPersona: (persona: Persona) => void;
}

export function CobrandoVidaSection({
  onSelectPersona,
}: CobrandoVidaSectionProps) {
  const [filtroTipo, setFiltroTipo] = useState<'todas' | 'retrato' | 'escena'>(
    'todas'
  );
  const [filtroRama, setFiltroRama] = useState<'todas' | RamaId>('todas');
  const [enBucle, setEnBucle] = useState(true);
  const [videoActivoId, setVideoActivoId] = useState<string | null>(null);
  const [cargandoVideoId, setCargandoVideoId] = useState<string | null>(null);
  const [videoModal, setVideoModal] = useState<VideoCobrandoVida | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const conteoPorRama = useMemo(() => {
    const mapa: Partial<Record<RamaId, number>> = {};
    for (const v of VIDEOS_COBRANDO_VIDA) {
      mapa[v.rama] = (mapa[v.rama] ?? 0) + 1;
    }
    return mapa;
  }, []);

  const ramasConVideos = useMemo(
    () => RAMAS.filter((r) => (conteoPorRama[r.id] ?? 0) > 0),
    [conteoPorRama]
  );

  const videosFiltrados = useMemo(() => {
    return VIDEOS_COBRANDO_VIDA.filter((v) => {
      const okTipo = filtroTipo === 'todas' || v.tipo === filtroTipo;
      const okRama = filtroRama === 'todas' || v.rama === filtroRama;
      return okTipo && okRama;
    });
  }, [filtroTipo, filtroRama]);

  const indiceModalActual = useMemo(() => {
    if (!videoModal) return -1;
    return videosFiltrados.findIndex((v) => v.id === videoModal.id);
  }, [videoModal, videosFiltrados]);

  const navegarModal = (delta: -1 | 1) => {
    if (videosFiltrados.length <= 1 || indiceModalActual === -1) return;
    const siguiente =
      (indiceModalActual + delta + videosFiltrados.length) %
      videosFiltrados.length;
    setVideoModal(videosFiltrados[siguiente]);
  };

  const pausarOtros = (activeId: string) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== activeId && el && !el.paused) {
        el.pause();
      }
    });
  };

  const abrirModalSalaOscura = (item: VideoCobrandoVida) => {
    pausarOtros('__modal__');
    setVideoActivoId(null);
    setVideoModal(item);
  };

  useEffect(() => {
    if (!videoModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVideoModal(null);
      } else if (e.key === 'ArrowLeft' && videosFiltrados.length > 1) {
        e.preventDefault();
        const idx = videosFiltrados.findIndex((v) => v.id === videoModal.id);
        if (idx !== -1) {
          const prev =
            (idx - 1 + videosFiltrados.length) % videosFiltrados.length;
          setVideoModal(videosFiltrados[prev]);
        }
      } else if (e.key === 'ArrowRight' && videosFiltrados.length > 1) {
        e.preventDefault();
        const idx = videosFiltrados.findIndex((v) => v.id === videoModal.id);
        if (idx !== -1) {
          const next = (idx + 1) % videosFiltrados.length;
          setVideoModal(videosFiltrados[next]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [videoModal, videosFiltrados]);

  const abrirPersona = (id: string) => {
    const found = PERSONAS.find((p) => p.id === id);
    if (found) onSelectPersona(found);
  };

  const totalRetratos = VIDEOS_COBRANDO_VIDA.filter(
    (v) => v.tipo === 'retrato'
  ).length;
  const totalEscenas = VIDEOS_COBRANDO_VIDA.filter(
    (v) => v.tipo === 'escena'
  ).length;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8 editorial-fade">
      {/* Editorial Header */}
      <div className="border-b border-[#D8CFC2] pb-6 space-y-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#0F5F63]" />
          {TEXTOS_SECCIONES.vida.eyebrow} · COLECCIÓN AUDIOVISUAL DEL ÁLBUM
        </span>
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421]">
            {TEXTOS_SECCIONES.vida.titulo}
          </h1>
          <p className="font-display italic text-xl sm:text-2xl text-[#0F5F63] mt-1">
            {TEXTOS_SECCIONES.vida.subtitulo}
          </p>
        </div>
        <p className="text-base sm:text-lg text-[#1F2421]/80 max-w-3xl leading-relaxed">
          {TEXTOS_SECCIONES.vida.entradilla}
        </p>
      </div>

      {/* Controls Bar */}
      <div className="archivo-card rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              {
                id: 'todas' as const,
                label: `Todas las piezas (${VIDEOS_COBRANDO_VIDA.length})`,
              },
              {
                id: 'retrato' as const,
                label: `Retratos en movimiento (${totalRetratos})`,
              },
              {
                id: 'escena' as const,
                label: `Escenas y lugares (${totalEscenas})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFiltroTipo(tab.id)}
                className={`px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer ${
                  filtroTipo === tab.id
                    ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                    : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setEnBucle((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer self-start md:self-auto ${
              enBucle
                ? 'bg-[#0F5F63]/10 text-[#0F5F63] border-[#0F5F63]/40'
                : 'bg-[#FCFBF8] text-[#1F2421]/75 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            <Repeat className="w-4 h-4" />
            <span>{enBucle ? 'Repetir en bucle: Sí' : 'Repetir en bucle: No'}</span>
          </button>
        </div>

        {/* Secondary branch filter */}
        <div className="pt-3 border-t border-[#E4DDD1] flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] mr-1">
            Rama familiar:
          </span>
          <button
            type="button"
            onClick={() => setFiltroRama('todas')}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              filtroRama === 'todas'
                ? 'bg-[#1F2421] text-[#F7F4EE] border-[#1F2421]'
                : 'bg-[#FCFBF8] text-[#1F2421]/75 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            Todas ({VIDEOS_COBRANDO_VIDA.length})
          </button>
          {ramasConVideos.map((rama) => (
            <button
              key={rama.id}
              type="button"
              onClick={() => setFiltroRama(rama.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                filtroRama === rama.id
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
            >
              {rama.nombre} ({conteoPorRama[rama.id]})
            </button>
          ))}
        </div>
      </div>

      {/* Video Projection Grid */}
      {videosFiltrados.length === 0 ? (
        <div className="archivo-card rounded-xl p-8 text-center space-y-3">
          <p className="font-serif text-xl text-[#1F2421]">
            No hay piezas en esta combinación de tipo y rama.
          </p>
          <button
            type="button"
            onClick={() => {
              setFiltroTipo('todas');
              setFiltroRama('todas');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold hover:bg-[#0A4346] cursor-pointer"
          >
            Mostrar las {VIDEOS_COBRANDO_VIDA.length} piezas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-flow-dense gap-6">
          {videosFiltrados.map((item) => {
            const ramaInfo = RAMAS.find((r) => r.id === item.rama);
            const esHorizontal = item.orientacion === 'horizontal';

            return (
              <article
                key={item.id}
                className={`archivo-card rounded-xl overflow-hidden flex flex-col hover:border-[#0F5F63] hover:shadow-md transition-all ${
                  esHorizontal ? 'md:col-span-2' : ''
                }`}
              >
                {/* Dark Projection Frame */}
                <div
                  className={`relative bg-[#141715] flex items-center justify-center overflow-hidden ${
                    esHorizontal
                      ? 'aspect-video lg:aspect-auto lg:h-[405px]'
                      : 'aspect-[9/14] md:aspect-auto md:h-[420px] lg:h-[405px]'
                  }`}
                >
                  {videoActivoId === item.id ? (
                    <div className="relative w-full h-full flex items-center justify-center bg-[#141715]">
                      <video
                        ref={(el) => {
                          videoRefs.current[item.id] = el;
                        }}
                        controls
                        autoPlay
                        playsInline
                        preload="auto"
                        loop={enBucle}
                        poster={item.poster}
                        onLoadStart={() => setCargandoVideoId(item.id)}
                        onWaiting={() => setCargandoVideoId(item.id)}
                        onCanPlay={() =>
                          setCargandoVideoId((prev) => (prev === item.id ? null : prev))
                        }
                        onPlaying={() =>
                          setCargandoVideoId((prev) => (prev === item.id ? null : prev))
                        }
                        onPlay={() => pausarOtros(item.id)}
                        className="w-full h-full object-contain bg-[#141715]"
                      >
                        <source src={item.src} type="video/mp4" />
                        Tu navegador no soporta la reproducción de vídeo HTML5.
                      </video>
                      {cargandoVideoId === item.id && (
                        <div className="pointer-events-none absolute inset-0 bg-[#141715]/45 flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#1F2421]/90 text-[#F7F4EE] text-xs font-semibold border border-white/15 shadow-lg">
                            <Loader2 className="w-4 h-4 animate-spin text-[#5BB8BD]" />
                            Cargando vídeo…
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        pausarOtros(item.id);
                        setCargandoVideoId(item.id);
                        setVideoActivoId(item.id);
                      }}
                      className="group relative w-full h-full flex items-center justify-center cursor-pointer"
                      aria-label={`Reproducir ${item.titulo}`}
                    >
                      <img
                        src={item.poster}
                        alt={item.titulo}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-contain bg-[#141715] transition-transform duration-300 group-hover:scale-[1.02] ${
                          item.tipo === 'retrato' ? 'object-top' : 'object-center'
                        }`}
                      />
                      <span className="absolute inset-0 bg-[#141715]/25 group-hover:bg-[#141715]/10 transition-colors flex flex-col items-center justify-center gap-2">
                        <span className="w-14 h-14 rounded-full bg-[#0F5F63]/95 group-hover:bg-[#0A4346] text-[#F7F4EE] flex items-center justify-center shadow-xl transition-transform group-hover:scale-105 border border-white/25">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1F2421]/80 text-[#F7F4EE] text-[11px] font-semibold">
                          Pulsa para reproducir
                        </span>
                      </span>
                    </button>
                  )}

                  {/* Top-left type badge */}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#1F2421]/85 text-[#F7F4EE] text-xs font-medium pointer-events-none border border-white/10">
                    <Film className="w-3 h-3 text-[#D8CFC2]" />
                    {item.tipo === 'retrato' ? 'Retrato vivo' : 'Escena viva'}
                  </span>

                  {/* Top-right Darkroom / Theater button */}
                  <button
                    type="button"
                    onClick={() => abrirModalSalaOscura(item)}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#1F2421]/85 text-[#F7F4EE] border border-white/15 text-xs font-semibold hover:bg-[#0F5F63] transition-colors cursor-pointer"
                    title="Abrir en sala oscura"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Sala oscura</span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span className="text-[#0F5F63] font-semibold">
                        {ramaInfo?.nombre}
                      </span>
                      <span className="text-[#8A6724]">{item.epoca}</span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl text-[#1F2421] mt-1.5 leading-snug">
                      {item.titulo}
                    </h2>

                    <p className="text-xs font-semibold text-[#8A6724] mt-0.5">
                      {item.subtitulo}
                    </p>

                    <p className="text-xs font-medium text-[#8C7355] mt-1.5 inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.lugar}
                    </p>

                    <p className="text-sm text-[#1F2421]/80 mt-2.5 leading-relaxed">
                      {item.descripcion}
                    </p>
                  </div>

                  {item.personasVinculadas && item.personasVinculadas.length > 0 && (
                    <div className="pt-3 border-t border-[#E4DDD1] flex flex-wrap gap-1.5">
                      {item.personasVinculadas.map((pv) => (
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
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Open Collection Note */}
      <div className="rounded-xl border border-dashed border-[#D8CFC2] bg-[#FAF7F0] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8A6724] font-semibold">
            COLECCIÓN ABIERTA EN CRECIMIENTO
          </p>
          <p className="text-sm sm:text-base text-[#1F2421]/85 mt-1">
            Esta sala está preparada para seguir incorporando nuevos retratos y
            escenas familiares en movimiento en formato vertical u horizontal.
          </p>
        </div>
        <span className="font-mono text-xs text-[#0F5F63] font-semibold shrink-0">
          {VIDEOS_COBRANDO_VIDA.length} piezas activas
        </span>
      </div>

      {/* Theater / Darkroom Modal (rendered via portal above sticky header) */}
      {videoModal &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111312]/95 p-4 md:p-8 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={videoModal.titulo}
            onClick={() => setVideoModal(null)}
          >
            <div
              className={`relative w-full ${
                videoModal.orientacion === 'horizontal'
                  ? 'max-w-5xl md:grid-cols-[1.45fr_0.85fr]'
                  : 'max-w-4xl md:grid-cols-[1.15fr_0.85fr]'
              } max-h-[88vh] overflow-y-auto bg-[#1A1D1B] border border-[#8C7355]/40 rounded-xl shadow-2xl grid grid-cols-1`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-black flex items-center justify-center p-3 max-h-[55vh] md:max-h-[84vh]">
                <video
                  key={videoModal.id}
                  controls
                  autoPlay
                  playsInline
                  loop={enBucle}
                  poster={videoModal.poster}
                  className="max-h-[50vh] md:max-h-[78vh] w-auto max-w-full object-contain rounded-sm"
                >
                  <source src={videoModal.src} type="video/mp4" />
                </video>
              </div>

              <div className="p-6 flex flex-col justify-between gap-5 text-[#F7F4EE] bg-[#1E2220] border-t md:border-t-0 md:border-l border-white/10">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#D8CFC2]">
                        {videoModal.epoca}
                      </span>
                      <h3 className="font-serif text-2xl text-[#F7F4EE] mt-1">
                        {videoModal.titulo}
                      </h3>
                      <p className="text-sm text-[#D8CFC2] mt-0.5">
                        {videoModal.subtitulo}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVideoModal(null)}
                      className="p-2 rounded-full text-[#F7F4EE]/80 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                      aria-label="Cerrar sala oscura"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-xs text-[#D8CFC2]/80 inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8C7355]" />
                    {videoModal.lugar}
                  </p>

                  <p className="text-sm sm:text-base text-[#EFEAE0]/90 leading-relaxed pt-2 border-t border-white/10">
                    {videoModal.descripcion}
                  </p>
                </div>

                <div className="space-y-4">
                  {videoModal.personasVinculadas &&
                    videoModal.personasVinculadas.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8CFC2]/70 block">
                          FICHAS VINCULADAS EN EL ÁRBOL
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {videoModal.personasVinculadas.map((pv) => (
                            <button
                              key={pv.id}
                              type="button"
                              onClick={() => {
                                setVideoModal(null);
                                abrirPersona(pv.id);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F5F63] text-[#F7F4EE] hover:bg-[#0A4346] transition-colors text-xs font-semibold cursor-pointer"
                            >
                              <User className="w-3.5 h-3.5" />
                              {pv.nombre}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  {videosFiltrados.length > 1 && (
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => navegarModal(-1)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-[#F7F4EE] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Anterior
                      </button>
                      <span className="font-mono text-[11px] text-[#D8CFC2]/80">
                        {indiceModalActual + 1} / {videosFiltrados.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => navegarModal(1)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-semibold text-[#F7F4EE] transition-colors cursor-pointer"
                      >
                        Siguiente
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
