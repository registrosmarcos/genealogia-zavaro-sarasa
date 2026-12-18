import {
  ArrowRight,
  GitBranch,
  Compass,
  Landmark,
  BookOpen,
  Images,
  Sparkles,
  ZoomIn,
  Palette,
  Play,
  Pause,
  Headphones,
  Volume2,
} from 'lucide-react';
import {
  METADATOS_PROYECTO,
  RAMAS,
  PERSONAS,
  GALERIA,
  FOTOS_COLOR,
  VIDEOS_COBRANDO_VIDA,
} from '../data/genealogia';
import type { Persona, RamaId } from '../data/genealogia';
import {
  AUDIOS_FAMILIA,
  AUDIO_INTRODUCCION,
  obtenerAudioDeRama,
} from '../data/audioteca';
import type { EpisodioAudio } from '../data/audioteca';
import { HILOS_MEMORIA, TEXTOS_SECCIONES } from '../data/relatosArticulados';
import type { DestinoSeccion } from '../data/relatosArticulados';
import { HilosMemoriaBlock } from './HilosMemoriaBlock';
import { ComicViewerBlock } from './ComicViewerBlock';
import { TextoEnlazado } from './TextoEnlazado';
import type { LightboxItem } from './LightboxModal';

interface PortadaSectionProps {
  onNavigateSection: (section: DestinoSeccion, ramaFiltro?: RamaId) => void;
  onSelectRama: (rama: RamaId) => void;
  onSelectPersona: (persona: Persona) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  audioActivo: EpisodioAudio | null;
  reproduciendoAudio: boolean;
  onPlayAudio: (audio: EpisodioAudio) => void;
}

export function PortadaSection({
  onNavigateSection,
  onSelectRama,
  onSelectPersona,
  onOpenLightbox,
  audioActivo,
  reproduciendoAudio,
  onPlayAudio,
}: PortadaSectionProps) {
  const introSonando =
    audioActivo?.id === AUDIO_INTRODUCCION.id && reproduciendoAudio;
  const destacadas = GALERIA.filter((g) => g.destacada);
  const destacadasLightbox: LightboxItem[] = destacadas.map((d) => ({
    src: d.src,
    titulo: d.titulo,
    pie: d.pie,
    anio: d.anio,
    lugar: d.lugar,
  }));

  const muestraColor = [
    FOTOS_COLOR[0],
    FOTOS_COLOR[1],
    FOTOS_COLOR[2],
    FOTOS_COLOR[6],
  ].filter(Boolean);
  const muestraColorLightbox: LightboxItem[] = muestraColor.map((c) => ({
    src: c.src,
    titulo: c.titulo,
    pie: c.pie,
    anio: c.anio,
    lugar: c.lugar,
  }));

  return (
    <div className="space-y-16 pb-16 editorial-fade">
      {/* HERO EDITORIAL 400 AÑOS (1627-2027) */}
      <section className="relative border-b border-[#D8CFC2] bg-gradient-to-b from-[#F2EDE3] via-[#F7F4EE] to-[#F7F4EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
            {/* Editorial Copy */}
            <div className="text-center lg:text-left">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8C7355] font-semibold">
                <span>{TEXTOS_SECCIONES.portada.eyebrow}</span>
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1F2421] mt-3.5 tracking-tight leading-[1.1]">
                {TEXTOS_SECCIONES.portada.titulo}
              </h1>
              <blockquote className="font-display italic text-2xl sm:text-3xl text-[#0F5F63] mt-5 leading-snug">
                {METADATOS_PROYECTO.lema}
              </blockquote>
              <p className="mt-5 text-base sm:text-lg text-[#1F2421]/80 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <TextoEnlazado
                  texto={TEXTOS_SECCIONES.portada.entradilla}
                  excluirSeccion="portada"
                />
              </p>
              <p className="mt-3 text-sm text-[#8C7355] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Esta web es una iniciativa de{' '}
                <span className="font-semibold text-[#1F2421]/85">
                  {METADATOS_PROYECTO.iniciativaWeb}
                </span>{' '}
                en base a la investigación histórica de{' '}
                <span className="font-semibold text-[#1F2421]/85">
                  {METADATOS_PROYECTO.autorInvestigacion}
                </span>
                .
              </p>

              {/* Quick actions */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateSection('arbol')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0F5F63] text-[#F7F4EE] font-semibold text-base hover:bg-[#0A4346] transition-colors cursor-pointer shadow-xs"
                >
                  <GitBranch className="w-4 h-4" />
                  Explorar el árbol genealógico
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('travesias')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#FCFBF8] text-[#1F2421] border border-[#D8CFC2] font-semibold text-base hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Ruta de las travesías
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('contexto')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#FCFBF8] text-[#1F2421] border border-[#D8CFC2] font-semibold text-base hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
                >
                  <Landmark className="w-4 h-4" />
                  Contexto histórico
                </button>
                <a
                  href="#zabbar"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('zabbar');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#FCFBF8] text-[#1F2421] border border-[#D8CFC2] font-semibold text-base hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#0F5F63]" />
                  Zabbar de Sefarad. Historia de un apellido
                </a>
              </div>
            </div>

            {/* Framed Family Portrait */}
            <div className="max-w-md mx-auto lg:max-w-none w-full">
              <div className="archivo-card rounded-xl p-3 sm:p-4 bg-[#FCFBF8] shadow-md">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [
                        {
                          src: METADATOS_PROYECTO.fotoPortadaFamiliar,
                          titulo: 'Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos',
                          pie: 'Retrato familiar actual de Carlos David Zavaro (Böcker) y María Teresa Sarasa (Tiribelli) reunidos junto a sus cinco hijos: Eva, Marcos, Rafael, Alejo y Ana.',
                          anio: 'Presente familiar',
                          lugar: 'Reencuentro familiar',
                        },
                      ],
                      0
                    )
                  }
                  className="group relative block w-full overflow-hidden rounded-md border border-[#D8CFC2] cursor-pointer"
                >
                  <img
                    src={METADATOS_PROYECTO.fotoPortadaFamiliar}
                    alt="Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos"
                    className="w-full aspect-[16/10] object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium">
                    <ZoomIn className="w-3.5 h-3.5" /> Ampliar
                  </span>
                </button>
                <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#8C7355]">
                  <span>Carlos David, María Teresa y sus cinco hijos</span>
                  <span className="font-semibold text-[#0F5F63]">400 años · 1627–2027</span>
                </div>
              </div>
            </div>
          </div>

          {/* Archival metrics strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { valor: '1627–2027', etiqueta: 'Cuatro siglos documentados' },
              { valor: '5 ramas', etiqueta: 'Sefarad, Alemania, Aragón, Italia y Galicia' },
              { valor: `${PERSONAS.length} fichas`, etiqueta: '11 generaciones y 45 notas' },
              { valor: `${GALERIA.length} piezas`, etiqueta: 'Retratos HD, casas y archivo real' },
            ].map((item) => (
              <div
                key={item.etiqueta}
                className="archivo-card rounded-md px-4 py-3.5 text-center"
              >
                <div className="font-serif text-xl sm:text-2xl font-semibold text-[#0F5F63]">
                  {item.valor}
                </div>
                <div className="text-xs sm:text-sm text-[#1F2421]/75 mt-0.5">
                  {item.etiqueta}
                </div>
              </div>
            ))}
          </div>

          {/* Introductory Audio Strip */}
          <div className="mt-6 rounded-xl border border-[#D8CFC2] bg-[#FCFBF8] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onPlayAudio(AUDIO_INTRODUCCION)}
                className="w-11 h-11 rounded-full bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] flex items-center justify-center shrink-0 shadow-sm transition-transform hover:scale-105 cursor-pointer"
                aria-label={
                  introSonando
                    ? 'Pausar audio introductorio'
                    : 'Escuchar audio introductorio'
                }
              >
                {introSonando ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold">
                  <Headphones className="w-3.5 h-3.5 text-[#0F5F63]" />
                  Audio introductorio · {AUDIO_INTRODUCCION.duracion}
                </span>
                <p className="font-serif text-lg sm:text-xl text-[#1F2421] leading-snug">
                  {AUDIO_INTRODUCCION.titulo}
                </p>
                <p className="text-xs sm:text-sm text-[#1F2421]/75">
                  Escucha la presentación general mientras recorres la historia de las cinco ramas.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onPlayAudio(AUDIO_INTRODUCCION)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-sm font-semibold transition-colors cursor-pointer"
              >
                {introSonando ? (
                  <>
                    <Volume2 className="w-4 h-4" />
                    Pausar audio
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    Escuchar introducción
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('audioteca')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#D8CFC2] bg-[#FAF7F0] text-sm font-semibold text-[#1F2421]/85 hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
              >
                Ver los {AUDIOS_FAMILIA.length} audios
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CÓMIC INTRODUCTORIO: LA CASA DE LOS CUATRO MUNDOS */}
      <ComicViewerBlock onOpenLightbox={onOpenLightbox} />

      {/* MEMORIA VIVA (RETRATOS Y ESCENAS EN MOVIMIENTO) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl p-6 sm:p-8 bg-[#1A1E1C] text-[#F7F4EE] border border-[#8C7355]/40 shadow-md space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#D8CFC2] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#5BB8BD]" />
                Archivo en movimiento · {VIDEOS_COBRANDO_VIDA.length} piezas audiovisuales
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F7F4EE] mt-1">
                Memoria viva · Retratos y escenas en movimiento
              </h2>
              <p className="text-sm sm:text-base text-[#D8CFC2]/90 mt-2 max-w-2xl">
                Cuando la fotografía antigua vuelve a respirar: proyecciones animadas con
                sonido ambiente a partir de nuestros retratos reales.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('vida')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold hover:bg-[#0A4346] transition-colors cursor-pointer self-start md:self-auto shrink-0"
            >
              Explorar las {VIDEOS_COBRANDO_VIDA.length} piezas en «Memoria viva»
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'vida-12',
              'vida-04',
              'vida-13',
              'vida-08',
              'vida-09',
              'vida-14',
            ]
              .map((id) => VIDEOS_COBRANDO_VIDA.find((v) => v.id === id))
              .filter(
                (item): item is (typeof VIDEOS_COBRANDO_VIDA)[number] =>
                  Boolean(item)
              )
              .map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection('vida')}
                className="group text-left rounded-lg overflow-hidden border border-white/15 bg-[#232825] hover:border-[#5BB8BD] transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] w-full bg-black overflow-hidden relative">
                  <img
                    src={item.poster}
                    alt={item.titulo}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      item.tipo === 'retrato' ? 'object-top' : 'object-center'
                    } opacity-90 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-500`}
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#0F5F63]/90 text-[#F7F4EE] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="font-serif text-base text-[#F7F4EE] group-hover:text-[#7FD1D6] leading-snug">
                    {item.titulo}
                  </p>
                  <p className="text-xs text-[#D8CFC2]/75 mt-0.5">{item.subtitulo}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORIA FAMILIAR A COLOR (NUEVA COLECCIÓN) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="archivo-card rounded-xl p-6 sm:p-8 bg-gradient-to-br from-[#FCFBF8] to-[#F3EEE4] space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#8A6724] font-semibold">
                <Palette className="w-3.5 h-3.5 text-[#0F5F63]" />
                Nueva sección · {FOTOS_COLOR.length} restauraciones cromáticas
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-1">
                Memoria familiar a color
              </h2>
              <p className="text-sm sm:text-base text-[#1F2421]/80 mt-2 max-w-2xl">
                Retratos y escenas históricas restauradas a color desde el álbum real, con
                comparativa directa frente a sus originales en blanco y negro.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('color')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold hover:bg-[#0A4346] transition-colors cursor-pointer self-start md:self-auto shrink-0"
            >
              Explorar las {FOTOS_COLOR.length} fotos a color
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {muestraColor.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(muestraColorLightbox, idx)}
                className="group text-left rounded-lg overflow-hidden border border-[#D8CFC2] bg-[#FCFBF8] hover:border-[#0F5F63] transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-[#EFEAE0] overflow-hidden relative">
                  <img
                    src={item.src}
                    alt={item.titulo}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      item.esRetratoVertical ? 'object-top' : 'object-center'
                    } group-hover:scale-[1.03] transition-transform duration-500`}
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE]">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-3">
                  <p className="font-serif text-sm sm:text-base text-[#1F2421] group-hover:text-[#0F5F63] leading-snug">
                    {item.titulo}
                  </p>
                  <p className="text-xs text-[#8C7355] mt-0.5">{item.anio}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* TESOROS DEL ARCHIVO DIGITALIZADO EN ALTA RESOLUCIÓN */}
      {destacadas.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
                Selección en alta resolución
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-1">
                Tesoros del álbum familiar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('galeria')}
              className="text-sm font-semibold text-[#0F5F63] hover:text-[#0A4346] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              Ver las {GALERIA.length} piezas <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {destacadas.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(destacadasLightbox, idx)}
                className="group text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] hover:shadow-md transition-all flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full bg-[#EFEAE0] overflow-hidden relative">
                  <img
                    src={item.src}
                    alt={item.titulo}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      item.esRetratoVertical ? 'object-top' : 'object-center'
                    } group-hover:scale-[1.03] transition-transform duration-500`}
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-[#1F2421]/75 text-[#F7F4EE]">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="font-serif text-base text-[#1F2421] group-hover:text-[#0F5F63] leading-snug">
                    {item.titulo}
                  </h3>
                  <p className="text-xs text-[#8C7355] mt-1">{item.lugar}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ACCESO RÁPIDO A LAS RAMAS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
              Cinco orígenes, una historia compartida
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1F2421] mt-1">
              {TEXTOS_SECCIONES.portada.subtitulo || 'Cinco raíces, una sola mesa'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1F2421]/75 max-w-md">
            Selecciona cualquier rama para explorar sus generaciones, retratos reales y
            notas históricas en el árbol genealógico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RAMAS.map((rama) => {
            const audioRama = obtenerAudioDeRama(rama.id);
            const ramaSonando =
              audioActivo?.id === audioRama.id && reproduciendoAudio;

            return (
              <div
                key={rama.id}
                className="group text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] hover:shadow-md transition-all flex flex-col"
              >
                <div
                  className="h-1 w-full shrink-0"
                  style={{ backgroundColor: rama.colorAcento }}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => onSelectRama(rama.id)}
                  className="aspect-[16/10] w-full bg-[#EFEAE0] overflow-hidden relative cursor-pointer block text-left"
                >
                  <img
                    src={rama.imagenPortada}
                    alt={rama.altPortada}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      rama.id === 'galicia' ? 'object-top' : 'object-center'
                    } group-hover:scale-[1.03] transition-transform duration-500`}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium tracking-wide">
                    {rama.periodo}
                  </span>
                </button>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs uppercase tracking-wider text-[#8C7355] font-semibold">
                    {rama.subtitulo}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectRama(rama.id)}
                    className="text-left cursor-pointer"
                  >
                    <h3 className="font-serif text-2xl text-[#1F2421] mt-1 group-hover:text-[#0F5F63] transition-colors">
                      {rama.nombre}
                    </h3>
                  </button>
                  <p className="text-xs text-[#0F5F63] font-medium mt-1.5">
                    {rama.origenes}
                  </p>
                  <p className="text-sm sm:text-base text-[#1F2421]/80 mt-3 leading-relaxed flex-1">
                    {rama.resumen}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#E4DDD1] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectRama(rama.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5F63] hover:underline cursor-pointer"
                    >
                      <span>Ver rama en el árbol</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPlayAudio(audioRama)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                        ramaSonando
                          ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                          : 'bg-[#FAF7F0] text-[#0F5F63] border-[#D8CFC2] hover:border-[#0F5F63]'
                      }`}
                      title={`Escuchar: ${audioRama.titulo}`}
                    >
                      {ramaSonando ? (
                        <>
                          <Pause className="w-3 h-3 fill-current" />
                          Pausar
                        </>
                      ) : (
                        <>
                          <Headphones className="w-3 h-3" />
                          Audio ({audioRama.duracion})
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HILOS DE LA MEMORIA (ARTICULACIÓN TRANSVERSAL) */}
      <div className="editorial-divider max-w-4xl mx-auto px-4" aria-hidden="true">
        <span className="editorial-divider-diamond" />
      </div>

      <HilosMemoriaBlock
        hilos={HILOS_MEMORIA}
        onNavigate={(seccionDest, ramaFiltro) =>
          onNavigateSection(seccionDest, ramaFiltro)
        }
        onSelectPersonaId={(pid) => {
          const persona = PERSONAS.find((p) => p.id === pid);
          if (persona) onSelectPersona(persona);
        }}
      />

      {/* ACCESOS EDITORIALES DESTACADOS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="archivo-card rounded-lg p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#FCFBF8] to-[#F3EEE4]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[#0F5F63]" />
                Artículo Histórico Completo
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-2">
                «Zabbar de Sefarad. Historia de un apellido»
              </h3>
              <p className="text-base text-[#1F2421]/80 mt-3 leading-relaxed">
                Lee la investigación íntegra sobre los Zabarra gerundenses, la aljama medieval
                de Pedraza, Rabí Simanya y el éxodo de 1492, junto al poema «Bella eres
                Granada» (1992) de Carlos David Zavaro.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('zabbar')}
              className="mt-6 self-start inline-flex items-center gap-2 text-base font-semibold text-[#0F5F63] hover:text-[#0A4346] cursor-pointer"
            >
              Leer el relato completo <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="archivo-card rounded-lg p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#FCFBF8] to-[#F3EEE4]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
                <Images className="w-3.5 h-3.5 text-[#0F5F63]" />
                Archivo Fotográfico Real
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-2">
                {GALERIA.length} fotografías y documentos familiares
              </h3>
              <p className="text-base text-[#1F2421]/80 mt-3 leading-relaxed">
                Explora retratos en alta definición, el aserradero Tiribelli Hnos., las casas
                solares de Ascara, Santa Cilia, Remscheid y Mar del Plata, y la lápida sefardí.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('galeria')}
              className="mt-6 self-start inline-flex items-center gap-2 text-base font-semibold text-[#0F5F63] hover:text-[#0A4346] cursor-pointer"
            >
              Abrir galería de archivo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* NOTA CURIOSA: DISTRIBUCIÓN MUNDIAL DE APELLIDOS (Nota 45) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#D8CFC2] bg-[#EFEAE0]/60 px-6 py-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#0F5F63]" />
            Nota (45) · Singularidad de nuestros apellidos en el mundo
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {METADATOS_PROYECTO.estadisticasApellidos.map((st) => (
              <div
                key={st.apellido}
                className="bg-[#FCFBF8] border border-[#E4DDD1] rounded-md px-3 py-2.5 text-center"
              >
                <div className="font-serif text-lg font-semibold text-[#0F5F63]">
                  {st.personasEnElMundo.toLocaleString('es-ES')}
                </div>
                <div className="text-xs font-medium text-[#1F2421]/80">{st.apellido}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
