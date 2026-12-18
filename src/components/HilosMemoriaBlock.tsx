import { ArrowRight, Compass, User } from 'lucide-react';
import { RAMAS } from '../data/genealogia';
import type { RamaId } from '../data/genealogia';
import type { DestinoSeccion, HiloMemoria } from '../data/relatosArticulados';
import { TextoEnlazado } from './TextoEnlazado';

export interface HilosMemoriaBlockProps {
  hilos: HiloMemoria[];
  onNavigate: (seccion: DestinoSeccion, ramaFiltro?: RamaId) => void;
  onSelectPersonaId: (personaId: string) => void;
}

export function HilosMemoriaBlock({
  hilos,
  onNavigate,
  onSelectPersonaId,
}: HilosMemoriaBlockProps) {
  return (
    <section
      aria-labelledby="hilos-memoria-titulo"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Cabecera editorial */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#8C7355]">
            <Compass className="w-3.5 h-3.5 text-[#0F5F63]" />
            <span>Hilos de la memoria · Lectura transversal</span>
          </p>
          <h2
            id="hilos-memoria-titulo"
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F2421] mt-2 tracking-tight"
          >
            Cuatro ejes que enlazan cinco tradiciones
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#1F2421]/75 max-w-md leading-relaxed">
          Oficios, casas solares, travesías marítimas y diáspora: claves para
          leer el archivo más allá de cada rama por separado.
        </p>
      </div>

      {/* Rejilla de 4 tarjetas editoriales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hilos.map((hilo, index) => {
          const esPar = index % 2 === 0;
          const colorAcento = esPar ? '#0F5F63' : '#8A6724';
          const colorSecundario = esPar ? '#8A6724' : '#0F5F63';

          return (
            <article
              key={hilo.id}
              className="archivo-card rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Filete superior bicolor en #0F5F63 y #8A6724 */}
                <div className="h-1 w-full flex" aria-hidden="true">
                  <div
                    className="h-full w-3/4"
                    style={{ backgroundColor: colorAcento }}
                  />
                  <div
                    className="h-full w-1/4"
                    style={{ backgroundColor: colorSecundario }}
                  />
                </div>

                <div className="p-6 sm:p-7">
                  {/* Número monoespaciado + eyebrow */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C7355]"
                    >
                      {hilo.eyebrow}
                    </span>
                    <span
                      className="font-mono text-xs font-semibold px-2 py-0.5 rounded border border-[#D8CFC2] bg-[#EFEAE0]/70 shrink-0"
                      style={{ color: colorAcento }}
                    >
                      {hilo.numero}
                    </span>
                  </div>

                  {/* Título serif */}
                  <h3 className="font-serif text-2xl font-semibold text-[#1F2421] leading-snug">
                    {hilo.titulo}
                  </h3>

                  {/* Cita en Cormorant Garamond cursiva */}
                  <blockquote
                    className="font-display italic text-lg sm:text-xl leading-snug mt-3.5 mb-4 pl-3.5 border-l-2"
                    style={{
                      color: '#0F5F63',
                      borderColor: colorSecundario,
                    }}
                  >
                    {hilo.cita}
                  </blockquote>

                  {/* Relato principal */}
                  <p className="text-sm sm:text-base text-[#1F2421]/85 leading-relaxed">
                    <TextoEnlazado texto={hilo.relato} />
                  </p>

                  {/* Chips de ramas vinculadas */}
                  {hilo.ramas.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {hilo.ramas.map((ramaId) => {
                        const rama = RAMAS.find((r) => r.id === ramaId);
                        if (!rama) return null;
                        return (
                          <button
                            key={ramaId}
                            type="button"
                            onClick={() => onNavigate('arbol', ramaId)}
                            title={`Explorar la rama ${rama.nombre} en el árbol genealógico`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#EFEAE0]/80 border border-[#D8CFC2] text-[#1F2421]/85 hover:border-[#0F5F63] hover:text-[#0F5F63] hover:bg-[#FCFBF8] transition-colors cursor-pointer"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: rama.colorAcento }}
                              aria-hidden="true"
                            />
                            {rama.nombre}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Personas destacadas */}
                  {hilo.personasDestacadas.length > 0 && (
                    <div className="mt-4 pt-3.5 border-t border-[#E4DDD1]/80">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C7355] mb-2">
                        Protagonistas en el archivo
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {hilo.personasDestacadas.map((persona) => (
                          <button
                            key={persona.id}
                            type="button"
                            onClick={() => onSelectPersonaId(persona.id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#F7F4EE] border border-[#D8CFC2] text-[#1F2421] hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
                          >
                            <User className="w-3 h-3 text-[#0F5F63]" />
                            <span>{persona.nombre}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pie con CTA hacia la sección */}
              <div className="px-6 sm:px-7 py-3.5 bg-[#F4EFE6]/70 border-t border-[#E4DDD1] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(hilo.accion.seccion, hilo.accion.ramaFiltro)
                  }
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F5F63] hover:text-[#0A4346] transition-colors cursor-pointer"
                >
                  <span>{hilo.accion.etiqueta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
