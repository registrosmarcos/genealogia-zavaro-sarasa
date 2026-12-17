import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  CornerDownLeft,
  Headphones,
  Images,
  Landmark,
  Palette,
  Search,
  Ship,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  BARCOS_MIGRATORIOS,
  FOTOS_COLOR,
  GALERIA,
  HITOS_TRAVESIA,
  PERSONAS,
  RAMAS,
  VIDEOS_COBRANDO_VIDA,
} from '../data/genealogia';
import type { Persona } from '../data/genealogia';
import { obtenerParentescoLegible } from '../data/relatosArticulados';
import type { DestinoSeccion } from '../data/relatosArticulados';
import { INDICE_PROSOPOGRAFICO } from '../data/zabbarEstudio';
import { CAPITULOS_CONTEXTO } from '../data/contextoHistorico';
import { AUDIOS_FAMILIA } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import type { LightboxItem } from './LightboxModal';

export interface BuscadorGlobalModalProps {
  abierto: boolean;
  onClose: () => void;
  onNavigateSection: (seccion: DestinoSeccion) => void;
  onSelectPersona: (persona: Persona) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onPlayAudio?: (audio: EpisodioAudio) => void;
}

type CategoriaResultado =
  | 'personas'
  | 'travesias'
  | 'contexto'
  | 'zabbar'
  | 'color'
  | 'vida'
  | 'audioteca'
  | 'galeria';

interface ResultadoItem {
  id: string;
  categoria: CategoriaResultado;
  etiquetaCategoria: string;
  titulo: string;
  subtitulo: string;
  meta?: string;
  miniatura?: string;
  esRetratoVertical?: boolean;
  puntuacion: number;
  ejecutar: () => void;
}

interface GrupoResultados {
  categoria: CategoriaResultado;
  titulo: string;
  items: ResultadoItem[];
}

const SUGERENCIAS_RAPIDAS = [
  'Roberto',
  'Pedraza',
  'Remscheid',
  'Ascara',
  'Tiribelli',
  'Yapeyú',
] as const;

const LIMITE_POR_CATEGORIA = 8;

function normalizar(str: string): string {
  return str
    .replace(/ß/gi, 'ss')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function construirTextoBuscable(partes: Array<string | undefined>): string {
  const base = normalizar(partes.filter(Boolean).join(' '));
  const extras: string[] = [];
  if (base.includes('constantinopla') && !base.includes('estambul')) {
    extras.push('estambul');
  }
  if (base.includes('estambul') && !base.includes('constantinopla')) {
    extras.push('constantinopla');
  }
  return extras.length > 0 ? `${base} ${extras.join(' ')}` : base;
}

function calcularPuntuacion(
  tituloNormalizado: string,
  textoTotalNormalizado: string,
  tokens: string[]
): number {
  if (!tokens.every((t) => textoTotalNormalizado.includes(t))) return 0;
  const coincideTitulo = tokens.every((t) => tituloNormalizado.includes(t));
  if (coincideTitulo) {
    return tituloNormalizado.startsWith(tokens[0]) ? 3 : 2;
  }
  return 1;
}

function IconoCategoria({ categoria }: { categoria: CategoriaResultado }) {
  switch (categoria) {
    case 'personas':
      return <User className="w-4 h-4 text-[#0F5F63]" />;
    case 'travesias':
      return <Compass className="w-4 h-4 text-[#8A6724]" />;
    case 'contexto':
      return <Landmark className="w-4 h-4 text-[#0F5F63]" />;
    case 'zabbar':
      return <BookOpen className="w-4 h-4 text-[#0F5F63]" />;
    case 'color':
      return <Palette className="w-4 h-4 text-[#8A6724]" />;
    case 'vida':
      return <Sparkles className="w-4 h-4 text-[#0F5F63]" />;
    case 'audioteca':
      return <Headphones className="w-4 h-4 text-[#0F5F63]" />;
    case 'galeria':
      return <Images className="w-4 h-4 text-[#8C7355]" />;
  }
}

export function BuscadorGlobalModal({
  abierto,
  onClose,
  onNavigateSection,
  onSelectPersona,
  onOpenLightbox,
  onPlayAudio,
}: BuscadorGlobalModalProps) {
  const [consulta, setConsulta] = useState('');
  const [indiceActivo, setIndiceActivo] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const fotosColorLightbox: LightboxItem[] = useMemo(
    () =>
      FOTOS_COLOR.map((f) => ({
        src: f.src,
        titulo: f.titulo,
        pie: f.pie,
        anio: f.anio,
        lugar: f.lugar,
      })),
    []
  );

  const galeriaLightbox: LightboxItem[] = useMemo(
    () =>
      GALERIA.map((g) => ({
        src: g.src,
        titulo: g.titulo,
        pie: g.pie,
        anio: g.anio,
        lugar: g.lugar,
      })),
    []
  );

  const nombresRama = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const r of RAMAS) {
      mapa.set(r.id, r.nombre);
    }
    return mapa;
  }, []);

  // Auto-foco, limpieza al abrir y bloqueo de scroll
  useEffect(() => {
    if (!abierto) return;
    setConsulta('');
    setIndiceActivo(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = prevOverflow;
    };
  }, [abierto, onClose]);

  const { grupos, resultadosPlanos } = useMemo(() => {
    const tokens = normalizar(consulta)
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (tokens.length === 0) {
      return { grupos: [] as GrupoResultados[], resultadosPlanos: [] as ResultadoItem[] };
    }

    // 1. PERSONAS
    const personasHits: ResultadoItem[] = [];
    for (const p of PERSONAS) {
      const parentesco = obtenerParentescoLegible(p.generacion).parentesco;
      const tituloNorm = construirTextoBuscable([p.nombreCompleto, p.nombreCorto]);
      const textoNorm = construirTextoBuscable([
        p.nombreCompleto,
        p.nombreCorto,
        p.apellidoPrincipal,
        p.etiquetaGeneracion,
        parentesco,
        p.nacimientoLugar,
        p.fallecimientoLugar,
        p.oficio,
        p.barco,
        p.biografia,
        ...(p.lugaresClave ?? []),
        nombresRama.get(p.rama),
      ]);

      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        const fechas = [p.nacimientoFecha, p.fallecimientoFecha]
          .filter(Boolean)
          .join(' – ');
        const lugar = p.nacimientoLugar || p.lugaresClave?.[0] || '';
        const metaPartes = [lugar, fechas].filter(Boolean);

        personasHits.push({
          id: `persona-${p.id}`,
          categoria: 'personas',
          etiquetaCategoria: 'Persona',
          titulo: p.nombreCompleto,
          subtitulo: `${parentesco} · ${nombresRama.get(p.rama) ?? p.rama}`,
          meta: metaPartes.join(' · '),
          miniatura: p.foto,
          esRetratoVertical: p.esRetratoVertical,
          puntuacion: score,
          ejecutar: () => {
            onSelectPersona(p);
            onClose();
          },
        });
      }
    }
    personasHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 2. HITOS_TRAVESIA + BARCOS_MIGRATORIOS
    const travesiasHits: ResultadoItem[] = [];
    for (const h of HITOS_TRAVESIA) {
      const tituloNorm = construirTextoBuscable([h.titulo, h.lugar]);
      const textoNorm = construirTextoBuscable([
        h.titulo,
        h.lugar,
        h.pais,
        h.periodo,
        h.descripcion,
        h.casaSolar,
        h.barcoVinculado,
        ...h.personasVinculadas,
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        travesiasHits.push({
          id: `hito-${h.id}`,
          categoria: 'travesias',
          etiquetaCategoria: 'Hito',
          titulo: h.titulo,
          subtitulo: `${h.lugar}, ${h.pais}`,
          meta: h.periodo,
          miniatura: h.imagenes[0]?.src,
          puntuacion: score,
          ejecutar: () => {
            onNavigateSection('travesias');
            onClose();
          },
        });
      }
    }
    for (const b of BARCOS_MIGRATORIOS) {
      const tituloNorm = construirTextoBuscable([b.nombre, b.ruta]);
      const textoNorm = construirTextoBuscable([
        b.nombre,
        b.anio,
        b.ruta,
        b.descripcion,
        ...b.pasajeros,
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        travesiasHits.push({
          id: `barco-${b.id}`,
          categoria: 'travesias',
          etiquetaCategoria: 'Buque',
          titulo: b.nombre,
          subtitulo: b.ruta,
          meta: `${b.anio} · ${b.pasajeros.join(', ')}`,
          miniatura: b.imagen,
          puntuacion: score,
          ejecutar: () => {
            onNavigateSection('travesias');
            onClose();
          },
        });
      }
    }
    travesiasHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 3. INDICE_PROSOPOGRAFICO (Zabbar de Sefarad)
    const zabbarHits: ResultadoItem[] = [];
    for (const reg of INDICE_PROSOPOGRAFICO) {
      const tituloNorm = construirTextoBuscable([reg.nombre, ...reg.variantes]);
      const textoNorm = construirTextoBuscable([
        reg.nombre,
        reg.siglo,
        reg.periodoDoc,
        reg.lugar,
        reg.territorio,
        reg.oficio,
        reg.resumen,
        reg.fuente,
        ...reg.variantes,
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        zabbarHits.push({
          id: `zabbar-${reg.id}`,
          categoria: 'zabbar',
          etiquetaCategoria: reg.siglo,
          titulo: reg.nombre,
          subtitulo: `${reg.lugar} · ${reg.oficio}`,
          meta: reg.periodoDoc,
          puntuacion: score,
          ejecutar: () => {
            onNavigateSection('zabbar');
            onClose();
          },
        });
      }
    }
    zabbarHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 4. FOTOS_COLOR
    const colorHits: ResultadoItem[] = [];
    FOTOS_COLOR.forEach((f, idx) => {
      const tituloNorm = construirTextoBuscable([f.titulo]);
      const textoNorm = construirTextoBuscable([
        f.titulo,
        f.pie,
        f.anio,
        f.lugar,
        nombresRama.get(f.rama),
        ...(f.personasVinculadas?.map((pv) => pv.nombre) ?? []),
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        colorHits.push({
          id: `color-${f.id}`,
          categoria: 'color',
          etiquetaCategoria: 'Restauración color',
          titulo: f.titulo,
          subtitulo: `${f.lugar} · ${f.anio}`,
          miniatura: f.src,
          esRetratoVertical: f.esRetratoVertical,
          puntuacion: score,
          ejecutar: () => {
            onOpenLightbox(fotosColorLightbox, idx);
            onClose();
          },
        });
      }
    });
    colorHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 5. VIDEOS_COBRANDO_VIDA
    const vidaHits: ResultadoItem[] = [];
    for (const v of VIDEOS_COBRANDO_VIDA) {
      const tituloNorm = construirTextoBuscable([v.titulo, v.subtitulo]);
      const textoNorm = construirTextoBuscable([
        v.titulo,
        v.subtitulo,
        v.descripcion,
        v.epoca,
        v.lugar,
        nombresRama.get(v.rama),
        ...(v.personasVinculadas?.map((pv) => pv.nombre) ?? []),
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        vidaHits.push({
          id: `vida-${v.id}`,
          categoria: 'vida',
          etiquetaCategoria: 'Video animado',
          titulo: v.titulo,
          subtitulo: `${v.subtitulo} · ${v.lugar}`,
          meta: v.epoca,
          miniatura: v.poster,
          esRetratoVertical: v.orientacion === 'vertical',
          puntuacion: score,
          ejecutar: () => {
            onNavigateSection('vida');
            onClose();
          },
        });
      }
    }
    vidaHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 6. GALERIA
    const galeriaHits: ResultadoItem[] = [];
    GALERIA.forEach((g, idx) => {
      const tituloNorm = construirTextoBuscable([g.titulo]);
      const textoNorm = construirTextoBuscable([
        g.titulo,
        g.pie,
        g.anio,
        g.lugar,
        g.categoria,
        nombresRama.get(g.rama),
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        galeriaHits.push({
          id: `galeria-${g.id}`,
          categoria: 'galeria',
          etiquetaCategoria: 'Galería',
          titulo: g.titulo,
          subtitulo: [g.lugar, g.anio].filter(Boolean).join(' · ') || g.pie,
          miniatura: g.src,
          esRetratoVertical: g.esRetratoVertical,
          puntuacion: score,
          ejecutar: () => {
            onOpenLightbox(galeriaLightbox, idx);
            onClose();
          },
        });
      }
    });
    galeriaHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 7. CAPITULOS_CONTEXTO
    const contextoHits: ResultadoItem[] = [];
    for (const cap of CAPITULOS_CONTEXTO) {
      const tituloNorm = construirTextoBuscable([cap.titulo, cap.etiquetaRama]);
      const textoNorm = construirTextoBuscable([
        cap.titulo,
        cap.etiquetaRama,
        cap.periodo,
        ...cap.parrafosIniciales,
        ...(cap.parrafosCierre ?? []),
        ...cap.subbloques.flatMap((s) => [
          s.titulo,
          s.etiqueta,
          ...(s.parrafos ?? []),
          ...(s.puntos?.flatMap((pt) => [pt.titulo, pt.texto]) ?? []),
        ]),
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        contextoHits.push({
          id: `contexto-${cap.id}`,
          categoria: 'contexto',
          etiquetaCategoria: `Capítulo ${cap.numero}`,
          titulo: cap.titulo,
          subtitulo: cap.etiquetaRama,
          meta: cap.periodo,
          miniatura: cap.imagenes[0]?.src,
          esRetratoVertical: cap.imagenes[0]?.esRetratoVertical,
          puntuacion: score,
          ejecutar: () => {
            onNavigateSection('contexto');
            onClose();
            requestAnimationFrame(() => {
              document
                .getElementById(cap.id)
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          },
        });
      }
    }
    contextoHits.sort((a, b) => b.puntuacion - a.puntuacion);

    // 8. AUDIOS_FAMILIA
    const audiotecaHits: ResultadoItem[] = [];
    for (const ep of AUDIOS_FAMILIA) {
      const tituloNorm = construirTextoBuscable([ep.titulo, ep.subtitulo]);
      const textoNorm = construirTextoBuscable([
        ep.titulo,
        ep.subtitulo,
        ep.descripcion,
        ep.etiquetaRama,
        ep.periodo,
        'audio podcast audioteca escuchar relato',
      ]);
      const score = calcularPuntuacion(tituloNorm, textoNorm, tokens);
      if (score > 0) {
        audiotecaHits.push({
          id: `audio-${ep.id}`,
          categoria: 'audioteca',
          etiquetaCategoria: `Audio ${ep.duracion}`,
          titulo: ep.titulo,
          subtitulo: `${ep.etiquetaRama} · ${ep.subtitulo}`,
          meta: ep.duracion,
          miniatura: ep.portada,
          esRetratoVertical: ep.esRetratoVertical,
          puntuacion: score,
          ejecutar: () => {
            if (onPlayAudio) {
              onPlayAudio(ep);
            } else {
              onNavigateSection('audioteca');
            }
            onClose();
          },
        });
      }
    }
    audiotecaHits.sort((a, b) => b.puntuacion - a.puntuacion);

    const candidatosGrupos: GrupoResultados[] = [
      {
        categoria: 'personas',
        titulo: 'Personas del árbol genealógico',
        items: personasHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'travesias',
        titulo: 'Travesías, casas y buques migratorios',
        items: travesiasHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'contexto',
        titulo: 'Contexto histórico (procesos migratorios)',
        items: contextoHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'zabbar',
        titulo: 'Estudio Zabbar de Sefarad (ss. XII–XV)',
        items: zabbarHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'color',
        titulo: 'Álbum restaurado a color',
        items: colorHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'vida',
        titulo: 'Memoria viva (archivo animado)',
        items: vidaHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'audioteca',
        titulo: 'Audioteca familiar (relatos sonoros)',
        items: audiotecaHits.slice(0, LIMITE_POR_CATEGORIA),
      },
      {
        categoria: 'galeria',
        titulo: 'Galería documental',
        items: galeriaHits.slice(0, LIMITE_POR_CATEGORIA),
      },
    ];
    const gruposConstruidos = candidatosGrupos.filter((g) => g.items.length > 0);

    const planos = gruposConstruidos.flatMap((g) => g.items);

    return { grupos: gruposConstruidos, resultadosPlanos: planos };
  }, [
    consulta,
    fotosColorLightbox,
    galeriaLightbox,
    nombresRama,
    onClose,
    onNavigateSection,
    onOpenLightbox,
    onPlayAudio,
    onSelectPersona,
  ]);

  // Mantener índice activo dentro de rango cuando cambian resultados
  useEffect(() => {
    setIndiceActivo(0);
  }, [consulta]);

  // Asegurar que la opción activa por teclado sea visible
  useEffect(() => {
    const el = itemRefs.current[indiceActivo];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [indiceActivo]);

  const handleKeyDownModal = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (resultadosPlanos.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndiceActivo((prev) => (prev + 1) % resultadosPlanos.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndiceActivo(
        (prev) => (prev - 1 + resultadosPlanos.length) % resultadosPlanos.length
      );
    } else if (e.key === 'Enter') {
      const target = e.target as HTMLElement | null;
      const esInput = target === inputRef.current;
      const esOpcionLista = target?.getAttribute('role') === 'option';
      if (esInput || esOpcionLista) {
        e.preventDefault();
        const seleccionado = resultadosPlanos[indiceActivo];
        if (seleccionado) seleccionado.ejecutar();
      }
    }
  };

  if (!abierto || typeof document === 'undefined') return null;

  const hayConsulta = consulta.trim().length > 0;
  let contadorPlano = 0;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#151816]/75 backdrop-blur-xs p-3 sm:p-6 md:pt-14 editorial-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador global del archivo familiar"
      onClick={onClose}
      onKeyDown={handleKeyDownModal}
    >
      <div
        className="w-full max-w-3xl bg-[#FCFBF8] border border-[#D8CFC2] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra de búsqueda superior */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 bg-[#F7F4EE] border-b border-[#E4DDD1]">
          <Search className="w-5 h-5 text-[#0F5F63] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Buscar personas, lugares, barcos, oficios o documentos (ej. Böcker, Kruße, Pedraza, Estambul)…"
            aria-label="Buscar en todo el archivo genealógico"
            role="combobox"
            aria-expanded={true}
            aria-controls="buscador-global-resultados"
            aria-activedescendant={
              resultadosPlanos[indiceActivo]
                ? `buscador-item-${resultadosPlanos[indiceActivo].id}`
                : undefined
            }
            className="w-full bg-transparent text-base text-[#1F2421] placeholder:text-[#8C7355]/80 focus:outline-none"
          />
          {hayConsulta && (
            <button
              type="button"
              onClick={() => {
                setConsulta('');
                inputRef.current?.focus();
              }}
              className="px-2 py-1 rounded text-xs font-semibold text-[#8C7355] hover:text-[#1F2421] hover:bg-[#EFEAE0] transition-colors cursor-pointer shrink-0"
              aria-label="Limpiar búsqueda"
            >
              Limpiar
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#1F2421]/70 hover:text-[#1F2421] hover:bg-[#EFEAE0] transition-colors cursor-pointer shrink-0"
            aria-label="Cerrar buscador"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo scrollable */}
        <div
          id="buscador-global-resultados"
          role="listbox"
          aria-label="Resultados de búsqueda"
          className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5"
        >
          {!hayConsulta ? (
            <div className="space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7355] mb-2.5">
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia}
                      type="button"
                      onClick={() => {
                        setConsulta(sugerencia);
                        inputRef.current?.focus();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F4EE] border border-[#D8CFC2] text-sm font-medium text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] hover:bg-[#0F5F63]/5 transition-colors cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5 text-[#8A6724]" />
                      <span>{sugerencia}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-[#F7F4EE]/80 border border-[#E4DDD1] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1F2421]/80">
                <div className="flex items-start gap-2.5">
                  <User className="w-4 h-4 text-[#0F5F63] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1F2421]">
                      {PERSONAS.length} personas documentadas
                    </p>
                    <p className="text-[#8C7355]">
                      Búsqueda tolerante con acentos y grafías (Böcker / Kruße / Yapeyú).
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ship className="w-4 h-4 text-[#8A6724] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1F2421]">
                      Travesías, estudio Zabbar y galería
                    </p>
                    <p className="text-[#8C7355]">
                      Incluye equivalencia automática entre Estambul y Constantinopla.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : resultadosPlanos.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-serif text-xl text-[#1F2421]">
                Sin coincidencias para «{consulta.trim()}»
              </p>
              <p className="text-sm text-[#8C7355] max-w-md mx-auto">
                Prueba con un apellido (Zavaro, Böcker, Sarasa, Tiribelli, Sueiro),
                una ciudad (Pedraza, Remscheid, Ascara, Estambul) o el nombre de un barco.
              </p>
            </div>
          ) : (
            grupos.map((grupo) => (
              <div
                key={grupo.categoria}
                role="group"
                aria-labelledby={`buscador-grupo-${grupo.categoria}`}
                className="space-y-2"
              >
                <div className="flex items-center justify-between px-1">
                  <h3
                    id={`buscador-grupo-${grupo.categoria}`}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7355] font-semibold"
                  >
                    <IconoCategoria categoria={grupo.categoria} />
                    <span>{grupo.titulo}</span>
                  </h3>
                  <span className="font-mono text-[11px] text-[#8C7355]">
                    {grupo.items.length}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {grupo.items.map((item) => {
                    const flatIndex = contadorPlano;
                    contadorPlano += 1;
                    const esActivo = flatIndex === indiceActivo;

                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[flatIndex] = el;
                        }}
                        id={`buscador-item-${item.id}`}
                        type="button"
                        role="option"
                        aria-selected={esActivo}
                        onMouseEnter={() => setIndiceActivo(flatIndex)}
                        onClick={item.ejecutar}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center gap-3 cursor-pointer ${
                          esActivo
                            ? 'bg-[#0F5F63]/10 border-[#0F5F63] text-[#1F2421]'
                            : 'bg-[#FCFBF8] border-[#E4DDD1] hover:border-[#CFC5B5] text-[#1F2421]'
                        }`}
                      >
                        {item.miniatura ? (
                          <img
                            src={item.miniatura}
                            alt=""
                            aria-hidden="true"
                            className={`w-10 h-10 rounded-md object-cover shrink-0 border border-[#D8CFC2] bg-[#EFEAE0] ${
                              item.esRetratoVertical ? 'object-top' : 'object-center'
                            }`}
                          />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="w-10 h-10 rounded-md shrink-0 border border-[#D8CFC2] bg-[#F7F4EE] flex items-center justify-center"
                          >
                            <IconoCategoria categoria={item.categoria} />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif text-base font-semibold text-[#1F2421] truncate">
                              {item.titulo}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-1.5 py-0.5 rounded bg-[#EFEAE0] text-[#8A6724] shrink-0">
                              {item.etiquetaCategoria}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#1F2421]/75 truncate mt-0.5">
                            {item.subtitulo}
                            {item.meta ? ` · ${item.meta}` : ''}
                          </p>
                        </div>

                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            esActivo
                              ? 'text-[#0F5F63] translate-x-0.5'
                              : 'text-[#8C7355]/60'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pie con atajos de teclado */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#F7F4EE] border-t border-[#E4DDD1] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8C7355]">
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span>↑↓ Navegar</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3" /> Abrir
            </span>
            <span>Esc Cerrar</span>
          </div>
          {hayConsulta && (
            <span className="font-mono">
              {resultadosPlanos.length}{' '}
              {resultadosPlanos.length === 1 ? 'resultado' : 'resultados'}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
