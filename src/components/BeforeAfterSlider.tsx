import { useCallback, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { ChevronsLeftRight, ZoomIn } from 'lucide-react';

export interface BeforeAfterSliderProps {
  colorSrc: string;
  bnSrc: string;
  alt: string;
  esRetratoVertical?: boolean;
  onOpenLightbox?: () => void;
}

const clampPorcentaje = (valor: number): number =>
  Math.min(100, Math.max(0, Math.round(valor)));

/**
 * Comparador interactivo entre la fotografía original en blanco y negro
 * y su restauración a color, con arrastre por puntero/táctil y control accesible.
 */
export function BeforeAfterSlider({
  colorSrc,
  bnSrc,
  alt,
  esRetratoVertical = false,
  onOpenLightbox,
}: BeforeAfterSliderProps) {
  const [porcentaje, setPorcentaje] = useState<number>(50);
  const [arrastrando, setArrastrando] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const alineacionImagen = esRetratoVertical ? 'object-top' : 'object-center';

  const actualizarDesdeClienteX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const proporcion = ((clientX - rect.left) / rect.width) * 100;
    setPorcentaje(clampPorcentaje(proporcion));
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setArrastrando(true);
    actualizarDesdeClienteX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!arrastrando) return;
    actualizarDesdeClienteX(e.clientX);
  };

  const finalizarArrastre = (e: PointerEvent<HTMLDivElement>) => {
    if (!arrastrando) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setArrastrando(false);
  };

  return (
    <div className="flex flex-col bg-[#EFEAE0]">
      {/* Área visual superpuesta */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finalizarArrastre}
        onPointerCancel={finalizarArrastre}
        className={`relative w-full overflow-hidden select-none touch-none ${
          esRetratoVertical ? 'aspect-[4/4.6]' : 'aspect-[16/11]'
        } ${arrastrando ? 'cursor-grabbing' : 'cursor-ew-resize'}`}
      >
        {/* Capa base derecha: restauración a color */}
        <img
          src={colorSrc}
          alt={`${alt} (restauración a color)`}
          loading="lazy"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-cover ${alineacionImagen} pointer-events-none select-none`}
        />

        {/* Capa izquierda recortada: original en B/N */}
        <img
          src={bnSrc}
          alt={`${alt} (original en blanco y negro)`}
          loading="lazy"
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - porcentaje}% 0 0)` }}
          className={`absolute inset-0 w-full h-full object-cover ${alineacionImagen} pointer-events-none select-none`}
        />

        {/* Etiquetas discretas en esquinas superiores para no tapar rostros */}
        <span
          className={`absolute top-2 left-2 z-10 px-2 py-0.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE] font-mono text-[10px] uppercase tracking-[0.12em] pointer-events-none transition-opacity duration-150 ${
            porcentaje < 14 ? 'opacity-30' : 'opacity-100'
          }`}
        >
          Original B/N
        </span>
        <span
          className={`absolute top-2 right-2 z-10 px-2 py-0.5 rounded-sm bg-[#0F5F63]/85 text-[#F7F4EE] font-mono text-[10px] uppercase tracking-[0.12em] pointer-events-none transition-opacity duration-150 ${
            porcentaje > 86 ? 'opacity-30' : 'opacity-100'
          }`}
        >
          Restauración color
        </span>

        {/* Línea divisoria vertical y tirador circular centrado */}
        <div
          aria-hidden="true"
          style={{ left: `${porcentaje}%` }}
          className="absolute inset-y-0 z-20 -translate-x-1/2 pointer-events-none flex items-center justify-center"
        >
          <div className="w-0.5 h-full bg-[#F7F4EE] shadow-[0_0_8px_rgba(31,36,33,0.55)]" />
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center border-2 border-[#F7F4EE] shadow-md transition-transform ${
              arrastrando
                ? 'scale-110 bg-[#8A6724] text-[#F7F4EE]'
                : 'bg-[#0F5F63] text-[#F7F4EE]'
            }`}
          >
            <ChevronsLeftRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Barra inferior compacta */}
      <div className="bg-[#F7F4EE] border-t border-[#E4DDD1] px-3 py-2.5 space-y-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8C7355] shrink-0">
            Color
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={porcentaje}
            onChange={(e) => setPorcentaje(clampPorcentaje(Number(e.target.value)))}
            aria-label="Comparar original en blanco y negro y restauración a color"
            aria-valuetext={`${porcentaje}% original en blanco y negro, ${100 - porcentaje}% restauración a color`}
            className="w-full h-1.5 accent-[#0F5F63] cursor-pointer"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8C7355] shrink-0">
            B/N
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1" role="group" aria-label="Ajustes rápidos de comparación">
            {[
              { etiqueta: 'B/N', valor: 100 },
              { etiqueta: '50%', valor: 50 },
              { etiqueta: 'Color', valor: 0 },
            ].map((preset) => {
              const activo = porcentaje === preset.valor;
              return (
                <button
                  key={preset.etiqueta}
                  type="button"
                  onClick={() => setPorcentaje(preset.valor)}
                  className={`px-2.5 py-1 rounded-sm font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                    activo
                      ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                      : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63] hover:text-[#0F5F63]'
                  }`}
                >
                  {preset.etiqueta}
                </button>
              );
            })}
          </div>

          {onOpenLightbox && (
            <button
              type="button"
              onClick={onOpenLightbox}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#FCFBF8] border border-[#D8CFC2] text-[11px] font-semibold text-[#1F2421] hover:border-[#8A6724] hover:text-[#8A6724] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Ampliar</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
