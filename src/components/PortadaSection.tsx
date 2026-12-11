import { useState } from 'react';
import {
  Film,
  ArrowRight,
  GitBranch,
  Compass,
  BookOpen,
  Images,
  Sparkles,
} from 'lucide-react';
import { METADATOS_PROYECTO, RAMAS, PERSONAS, GALERIA } from '../data/genealogia';
import type { RamaId } from '../data/genealogia';

interface PortadaSectionProps {
  onNavigateSection: (section: 'arbol' | 'travesias' | 'zabbar' | 'galeria') => void;
  onSelectRama: (rama: RamaId) => void;
}

export function PortadaSection({
  onNavigateSection,
  onSelectRama,
}: PortadaSectionProps) {
  const [videoError, setVideoError] = useState(false);

  return (
    <div className="space-y-16 pb-16">
      {/* HERO EDITORIAL */}
      <section className="relative border-b border-[#D8CFC2] bg-gradient-to-b from-[#F3EFE6] to-[#F7F4EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-18">
          <div className="max-w-3xl mx-auto text-center">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.24em] text-[#8C7355] font-semibold">
              <span>Archivo Histórico Familiar</span>
              <span className="text-[#0F5F63]">·</span>
              <span>{METADATOS_PROYECTO.periodo}</span>
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1F2421] mt-4 tracking-tight leading-[1.12]">
              {METADATOS_PROYECTO.titulo}
            </h1>
            <blockquote className="font-display italic text-2xl sm:text-3xl text-[#0F5F63] mt-5 leading-snug">
              {METADATOS_PROYECTO.lema}
            </blockquote>
            <p className="mt-5 text-base sm:text-lg text-[#1F2421]/80 leading-relaxed max-w-2xl mx-auto">
              Un recorrido documental por cuatro siglos de memoria: desde la judería medieval
              de Pedraza y las herrerías de Remscheid hasta el Pirineo aragonés, Le Marche y
              Pontevedra, convergiendo en Mar del Plata y retornando hoy a Europa.
            </p>
            <p className="mt-3 text-sm text-[#8C7355]">
              Investigación genealógica de {METADATOS_PROYECTO.autorInvestigacion}
            </p>

            {/* Quick actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
            </div>
          </div>

          {/* Archival metrics strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {[
              { valor: '1627–2025', etiqueta: 'Casi 400 años documentados' },
              { valor: '5 ramas', etiqueta: 'Sefarad, Alemania, Aragón, Italia y Galicia' },
              { valor: `${PERSONAS.length} fichas`, etiqueta: '11 generaciones y 45 notas' },
              { valor: `${GALERIA.length} archivos`, etiqueta: 'Retratos, casas y lugares reales' },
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
        </div>
      </section>

      {/* DOCUMENTAL FAMILIAR */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="archivo-card rounded-xl overflow-hidden shadow-sm">
          <div className="px-6 py-5 border-b border-[#E4DDD1] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-[#F7F4EE]/70">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#8C7355] font-semibold">
                <Film className="w-3.5 h-3.5 text-[#0F5F63]" />
                Cortometraje Documental
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1F2421] mt-1">
                Memoria viva de la familia Zavaro – Sarasa
              </h2>
            </div>
            <span className="text-xs sm:text-sm text-[#1F2421]/65">
              Archivo audiovisual familiar
            </span>
          </div>

          <div className="p-4 sm:p-6 bg-[#181B19]">
            {!videoError ? (
              <video
                controls
                preload="metadata"
                playsInline
                poster="./images/familia/27_foto_familiar_carlos_david_zavaro_maria_teresa_sarasa_e_hijos.png"
                onError={() => setVideoError(true)}
                className="w-full aspect-video rounded-md bg-black shadow-lg"
              >
                <source src={METADATOS_PROYECTO.videoDocumental} type="video/mp4" />
                Tu navegador no soporta la reproducción de vídeo HTML5.
              </video>
            ) : (
              <div className="aspect-video rounded-md border border-[#8C7355]/40 bg-[#1F2421] flex flex-col items-center justify-center text-center p-8 text-[#F7F4EE]">
                <Film className="w-12 h-12 text-[#8C7355] mb-3" />
                <h3 className="font-serif text-2xl">Documental familiar listo para cargar</h3>
                <p className="text-sm sm:text-base text-[#D8CFC2] max-w-md mt-2">
                  Copia el archivo en <code className="text-[#F7F4EE]">public/video/documental-zavaro-sarasa.mp4</code> o vincula una URL de vídeo oculto para reproducirlo aquí.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ACCESO RÁPIDO A LAS RAMAS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
              Cinco orígenes, una historia compartida
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1F2421] mt-1">
              Las ramas de la familia
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1F2421]/75 max-w-md">
            Selecciona cualquier rama para explorar sus generaciones, retratos reales y
            notas históricas en el árbol genealógico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RAMAS.map((rama) => (
            <button
              key={rama.id}
              type="button"
              onClick={() => onSelectRama(rama.id)}
              className="group text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] hover:shadow-md transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] w-full bg-[#EFEAE0] overflow-hidden relative">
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
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs uppercase tracking-wider text-[#8C7355] font-semibold">
                  {rama.subtitulo}
                </p>
                <h3 className="font-serif text-2xl text-[#1F2421] mt-1 group-hover:text-[#0F5F63] transition-colors">
                  {rama.nombre}
                </h3>
                <p className="text-xs text-[#0F5F63] font-medium mt-1.5">
                  {rama.origenes}
                </p>
                <p className="text-sm sm:text-base text-[#1F2421]/80 mt-3 leading-relaxed flex-1">
                  {rama.resumen}
                </p>
                <div className="mt-4 pt-3 border-t border-[#E4DDD1] flex items-center justify-between text-sm font-semibold text-[#0F5F63]">
                  <span>Ver rama en el árbol</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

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
                Explora retratos antiguos, las casas solares de Ascara, Santa Cilia, Remscheid
                y Mar del Plata, la lápida sefardí y vistas históricas con visor ampliado.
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
