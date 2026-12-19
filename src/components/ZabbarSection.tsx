import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ZoomIn,
  ChevronDown,
  ChevronUp,
  Type,
  Share2,
  Check,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  MapPin,
  Search,
  X,
  Feather,
  ArrowRight,
  ScrollText,
  Film,
  Compass,
  Headphones,
  Play,
  Pause,
} from 'lucide-react';
import { ARTICULO_ZABBAR, PERSONAS } from '../data/genealogia';
import type { Persona } from '../data/genealogia';
import { obtenerAudioDeRama } from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import { TextoEnlazado } from './TextoEnlazado';
import {
  INFOGRAFIA_LINEA_TIEMPO_ZAVARO,
  VIDEO_APELLIDO_ZAVARO,
} from '../data/notebooklmMedia';
import {
  SUMARIO_CAPITULOS,
  VARIANTES_ONOMASTICAS,
  HIPOTESIS_FILOLOGICAS,
  FIGURAS_CULTURALES_SEFARAD,
  LINAJE_CATALAN_ZABARRA,
  PROTAGONISTAS_PEDRAZA_CUELLAR,
  RABI_SIMANYA_SPOTLIGHT,
  ITINERARIO_DIASPORA,
  NODOS_CONTINUIDAD,
  INDICE_PROSOPOGRAFICO,
  BIBLIOGRAFIA_DESTACADA,
} from '../data/zabbarEstudio';
import type { LightboxItem } from './LightboxModal';

interface ZabbarSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onSelectPersona: (persona: Persona) => void;
  audioActivo?: EpisodioAudio | null;
  reproduciendoAudio?: boolean;
  onPlayAudio?: (audio: EpisodioAudio) => void;
}

const FIGURA_KENNICOTT: LightboxItem = {
  src: './images/historicas/biblia_kennicott_bodleian.jpg',
  titulo: 'Biblia de Kennicott (A Coruña, 1476)',
  pie: 'Folio iluminado del manuscrito hebreo copiado por Moses ben Jacob Ibn Zabara para Isaac ben Salomón de Braga e iluminado por Joseph ibn Hayyim (Bodleian Library, Oxford).',
  anio: '1476',
  lugar: 'A Coruña · Sefarad',
};

const FOTOS_PEDRAZA: LightboxItem[] = [
  {
    src: './images/historicas/juderia_medieval_pedraza.jpg',
    titulo: 'Judería medieval de Pedraza',
    pie: 'Calles de la antigua aljama hebrea en la colación de Santo Domingo (Calle de Mediavilla), donde residieron los Zavaro entre 1422 y 1492.',
    anio: 'Siglo XV · Archivo',
    lugar: 'Pedraza, Segovia',
  },
  {
    src: './images/historicas/pedraza_segovia_espana.jpg',
    titulo: 'Villa amurallada de Pedraza de la Sierra',
    pie: 'Panorámica histórica de la villa segoviana donde el escribano Juan Ferranz registró a Yaco, Orobella, Rabí Simanya, Çag, Levy, Abraham y don Yuto Savaron.',
    anio: 'Archivo histórico',
    lugar: 'Pedraza, Segovia',
  },
  {
    src: './images/historicas/ayuntamiento_pedraza_segovia.jpg',
    titulo: 'Plaza y Ayuntamiento de Pedraza',
    pie: 'Centro neurálgico del señorío de los Herrera y del mercado semanal de los martes al que acudía la comunidad de Villa y Tierra.',
    anio: 'Archivo histórico',
    lugar: 'Pedraza, Segovia',
  },
];

const FOTOS_CONSTANTINOPLA: LightboxItem[] = [
  {
    src: './images/familia/07_constantinopla_1905.png',
    titulo: 'Constantinopla, 1905',
    pie: 'Vista del Cuerno de Oro en 1905, ciudad de acogida de la congregación sefardí Gerüsh Sëphārad tras 1492 e infancia de Roberto Zavaro.',
    anio: '1905',
    lugar: 'Constantinopla (Estambul)',
  },
  {
    src: './images/historicas/view_of_constantinople_sebah_1905.png',
    titulo: 'Panorámica de Constantinopla por Jean Pascal Sébah (1905)',
    pie: 'Vista histórica de Gálata y el Cuerno de Oro; barrios próximos a Balat y Hasköy donde habitaron los Zavaro durante cuatro siglos.',
    anio: '1905',
    lugar: 'Constantinopla (Estambul)',
  },
  {
    src: './images/familia/10_lapida_sefardi_rama_zavaro.png',
    titulo: 'Lápida sefardí de la rama Zavaro',
    pie: 'Inscripción funeraria en hebreo (זאבארו / זברו · תנצב"ה) conservada en el archivo familiar como testimonio directo del linaje.',
    anio: 'Archivo sefardí',
    lugar: 'Estambul / Mar del Plata',
  },
];

function ManuscritoDesplegable({
  etiqueta,
  seccionesIds,
  textoGrande,
}: {
  etiqueta: string;
  seccionesIds: string[];
  textoGrande: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const secciones = ARTICULO_ZABBAR.secciones.filter((s) =>
    seccionesIds.includes(s.id)
  );

  return (
    <div className="rounded-lg border border-[#E2DACB] bg-[#FAF7F0] overflow-hidden">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-[#EFEAE0]/70 transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#0F5F63] font-semibold">
          <ScrollText className="w-4 h-4 shrink-0" />
          {etiqueta}
        </span>
        {abierto ? (
          <ChevronUp className="w-4 h-4 text-[#0F5F63]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#0F5F63]" />
        )}
      </button>
      {abierto && (
        <div className="px-5 py-5 border-t border-[#E2DACB] bg-[#FCFBF8] space-y-6">
          {secciones.map((sec) => (
            <div key={sec.id} className="space-y-3">
              <h4 className="font-serif text-xl text-[#0F5F63]">{sec.titulo}</h4>
              <div
                className={`space-y-3.5 text-[#1F2421]/90 ${
                  textoGrande
                    ? 'text-lg leading-[1.85]'
                    : 'text-[15.5px] leading-[1.78]'
                }`}
              >
                {sec.parrafos.map((p, i) => (
                  <p key={i}>
                    <TextoEnlazado texto={p} excluirSeccion="zabbar" />
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ZabbarSection({
  onOpenLightbox,
  onSelectPersona,
  audioActivo,
  reproduciendoAudio,
  onPlayAudio,
}: ZabbarSectionProps) {
  const audioSefarad = obtenerAudioDeRama('sefarad');
  const audioSefaradSonando =
    audioActivo?.id === audioSefarad.id && Boolean(reproduciendoAudio);
  const [textoGrande, setTextoGrande] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const [capituloActivo, setCapituloActivo] = useState<string>('cap-etimologia');

  // Prosopographic index filters
  const [busqueda, setBusqueda] = useState('');
  const [filtroSiglo, setFiltroSiglo] = useState<string>('todos');
  const [filtroTerritorio, setFiltroTerritorio] = useState<string>('todos');
  const [mostrarTodasReferencias, setMostrarTodasReferencias] = useState(false);

  const abrirPersonaPorId = (id: string) => {
    const p = PERSONAS.find((item) => item.id === id);
    if (p) onSelectPersona(p);
  };

  const compartirEstudio = async () => {
    const url = `${window.location.origin}${window.location.pathname}#zabbar`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.location.hash = 'zabbar';
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2200);
  };

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgreso(0);
      } else {
        setProgreso(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }

      for (let i = SUMARIO_CAPITULOS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SUMARIO_CAPITULOS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setCapituloActivo(SUMARIO_CAPITULOS[i].id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const registrosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return INDICE_PROSOPOGRAFICO.filter((r) => {
      if (filtroSiglo !== 'todos' && r.siglo !== filtroSiglo) return false;
      if (filtroTerritorio !== 'todos' && r.territorio !== filtroTerritorio)
        return false;
      if (!q) return true;
      const texto = [
        r.nombre,
        r.oficio,
        r.lugar,
        r.periodoDoc,
        r.resumen,
        r.fuente,
        ...r.variantes,
      ]
        .join(' ')
        .toLowerCase();
      return texto.includes(q);
    });
  }, [busqueda, filtroSiglo, filtroTerritorio]);

  const saltarseACapitulo = (id: string) => {
    setCapituloActivo(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cuerpoClase = textoGrande
    ? 'text-lg sm:text-[19px] leading-[1.82]'
    : 'text-base sm:text-[17px] leading-[1.78]';

  return (
    <div className="editorial-fade pb-16">
      {/* Reading progress bar */}
      <div className="fixed top-16 sm:top-18 left-0 right-0 h-1 bg-[#E4DDD1]/60 z-20 pointer-events-none">
        <div
          className="h-full bg-[#0F5F63] transition-[width] duration-150"
          style={{ width: `${progreso}%` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-12 space-y-10">
        {/* HERO MONOGRÁFICO EN 2 COLUMNAS */}
        <header className="border-b border-[#DFD7C8] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold">
              ESTUDIO HISTÓRICO-FILOLÓGICO · HISTORIA DEL APELLIDO
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F2421] leading-[1.12]">
              Zabbar de Sefarad.{' '}
              <span className="italic text-[#0F5F63] font-normal sm:font-medium block sm:inline">
                Historia de un apellido
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#1F2421]/85 leading-relaxed max-w-3xl">
              De la raíz andalusí <span className="font-semibold">żabbàr</span> y la Barcelona
              del siglo XII a los protocolos notariales de la aljama de Pedraza y Cuéllar
              (1422–1495), el Decreto de 1492, cuatro siglos en Constantinopla{' '}
              <span className="text-[#0F5F63] font-medium" dir="rtl">
                (זבארו)
              </span>{' '}
              y la continuidad familiar entre Argentina, Israel y España.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {ARTICULO_ZABBAR.palabrasClave.map((kw) => (
                <span
                  key={kw}
                  className="px-2.5 py-0.5 rounded-full bg-[#FCFBF8] border border-[#DFD7C8] font-mono text-[11px] text-[#8C7355]"
                >
                  #{kw}
                </span>
              ))}
              <div className="flex flex-wrap items-center gap-2 sm:ml-auto pt-2 sm:pt-0">
                {onPlayAudio && (
                  <button
                    type="button"
                    onClick={() => onPlayAudio(audioSefarad)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                      audioSefaradSonando
                        ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                        : 'bg-[#FCFBF8] text-[#0F5F63] border-[#0F5F63]/40 hover:bg-[#0F5F63] hover:text-[#F7F4EE]'
                    }`}
                    title={`${audioSefarad.titulo} (${audioSefarad.duracion})`}
                  >
                    {audioSefaradSonando ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>Pausar audio Sefarad</span>
                      </>
                    ) : (
                      <>
                        <Headphones className="w-3.5 h-3.5" />
                        <Play className="w-3 h-3 fill-current" />
                        <span>Audio rama Sefarad ({audioSefarad.duracion})</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setTextoGrande((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] cursor-pointer"
                >
                  <Type className="w-3.5 h-3.5 text-[#0F5F63]" />
                  {textoGrande ? 'Tamaño normal' : 'Letra más grande'}
                </button>
                <button
                  type="button"
                  onClick={compartirEstudio}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-xs font-semibold hover:bg-[#0A4346] transition-colors cursor-pointer"
                >
                  {copiado ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Compartir</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Authorship card */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-5 shadow-xs space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                AUTORÍA DE LA INVESTIGACIÓN
              </p>
              <button
                type="button"
                onClick={() => abrirPersonaPorId('rafael-zavaro-bocker')}
                className="font-serif text-2xl font-semibold text-[#0F5F63] hover:underline text-left flex items-center gap-2 cursor-pointer"
              >
                <span>Rafael Zavaro Böcker (42)</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <p className="text-sm text-[#1F2421]/80">
                Universitat Rovira i Virgili · Edición 1998–2025
              </p>
              <p className="text-xs text-[#8C7355] pt-2 border-t border-[#E4DDD1] leading-relaxed">
                Corpus basado en protocolos notariales de Pedraza, procesos inquisitoriales de
                Segovia, Registro del Sello (Simancas) y archivos sefardíes de Estambul.
              </p>
            </div>
          </div>
        </header>

        {/* SÍNTESIS AUDIOVISUAL Y LÍNEA DE TIEMPO DEL APELLIDO ZAVARO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Vídeo: El viaje de 500 años del apellido Zavaro */}
          <div className="lg:col-span-6 rounded-xl border border-[#D8CFC2] bg-[#1A1E1C] text-[#F7F4EE] overflow-hidden shadow-sm flex flex-col">
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B483] font-semibold">
                  <Film className="w-3.5 h-3.5" />
                  {VIDEO_APELLIDO_ZAVARO.subtitulo}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl text-[#F7F4EE] mt-0.5">
                  {VIDEO_APELLIDO_ZAVARO.titulo}
                </h2>
              </div>
            </div>
            <div className="bg-black flex-1 flex items-center justify-center">
              <video
                src={VIDEO_APELLIDO_ZAVARO.src}
                poster="./images/familia/07_constantinopla_1905.png"
                controls
                preload="none"
                playsInline
                className="w-full aspect-video object-contain bg-black"
              >
                Tu navegador no soporta la reproducción de vídeo HTML5.
              </video>
            </div>
            <div className="px-5 py-3.5 bg-[#232825] text-xs sm:text-sm text-[#F7F4EE]/80 leading-relaxed">
              {VIDEO_APELLIDO_ZAVARO.descripcion}
            </div>
          </div>

          {/* Infografía: Línea de tiempo Zavaro */}
          <div className="lg:col-span-6 rounded-xl border border-[#D8CFC2] bg-[#FCFBF8] overflow-hidden shadow-sm flex flex-col">
            <div className="px-5 py-3.5 border-b border-[#E4DDD1] bg-[#FAF7F0] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold">
                  <Compass className="w-3.5 h-3.5 text-[#0F5F63]" />
                  Infografía cronológica · Siglos X–XXI
                </p>
                <h2 className="font-serif text-xl sm:text-2xl text-[#1F2421] mt-0.5">
                  {INFOGRAFIA_LINEA_TIEMPO_ZAVARO.titulo}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox([INFOGRAFIA_LINEA_TIEMPO_ZAVARO], 0)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-xs font-semibold shrink-0 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                Ampliar
              </button>
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-center bg-[#F7F4EE]/60">
              <button
                type="button"
                onClick={() => onOpenLightbox([INFOGRAFIA_LINEA_TIEMPO_ZAVARO], 0)}
                className="group relative block w-full overflow-hidden rounded-lg border border-[#E4DDD1] cursor-pointer"
              >
                <img
                  src={INFOGRAFIA_LINEA_TIEMPO_ZAVARO.src}
                  alt={INFOGRAFIA_LINEA_TIEMPO_ZAVARO.titulo}
                  loading="lazy"
                  className="w-full aspect-video object-contain bg-[#F7F4EE] group-hover:scale-[1.01] transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium">
                  <ZoomIn className="w-3.5 h-3.5" /> Ver en alta resolución
                </span>
              </button>
            </div>
            <div className="px-5 py-3.5 border-t border-[#E4DDD1] text-xs sm:text-sm text-[#1F2421]/78 leading-relaxed">
              {INFOGRAFIA_LINEA_TIEMPO_ZAVARO.pie}
            </div>
          </div>
        </section>

        {/* CUERPO MONOGRÁFICO EN 12 COLUMNAS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT STICKY SIDEBAR (lg:col-span-3) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-5">
            <nav
              className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-4 space-y-2"
              aria-label="Sumario del estudio"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8A6724] font-semibold px-2 pb-1">
                SUMARIO DEL ESTUDIO
              </p>
              <ul className="space-y-1">
                {SUMARIO_CAPITULOS.map((cap) => {
                  const activo = capituloActivo === cap.id;
                  return (
                    <li key={cap.id}>
                      <button
                        type="button"
                        onClick={() => saltarseACapitulo(cap.id)}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-sm transition-colors flex items-center gap-2.5 cursor-pointer ${
                          activo
                            ? 'bg-[#0F5F63]/10 text-[#0F5F63] font-semibold'
                            : 'text-[#1F2421]/80 hover:bg-[#EFEAE0]/70 hover:text-[#0F5F63]'
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A6724] w-14 shrink-0">
                          {cap.codigo}
                        </span>
                        <span className="truncate">{cap.titulo}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Linked Medieval Node Card */}
            <div className="rounded-xl border border-[#0F5F63]/30 bg-[#0F5F63]/[0.04] p-4 space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5F63] font-semibold">
                NODO MEDIEVAL VINCULADO
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#1F2421]">
                Estirpe Zavaro (13)
              </h3>
              <p className="text-xs text-[#1F2421]/80 leading-relaxed">
                Raíz documentada en Pedraza (1422–1492) cuyo exilio vía Portugal enlaza
                históricamente con <strong>Nisim Zavaro (20)</strong> en Constantinopla.
              </p>
              <button
                type="button"
                onClick={() => abrirPersonaPorId('estirpe-zavaro-sefarad')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5F63] hover:text-[#0A4346] pt-1 cursor-pointer"
              >
                Abrir ficha del nodo 13 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>

          {/* MAIN ESSAY & INTERACTIVE COLUMN (lg:col-span-9) */}
          <main className="lg:col-span-9 space-y-14 min-w-0">
            {/* Mobile quick chapter pills */}
            <nav className="lg:hidden flex gap-2 overflow-x-auto pb-2">
              {SUMARIO_CAPITULOS.map((cap) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => saltarseACapitulo(cap.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                    capituloActivo === cap.id
                      ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                      : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#DFD7C8]'
                  }`}
                >
                  {cap.titulo}
                </button>
              ))}
            </nav>

            {/* ======================== */}
            {/* CAPÍTULO I · ETIMOLOGÍA */}
            {/* ======================== */}
            <section id="cap-etimologia" className="scroll-mt-24 space-y-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F5F63] font-semibold">
                  CAPÍTULO I · FILOLOGÍA Y ONOMÁSTICA
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1">
                  Origen etimológico: Zabbar{' '}
                  <span className="text-[#0F5F63] italic" dir="rtl">
                    (زبّار)
                  </span>
                </h2>
              </div>

              <div className={`space-y-4 text-[#1F2421]/90 ${cuerpoClase}`}>
                <p>
                  Zavaro no es una transliteración directa del hebreo bíblico, sino un
                  apellido hereditario adoptado en Sefarad con el alfabeto castellano entre
                  los siglos X y XII. El estudio plantea como hipótesis que proviene del
                  término árabe andalusí y judeoárabe{' '}
                  <strong className="text-[#0F5F63]">żabbàr / zabbār</strong> (زبّار), que
                  designa el oficio de <strong>podador de viñas y vinatero</strong>, ligado a
                  la viticultura comunitaria y a la elaboración de vino <em>kosher</em> para
                  Shabat y Pésaj.
                </p>
                <p>
                  Al avanzar la Reconquista y multiplicarse las restricciones cristianas
                  sobre la propiedad agraria judía, muchas familias debieron cambiar de
                  ocupación, pero conservaron ese nombre profesional como seña de identidad,
                  transmitido oralmente bajo la misma raíz hebrea{' '}
                  <span className="font-semibold text-[#0F5F63]">זבר (Z-B-R)</span>.
                </p>
              </div>

              {/* Documented Onomastic Family Grid */}
              <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-5 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                  FAMILIA ONOMÁSTICA DOCUMENTADA (RAÍZ זבר)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {VARIANTES_ONOMASTICAS.map((v) => (
                    <div
                      key={v}
                      className="rounded-lg border border-[#E2DACB] bg-[#FAF7F0] px-3 py-2 text-center font-serif text-base font-medium text-[#1F2421]"
                    >
                      {v}
                    </div>
                  ))}
                </div>
              </div>

              {/* Philological Hypothesis Comparison */}
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-[#1F2421]">
                  Contraste filológico de hipótesis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {HIPOTESIS_FILOLOGICAS.map((hip) => (
                    <div
                      key={hip.id}
                      className={`rounded-xl p-5 border flex flex-col justify-between gap-3 ${
                        hip.validada
                          ? 'border-[#0F5F63]/45 bg-[#0F5F63]/[0.04]'
                          : 'border-[#DFD7C8] bg-[#FCFBF8]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] font-semibold ${
                            hip.validada ? 'text-[#0F5F63]' : 'text-[#8C7355]'
                          }`}
                        >
                          {hip.validada ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {hip.etiquetaEstado}
                        </span>
                        <h4 className="font-serif text-xl font-semibold text-[#1F2421]">
                          {hip.termino}
                        </h4>
                        <p className="text-xs font-semibold text-[#8A6724]">{hip.lengua}</p>
                        <p className="text-sm font-medium text-[#1F2421]/90">
                          {hip.acepcion}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-[#1F2421]/75 leading-relaxed pt-2 border-t border-[#E4DDD1]">
                        {hip.explicacion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Two Highlighted Medieval Cultural Figures */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FIGURAS_CULTURALES_SEFARAD.map((fig) => (
                  <div
                    key={fig.id}
                    className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-5 space-y-2"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                      {fig.ubicacionFecha}
                    </p>
                    <h4 className="font-serif text-2xl font-semibold text-[#1F2421]">
                      {fig.nombre}
                    </h4>
                    <p className="text-sm font-semibold text-[#0F5F63] italic">{fig.obra}</p>
                    <p className="text-sm text-[#1F2421]/80 leading-relaxed pt-1">
                      {fig.descripcion}
                    </p>
                  </div>
                ))}
              </div>

              {/* Primary Manuscript Figure Card: Biblia de Kennicott */}
              <figure className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => onOpenLightbox([FIGURA_KENNICOTT], 0)}
                  className="group relative w-full block bg-[#1B1F1D] cursor-pointer overflow-hidden"
                >
                  <img
                    src={FIGURA_KENNICOTT.src}
                    alt={FIGURA_KENNICOTT.titulo}
                    loading="lazy"
                    className="w-full max-h-[420px] object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1F2421]/85 text-[#F7F4EE] text-xs font-medium group-hover:bg-[#0F5F63] transition-colors">
                    <ZoomIn className="w-3.5 h-3.5" /> Ampliar manuscrito
                  </span>
                </button>
                <figcaption className="p-5 space-y-1.5 border-t border-[#E4DDD1]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-xl font-semibold text-[#1F2421]">
                      {FIGURA_KENNICOTT.titulo}
                    </h4>
                    <span className="font-mono text-[11px] text-[#8A6724]">
                      BODLEIAN LIBRARY · ARCHIVO LOCAL VERIFICADO
                    </span>
                  </div>
                  <p className="text-sm text-[#1F2421]/80 leading-relaxed">
                    {FIGURA_KENNICOTT.pie}
                  </p>
                </figcaption>
              </figure>

              <ManuscritoDesplegable
                etiqueta="Leer texto íntegro del manuscrito · Secciones 1 (Introducción) y 3 (Zabbar de Sefarad)"
                seccionesIds={['introduccion', 'zabbar-de-sefarad']}
                textoGrande={textoGrande}
              />
            </section>

            {/* ======================== */}
            {/* CAPÍTULO II · CATALUÑA   */}
            {/* ======================== */}
            <section
              id="cap-cataluna"
              className="scroll-mt-24 space-y-6 pt-6 border-t border-[#DFD7C8]"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F5F63] font-semibold">
                  CAPÍTULO II · CORONA DE ARAGÓN
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1">
                  Los Zabarra en Cataluña (siglos XIII–XV)
                </h2>
              </div>

              <div className={`space-y-4 text-[#1F2421]/90 ${cuerpoClase}`}>
                <p>
                  Antes de los protocolos castellanos de Pedraza, el linaje aparece
                  ampliamente documentado en Cataluña: cuatro hermanos Zabarra en{' '}
                  <strong>Manresa</strong> (Anoch, Jucef, Astruch y Vidal), propiedades
                  vínicas en <strong>Cardona</strong> (1310), la secretaría de la aljama de{' '}
                  <strong>Besalú</strong> (Benevist Zabar/a), <strong>Ripoll</strong>,{' '}
                  <strong>Tortosa</strong> (Jaffia Avinzabarra, 1258) y el <em>call</em>{' '}
                  judío de <strong>Girona</strong>.
                </p>
              </div>

              {/* 3-Column Chronological Lineage Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {LINAJE_CATALAN_ZABARRA.map((eslabon, idx) => (
                  <div
                    key={eslabon.id}
                    className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-5 space-y-2 relative"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                      ESLABÓN 0{idx + 1} · {eslabon.fechas}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#0F5F63]">
                      {eslabon.nombre}
                    </h3>
                    <p className="text-sm text-[#1F2421]/80 leading-relaxed">
                      {eslabon.descripcion}
                    </p>
                  </div>
                ))}
              </div>

              <ManuscritoDesplegable
                etiqueta="Leer texto íntegro del manuscrito · Sección 2 (Los Zabarra gerundenses)"
                seccionesIds={['zabarra-gerundenses']}
                textoGrande={textoGrande}
              />
            </section>

            {/* ============================== */}
            {/* CAPÍTULO III · PEDRAZA/CUÉLLAR */}
            {/* ============================== */}
            <section
              id="cap-pedraza"
              className="scroll-mt-24 space-y-7 pt-6 border-t border-[#DFD7C8]"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F5F63] font-semibold">
                  CAPÍTULO III · REINO DE CASTILLA (SEGOVIA)
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1">
                  Los Zavaro de Pedraza y Cuéllar (siglos XIV–XV)
                </h2>
              </div>

              <div className={`space-y-4 text-[#1F2421]/90 ${cuerpoClase}`}>
                <p>
                  La referencia más antigua a judíos en Pedraza figura en el cuaderno
                  ordenancero de <strong>1344</strong> sobre la protección de las viñas.
                  Aunque la ley les prohibía poseer viñedos («los judíos no an viñas»), las
                  viviendas disponían de <em>lagares</em> domésticos para elaborar su propio
                  vino <em>kosher</em>. Un siglo más tarde, los legajos del escribano{' '}
                  <strong>Juan Ferranz (1422–1431)</strong> revelan a una nutrida familia
                  Zavaro —escrita también <em>Savarro, Zavarro o Zavaron</em> según la
                  fonética percibida— integrada en la vida comercial, artesanal y religiosa de
                  la villa.
                </p>
              </div>

              {/* Verified Historical Place Card: Pedraza */}
              <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] overflow-hidden shadow-xs">
                <div className="px-5 py-4 bg-[#FAF7F0] border-b border-[#E4DDD1] flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5F63] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    LUGAR HISTÓRICO VERIFICADO
                  </span>
                  <span className="font-mono text-[11px] text-[#8A6724]">
                    41°07′N · 3°48′O
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2421]">
                      Judería de Pedraza (Calle de Mediavilla)
                    </h3>
                    <p className="text-sm text-[#8C7355] mt-1 flex items-start gap-1.5">
                      <MapPin className="w-4 h-4 text-[#0F5F63] mt-0.5 shrink-0" />
                      <span>
                        Colación de Santo Domingo · Calle de Mediavilla (actual Calle del
                        Matadero) · Pedraza, Segovia, Castilla y León (Sefarad), España
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {FOTOS_PEDRAZA.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => onOpenLightbox(FOTOS_PEDRAZA, idx)}
                        className="group text-left rounded-lg overflow-hidden border border-[#DFD7C8] bg-[#FAF7F0] hover:border-[#0F5F63] transition-colors cursor-pointer flex flex-col"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden relative bg-[#EFEAE0]">
                          <img
                            src={img.src}
                            alt={img.titulo}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                          <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE]">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div className="p-3">
                          <p className="font-serif text-sm font-semibold text-[#1F2421] group-hover:text-[#0F5F63]">
                            {img.titulo}
                          </p>
                          <p className="text-xs text-[#1F2421]/75 mt-1 line-clamp-2">
                            {img.pie}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4DDD1]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                      VÍNCULO GENEALÓGICO
                    </span>
                    <button
                      type="button"
                      onClick={() => abrirPersonaPorId('estirpe-zavaro-sefarad')}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] transition-colors text-sm font-semibold cursor-pointer"
                    >
                      <span className="font-mono text-xs">(13)</span>
                      <span>Estirpe medieval Zavaro (Sefarad)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Protagonists Grid (2x2) + Spotlight */}
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-[#1F2421]">
                  Protagonistas documentados en Pedraza y Cuéllar (1422–1495)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PROTAGONISTAS_PEDRAZA_CUELLAR.map((prota) => (
                    <div
                      key={prota.id}
                      className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-5 space-y-2"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                        {prota.ubicacionFecha}
                      </p>
                      <h4 className="font-serif text-xl font-semibold text-[#1F2421]">
                        {prota.nombre}
                      </h4>
                      <p className="text-xs font-semibold text-[#0F5F63]">{prota.rol}</p>
                      <p className="text-sm text-[#1F2421]/80 leading-relaxed pt-1">
                        {prota.descripcion}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Spotlight Card: Rabí Simanya */}
                <div className="rounded-xl border-2 border-[#0F5F63]/35 bg-[#0F5F63]/[0.04] p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5F63] font-semibold">
                      {RABI_SIMANYA_SPOTLIGHT.eyebrow}
                    </span>
                    <span className="font-mono text-[11px] text-[#8A6724] font-medium">
                      {RABI_SIMANYA_SPOTLIGHT.etiquetas}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2421]">
                    {RABI_SIMANYA_SPOTLIGHT.titulo}
                  </h4>
                  <p className="text-base text-[#1F2421]/85 leading-relaxed">
                    {RABI_SIMANYA_SPOTLIGHT.descripcion}
                  </p>
                </div>
              </div>

              <ManuscritoDesplegable
                etiqueta="Leer texto íntegro del manuscrito · Secciones 4 (Zavaro de Pedraza) y 5 (Rabí Simanya)"
                seccionesIds={['zavaro-de-pedraza', 'rabi-simanya']}
                textoGrande={textoGrande}
              />
            </section>

            {/* ============================ */}
            {/* CAPÍTULO IV · EXILIO DE 1492 */}
            {/* ============================ */}
            <section
              id="cap-exilio"
              className="scroll-mt-24 space-y-7 pt-6 border-t border-[#DFD7C8]"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F5F63] font-semibold">
                  CAPÍTULO IV · DIÁSPORA Y CONTINUIDAD FAMILIAR
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1">
                  El Decreto de 1492 y los caminos hacia Constantinopla
                </h2>
              </div>

              {/* 4-Step Diaspora Route Card */}
              <div className="rounded-xl border border-[#DFD7C8] bg-[#FAF7F0] p-5 space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                  ITINERARIO DOCUMENTADO DE LA DIÁSPORA (1492 – SIGLO XX)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {ITINERARIO_DIASPORA.map((etapa) => (
                    <div
                      key={etapa.paso}
                      className="rounded-lg border border-[#E2DACB] bg-[#FCFBF8] p-4 space-y-1.5"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5F63] font-semibold block">
                        {etapa.paso} · {etapa.etiqueta}
                      </span>
                      <h4 className="font-serif text-lg font-semibold text-[#1F2421]">
                        {etapa.titulo}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#1F2421]/80 leading-relaxed">
                        {etapa.descripcion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Historical Place Card #2: Constantinopla */}
              <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] overflow-hidden shadow-xs">
                <div className="px-5 py-4 bg-[#FAF7F0] border-b border-[#E4DDD1] flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5F63] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    LUGAR HISTÓRICO VERIFICADO · IMPERIO OTOMANO
                  </span>
                  <span className="font-mono text-[11px] text-[#8A6724]">
                    41°01′N · 28°58′E
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2421]">
                      Constantinopla (Estambul, 1905) y cementerios de Hasköy y Ortaköy
                    </h3>
                    <p className="text-sm text-[#8C7355] mt-1 flex items-start gap-1.5">
                      <MapPin className="w-4 h-4 text-[#0F5F63] mt-0.5 shrink-0" />
                      <span>
                        Congregación Gerüsh Sëphārad · Barrios de Balat, Hasköy, Gálata y
                        Ortaköy (Estambul, Turquía)
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {FOTOS_CONSTANTINOPLA.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => onOpenLightbox(FOTOS_CONSTANTINOPLA, idx)}
                        className="group text-left rounded-lg overflow-hidden border border-[#DFD7C8] bg-[#FAF7F0] hover:border-[#0F5F63] transition-colors cursor-pointer flex flex-col"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden relative bg-[#EFEAE0]">
                          <img
                            src={img.src}
                            alt={img.titulo}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                          <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE]">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div className="p-3">
                          <p className="font-serif text-sm font-semibold text-[#1F2421] group-hover:text-[#0F5F63]">
                            {img.titulo}
                          </p>
                          <p className="text-xs text-[#1F2421]/75 mt-1 line-clamp-2">
                            {img.pie}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E4DDD1]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold mr-2">
                      VÍNCULOS EN EL ÁRBOL:
                    </span>
                    {[
                      { id: 'nisim-zavaro', label: '(20) Nisim Zavaro' },
                      { id: 'avraham-zavaro', label: '(27) Avraham Zavaro' },
                      { id: 'sinyoru-nahamias', label: '(28) Sinyoru Nahamias' },
                      { id: 'roberto-zavaro', label: '(34) Roberto Zavaro' },
                    ].map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => abrirPersonaPorId(link.id)}
                        className="px-3 py-1 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] transition-colors text-xs font-semibold cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Genealogical Continuity Grid (6 interactive node cards) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A6724] font-semibold">
                      CONTINUIDAD EN EL ÁRBOL GENEALÓGICO (1998–2027)
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#1F2421] mt-0.5">
                      De la Sefarad medieval a la familia contemporánea
                    </h3>
                  </div>
                  <span className="text-xs text-[#8C7355]">
                    Pulsa en cualquier nodo para abrir su ficha completa
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {NODOS_CONTINUIDAD.map((nodo) => (
                    <button
                      key={nodo.personaId}
                      type="button"
                      onClick={() => abrirPersonaPorId(nodo.personaId)}
                      className="group text-left rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] hover:border-[#0F5F63] hover:shadow-sm p-4 transition-all cursor-pointer flex flex-col justify-between gap-1.5"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#0F5F63] font-semibold">
                        <span>Nodo {nodo.numero}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="font-serif text-lg font-semibold text-[#1F2421] group-hover:text-[#0F5F63]">
                        {nodo.nombre}
                      </h4>
                      <p className="text-xs text-[#8C7355]">{nodo.subtitulo}</p>
                    </button>
                  ))}
                </div>
              </div>

              <ManuscritoDesplegable
                etiqueta="Leer texto íntegro del manuscrito · Sección 6 (Conclusión: la expulsión a Portugal)"
                seccionesIds={['conclusion-expulsion-portugal']}
                textoGrande={textoGrande}
              />
            </section>

            {/* ======================== */}
            {/* EPÍLOGO POÉTICO · 1992   */}
            {/* ======================== */}
            <section
              id="epilogo-poema"
              className="scroll-mt-24 pt-6 border-t border-[#DFD7C8]"
            >
              <div className="rounded-2xl border border-[#DFD7C8] bg-[#FAF7F0] p-5 sm:p-10">
                <div className="max-w-2xl mx-auto rounded-xl border border-[#E2DACB] bg-[#FCFBF8] p-6 sm:p-9 shadow-xs space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F5F63] font-semibold">
                      <Feather className="w-3.5 h-3.5" />
                      EPÍLOGO POÉTICO · 1992
                    </span>
                    <span className="font-mono text-[11px] text-[#8A6724]">
                      Quinto centenario de 1492
                    </span>
                  </div>

                  <h2 className="font-serif italic text-3xl sm:text-4xl text-[#0F5F63]">
                    «Bella eres Granada»
                  </h2>

                  <div className="space-y-1.5 font-display italic text-xl sm:text-[22px] text-[#1F2421]/90 leading-relaxed pl-4 border-l-2 border-[#8C7355]/45">
                    {ARTICULO_ZABBAR.poema.versos.map((verso, i) => (
                      <p key={i}>{verso}</p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E4DDD1] flex flex-wrap items-center justify-between gap-2 text-sm">
                    <button
                      type="button"
                      onClick={() => abrirPersonaPorId('carlos-david-zavaro')}
                      className="font-semibold text-[#0F5F63] hover:underline cursor-pointer"
                    >
                      Carlos David Zavaro (38)
                    </button>
                    <span className="text-xs text-[#8C7355]">
                      Granada / Mar del Plata, 1992 · Texto completo del poema
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ================================== */}
            {/* ÍNDICE PROSOPOGRÁFICO INTERACTIVO  */}
            {/* ================================== */}
            <section
              id="indice-prosopografico"
              className="scroll-mt-24 space-y-6 pt-6 border-t border-[#DFD7C8]"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F5F63] font-semibold">
                  ÍNDICE PROSOPOGRÁFICO · SIGLOS XII–XV
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-1">
                  Personajes históricos medievales documentados
                </h2>
                <p className="text-base text-[#1F2421]/80 mt-1.5">
                  Busca por nombre, variante gráfica (Zabara, Zabarra, Zavaro, Savaron),
                  localidad u oficio.
                </p>
              </div>

              {/* Filter Toolbar */}
              <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <Search className="w-4 h-4 text-[#8C7355] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Buscar personaje, oficio o lugar (ej. Rabí Simanya, Girona, 1476)…"
                    className="w-full pl-9 pr-8 py-2.5 rounded-md bg-[#FAF7F0] border border-[#D8CFC2] text-sm text-[#1F2421] placeholder:text-[#1F2421]/50 focus:outline-none focus:border-[#0F5F63]"
                  />
                  {busqueda && (
                    <button
                      type="button"
                      onClick={() => setBusqueda('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1F2421]/60 hover:text-[#1F2421] cursor-pointer"
                      aria-label="Limpiar búsqueda"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="md:col-span-3">
                  <select
                    value={filtroSiglo}
                    onChange={(e) => setFiltroSiglo(e.target.value)}
                    aria-label="Filtrar por siglo"
                    className="w-full px-3 py-2.5 rounded-md bg-[#FAF7F0] border border-[#D8CFC2] text-sm text-[#1F2421] focus:outline-none focus:border-[#0F5F63]"
                  >
                    <option value="todos">Todos los siglos</option>
                    <option value="Siglo XII">Siglo XII</option>
                    <option value="Siglo XIII">Siglo XIII</option>
                    <option value="Siglo XIV">Siglo XIV</option>
                    <option value="Siglo XV">Siglo XV</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <select
                    value={filtroTerritorio}
                    onChange={(e) => setFiltroTerritorio(e.target.value)}
                    aria-label="Filtrar por territorio"
                    className="w-full px-3 py-2.5 rounded-md bg-[#FAF7F0] border border-[#D8CFC2] text-sm text-[#1F2421] focus:outline-none focus:border-[#0F5F63]"
                  >
                    <option value="todos">Todos los territorios</option>
                    <option value="Cataluña y Al-Ándalus">Cataluña y Al-Ándalus</option>
                    <option value="Pedraza y Cuéllar">Pedraza y Cuéllar</option>
                    <option value="Galicia y Aragón">Galicia y Aragón</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#8C7355]">
                <span>
                  Mostrando {registrosFiltrados.length} de {INDICE_PROSOPOGRAFICO.length}{' '}
                  registros históricos
                </span>
                {(busqueda || filtroSiglo !== 'todos' || filtroTerritorio !== 'todos') && (
                  <button
                    type="button"
                    onClick={() => {
                      setBusqueda('');
                      setFiltroSiglo('todos');
                      setFiltroTerritorio('todos');
                    }}
                    className="text-[#0F5F63] hover:underline font-semibold cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                )}
              </div>

              {registrosFiltrados.length === 0 ? (
                <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-8 text-center">
                  <p className="font-serif text-xl text-[#1F2421]">
                    Ningún registro coincide con tu búsqueda
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBusqueda('');
                      setFiltroSiglo('todos');
                      setFiltroTerritorio('todos');
                    }}
                    className="mt-3 px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-xs font-semibold cursor-pointer"
                  >
                    Mostrar los 12 registros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {registrosFiltrados.map((reg) => (
                    <article
                      key={reg.id}
                      className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] p-5 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                          <span className="text-[#0F5F63] font-semibold">
                            {reg.siglo.toUpperCase()} · {reg.periodoDoc.toUpperCase()}
                          </span>
                          <span className="text-[#8C7355] inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {reg.lugar}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-semibold text-[#1F2421] leading-snug">
                          {reg.nombre}
                        </h3>

                        <p className="text-sm font-semibold text-[#8A6724]">{reg.oficio}</p>

                        <p className="font-mono text-[11px] text-[#0F5F63]/90">
                          Variantes: {reg.variantes.join(' · ')}
                        </p>

                        <p className="text-sm text-[#1F2421]/85 leading-relaxed pt-1">
                          {reg.resumen}
                        </p>
                      </div>

                      <p className="pt-2.5 border-t border-[#E4DDD1] font-mono text-[11px] text-[#8C7355]">
                        Fuente: {reg.fuente}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* ======================== */}
            {/* BIBLIOGRAFÍA ACADÉMICA   */}
            {/* ======================== */}
            <section
              id="bibliografia-academica"
              className="scroll-mt-24 space-y-6 pt-6 border-t border-[#DFD7C8]"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#0F5F63] font-semibold">
                  APARATO CRÍTICO Y FUENTES
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#1F2421] mt-1 flex items-center gap-2.5">
                  <BookOpen className="w-6 h-6 text-[#0F5F63]" />
                  <span>Bibliografía académica</span>
                </h2>
              </div>

              <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] divide-y divide-[#E4DDD1]">
                {BIBLIOGRAFIA_DESTACADA.map((bib) => (
                  <div
                    key={bib.numero}
                    className="p-4 sm:p-5 flex items-start gap-4"
                  >
                    <span className="font-mono text-sm font-semibold text-[#8A6724] shrink-0 pt-0.5">
                      {bib.numero}
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#1F2421]">
                        {bib.autorAnio} —{' '}
                        <span className="font-serif italic font-normal text-[#0F5F63]">
                          {bib.titulo}
                        </span>
                      </p>
                      <p className="text-xs sm:text-sm text-[#1F2421]/75 leading-relaxed">
                        {bib.nota}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Complete 47 manuscript references */}
              <div className="rounded-xl border border-[#DFD7C8] bg-[#FCFBF8] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMostrarTodasReferencias((v) => !v)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left bg-[#FAF7F0] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                >
                  <div>
                    <h3 className="font-serif text-xl text-[#1F2421]">
                      Corpus bibliográfico completo del manuscrito
                    </h3>
                    <p className="text-xs text-[#8C7355] mt-0.5">
                      Consultar las {ARTICULO_ZABBAR.bibliografia.length} referencias
                      citadas en el artículo original
                    </p>
                  </div>
                  {mostrarTodasReferencias ? (
                    <ChevronUp className="w-5 h-5 text-[#0F5F63]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#0F5F63]" />
                  )}
                </button>
                {mostrarTodasReferencias && (
                  <ul className="p-5 space-y-2.5 text-sm text-[#1F2421]/85 leading-relaxed border-t border-[#E4DDD1]">
                    {ARTICULO_ZABBAR.bibliografia.map((ref, idx) => (
                      <li key={idx} className="pl-4 -indent-4">
                        {ref}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
