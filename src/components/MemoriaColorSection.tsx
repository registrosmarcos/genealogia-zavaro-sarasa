import { useMemo, useState } from 'react';
import {
  Palette,
  Sparkles,
  ZoomIn,
  MapPin,
  Contrast,
  User,
  ArrowRight,
  ChevronsLeftRight,
} from 'lucide-react';
import { FOTOS_COLOR, PERSONAS, RAMAS } from '../data/genealogia';
import type { FotoColorArchivo, Persona } from '../data/genealogia';
import { TEXTOS_SECCIONES } from '../data/relatosArticulados';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import type { LightboxItem } from './LightboxModal';

interface MemoriaColorSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onSelectPersona: (persona: Persona) => void;
  onGoToVida?: () => void;
}

export function MemoriaColorSection({
  onOpenLightbox,
  onSelectPersona,
  onGoToVida,
}: MemoriaColorSectionProps) {
  const [filtroTipo, setFiltroTipo] = useState<'todas' | 'retratos' | 'escenas'>(
    'todas'
  );
  const [modoCortina, setModoCortina] = useState(false);
  const [modoGlobalBn, setModoGlobalBn] = useState(false);
  const [overridesBn, setOverridesBn] = useState<Record<string, boolean>>({});

  const fotosFiltradas = useMemo(() => {
    if (filtroTipo === 'todas') return FOTOS_COLOR;
    return FOTOS_COLOR.filter((f) => f.tipo === filtroTipo);
  }, [filtroTipo]);

  const estaEnBn = (foto: FotoColorArchivo): boolean => {
    if (!foto.originalBnSrc) return false;
    if (typeof overridesBn[foto.id] === 'boolean') {
      return overridesBn[foto.id];
    }
    return modoGlobalBn;
  };

  const toggleFotoBn = (foto: FotoColorArchivo) => {
    if (!foto.originalBnSrc) return;
    const actual = estaEnBn(foto);
    setOverridesBn((prev) => ({ ...prev, [foto.id]: !actual }));
  };

  const toggleGlobalBn = () => {
    setModoGlobalBn((prev) => !prev);
    setOverridesBn({});
  };

  const lightboxList: LightboxItem[] = useMemo(
    () =>
      fotosFiltradas.map((f) => {
        const enBn = estaEnBn(f);
        return {
          src: enBn && f.originalBnSrc ? f.originalBnSrc : f.src,
          titulo: enBn ? `${f.titulo} (Original en B/N)` : f.titulo,
          pie: f.pie,
          anio: f.anio,
          lugar: f.lugar,
        };
      }),
    [fotosFiltradas, modoGlobalBn, overridesBn]
  );

  const abrirPersona = (id: string) => {
    const found = PERSONAS.find((p) => p.id === id);
    if (found) onSelectPersona(found);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8 editorial-fade">
      {/* Editorial Header */}
      <div className="border-b border-[#D8CFC2] pb-6 space-y-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
          <Palette className="w-3.5 h-3.5 text-[#0F5F63]" />
          {TEXTOS_SECCIONES.color.eyebrow} · {FOTOS_COLOR.length} FOTOGRAFÍAS DEL ÁLBUM FAMILIAR
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421]">
          {TEXTOS_SECCIONES.color.titulo}
        </h1>
        <p className="text-base sm:text-lg text-[#1F2421]/80 max-w-3xl leading-relaxed">
          {TEXTOS_SECCIONES.color.entradilla}
        </p>
        {onGoToVida && (
          <div className="mt-3 inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-lg bg-[#FAF7F0] border border-[#DFD7C8] text-sm">
            <span className="inline-flex items-center gap-1.5 text-[#8A6724] font-semibold">
              <Sparkles className="w-4 h-4 text-[#0F5F63]" />
              ¿Quieres ver estos retratos respirar y moverse?
            </span>
            <button
              type="button"
              onClick={onGoToVida}
              className="inline-flex items-center gap-1 font-semibold text-[#0F5F63] hover:underline cursor-pointer"
            >
              Entra en la sección Cobrando vida
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="archivo-card rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'todas' as const, label: `Todas (${FOTOS_COLOR.length})` },
            {
              id: 'retratos' as const,
              label: `Retratos restaurados (${
                FOTOS_COLOR.filter((f) => f.tipo === 'retratos').length
              })`,
            },
            {
              id: 'escenas' as const,
              label: `Vida familiar y oficios (${
                FOTOS_COLOR.filter((f) => f.tipo === 'escenas').length
              })`,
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

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setModoCortina((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer ${
              modoCortina
                ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                : 'bg-[#FAF7F0] text-[#0F5F63] border-[#0F5F63]/40 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
            }`}
          >
            <ChevronsLeftRight className="w-4 h-4" />
            <span>
              {modoCortina
                ? 'Cortina comparativa activa'
                : 'Activar cortina B/N ↔ Color'}
            </span>
          </button>

          {!modoCortina && (
            <button
              type="button"
              onClick={toggleGlobalBn}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer ${
                modoGlobalBn
                  ? 'bg-[#1F2421] text-[#F7F4EE] border-[#1F2421]'
                  : 'bg-[#FCFBF8] text-[#1F2421]/85 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
            >
              <Contrast className="w-4 h-4" />
              <span>
                {modoGlobalBn
                  ? 'Mostrando originales en B/N'
                  : 'Comparar originales en B/N'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {fotosFiltradas.map((foto, idx) => {
          const enBn = estaEnBn(foto);
          const srcActual = enBn && foto.originalBnSrc ? foto.originalBnSrc : foto.src;
          const ramaInfo = RAMAS.find((r) => r.id === foto.rama);
          const usarCortina = modoCortina && Boolean(foto.originalBnSrc);

          return (
            <article
              key={foto.id}
              className="archivo-card rounded-xl overflow-hidden flex flex-col hover:border-[#0F5F63] hover:shadow-md transition-all"
            >
              {usarCortina && foto.originalBnSrc ? (
                <BeforeAfterSlider
                  colorSrc={foto.src}
                  bnSrc={foto.originalBnSrc}
                  alt={foto.titulo}
                  esRetratoVertical={foto.esRetratoVertical}
                  onOpenLightbox={() => onOpenLightbox(lightboxList, idx)}
                />
              ) : (
                <div
                  className={`relative w-full bg-[#EFEAE0] overflow-hidden group ${
                    foto.esRetratoVertical ? 'aspect-[4/4.6]' : 'aspect-[16/11]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(lightboxList, idx)}
                    className="w-full h-full block cursor-pointer"
                    aria-label={`Ampliar ${foto.titulo}`}
                  >
                    <img
                      src={srcActual}
                      alt={foto.titulo}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        foto.esRetratoVertical ? 'object-top' : 'object-center'
                      } group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </button>

                  {/* Top-left year/mode badge */}
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium pointer-events-none">
                    <Sparkles className="w-3 h-3 text-[#D8CFC2]" />
                    {enBn ? 'Original B/N' : 'Color'}
                  </span>

                  {/* Top-right individual B/N vs Color toggle */}
                  {foto.originalBnSrc && (
                    <button
                      type="button"
                      onClick={() => toggleFotoBn(foto)}
                      className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#FCFBF8]/95 text-[#1F2421] border border-[#D8CFC2] text-xs font-semibold hover:bg-[#0F5F63] hover:text-[#F7F4EE] hover:border-[#0F5F63] transition-colors cursor-pointer shadow-xs"
                    >
                      <Contrast className="w-3 h-3" />
                      {enBn ? 'Ver color' : 'Ver B/N'}
                    </button>
                  )}

                  {/* Bottom-right Zoom button */}
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(lightboxList, idx)}
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium hover:bg-[#0F5F63] transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    Ampliar
                  </button>
                </div>
              )}

              {/* Card body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                    <span className="text-[#0F5F63] font-semibold">
                      {ramaInfo?.nombre}
                    </span>
                    <span className="text-[#8A6724]">{foto.anio}</span>
                  </div>

                  <h2 className="font-serif text-xl text-[#1F2421] mt-1.5 leading-snug">
                    {foto.titulo}
                  </h2>

                  <p className="text-xs font-semibold text-[#8C7355] mt-1 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {foto.lugar}
                  </p>

                  <p className="text-sm text-[#1F2421]/80 mt-2.5 leading-relaxed">
                    {foto.pie}
                  </p>
                </div>

                {foto.personasVinculadas && foto.personasVinculadas.length > 0 && (
                  <div className="pt-3 border-t border-[#E4DDD1] flex flex-wrap gap-1.5">
                    {foto.personasVinculadas.map((pv) => (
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
    </section>
  );
}
