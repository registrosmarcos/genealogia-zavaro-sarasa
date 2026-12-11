import { useMemo, useState } from 'react';
import { Search, X, MapPin, Briefcase, Ship, Layers } from 'lucide-react';
import { PERSONAS, RAMAS } from '../data/genealogia';
import type { Persona, RamaId } from '../data/genealogia';
import { MonogramaPersona } from './MonogramaPersona';

interface ArbolSectionProps {
  ramaActiva: RamaId | 'todas';
  onChangeRama: (rama: RamaId | 'todas') => void;
  onSelectPersona: (persona: Persona) => void;
}

export function ArbolSection({
  ramaActiva,
  onChangeRama,
  onSelectPersona,
}: ArbolSectionProps) {
  const [busqueda, setBusqueda] = useState('');
  const [agruparPor, setAgruparPor] = useState<'generacion' | 'rama'>('generacion');

  const personasFiltradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PERSONAS.filter((p) => {
      if (ramaActiva !== 'todas' && p.rama !== ramaActiva) return false;
      if (!q) return true;
      const texto = [
        p.nombreCompleto,
        p.apellidoPrincipal,
        p.oficio,
        p.nacimientoLugar,
        p.fallecimientoLugar,
        p.barco,
        p.biografia,
        ...(p.lugaresClave || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return texto.includes(q);
    });
  }, [ramaActiva, busqueda]);

  const grupos = useMemo(() => {
    if (agruparPor === 'generacion') {
      const map = new Map<number, { titulo: string; items: Persona[] }>();
      for (const p of personasFiltradas) {
        if (!map.has(p.generacion)) {
          map.set(p.generacion, { titulo: p.etiquetaGeneracion, items: [] });
        }
        map.get(p.generacion)!.items.push(p);
      }
      return Array.from(map.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([key, val]) => ({ key: String(key), ...val }));
    }

    const order: RamaId[] = [
      'sefarad',
      'alemania',
      'aragon',
      'italia',
      'galicia',
      'convergencia',
    ];
    return order
      .map((rid) => {
        const info = RAMAS.find((r) => r.id === rid)!;
        const items = personasFiltradas
          .filter((p) => p.rama === rid)
          .sort((a, b) => a.generacion - b.generacion);
        return {
          key: rid,
          titulo: `${info.nombre} — ${info.subtitulo}`,
          items,
        };
      })
      .filter((g) => g.items.length > 0);
  }, [personasFiltradas, agruparPor]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      {/* Header */}
      <div className="border-b border-[#D8CFC2] pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#8C7355] font-semibold">
          Genealogía Documentada · 1627–2025
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] mt-1.5">
          Árbol genealógico y fichas biográficas
        </h1>
        <p className="text-base sm:text-lg text-[#1F2421]/80 mt-3 max-w-3xl leading-relaxed">
          Explora las once generaciones desde Luther Böcker (1627) hasta el presente familiar.
          Haz clic en cualquier persona para abrir su ficha completa con vínculos familiares,
          lugares y notas históricas.
        </p>
      </div>

      {/* Controls: Search + Grouping */}
      <div className="archivo-card rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#8C7355] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, apellido, oficio, barco o ciudad (ej. Pedraza, Remscheid, Sarasa, Yapeyú)…"
              className="w-full pl-11 pr-10 py-3 rounded-md bg-[#F7F4EE] border border-[#D8CFC2] text-base text-[#1F2421] placeholder:text-[#1F2421]/50 focus:outline-none focus:border-[#0F5F63] focus:ring-2 focus:ring-[#0F5F63]/15"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#1F2421]/60 hover:text-[#1F2421] cursor-pointer"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="inline-flex rounded-md border border-[#D8CFC2] bg-[#F7F4EE] p-1 self-start">
            <button
              type="button"
              onClick={() => setAgruparPor('generacion')}
              className={`px-3.5 py-2 rounded-sm text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                agruparPor === 'generacion'
                  ? 'bg-[#0F5F63] text-[#F7F4EE]'
                  : 'text-[#1F2421]/75 hover:text-[#0F5F63]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Por generación
            </button>
            <button
              type="button"
              onClick={() => setAgruparPor('rama')}
              className={`px-3.5 py-2 rounded-sm text-sm font-semibold transition-colors cursor-pointer ${
                agruparPor === 'rama'
                  ? 'bg-[#0F5F63] text-[#F7F4EE]'
                  : 'text-[#1F2421]/75 hover:text-[#0F5F63]'
              }`}
            >
              Por rama
            </button>
          </div>
        </div>

        {/* Branch filter pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChangeRama('todas')}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
              ramaActiva === 'todas'
                ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            Todas las ramas ({PERSONAS.length})
          </button>
          {RAMAS.map((r) => {
            const count = PERSONAS.filter((p) => p.rama === r.id).length;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onChangeRama(r.id)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                  ramaActiva === r.id
                    ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                    : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
                }`}
              >
                {r.nombre} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="text-sm text-[#8C7355] font-medium">
        Mostrando {personasFiltradas.length} de {PERSONAS.length} fichas documentadas
      </div>

      {/* Grouped cards */}
      {grupos.length === 0 ? (
        <div className="archivo-card rounded-lg p-10 text-center">
          <p className="font-serif text-2xl text-[#1F2421]">
            No se encontraron personas con ese criterio
          </p>
          <p className="text-base text-[#1F2421]/70 mt-2">
            Prueba buscando otro apellido, ciudad o limpia los filtros activos.
          </p>
          <button
            type="button"
            onClick={() => {
              setBusqueda('');
              onChangeRama('todas');
            }}
            className="mt-4 px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold cursor-pointer"
          >
            Mostrar todo el árbol
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {grupos.map((grupo) => (
            <div key={grupo.key} className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="font-serif text-2xl text-[#0F5F63]">{grupo.titulo}</h2>
                <div className="flex-1 h-px bg-[#D8CFC2]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7355]">
                  {grupo.items.length} {grupo.items.length === 1 ? 'ficha' : 'fichas'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {grupo.items.map((persona) => {
                  const ramaObj = RAMAS.find((r) => r.id === persona.rama);
                  const fechas = [persona.nacimientoFecha, persona.fallecimientoFecha]
                    .filter(Boolean)
                    .join(' – ');

                  return (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={() => onSelectPersona(persona)}
                      className="group text-left archivo-card rounded-lg overflow-hidden hover:border-[#0F5F63] hover:shadow-md transition-all flex flex-col cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full bg-[#EFEAE0] overflow-hidden relative">
                        {persona.foto ? (
                          <img
                            src={persona.foto}
                            alt={persona.nombreCompleto}
                            loading="lazy"
                            className={`w-full h-full ${
                              persona.esRetratoVertical
                                ? 'object-cover object-top'
                                : 'object-cover object-center'
                            } group-hover:scale-[1.03] transition-transform duration-500`}
                          />
                        ) : (
                          <MonogramaPersona
                            nombre={persona.nombreCorto}
                            fechas={fechas || undefined}
                            lugar={persona.nacimientoLugar}
                            hebreo={persona.hebreo}
                            compacto
                          />
                        )}
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#1F2421]/80 text-[#F7F4EE] text-xs font-medium">
                          {ramaObj?.nombre}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col">
                        <h3 className="font-serif text-xl text-[#1F2421] group-hover:text-[#0F5F63] transition-colors leading-snug">
                          {persona.nombreCompleto}
                        </h3>
                        {persona.hebreo && (
                          <p className="text-sm text-[#8C7355] mt-0.5" dir="rtl">
                            {persona.hebreo}
                          </p>
                        )}
                        {fechas && (
                          <p className="text-sm font-semibold text-[#0F5F63] mt-1.5">
                            {fechas}
                          </p>
                        )}
                        {persona.nacimientoLugar && (
                          <p className="text-sm text-[#1F2421]/75 mt-1 flex items-start gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#8C7355] mt-1 shrink-0" />
                            <span>{persona.nacimientoLugar}</span>
                          </p>
                        )}
                        {persona.oficio && (
                          <p className="text-sm text-[#1F2421]/80 mt-1.5 flex items-start gap-1.5 line-clamp-2">
                            <Briefcase className="w-3.5 h-3.5 text-[#8C7355] mt-1 shrink-0" />
                            <span>{persona.oficio}</span>
                          </p>
                        )}
                        {persona.barco && (
                          <p className="text-xs font-medium text-[#0F5F63] bg-[#0F5F63]/10 px-2.5 py-1 rounded-sm mt-2.5 inline-flex items-center gap-1.5 self-start">
                            <Ship className="w-3.5 h-3.5 shrink-0" />
                            {persona.barco}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
