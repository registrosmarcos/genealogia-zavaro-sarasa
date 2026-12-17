import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  X,
  Headphones,
  Volume2,
} from 'lucide-react';
import { AUDIOS_FAMILIA } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';

interface ReproductorAudioGlobalProps {
  audioActivo: EpisodioAudio | null;
  reproduciendo: boolean;
  onTogglePlay: () => void;
  onSetReproduciendo: (estado: boolean) => void;
  onSelectAudio: (audio: EpisodioAudio) => void;
  onClose: () => void;
  onIrAAudioteca: () => void;
}

function formatearTiempo(seg: number): string {
  if (!Number.isFinite(seg) || seg < 0) return '0:00';
  const m = Math.floor(seg / 60);
  const s = Math.floor(seg % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function ReproductorAudioGlobal({
  audioActivo,
  reproduciendo,
  onTogglePlay,
  onSetReproduciendo,
  onSelectAudio,
  onClose,
  onIrAAudioteca,
}: ReproductorAudioGlobalProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [tiempoActual, setTiempoActual] = useState(0);
  const [duracionTotal, setDuracionTotal] = useState(0);

  // Sync source and playback when audioActivo changes
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !audioActivo) return;
    setTiempoActual(0);
    setDuracionTotal(0);
    el.load();
    if (reproduciendo) {
      el.play().catch(() => {
        onSetReproduciendo(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioActivo?.id]);

  // Sync play/pause state
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !audioActivo) return;
    if (reproduciendo) {
      if (el.paused) {
        el.play().catch(() => {
          onSetReproduciendo(false);
        });
      }
    } else if (!el.paused) {
      el.pause();
    }
  }, [reproduciendo, audioActivo, onSetReproduciendo]);

  if (!audioActivo) return null;

  const indiceActual = AUDIOS_FAMILIA.findIndex((a) => a.id === audioActivo.id);
  const navegarEpisodio = (delta: -1 | 1) => {
    if (indiceActual === -1) return;
    const nextIdx =
      (indiceActual + delta + AUDIOS_FAMILIA.length) % AUDIOS_FAMILIA.length;
    onSelectAudio(AUDIOS_FAMILIA[nextIdx]);
  };

  const porcentaje =
    duracionTotal > 0 ? Math.min(100, (tiempoActual / duracionTotal) * 100) : 0;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 bg-[#1A1E1C]/98 text-[#F7F4EE] border-t border-[#8C7355]/50 shadow-2xl backdrop-blur-sm"
      role="region"
      aria-label="Reproductor de audioteca familiar"
    >
      <audio
        ref={audioRef}
        src={audioActivo.src}
        preload="metadata"
        onTimeUpdate={(e) => setTiempoActual(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuracionTotal(e.currentTarget.duration)}
        onEnded={() => onSetReproduciendo(false)}
      />

      {/* Interactive progress bar at top edge */}
      <div className="relative h-1.5 bg-white/10 w-full group">
        <div
          className="h-full bg-[#5BB8BD] transition-all duration-150"
          style={{ width: `${porcentaje}%` }}
        />
        <input
          type="range"
          min={0}
          max={duracionTotal || 100}
          step={0.5}
          value={tiempoActual}
          aria-label="Posición de reproducción"
          onChange={(e) => {
            const val = Number(e.target.value);
            setTiempoActual(val);
            if (audioRef.current) {
              audioRef.current.currentTime = val;
            }
          }}
          className="absolute inset-0 w-full h-3 -top-1 opacity-0 cursor-pointer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 sm:gap-5">
        {/* Track Info */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <img
            src={audioActivo.portada}
            alt={audioActivo.titulo}
            className={`w-11 h-11 rounded-md object-cover border border-white/15 shrink-0 hidden sm:block ${
              audioActivo.esRetratoVertical ? 'object-top' : 'object-center'
            }`}
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7FD1D6]">
              <Volume2 className="w-3 h-3 shrink-0" />
              <span className="truncate">{audioActivo.etiquetaRama}</span>
            </div>
            <p className="font-serif text-sm sm:text-base font-semibold text-[#F7F4EE] truncate leading-tight">
              {audioActivo.titulo}
            </p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navegarEpisodio(-1)}
            className="p-2 rounded-full text-[#D8CFC2] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Episodio anterior"
            aria-label="Episodio anterior"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            className="w-10 h-10 rounded-full bg-[#0F5F63] hover:bg-[#13797E] text-[#F7F4EE] flex items-center justify-center shadow-md transition-colors cursor-pointer"
            title={reproduciendo ? 'Pausar audio' : 'Reproducir audio'}
            aria-label={reproduciendo ? 'Pausar audio' : 'Reproducir audio'}
          >
            {reproduciendo ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => navegarEpisodio(1)}
            className="p-2 rounded-full text-[#D8CFC2] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Siguiente episodio"
            aria-label="Siguiente episodio"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Time + Audioteca Link + Close */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="font-mono text-xs text-[#D8CFC2] hidden md:inline">
            {formatearTiempo(tiempoActual)} /{' '}
            {duracionTotal > 0 ? formatearTiempo(duracionTotal) : audioActivo.duracion}
          </span>
          <button
            type="button"
            onClick={onIrAAudioteca}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-semibold text-[#F7F4EE] transition-colors cursor-pointer"
          >
            <Headphones className="w-3.5 h-3.5 text-[#7FD1D6]" />
            Audioteca
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#D8CFC2]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Cerrar reproductor"
            aria-label="Cerrar reproductor"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
