import { useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from 'lucide-react';
import { COMIC_CUATRO_MUNDOS } from '../data/notebooklmMedia';
import type { LightboxItem } from './LightboxModal';

interface ComicViewerBlockProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function ComicViewerBlock({ onOpenLightbox }: ComicViewerBlockProps) {
  const [indice, setIndice] = useState(0);
  const paginas = COMIC_CUATRO_MUNDOS.paginas;
  const actual = paginas[indice];

  const lightboxItems: LightboxItem[] = paginas.map((p) => ({
    src: p.src,
    titulo: p.titulo,
    pie: p.pie,
    anio: `Lámina ${p.numero} de ${paginas.length}`,
    lugar: COMIC_CUATRO_MUNDOS.titulo,
  }));

  const anterior = () =>
    setIndice((prev) => (prev - 1 + paginas.length) % paginas.length);
  const siguiente = () => setIndice((prev) => (prev + 1) % paginas.length);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="archivo-card rounded-xl p-5 sm:p-7 bg-[#FCFBF8] border border-[#D8CFC2] shadow-sm space-y-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4DDD1] pb-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
              <BookOpen className="w-3.5 h-3.5 text-[#0F5F63]" />
              Apoyo gráfico introductorio · Cómic ilustrado ({paginas.length} láminas)
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421]">
              {COMIC_CUATRO_MUNDOS.titulo}
            </h2>
            <p className="text-sm sm:text-base text-[#1F2421]/78 max-w-3xl leading-relaxed">
              {COMIC_CUATRO_MUNDOS.descripcion}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLightbox(lightboxItems, indice)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-sm font-semibold transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
              Leer a pantalla completa
            </button>
          </div>
        </div>

        {/* Main slide stage */}
        <div className="relative rounded-lg overflow-hidden border border-[#D8CFC2] bg-[#EFEAE0]">
          <button
            type="button"
            onClick={() => onOpenLightbox(lightboxItems, indice)}
            className="group relative block w-full cursor-pointer"
            aria-label={`Ampliar ${actual.titulo}`}
          >
            <img
              src={actual.src}
              alt={actual.titulo}
              className="w-full aspect-[16/9] object-contain bg-[#F7F4EE]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-semibold opacity-95 group-hover:bg-[#0F5F63] transition-colors">
              <ZoomIn className="w-3.5 h-3.5" />
              Ampliar lámina {actual.numero}/{paginas.length}
            </span>
          </button>

          {/* Left / Right overlay controls */}
          <button
            type="button"
            onClick={anterior}
            aria-label="Lámina anterior"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1F2421]/75 hover:bg-[#0F5F63] text-[#F7F4EE] flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={siguiente}
            aria-label="Lámina siguiente"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1F2421]/75 hover:bg-[#0F5F63] text-[#F7F4EE] flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Controls & caption bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#1F2421]/80 leading-relaxed">
            <span className="font-mono text-xs font-semibold text-[#0F5F63] mr-2">
              {String(actual.numero).padStart(2, '0')} / {paginas.length}
            </span>
            {actual.pie}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={anterior}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#D8CFC2] bg-[#FAF7F0] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>
            <button
              type="button"
              onClick={siguiente}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#D8CFC2] bg-[#FAF7F0] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="flex gap-2 overflow-x-auto pb-1 pt-1">
          {paginas.map((p, idx) => {
            const activa = idx === indice;
            return (
              <button
                key={p.numero}
                type="button"
                onClick={() => setIndice(idx)}
                className={`relative shrink-0 w-24 sm:w-28 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                  activa
                    ? 'border-[#0F5F63] ring-2 ring-[#0F5F63]/20'
                    : 'border-[#D8CFC2] opacity-75 hover:opacity-100 hover:border-[#8C7355]'
                }`}
                aria-label={`Ir a lámina ${p.numero}`}
              >
                <img
                  src={p.src}
                  alt={`Miniatura lámina ${p.numero}`}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover"
                />
                <span
                  className={`absolute bottom-1 right-1 px-1.5 py-0.5 rounded-xs font-mono text-[10px] font-bold ${
                    activa
                      ? 'bg-[#0F5F63] text-[#F7F4EE]'
                      : 'bg-[#1F2421]/75 text-[#F7F4EE]'
                  }`}
                >
                  {p.numero}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
