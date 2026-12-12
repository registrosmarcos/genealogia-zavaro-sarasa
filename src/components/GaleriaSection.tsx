import { useMemo, useState } from 'react';
import { ZoomIn, MapPin, Palette, ArrowRight } from 'lucide-react';
import { GALERIA, RAMAS, FOTOS_COLOR } from '../data/genealogia';
import type { ElementoGaleria, RamaId } from '../data/genealogia';
import type { LightboxItem } from './LightboxModal';

interface GaleriaSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onGoToColor?: () => void;
}

const CATEGORIAS: { id: 'todas' | ElementoGaleria['categoria']; label: string }[] = [
  { id: 'todas', label: 'Todo el archivo' },
  { id: 'retratos', label: 'Retratos' },
  { id: 'casas', label: 'Casas solares y lápida' },
  { id: 'lugares', label: 'Lugares históricos' },
  { id: 'presente', label: 'Presente familiar' },
];

export function GaleriaSection({
  onOpenLightbox,
  onGoToColor,
}: GaleriaSectionProps) {
  const [categoria, setCategoria] = useState<'todas' | ElementoGaleria['categoria']>('todas');
  const [rama, setRama] = useState<RamaId | 'todas'>('todas');

  const filtrados = useMemo(() => {
    return GALERIA.filter((item) => {
      if (categoria !== 'todas' && item.categoria !== categoria) return false;
      if (rama !== 'todas' && item.rama !== rama) return false;
      return true;
    });
  }, [categoria, rama]);

  const lightboxList: LightboxItem[] = useMemo(
    () =>
      filtrados.map((f) => ({
        src: f.src,
        titulo: f.titulo,
        pie: f.pie,
        anio: f.anio,
        lugar: f.lugar,
      })),
    [filtrados]
  );

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      {/* Header */}
      <div className="border-b border-[#D8CFC2] pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
          Archivo Fotográfico Auténtico · {GALERIA.length} piezas
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] mt-1.5">
          Galería de archivo familiar
        </h1>
        <p className="text-base sm:text-lg text-[#1F2421]/80 mt-3 max-w-3xl leading-relaxed">
          Todas las fotografías pertenecen al archivo real de la familia Zavaro – Sarasa.
          Pulsa cualquier imagen para abrirla en el visor a pantalla completa con su pie de
          foto detallado.
        </p>
        {onGoToColor && (
          <div className="mt-4 inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-lg bg-[#FAF7F0] border border-[#DFD7C8] text-sm">
            <span className="inline-flex items-center gap-1.5 text-[#8A6724] font-semibold">
              <Palette className="w-4 h-4 text-[#0F5F63]" />
              ¿Buscas las restauraciones cromáticas?
            </span>
            <button
              type="button"
              onClick={onGoToColor}
              className="inline-flex items-center gap-1 font-semibold text-[#0F5F63] hover:underline cursor-pointer"
            >
              Explora la sección Fotos a Color ({FOTOS_COLOR.length} piezas)
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="archivo-card rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIAS.map((cat) => {
            const count =
              cat.id === 'todas'
                ? GALERIA.length
                : GALERIA.filter((g) => g.categoria === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoria(cat.id)}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors cursor-pointer border ${
                  categoria === cat.id
                    ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                    : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E4DDD1]">
          <span className="text-xs uppercase tracking-wider text-[#8C7355] font-semibold mr-1">
            Rama:
          </span>
          <button
            type="button"
            onClick={() => setRama('todas')}
            className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${
              rama === 'todas'
                ? 'bg-[#8C7355] text-[#F7F4EE] border-[#8C7355]'
                : 'bg-[#F7F4EE] text-[#1F2421]/75 border-[#D8CFC2] hover:border-[#8C7355]'
            }`}
          >
            Todas
          </button>
          {RAMAS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRama(r.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                rama === r.id
                  ? 'bg-[#8C7355] text-[#F7F4EE] border-[#8C7355]'
                  : 'bg-[#F7F4EE] text-[#1F2421]/75 border-[#D8CFC2] hover:border-[#8C7355]'
              }`}
            >
              {r.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtrados.length === 0 ? (
        <div className="archivo-card rounded-lg p-10 text-center">
          <p className="font-serif text-2xl text-[#1F2421]">
            No hay fotografías en esta combinación de filtros
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoria('todas');
              setRama('todas');
            }}
            className="mt-4 px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold cursor-pointer"
          >
            Ver las {GALERIA.length} piezas del archivo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(lightboxList, idx)}
              className="group text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] hover:shadow-md transition-all flex flex-col cursor-pointer"
            >
              <div
                className={`w-full overflow-hidden relative bg-[#EFEAE0] ${
                  item.esRetratoVertical ? 'aspect-[4/4.3]' : 'aspect-[16/11]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.titulo}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    item.esRetratoVertical ? 'object-top' : 'object-center'
                  } group-hover:scale-[1.03] transition-transform duration-500`}
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium group-hover:bg-[#0F5F63] transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Ampliar
                </span>
                {item.anio && (
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE] text-xs font-medium">
                    {item.anio}
                  </span>
                )}
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <h3 className="font-serif text-xl text-[#1F2421] group-hover:text-[#0F5F63] transition-colors leading-snug">
                  {item.titulo}
                </h3>
                {item.lugar && (
                  <p className="text-xs font-semibold text-[#8C7355] mt-1 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.lugar}
                  </p>
                )}
                <p className="text-sm text-[#1F2421]/80 mt-2 leading-relaxed line-clamp-3">
                  {item.pie}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
