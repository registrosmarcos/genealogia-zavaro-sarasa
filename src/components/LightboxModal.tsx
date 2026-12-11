import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';

export interface LightboxItem {
  src: string;
  titulo: string;
  pie: string;
  anio?: string;
  lugar?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const current = items[currentIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, hasMultiple, items.length, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151816]/95 p-4 md:p-8 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={current.titulo}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#1E2220] border border-[#8C7355]/40 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#181B19]">
          <div className="min-w-0 pr-4">
            <h3 className="font-serif text-lg md:text-xl text-[#F7F4EE] truncate">
              {current.titulo}
            </h3>
            {hasMultiple && (
              <p className="text-xs text-[#D8CFC2]/70 mt-0.5">
                Imagen {currentIndex + 1} de {items.length}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#F7F4EE]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar visor"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#111312] p-3 md:p-6 overflow-hidden">
          {hasMultiple && (
            <button
              type="button"
              onClick={() =>
                onNavigate((currentIndex - 1 + items.length) % items.length)
              }
              className="absolute left-3 z-10 p-2.5 rounded-full bg-[#181B19]/80 text-[#F7F4EE] hover:bg-[#0F5F63] border border-white/15 transition-colors cursor-pointer"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <img
            src={current.src}
            alt={current.titulo}
            className="max-h-[62vh] md:max-h-[68vh] w-auto max-w-full object-contain rounded-xs shadow-lg"
          />

          {hasMultiple && (
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              className="absolute right-3 z-10 p-2.5 rounded-full bg-[#181B19]/80 text-[#F7F4EE] hover:bg-[#0F5F63] border border-white/15 transition-colors cursor-pointer"
              aria-label="Imagen siguiente"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Caption */}
        <div className="px-5 py-4 bg-[#1B1F1D] border-t border-white/10 text-[#F7F4EE]">
          <p className="text-sm md:text-base text-[#EFEAE0] leading-relaxed">
            {current.pie}
          </p>
          {(current.anio || current.lugar) && (
            <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs md:text-sm text-[#D8CFC2]/80">
              {current.anio && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8C7355]" />
                  {current.anio}
                </span>
              )}
              {current.lugar && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8C7355]" />
                  {current.lugar}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
