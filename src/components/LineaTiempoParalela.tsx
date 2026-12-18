import { useMemo, useState } from 'react';
import {
  Clock,
  Globe,
  Home,
  MapPin,
  User,
  ZoomIn,
  Landmark,
  Ship,
  Sparkles,
  Users,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Star,
} from 'lucide-react';
import {
  CABECERA_LINEA_PARALELA,
  ERAS_HISTORICAS,
  HITOS_PARALELOS,
  calcularEdadesEnFecha,
  obtenerHitoMasCercano,
} from '../data/lineaTiempoParalela';
import type { EraId, HitoParalelo } from '../data/lineaTiempoParalela';
import { PERSONAS, RAMAS } from '../data/genealogia';
import type { Persona, RamaId } from '../data/genealogia';
import { RUTAS_CARTOGRAFICAS } from '../data/rutasCartograficas';
import { TextoEnlazado } from './TextoEnlazado';
import type { LightboxItem } from './LightboxModal';

interface LineaTiempoParalelaProps {
  onSelectPersona: (persona: Persona) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onIrAContexto: (contextoId?: string) => void;
  onIrAMapaRuta: (rutaId?: string) => void;
}

const ANIOS_RAPIDOS = [1848, 1886, 1897, 1910, 1916, 1922, 1937, 1951, 1970, 2002, 2022];

export function LineaTiempoParalela({
  onSelectPersona,
  onOpenLightbox,
  onIrAContexto,
  onIrAMapaRuta,
}: LineaTiempoParalelaProps) {
  const [eraActiva, setEraActiva] = useState<EraId | 'todas'>('todas');
  const [ramaActiva, setRamaActiva] = useState<RamaId | 'todas'>('todas');
  const [soloDecisivos, setSoloDecisivos] = useState(false);
  const [soloBisabuelos, setSoloBisabuelos] = useState(false);
  const [anioRegla, setAnioRegla] = useState<number>(1922);
  const [frisosAbiertos, setFrisosAbiertos] = useState<Record<string, boolean>>({});
  const [hitoResaltado, setHitoResaltado] = useState<string | null>(null);

  const hitosFiltrados = useMemo(() => {
    return HITOS_PARALELOS.filter((h) => {
      if (eraActiva !== 'todas' && h.era !== eraActiva) return false;
      if (ramaActiva !== 'todas' && h.rama !== ramaActiva) return false;
      if (soloDecisivos && !h.esDestacado) return false;
      return true;
    });
  }, [eraActiva, ramaActiva, soloDecisivos]);

  const edadesEnRegla = useMemo(
    () =>
      calcularEdadesEnFecha(anioRegla, undefined, undefined, {
        soloBisabuelos,
        fechaSoloAnio: true,
      }),
    [anioRegla, soloBisabuelos]
  );

  const hitoMasCercano = useMemo(() => obtenerHitoMasCercano(anioRegla), [anioRegla]);

  const abrirPersonaPorId = (id: string) => {
    const p = PERSONAS.find((item) => item.id === id);
    if (p) onSelectPersona(p);
  };

  const resolverRutaId = (hito: HitoParalelo): string | undefined => {
    if (hito.familia.rutaId) return hito.familia.rutaId;
    if (hito.familia.barcosIds && hito.familia.barcosIds.length > 0) {
      const encontrada = RUTAS_CARTOGRAFICAS.find(
        (r) => r.barcoId && hito.familia.barcosIds!.includes(r.barcoId)
      );
      return encontrada?.id;
    }
    return undefined;
  };

  const irAHitoMasCercano = () => {
    const objetivo = hitoMasCercano;
    const estaVisible = hitosFiltrados.some((h) => h.id === objetivo.id);
    if (!estaVisible) {
      setEraActiva('todas');
      setRamaActiva('todas');
      setSoloDecisivos(false);
    }
    setHitoResaltado(objetivo.id);
    setTimeout(() => {
      const el = document.getElementById(`hito-lp-${objetivo.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
    setTimeout(() => {
      setHitoResaltado((prev) => (prev === objetivo.id ? null : prev));
    }, 2800);
  };

  const toggleFriso = (id: string) => {
    setFrisosAbiertos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8 editorial-fade">
      {/* Cabecera editorial */}
      <header className="border-b border-[#D8CFC2] pb-6 space-y-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
          <Clock className="w-3.5 h-3.5 text-[#0F5F63]" />
          {CABECERA_LINEA_PARALELA.eyebrow}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1F2421] leading-tight">
          {CABECERA_LINEA_PARALELA.titulo}
        </h1>
        {CABECERA_LINEA_PARALELA.subtitulo && (
          <p className="font-display italic text-xl sm:text-2xl text-[#0F5F63]">
            {CABECERA_LINEA_PARALELA.subtitulo}
          </p>
        )}
        <p className="text-base sm:text-lg text-[#1F2421]/80 max-w-4xl leading-relaxed pt-1">
          {CABECERA_LINEA_PARALELA.entradilla}
        </p>
      </header>

      {/* Regla del tiempo interactiva (1840–2025) */}
      <div className="archivo-card rounded-xl p-4 sm:p-6 bg-[#FCFBF8] border border-[#D8CFC2] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold block">
              Regla del tiempo interactiva · 1840 – 2025
            </span>
            <h2 className="font-serif text-xl sm:text-2xl text-[#1F2421]">
              ¿Qué edad tenía la familia en{' '}
              <span className="text-[#0F5F63] font-semibold">{anioRegla}</span>?
            </h2>
          </div>

          <button
            type="button"
            onClick={irAHitoMasCercano}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span>
              Ir al hito más cercano ({hitoMasCercano.anio})
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Slider */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#8C7355] shrink-0">1840</span>
            <input
              type="range"
              min={1840}
              max={2025}
              value={anioRegla}
              onChange={(e) => setAnioRegla(Number(e.target.value))}
              aria-label="Seleccionar año en la regla del tiempo"
              className="w-full h-2 rounded-lg appearance-none bg-[#E4DDD1] accent-[#0F5F63] cursor-pointer"
            />
            <span className="font-mono text-xs text-[#8C7355] shrink-0">2025</span>
          </div>

          {/* Quick year jump buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {ANIOS_RAPIDOS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAnioRegla(a)}
                className={`px-2 py-0.5 rounded font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                  anioRegla === a
                    ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                    : 'bg-[#FAF7F0] text-[#1F2421]/75 border-[#D8CFC2] hover:border-[#0F5F63] hover:text-[#0F5F63]'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Live horizontal band of ages in the selected year */}
        <div className="pt-3 border-t border-[#E4DDD1] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
              {soloBisabuelos
                ? `Bisabuelos con fecha en ${anioRegla}`
                : `Familiares vivos con fecha documentada en ${anioRegla}`}{' '}
              ({edadesEnRegla.length})
            </span>
            <span className="text-[11px] text-[#8C7355]">
              Hito próximo: <strong className="text-[#1F2421]">{hitoMasCercano.familia.titular}</strong>
            </span>
          </div>

          {edadesEnRegla.length === 0 ? (
            <p className="text-xs text-[#8C7355] italic">
              No hay {soloBisabuelos ? 'bisabuelos' : 'personas'} con fecha documentada en {anioRegla}. Prueba otro año o desactiva el filtro de bisabuelos.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {edadesEnRegla.map((ed) => {
                const ramaObj = RAMAS.find((r) => r.id === ed.rama);
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => abrirPersonaPorId(ed.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                      ed.estado === 'nace'
                        ? 'bg-[#0F5F63]/12 text-[#0F5F63] border-[#0F5F63]/40 font-semibold'
                        : 'bg-[#FAF7F0] text-[#1F2421]/90 border-[#D8CFC2] hover:border-[#0F5F63]'
                    }`}
                    title={`${ed.nombreCorto} (${ed.rolGeneracional}) — Abrir ficha`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: ramaObj?.colorAcento || '#0F5F63' }}
                    />
                    <span className="font-medium">{ed.nombreCorto}</span>
                    <span className="font-mono text-[11px] text-[#0F5F63] font-semibold">
                      {ed.edadTexto}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Barra de controles y filtros (sticky discreta en escritorio) */}
      <div className="md:sticky md:top-[68px] z-20 archivo-card rounded-xl p-3.5 sm:p-4 bg-[#FCFBF8]/95 backdrop-blur-xs border border-[#D8CFC2] shadow-xs space-y-3">
        {/* Eras */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold mr-1">
            Era:
          </span>
          <button
            type="button"
            onClick={() => setEraActiva('todas')}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              eraActiva === 'todas'
                ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                : 'bg-[#FAF7F0] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            Todas las eras ({HITOS_PARALELOS.length})
          </button>
          {ERAS_HISTORICAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => setEraActiva(era.id)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                eraActiva === era.id
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FAF7F0] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
              title={era.resumen}
            >
              {era.etiqueta}{' '}
              <span className="font-mono text-[10px] opacity-75">({era.rango})</span>
            </button>
          ))}
        </div>

        {/* Ramas + Toggles */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-2 border-t border-[#EFEAE0]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold mr-1">
              Rama:
            </span>
            <button
              type="button"
              onClick={() => setRamaActiva('todas')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                ramaActiva === 'todas'
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FAF7F0] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
            >
              Todas
            </button>
            {RAMAS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRamaActiva(r.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  ramaActiva === r.id
                    ? 'text-[#F7F4EE] border-transparent'
                    : 'bg-[#FAF7F0] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
                }`}
                style={ramaActiva === r.id ? { backgroundColor: r.colorAcento } : undefined}
              >
                {r.nombre}
              </button>
            ))}
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSoloDecisivos((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                soloDecisivos
                  ? 'bg-[#8A6724] text-[#F7F4EE] border-[#8A6724]'
                  : 'bg-[#FAF7F0] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#8A6724]'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              Solo hitos decisivos
            </button>
            <button
              type="button"
              onClick={() => setSoloBisabuelos((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                soloBisabuelos
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FAF7F0] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              {soloBisabuelos ? 'Solo bisabuelos' : 'Todas las generaciones'}
            </button>
          </div>
        </div>
      </div>

      {/* Column legend (Desktop) */}
      <div className="hidden md:grid grid-cols-[1fr_92px_1fr] items-center gap-4 px-2">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#8C7355] font-semibold">
          <Globe className="w-4 h-4 text-[#8C7355]" />
          Historia del Mundo
        </div>
        <div className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6724] font-semibold">
          Año
        </div>
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#0F5F63] font-semibold">
          <Home className="w-4 h-4 text-[#0F5F63]" />
          Historia Familiar · Zavaro – Sarasa
        </div>
      </div>

      {/* Cuerpo principal en dos columnas sincronizadas */}
      {hitosFiltrados.length === 0 ? (
        <div className="archivo-card rounded-xl p-10 text-center space-y-3">
          <p className="font-serif text-2xl text-[#1F2421]">
            No hay hitos que coincidan con los filtros actuales
          </p>
          <button
            type="button"
            onClick={() => {
              setEraActiva('todas');
              setRamaActiva('todas');
              setSoloDecisivos(false);
            }}
            className="px-4 py-2 rounded-md bg-[#0F5F63] text-[#F7F4EE] text-sm font-semibold cursor-pointer"
          >
            Mostrar todos los hitos ({HITOS_PARALELOS.length})
          </button>
        </div>
      ) : (
        <div className="relative space-y-8">
          {/* Continuous vertical center line on desktop */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-px bg-[#D8CFC2]"
            aria-hidden="true"
          />

          {hitosFiltrados.map((hito) => {
            const ramaInfo = RAMAS.find((r) => r.id === hito.rama);
            const colorRama = ramaInfo?.colorAcento || '#0F5F63';
            const rutaId = resolverRutaId(hito);
            const edadesHito = calcularEdadesEnFecha(hito.anio, hito.mes, hito.dia, {
              fechaSoloAnio: hito.fechaSoloAnio,
              incluirFallecidosRecientes: true,
              soloBisabuelos,
            });
            const frisoAbierto = Boolean(frisosAbiertos[hito.id]);
            const resaltado = hitoResaltado === hito.id;

            return (
              <article
                key={hito.id}
                id={`hito-lp-${hito.id}`}
                className={`relative scroll-mt-36 rounded-xl transition-all ${
                  resaltado ? 'ring-2 ring-[#0F5F63] ring-offset-4 ring-offset-[#F7F4EE]' : ''
                }`}
              >
                {/* Mobile Date Pill */}
                <div className="md:hidden flex items-center gap-2 mb-2.5">
                  <span
                    className={`px-3 py-1 rounded-full font-mono text-xs font-bold ${
                      hito.esDestacado
                        ? 'bg-[#0F5F63] text-[#F7F4EE]'
                        : 'bg-[#EFEAE0] text-[#1F2421] border border-[#D8CFC2]'
                    }`}
                  >
                    {hito.etiquetaFecha}
                  </span>
                  {hito.esDestacado && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#8A6724] font-semibold">
                      <Sparkles className="w-3 h-3" /> Hito decisivo
                    </span>
                  )}
                </div>

                {/* Two synchronized columns + center year pill */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_92px_1fr] gap-3 md:gap-4 items-stretch">
                  {/* Columna izquierda: Historia del Mundo */}
                  <div className="rounded-xl border border-[#D8CFC2] bg-[#EFEAE0]/60 p-4 sm:p-5 flex flex-col justify-between space-y-3 min-w-0">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="md:hidden px-1.5 py-0.5 rounded bg-[#8C7355] text-[#F7F4EE] font-mono text-[9px] uppercase tracking-wider font-bold">
                          Mundo
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#FCFBF8] border border-[#D8CFC2] text-[11px] font-semibold text-[#8C7355]">
                          {hito.mundo.ambito}
                        </span>
                        <span className="text-[11px] text-[#1F2421]/65 font-medium">
                          · {hito.mundo.region}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1F2421] leading-snug">
                        {hito.mundo.titular}
                      </h3>
                      <p className="text-sm text-[#1F2421]/82 leading-relaxed">
                        <TextoEnlazado
                          texto={hito.mundo.descripcion}
                          excluirSeccion="linea-tiempo"
                        />
                      </p>
                    </div>
                  </div>

                  {/* Pastilla central del año (Desktop) */}
                  <div className="hidden md:flex flex-col items-center justify-start pt-4 relative z-10">
                    <div
                      className={`px-2.5 py-1.5 rounded-full font-mono text-xs font-bold text-center shadow-xs border ${
                        hito.esDestacado
                          ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                          : 'bg-[#FCFBF8] text-[#1F2421] border-[#8C7355]/50'
                      }`}
                    >
                      {hito.anio}
                    </div>
                    {hito.etiquetaFecha !== String(hito.anio) && (
                      <span className="mt-1 text-[10px] font-mono text-[#8C7355] text-center leading-tight px-1">
                        {hito.etiquetaFecha}
                      </span>
                    )}
                    {hito.esDestacado && (
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#8A6724]" title="Hito decisivo" />
                    )}
                  </div>

                  {/* Columna derecha: Historia Familiar */}
                  <div
                    className="rounded-xl border border-[#D8CFC2] bg-[#FCFBF8] p-4 sm:p-5 space-y-3 min-w-0 shadow-xs"
                    style={{ borderLeftWidth: '4px', borderLeftColor: colorRama }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="md:hidden px-1.5 py-0.5 rounded bg-[#0F5F63] text-[#F7F4EE] font-mono text-[9px] uppercase tracking-wider font-bold">
                          Familia
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full text-[11px] font-semibold text-[#F7F4EE]"
                          style={{ backgroundColor: colorRama }}
                        >
                          {ramaInfo?.nombre}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#8C7355] font-medium">
                          <MapPin className="w-3 h-3 text-[#0F5F63] shrink-0" />
                          {hito.familia.lugar}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1F2421] leading-snug">
                        {hito.familia.titular}
                      </h3>
                      <p className="text-sm text-[#1F2421]/85 leading-relaxed">
                        <TextoEnlazado
                          texto={hito.familia.descripcion}
                          excluirSeccion="linea-tiempo"
                        />
                      </p>
                    </div>

                    {/* Optional Real Photo */}
                    {hito.familia.imagen && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox(
                            [
                              {
                                src: hito.familia.imagen!.src,
                                titulo: hito.familia.titular,
                                pie: hito.familia.imagen!.pie,
                                anio: hito.etiquetaFecha,
                                lugar: hito.familia.lugar,
                              },
                            ],
                            0
                          )
                        }
                        className="group relative block w-full overflow-hidden rounded-lg border border-[#D8CFC2] bg-[#EFEAE0] cursor-pointer text-left"
                      >
                        <img
                          src={hito.familia.imagen.src}
                          alt={hito.familia.imagen.pie}
                          loading="lazy"
                          className={`w-full max-h-52 object-cover ${
                            hito.familia.imagen.esRetratoVertical
                              ? 'object-top'
                              : 'object-center'
                          } group-hover:scale-[1.02] transition-transform duration-300`}
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1F2421]/80 text-[#F7F4EE] text-[11px]">
                          <ZoomIn className="w-3 h-3" /> Ampliar
                        </span>
                      </button>
                    )}

                    {/* Linked People Chips */}
                    {hito.familia.personasVinculadas.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {hito.familia.personasVinculadas.map((pv) => (
                          <button
                            key={pv.id}
                            type="button"
                            onClick={() => abrirPersonaPorId(pv.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <User className="w-3 h-3" />
                            {pv.nombre}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Discrete cross-section links */}
                    {(hito.familia.contextoId || rutaId) && (
                      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#EFEAE0] text-xs">
                        {hito.familia.contextoId && (
                          <button
                            type="button"
                            onClick={() => onIrAContexto(hito.familia.contextoId)}
                            className="inline-flex items-center gap-1 font-semibold text-[#0F5F63] hover:underline cursor-pointer"
                          >
                            <Landmark className="w-3.5 h-3.5" />
                            Ver en Contexto histórico
                          </button>
                        )}
                        {rutaId && (
                          <button
                            type="button"
                            onClick={() => onIrAMapaRuta(rutaId)}
                            className="inline-flex items-center gap-1 font-semibold text-[#8A6724] hover:underline cursor-pointer"
                          >
                            <Ship className="w-3.5 h-3.5" />
                            Ver ruta en el mapa
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Puente sincrónico + Friso de edades al pie de cada fila */}
                <div className="mt-2.5 space-y-2">
                  {hito.puenteSincronico && (
                    <p className="text-center font-display italic text-base sm:text-lg text-[#0F5F63] px-3">
                      «{hito.puenteSincronico}»
                    </p>
                  )}

                  {edadesHito.length > 0 && (
                    <div className="rounded-lg border border-[#E4DDD1] bg-[#FAF7F0]/90 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleFriso(hito.id)}
                        className="w-full px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EFEAE0]/60 transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                          <Users className="w-3.5 h-3.5 text-[#0F5F63]" />
                          ¿Qué edad tenían entonces? ({edadesHito.length})
                        </span>
                        {frisoAbierto ? (
                          <ChevronUp className="w-4 h-4 text-[#0F5F63] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#0F5F63] shrink-0" />
                        )}
                      </button>

                      {frisoAbierto && (
                        <div className="px-3.5 pb-3 pt-1 flex flex-wrap gap-1.5 border-t border-[#EFEAE0]">
                          {edadesHito.map((ed) => (
                            <button
                              key={ed.id}
                              type="button"
                              onClick={() => abrirPersonaPorId(ed.id)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                                ed.estado === 'nace'
                                  ? 'bg-[#0F5F63]/12 text-[#0F5F63] border-[#0F5F63]/40 font-semibold'
                                  : ed.estado === 'fallecido_reciente'
                                    ? 'bg-[#EFEAE0] text-[#8C7355] border-[#D8CFC2]'
                                    : 'bg-[#FCFBF8] text-[#1F2421]/85 border-[#D8CFC2] hover:border-[#0F5F63]'
                              }`}
                              title={`${ed.nombreCorto} · ${ed.rolGeneracional}`}
                            >
                              <span>{ed.nombreCorto}</span>
                              <span className="font-mono text-[11px] font-semibold text-[#0F5F63]">
                                {ed.edadTexto}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
