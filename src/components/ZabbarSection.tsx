import { useEffect, useState } from 'react';
import { BookOpen, ZoomIn, ChevronDown, ChevronUp, Type } from 'lucide-react';
import { ARTICULO_ZABBAR } from '../data/genealogia';
import type { LightboxItem } from './LightboxModal';

interface ZabbarSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

const IMAGENES_SEFARAD: LightboxItem[] = [
  {
    src: './images/familia/10_lapida_sefardi_rama_zavaro.png',
    titulo: 'Lápida sefardí de la rama Zavaro',
    pie: 'Inscripción funeraria en hebreo con el apellido Zavaro (זאבארו / זברו), vínculo tangible entre la diáspora sefardí y la memoria familiar.',
    anio: 'Archivo sefardí',
    lugar: 'Estambul / Mar del Plata',
  },
  {
    src: './images/historicas/juderia_medieval_pedraza.jpg',
    titulo: 'Judería medieval de Pedraza (Segovia)',
    pie: 'Calles de la aljama hebrea de Pedraza, donde los protocolos del escribano Juan Ferranz (1422–1430) documentan a la familia Zavaro.',
    anio: 'Siglo XV',
    lugar: 'Pedraza, Segovia',
  },
  {
    src: './images/historicas/biblia_kennicott_bodleian.jpg',
    titulo: 'Biblia de Kennicott (Sefarad, 1476)',
    pie: 'Manuscrito hebreo iluminado de la Bodleian Library, muestra del esplendor cultural de los judíos de Sefarad en vísperas de 1492.',
    anio: '1476',
    lugar: 'Sefarad',
  },
  {
    src: './images/familia/07_constantinopla_1905.png',
    titulo: 'Constantinopla, 1905',
    pie: 'La capital otomana que acogió a los judíos expulsados de Castilla en 1492 y donde la familia Zavaro conservó el ladino durante cuatro siglos.',
    anio: '1905',
    lugar: 'Constantinopla (Estambul)',
  },
];

export function ZabbarSection({ onOpenLightbox }: ZabbarSectionProps) {
  const [mostrarBibliografia, setMostrarBibliografia] = useState(false);
  const [textoGrande, setTextoGrande] = useState(false);
  const [progreso, setProgreso] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return setProgreso(0);
      setProgreso(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="editorial-fade">
      {/* Subtle editorial reading progress bar */}
      <div className="fixed top-16 sm:top-18 left-0 right-0 h-1 bg-[#E4DDD1]/60 z-20 pointer-events-none">
        <div
          className="h-full bg-[#0F5F63] transition-[width] duration-150"
          style={{ width: `${progreso}%` }}
        />
      </div>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start">
          {/* Main Editorial Column */}
          <article className="space-y-8 max-w-3xl">
            <header className="border-b border-[#D8CFC2] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
                  <BookOpen className="w-3.5 h-3.5 text-[#0F5F63]" />
                  Investigación histórica · Sefarad
                </span>
                <button
                  type="button"
                  onClick={() => setTextoGrande((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421] hover:border-[#0F5F63] cursor-pointer"
                >
                  <Type className="w-3.5 h-3.5 text-[#0F5F63]" />
                  {textoGrande ? 'Tamaño normal' : 'Letra más grande'}
                </button>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] mt-3 leading-tight">
                {ARTICULO_ZABBAR.titulo}
              </h1>
              <p className="text-sm sm:text-base text-[#8C7355] mt-2">
                Por <strong className="text-[#1F2421]">{ARTICULO_ZABBAR.autor}</strong>
              </p>

              <div className="mt-5 p-5 rounded-lg bg-[#EFEAE0]/70 border-l-4 border-[#0F5F63]">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#0F5F63] mb-1.5">
                  Resumen
                </p>
                <p
                  className={`${
                    textoGrande ? 'text-lg leading-relaxed' : 'text-base leading-relaxed'
                  } text-[#1F2421]/90`}
                >
                  {ARTICULO_ZABBAR.resumen}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {ARTICULO_ZABBAR.palabrasClave.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-0.5 rounded-full bg-[#FCFBF8] border border-[#D8CFC2] text-xs text-[#8C7355] font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </header>

            {/* Poema "Bella eres Granada" */}
            <div className="archivo-card rounded-xl p-6 sm:p-8 bg-gradient-to-b from-[#FCFBF8] to-[#F3EEE4] border-[#8C7355]/40">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
                Pórtico poético
              </p>
              <h2 className="font-serif italic text-2xl sm:text-3xl text-[#0F5F63] mt-1">
                {ARTICULO_ZABBAR.poema.titulo}
              </h2>
              <div className="mt-5 space-y-1.5 font-display italic text-lg sm:text-xl text-[#1F2421]/90 leading-relaxed pl-4 border-l-2 border-[#8C7355]/50">
                {ARTICULO_ZABBAR.poema.versos.map((verso, i) => (
                  <p key={i}>{verso}</p>
                ))}
              </div>
            </div>

            {/* Mobile TOC */}
            <nav className="lg:hidden archivo-card rounded-lg p-4">
              <p className="text-xs uppercase tracking-wider font-semibold text-[#8C7355] mb-2">
                Índice del artículo
              </p>
              <ul className="space-y-1.5 text-sm">
                {ARTICULO_ZABBAR.secciones.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#0F5F63] hover:underline font-medium"
                    >
                      {sec.titulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Article Sections */}
            <div className="space-y-10">
              {ARTICULO_ZABBAR.secciones.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#0F5F63] pb-2 border-b border-[#E4DDD1]">
                    {sec.titulo}
                  </h2>
                  <div
                    className={`space-y-4 text-[#1F2421]/90 ${
                      textoGrande
                        ? 'text-xl leading-[1.85]'
                        : 'text-base sm:text-[18px] leading-[1.8]'
                    }`}
                  >
                    {sec.parrafos.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Collapsible Bibliography */}
            <div className="archivo-card rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMostrarBibliografia((v) => !v)}
                className="w-full px-5 py-4 flex items-center justify-between text-left bg-[#F7F4EE] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                <div>
                  <h3 className="font-serif text-xl text-[#1F2421]">
                    7. Referencias bibliográficas
                  </h3>
                  <p className="text-xs text-[#8C7355] mt-0.5">
                    {ARTICULO_ZABBAR.bibliografia.length} fuentes históricas y académicas citadas
                  </p>
                </div>
                {mostrarBibliografia ? (
                  <ChevronUp className="w-5 h-5 text-[#0F5F63]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#0F5F63]" />
                )}
              </button>
              {mostrarBibliografia && (
                <ul className="p-5 space-y-2.5 text-sm text-[#1F2421]/85 leading-relaxed border-t border-[#E4DDD1]">
                  {ARTICULO_ZABBAR.bibliografia.map((ref, idx) => (
                    <li key={idx} className="pl-4 -indent-4">
                      {ref}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>

          {/* Sticky Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <nav className="hidden lg:block archivo-card rounded-lg p-5">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C7355] mb-3">
                Índice del relato
              </p>
              <ul className="space-y-2 text-sm">
                {ARTICULO_ZABBAR.secciones.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#1F2421]/80 hover:text-[#0F5F63] font-medium block py-0.5 transition-colors"
                    >
                      {sec.titulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C7355]">
                Documentos visuales de Sefarad
              </p>
              {IMAGENES_SEFARAD.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => onOpenLightbox(IMAGENES_SEFARAD, idx)}
                  className="group w-full text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] transition-colors cursor-pointer"
                >
                  <div className="aspect-[16/11] w-full bg-[#EFEAE0] overflow-hidden relative">
                    <img
                      src={img.src}
                      alt={img.titulo}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-[#1F2421]/80 text-[#F7F4EE] text-xs">
                      <ZoomIn className="w-3.5 h-3.5" /> Ampliar
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-serif text-base text-[#1F2421] group-hover:text-[#0F5F63]">
                      {img.titulo}
                    </h4>
                    <p className="text-xs text-[#1F2421]/75 mt-1 leading-snug">
                      {img.pie}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
