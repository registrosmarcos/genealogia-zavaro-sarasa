import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Calendar,
  MapPin,
  Briefcase,
  Ship,
  BookOpen,
  Users,
  ZoomIn,
  Share2,
  Check,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Palette,
  Sparkles,
  Compass,
  Play,
  Pause,
} from 'lucide-react';
import type { Persona } from '../data/genealogia';
import {
  RAMAS,
  PERSONAS,
  FOTOS_COLOR,
  VIDEOS_COBRANDO_VIDA,
  HITOS_TRAVESIA,
} from '../data/genealogia';
import { obtenerAudioDeRama } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import { obtenerParentescoLegible } from '../data/relatosArticulados';
import { MonogramaPersona } from './MonogramaPersona';
import { TextoEnlazado } from './TextoEnlazado';
import type { LightboxItem } from './LightboxModal';

interface PersonaModalProps {
  persona: Persona;
  personaAnterior?: Persona;
  onVolverAnterior?: () => void;
  onClose: () => void;
  onSelectPersona: (persona: Persona) => void;
  onSelectCorrelativa?: (persona: Persona) => void;
  onOpenLightbox: (item: LightboxItem) => void;
  onGoToColor?: () => void;
  onGoToVida?: () => void;
  onGoToTravesias?: () => void;
  audioActivo?: EpisodioAudio | null;
  reproduciendoAudio?: boolean;
  onPlayAudio?: (audio: EpisodioAudio) => void;
}

export function PersonaModal({
  persona,
  personaAnterior,
  onVolverAnterior,
  onClose,
  onSelectPersona,
  onSelectCorrelativa,
  onOpenLightbox,
  onGoToColor,
  onGoToVida,
  onGoToTravesias,
  audioActivo,
  reproduciendoAudio,
  onPlayAudio,
}: PersonaModalProps) {
  const [copiado, setCopiado] = useState(false);
  const ramaInfo = RAMAS.find((r) => r.id === persona.rama);
  const audioRama = obtenerAudioDeRama(persona.rama);
  const audioRamaSonando =
    audioActivo?.id === audioRama.id && Boolean(reproduciendoAudio);
  const parentescoInfo = obtenerParentescoLegible(persona.generacion);

  const indiceActual = PERSONAS.findIndex((p) => p.id === persona.id);
  const prevPersona = indiceActual > 0 ? PERSONAS[indiceActual - 1] : null;
  const nextPersona =
    indiceActual >= 0 && indiceActual < PERSONAS.length - 1
      ? PERSONAS[indiceActual + 1]
      : null;

  const fotosColorPersona = FOTOS_COLOR.filter((f) =>
    f.personasVinculadas?.some((pv) => pv.id === persona.id)
  );
  const videosPersona = VIDEOS_COBRANDO_VIDA.filter((v) =>
    v.personasVinculadas?.some((pv) => pv.id === persona.id)
  );
  const hitosPersona = HITOS_TRAVESIA.filter((h) =>
    h.personasVinculadas.some(
      (n) =>
        n.toLowerCase().includes(persona.nombreCorto.toLowerCase()) ||
        persona.nombreCompleto.toLowerCase().includes(n.toLowerCase())
    )
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const copiarEnlace = async () => {
    const url = `${window.location.origin}${window.location.pathname}#persona/${persona.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.hash = `persona/${persona.id}`;
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    }
  };

  const buscarPersonaVinculada = (textoNombre: string): Persona | undefined => {
    const normalizado = textoNombre.toLowerCase();
    return PERSONAS.find(
      (p) =>
        p.id !== persona.id &&
        (normalizado.includes(p.nombreCorto.toLowerCase()) ||
          p.nombreCompleto.toLowerCase().includes(normalizado.split('(')[0].trim()))
    );
  };

  const fechasResumen = [persona.nacimientoFecha, persona.fallecimientoFecha]
    .filter(Boolean)
    .join(' – ');

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/78 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={persona.nombreCompleto}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FCFBF8] border border-[#D8CFC2] rounded-lg shadow-2xl editorial-fade"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top contextual back bar if navigating across relatives */}
        {personaAnterior && onVolverAnterior && (
          <div className="px-6 py-2 bg-[#EFEAE0] border-b border-[#D8CFC2] flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={onVolverAnterior}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F5F63] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a {personaAnterior.nombreCorto}
            </button>
            <span className="font-mono text-[10px] text-[#8C7355]">
              HISTORIAL FAMILIAR
            </span>
          </div>
        )}

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-4 bg-[#F7F4EE]/95 backdrop-blur-xs border-b border-[#E4DDD1]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] border border-[#0F5F63]/20">
                {ramaInfo?.nombre}
              </span>
              {onPlayAudio && (
                <button
                  type="button"
                  onClick={() => onPlayAudio(audioRama)}
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer ${
                    audioRamaSonando
                      ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                      : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/35 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                  }`}
                  title={`Escuchar ${audioRama.titulo} (${audioRama.duracion})`}
                >
                  {audioRamaSonando ? (
                    <Pause className="w-3 h-3 fill-current" />
                  ) : (
                    <Play className="w-3 h-3 fill-current" />
                  )}
                  <span>
                    {audioRamaSonando
                      ? 'Pausar audio'
                      : `Audio rama (${audioRama.duracion})`}
                  </span>
                </button>
              )}
              <span className="text-[#8A6724] font-semibold">
                {parentescoInfo.romano} · {parentescoInfo.parentesco}
              </span>
              {persona.notaNumero && (
                <span className="text-[#1F2421]/55">· Nota ({persona.notaNumero})</span>
              )}
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-[#1F2421] mt-1.5 leading-snug">
              {persona.nombreCompleto}
            </h2>
            {persona.hebreo && (
              <p className="text-base text-[#8C7355] mt-0.5" dir="rtl">
                {persona.hebreo}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={copiarEnlace}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
              title="Copiar enlace directo a esta ficha"
            >
              {copiado ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F5F63]" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Compartir</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-[#1F2421]/70 hover:text-[#1F2421] hover:bg-[#E4DDD1]/60 transition-colors cursor-pointer"
              aria-label="Cerrar ficha"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-8">
          {/* Portrait or Typographic Monogram */}
          <div>
            <div className="aspect-[3/4] w-full max-w-[240px] mx-auto rounded-md overflow-hidden border border-[#D8CFC2] bg-[#EFEAE0] relative group">
              {persona.foto ? (
                <>
                  <img
                    src={persona.foto}
                    alt={persona.nombreCompleto}
                    className={`w-full h-full ${
                      persona.esRetratoVertical
                        ? 'object-cover object-top'
                        : 'object-cover object-center'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: persona.foto!,
                        titulo: persona.nombreCompleto,
                        pie: persona.biografia,
                        anio: fechasResumen || undefined,
                        lugar: persona.nacimientoLugar || persona.lugaresClave?.[0],
                      })
                    }
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium hover:bg-[#0F5F63] transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    Ampliar
                  </button>
                </>
              ) : (
                <MonogramaPersona
                  nombre={persona.nombreCorto}
                  fechas={fechasResumen || undefined}
                  lugar={persona.nacimientoLugar}
                  hebreo={persona.hebreo}
                />
              )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {(persona.nacimientoFecha || persona.nacimientoLugar) && (
                <div className="p-3 rounded-md bg-[#F7F4EE] border border-[#E4DDD1]">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#8C7355] font-semibold">
                    <Calendar className="w-3.5 h-3.5" /> Nacimiento
                  </div>
                  <p className="mt-1 font-medium text-[#1F2421]">
                    {persona.nacimientoFecha || 'Fecha sin precisar'}
                  </p>
                  {persona.nacimientoLugar && (
                    <p className="text-[#1F2421]/75 mt-0.5">{persona.nacimientoLugar}</p>
                  )}
                </div>
              )}

              {(persona.fallecimientoFecha || persona.fallecimientoLugar) && (
                <div className="p-3 rounded-md bg-[#F7F4EE] border border-[#E4DDD1]">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#8C7355] font-semibold">
                    <Calendar className="w-3.5 h-3.5" /> Fallecimiento
                  </div>
                  <p className="mt-1 font-medium text-[#1F2421]">
                    {persona.fallecimientoFecha || 'Fecha sin precisar'}
                  </p>
                  {persona.fallecimientoLugar && (
                    <p className="text-[#1F2421]/75 mt-0.5">{persona.fallecimientoLugar}</p>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm md:text-base">
              {persona.oficio && (
                <div className="flex items-start gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#0F5F63] mt-1 shrink-0" />
                  <p>
                    <span className="font-semibold text-[#1F2421]">Oficio: </span>
                    <span className="text-[#1F2421]/85">{persona.oficio}</span>
                  </p>
                </div>
              )}
              {persona.religion && (
                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-[#8C7355] mt-1 shrink-0" />
                  <p>
                    <span className="font-semibold text-[#1F2421]">Tradición / Fe: </span>
                    <span className="text-[#1F2421]/85">{persona.religion}</span>
                  </p>
                </div>
              )}
              {persona.barco && (
                <div className="flex items-start gap-2.5">
                  <Ship className="w-4 h-4 text-[#0F5F63] mt-1 shrink-0" />
                  <p>
                    <span className="font-semibold text-[#1F2421]">Travesía: </span>
                    <span className="text-[#0F5F63] font-medium">
                      <TextoEnlazado texto={persona.barco} excluirPersonaId={persona.id} />
                    </span>
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#E4DDD1]">
              <h3 className="font-serif text-lg text-[#0F5F63] mb-2">
                Nota biográfica e histórica
              </h3>
              <p className="text-base leading-relaxed text-[#1F2421]/90">
                <TextoEnlazado texto={persona.biografia} excluirPersonaId={persona.id} />
              </p>
            </div>

            {(persona.padres?.length || persona.conyuges?.length || persona.hijos?.length) && (
              <div className="pt-3 border-t border-[#E4DDD1] space-y-3">
                <h3 className="font-serif text-lg text-[#0F5F63] flex items-center gap-2">
                  <Users className="w-4 h-4" /> Vínculos familiares
                </h3>

                {[
                  { etiqueta: 'Padres', lista: persona.padres },
                  { etiqueta: 'Cónyuge', lista: persona.conyuges },
                  { etiqueta: 'Hijos / Descendencia', lista: persona.hijos },
                ]
                  .filter((g) => g.lista && g.lista.length > 0)
                  .map((grupo) => (
                    <div key={grupo.etiqueta} className="text-sm">
                      <span className="font-semibold text-[#8C7355] uppercase tracking-wider text-xs block mb-1.5">
                        {grupo.etiqueta}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {grupo.lista!.map((nombre) => {
                          const vinculada = buscarPersonaVinculada(nombre);
                          if (vinculada) {
                            return (
                              <button
                                key={nombre}
                                type="button"
                                onClick={() => onSelectPersona(vinculada)}
                                className="px-3 py-1 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-white transition-colors font-medium cursor-pointer text-sm"
                              >
                                {nombre}
                              </button>
                            );
                          }
                          return (
                            <span
                              key={nombre}
                              className="px-3 py-1 rounded-full bg-[#F7F4EE] border border-[#E4DDD1] text-[#1F2421]/80 text-sm"
                            >
                              {nombre}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* Presencia cruzada en el archivo (Fotos a Color, Cobrando vida, Travesías) */}
            {(fotosColorPersona.length > 0 ||
              videosPersona.length > 0 ||
              hitosPersona.length > 0) && (
              <div className="pt-3 border-t border-[#E4DDD1] space-y-2.5">
                <span className="font-semibold text-[#8C7355] uppercase tracking-wider text-xs block">
                  Presencia en el archivo y travesías
                </span>
                <div className="flex flex-wrap gap-2">
                  {fotosColorPersona.length > 0 && onGoToColor && (
                    <button
                      type="button"
                      onClick={onGoToColor}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FAF7F0] border border-[#D8CFC2] text-xs font-semibold text-[#0F5F63] hover:border-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] transition-colors cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5" />
                      Ver en Fotos a Color ({fotosColorPersona.length})
                    </button>
                  )}
                  {videosPersona.length > 0 && onGoToVida && (
                    <button
                      type="button"
                      onClick={onGoToVida}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1A1E1C] text-xs font-semibold text-[#F7F4EE] hover:bg-[#0F5F63] transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#5BB8BD]" />
                      Ver en Memoria viva ({videosPersona.length})
                    </button>
                  )}
                  {hitosPersona.length > 0 && onGoToTravesias && (
                    <button
                      type="button"
                      onClick={onGoToTravesias}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FAF7F0] border border-[#D8CFC2] text-xs font-semibold text-[#8A6724] hover:border-[#8A6724] transition-colors cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      Ver en Ruta de travesías ({hitosPersona.length})
                    </button>
                  )}
                </div>
              </div>
            )}

            {persona.lugaresClave && persona.lugaresClave.length > 0 && (
              <div className="pt-3 border-t border-[#E4DDD1]">
                <span className="font-semibold text-[#8C7355] uppercase tracking-wider text-xs block mb-2">
                  Lugares asociados
                </span>
                <div className="flex flex-wrap gap-2">
                  {persona.lugaresClave.map((lugar) => (
                    <span
                      key={lugar}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#EFEAE0] text-[#1F2421]/85 text-sm"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#8C7355]" />
                      {lugar}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer correlation bar */}
        {onSelectCorrelativa && (prevPersona || nextPersona) && (
          <div className="px-6 py-3.5 bg-[#F7F4EE] border-t border-[#E4DDD1] flex items-center justify-between gap-4 text-xs sm:text-sm">
            {prevPersona ? (
              <button
                type="button"
                onClick={() => onSelectCorrelativa(prevPersona)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F5F63] hover:underline cursor-pointer truncate max-w-[45%]"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span className="truncate">{prevPersona.nombreCorto}</span>
              </button>
            ) : (
              <span />
            )}

            <span className="font-mono text-[11px] text-[#8C7355] hidden sm:inline">
              {indiceActual + 1} / {PERSONAS.length}
            </span>

            {nextPersona ? (
              <button
                type="button"
                onClick={() => onSelectCorrelativa(nextPersona)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F5F63] hover:underline cursor-pointer truncate max-w-[45%] ml-auto"
              >
                <span className="truncate">{nextPersona.nombreCorto}</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <span />
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
