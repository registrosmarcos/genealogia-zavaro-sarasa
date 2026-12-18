import { Suspense, lazy, useEffect, useState } from 'react';
import {
  Menu,
  X,
  Home,
  GitBranch,
  Compass,
  Landmark,
  BookOpen,
  Images,
  Type,
  Palette,
  Sparkles,
  Headphones,
  Search,
  Clock,
} from 'lucide-react';
import { METADATOS_PROYECTO, PERSONAS } from './data/genealogia';
import type { Persona, RamaId } from './data/genealogia';
import type { EpisodioAudio } from './data/audioteca';
import { obtenerAudioDeRama } from './data/audioteca';
import type { DestinoSeccion } from './data/relatosArticulados';
import { NavegacionContext } from './context/NavegacionContext';
import { PortadaSection } from './components/PortadaSection';
import { PersonaModal } from './components/PersonaModal';
import { LightboxModal } from './components/LightboxModal';
import type { LightboxItem } from './components/LightboxModal';
import { EmblemaFamiliar } from './components/EmblemaFamiliar';
import { BuscadorGlobalModal } from './components/BuscadorGlobalModal';
import { ReproductorAudioGlobal } from './components/ReproductorAudioGlobal';

const ArbolSection = lazy(() =>
  import('./components/ArbolSection').then((m) => ({ default: m.ArbolSection }))
);
const TravesiasSection = lazy(() =>
  import('./components/TravesiasSection').then((m) => ({ default: m.TravesiasSection }))
);
const ContextoHistoricoSection = lazy(() =>
  import('./components/ContextoHistoricoSection').then((m) => ({
    default: m.ContextoHistoricoSection,
  }))
);
const LineaTiempoParalela = lazy(() =>
  import('./components/LineaTiempoParalela').then((m) => ({
    default: m.LineaTiempoParalela,
  }))
);
const ZabbarSection = lazy(() =>
  import('./components/ZabbarSection').then((m) => ({ default: m.ZabbarSection }))
);
const MemoriaColorSection = lazy(() =>
  import('./components/MemoriaColorSection').then((m) => ({
    default: m.MemoriaColorSection,
  }))
);
const CobrandoVidaSection = lazy(() =>
  import('./components/CobrandoVidaSection').then((m) => ({
    default: m.CobrandoVidaSection,
  }))
);
const AudiotecaSection = lazy(() =>
  import('./components/AudiotecaSection').then((m) => ({ default: m.AudiotecaSection }))
);
const GaleriaSection = lazy(() =>
  import('./components/GaleriaSection').then((m) => ({ default: m.GaleriaSection }))
);

type SectionId = DestinoSeccion;

const NAV_ITEMS: { id: SectionId; label: string; shortLabel?: string; icon: typeof Home }[] = [
  { id: 'portada', label: 'Portada', icon: Home },
  { id: 'arbol', label: 'Árbol', icon: GitBranch },
  { id: 'travesias', label: 'Travesías', icon: Compass },
  { id: 'contexto', label: 'Contexto histórico', shortLabel: 'Contexto', icon: Landmark },
  { id: 'linea-tiempo', label: 'Línea de tiempo', shortLabel: 'Línea', icon: Clock },
  { id: 'zabbar', label: 'Zabbar de Sefarad', shortLabel: 'Zabbar', icon: BookOpen },
  { id: 'color', label: 'Fotos a Color', shortLabel: 'Color', icon: Palette },
  { id: 'vida', label: 'Memoria viva', icon: Sparkles },
  { id: 'audioteca', label: 'Audioteca', icon: Headphones },
  { id: 'galeria', label: 'Galería', icon: Images },
];

const VALID_SECTIONS: SectionId[] = [
  'portada',
  'arbol',
  'travesias',
  'contexto',
  'linea-tiempo',
  'zabbar',
  'color',
  'vida',
  'audioteca',
  'galeria',
];

export default function App() {
  const [seccion, setSeccion] = useState<SectionId>('portada');
  const [ramaArbol, setRamaArbol] = useState<RamaId | 'todas'>('todas');
  const [hitoTravesiaObjetivo, setHitoTravesiaObjetivo] = useState<string | null>(null);
  const [rutaMapaObjetivo, setRutaMapaObjetivo] = useState<string | null>(null);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [lecturaGrande, setLecturaGrande] = useState(false);
  const [buscadorAbierto, setBuscadorAbierto] = useState(false);
  const [personaActiva, setPersonaActiva] = useState<Persona | null>(null);
  const [historialPersonas, setHistorialPersonas] = useState<Persona[]>([]);
  const [audioActivo, setAudioActivo] = useState<EpisodioAudio | null>(null);
  const [reproduciendoAudio, setReproduciendoAudio] = useState(false);
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  const activarAudio = (audio: EpisodioAudio) => {
    if (audioActivo?.id === audio.id) {
      setReproduciendoAudio((prev) => !prev);
    } else {
      setAudioActivo(audio);
      setReproduciendoAudio(true);
    }
  };

  // Sync URL hash for shareable links (#arbol, #persona/roberto-zavaro, etc.)
  useEffect(() => {
    const aplicarHash = () => {
      const raw = window.location.hash.replace(/^#/, '');
      if (!raw) return;
      if (raw.startsWith('persona/')) {
        const pid = raw.slice('persona/'.length);
        const found = PERSONAS.find((p) => p.id === pid);
        if (found) {
          setSeccion((prev) => (prev === 'portada' ? 'arbol' : prev));
          setPersonaActiva(found);
        }
        return;
      }
      if (VALID_SECTIONS.includes(raw as SectionId)) {
        setSeccion(raw as SectionId);
      }
    };
    aplicarHash();
    window.addEventListener('hashchange', aplicarHash);
    return () => window.removeEventListener('hashchange', aplicarHash);
  }, []);

  // Global font-size accessibility toggle
  useEffect(() => {
    document.documentElement.classList.toggle('lectura-grande', lecturaGrande);
  }, [lecturaGrande]);

  // Global Ctrl+K / Cmd+K shortcut for BuscadorGlobalModal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setBuscadorAbierto((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const irASeccion = (dest: SectionId, ramaFiltro?: RamaId) => {
    if (ramaFiltro) {
      setRamaArbol(ramaFiltro);
    }
    setSeccion(dest);
    setMenuMovilAbierto(false);
    if (window.location.hash !== `#${dest}`) {
      window.history.replaceState(null, '', `#${dest}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const irARamaEnArbol = (rama: RamaId) => {
    setRamaArbol(rama);
    irASeccion('arbol');
  };

  const abrirPersona = (p: Persona, guardarEnHistorial = true) => {
    if (guardarEnHistorial && personaActiva && personaActiva.id !== p.id) {
      setHistorialPersonas((prev) => [...prev, personaActiva]);
    } else if (!personaActiva) {
      setHistorialPersonas([]);
    }
    setPersonaActiva(p);
    window.history.replaceState(null, '', `#persona/${p.id}`);
  };

  const volverPersonaAnterior = () => {
    setHistorialPersonas((prev) => {
      if (prev.length === 0) return prev;
      const anterior = prev[prev.length - 1];
      setPersonaActiva(anterior);
      window.history.replaceState(null, '', `#persona/${anterior.id}`);
      return prev.slice(0, -1);
    });
  };

  const cerrarPersona = () => {
    setPersonaActiva(null);
    setHistorialPersonas([]);
    window.history.replaceState(null, '', `#${seccion}`);
  };

  const irATravesia = (hitoId: string) => {
    setPersonaActiva(null);
    setHistorialPersonas([]);
    setHitoTravesiaObjetivo(hitoId);
    setSeccion('travesias');
    setMenuMovilAbierto(false);
    window.history.replaceState(null, '', '#travesias');
  };

  const irAPersonaPorId = (personaId: string) => {
    const found = PERSONAS.find((p) => p.id === personaId);
    if (found) {
      abrirPersona(found, true);
    }
  };

  const irACapituloZabbar = (capituloId?: string) => {
    setPersonaActiva(null);
    setHistorialPersonas([]);
    setSeccion('zabbar');
    setMenuMovilAbierto(false);
    window.history.replaceState(null, '', '#zabbar');
    if (capituloId) {
      setTimeout(() => {
        const el = document.getElementById(capituloId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const reproducirAudioDeRama = (rama: RamaId | 'todas') => {
    activarAudio(obtenerAudioDeRama(rama));
  };

  const irAContextoCapitulo = (contextoId?: string) => {
    const mapaCapitulos: Record<string, string> = {
      'ctx-galicia': 'cap-galicia',
      'ctx-italia': 'cap-italia',
      'ctx-aragon': 'cap-aragon',
      'ctx-sefarad': 'cap-sefarad',
      'ctx-alemania': 'cap-alemania',
      'ctx-convergencia-retorno': 'cap-convergencia',
    };
    setPersonaActiva(null);
    setHistorialPersonas([]);
    setSeccion('contexto');
    setMenuMovilAbierto(false);
    window.history.replaceState(null, '', '#contexto');
    const targetId = contextoId ? mapaCapitulos[contextoId] || contextoId : undefined;
    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const irAMapaConRuta = (rutaId?: string) => {
    setPersonaActiva(null);
    setHistorialPersonas([]);
    setHitoTravesiaObjetivo(null);
    setRutaMapaObjetivo(rutaId || null);
    setSeccion('travesias');
    setMenuMovilAbierto(false);
    window.history.replaceState(null, '', '#travesias');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <NavegacionContext.Provider
      value={{
        irASeccion: (dest, ramaFiltro) => {
          setPersonaActiva(null);
          setHistorialPersonas([]);
          irASeccion(dest, ramaFiltro);
        },
        irATravesia,
        irAPersonaPorId,
        irACapituloZabbar,
        reproducirAudioDeRama,
      }}
    >
    <div
      className={`min-h-screen flex flex-col bg-[#F7F4EE] text-[#1F2421] ${
        audioActivo ? 'pb-20' : ''
      }`}
    >
      {/* Sticky Archival Header */}
      <header className="sticky top-0 z-30 bg-[#F7F4EE]/95 backdrop-blur-xs border-b border-[#D8CFC2]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => irASeccion('portada')}
            className="text-left group cursor-pointer min-w-0 flex items-center gap-2 sm:gap-2.5"
          >
            <EmblemaFamiliar className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 transition-transform group-hover:scale-105" />
            <div className="min-w-0">
              <span className="font-serif text-base sm:text-xl font-semibold text-[#1F2421] group-hover:text-[#0F5F63] transition-colors block leading-tight truncate">
                Zavaro – Sarasa
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[#8C7355] block truncate">
                Archivo Familiar · {METADATOS_PROYECTO.periodo}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const activo = seccion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => irASeccion(item.id)}
                  title={item.label}
                  className={`inline-flex items-center gap-1.5 px-2 2xl:px-2.5 py-1.5 rounded-md text-[13px] 2xl:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activo
                      ? 'bg-[#0F5F63] text-[#F7F4EE]'
                      : 'text-[#1F2421]/80 hover:text-[#0F5F63] hover:bg-[#EFEAE0]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.shortLabel ? (
                    <>
                      <span className="2xl:hidden">{item.shortLabel}</span>
                      <span className="hidden 2xl:inline">{item.label}</span>
                    </>
                  ) : (
                    item.label
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Global Search + Font Size + Mobile Drawer */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setBuscadorAbierto(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421]/85 hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
              title="Buscar en todo el archivo (Ctrl + K)"
              aria-label="Abrir buscador global"
            >
              <Search className="w-3.5 h-3.5 text-[#0F5F63]" />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="hidden 2xl:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#EFEAE0] text-[#8C7355] border border-[#D8CFC2]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setLecturaGrande((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                lecturaGrande
                  ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                  : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
              }`}
              title="Cambiar tamaño de letra para lectura cómoda"
              aria-label="Cambiar tamaño de letra"
            >
              <Type className="w-3.5 h-3.5" />
              <span>{lecturaGrande ? 'A-' : 'A+'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuMovilAbierto((v) => !v)}
              className="xl:hidden p-2 rounded-md border border-[#D8CFC2] text-[#1F2421] hover:bg-[#EFEAE0] cursor-pointer"
              aria-label={menuMovilAbierto ? 'Cerrar menú' : 'Abrir menú'}
            >
              {menuMovilAbierto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuMovilAbierto && (
          <nav
            className="xl:hidden border-t border-[#D8CFC2] bg-[#FCFBF8] px-4 py-3 space-y-1 shadow-md"
            aria-label="Navegación móvil"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const activo = seccion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => irASeccion(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-base font-semibold transition-colors cursor-pointer ${
                    activo
                      ? 'bg-[#0F5F63] text-[#F7F4EE]'
                      : 'text-[#1F2421] hover:bg-[#EFEAE0]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-6xl mx-auto px-4 py-20 text-center text-sm font-mono uppercase tracking-[0.18em] text-[#8C7355]">
              Cargando sección del archivo…
            </div>
          }
        >
        {seccion === 'portada' && (
          <PortadaSection
            onNavigateSection={(dest, ramaFiltro) => irASeccion(dest, ramaFiltro)}
            onSelectRama={irARamaEnArbol}
            onSelectPersona={(p) => abrirPersona(p)}
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            audioActivo={audioActivo}
            reproduciendoAudio={reproduciendoAudio}
            onPlayAudio={activarAudio}
          />
        )}
        {seccion === 'arbol' && (
          <ArbolSection
            ramaActiva={ramaArbol}
            onChangeRama={setRamaArbol}
            onSelectPersona={(p) => abrirPersona(p)}
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            audioActivo={audioActivo}
            reproduciendoAudio={reproduciendoAudio}
            onPlayAudio={activarAudio}
            onIrAAudioteca={() => irASeccion('audioteca')}
          />
        )}
        {seccion === 'travesias' && (
          <TravesiasSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onSelectPersona={(p) => abrirPersona(p)}
            audioActivo={audioActivo}
            reproduciendoAudio={reproduciendoAudio}
            onPlayAudio={activarAudio}
            hitoObjetivo={hitoTravesiaObjetivo}
            onConsumedHitoObjetivo={() => setHitoTravesiaObjetivo(null)}
            rutaObjetivo={rutaMapaObjetivo}
            onConsumedRutaObjetivo={() => setRutaMapaObjetivo(null)}
            onIrAContexto={irAContextoCapitulo}
          />
        )}
        {seccion === 'contexto' && (
          <ContextoHistoricoSection
            onSelectPersona={(p) => abrirPersona(p)}
            onNavigateSection={(dest, ramaFiltro) => irASeccion(dest, ramaFiltro)}
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            audioActivo={audioActivo}
            reproduciendoAudio={reproduciendoAudio}
            onPlayAudio={activarAudio}
          />
        )}
        {seccion === 'linea-tiempo' && (
          <LineaTiempoParalela
            onSelectPersona={(p) => abrirPersona(p)}
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onIrAContexto={irAContextoCapitulo}
            onIrAMapaRuta={irAMapaConRuta}
          />
        )}
        {seccion === 'zabbar' && (
          <ZabbarSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onSelectPersona={(p) => abrirPersona(p)}
            audioActivo={audioActivo}
            reproduciendoAudio={reproduciendoAudio}
            onPlayAudio={activarAudio}
          />
        )}
        {seccion === 'color' && (
          <MemoriaColorSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onSelectPersona={(p) => abrirPersona(p)}
            onGoToVida={() => irASeccion('vida')}
          />
        )}
        {seccion === 'vida' && (
          <CobrandoVidaSection onSelectPersona={(p) => abrirPersona(p)} />
        )}
        {seccion === 'audioteca' && (
          <AudiotecaSection
            audioActivo={audioActivo}
            reproduciendo={reproduciendoAudio}
            onPlayAudio={activarAudio}
            onNavigateSection={(dest, ramaFiltro) => irASeccion(dest, ramaFiltro)}
          />
        )}
        {seccion === 'galeria' && (
          <GaleriaSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onGoToColor={() => irASeccion('color')}
          />
        )}
        </Suspense>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#D8CFC2] bg-[#EFEAE0]/70 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5">
            <EmblemaFamiliar className="w-10 h-10 shrink-0 hidden sm:block" />
            <div>
              <p className="font-display italic text-lg text-[#0F5F63]">
                {METADATOS_PROYECTO.lema}
              </p>
              <p className="text-xs sm:text-sm text-[#1F2421]/70 mt-1">
                Archivo genealógico {METADATOS_PROYECTO.titulo} ({METADATOS_PROYECTO.periodo}) ·{' '}
                {METADATOS_PROYECTO.creditosWeb}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold text-[#8C7355]">
            <button
              type="button"
              onClick={() => irASeccion('arbol')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Árbol
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('travesias')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Travesías
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('contexto')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Contexto histórico
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('linea-tiempo')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Línea de tiempo
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('zabbar')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Zabbar de Sefarad
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('color')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Fotos a Color
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('vida')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Memoria viva
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('audioteca')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Audioteca
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => irASeccion('galeria')}
              className="hover:text-[#0F5F63] cursor-pointer"
            >
              Galería
            </button>
          </div>
        </div>
      </footer>

      {/* Global Search Modal */}
      <BuscadorGlobalModal
        abierto={buscadorAbierto}
        onClose={() => setBuscadorAbierto(false)}
        onNavigateSection={(dest) => irASeccion(dest)}
        onSelectPersona={(p) => abrirPersona(p)}
        onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
        onPlayAudio={activarAudio}
      />

      {/* Global Persistent Audio Player */}
      <ReproductorAudioGlobal
        audioActivo={audioActivo}
        reproduciendo={reproduciendoAudio}
        onTogglePlay={() => setReproduciendoAudio((v) => !v)}
        onSetReproduciendo={setReproduciendoAudio}
        onSelectAudio={(audio) => {
          setAudioActivo(audio);
          setReproduciendoAudio(true);
        }}
        onClose={() => {
          setReproduciendoAudio(false);
          setAudioActivo(null);
        }}
        onIrAAudioteca={() => irASeccion('audioteca')}
      />

      {/* Person Dossier Modal */}
      {personaActiva && (
        <PersonaModal
          persona={personaActiva}
          personaAnterior={
            historialPersonas.length > 0
              ? historialPersonas[historialPersonas.length - 1]
              : undefined
          }
          onVolverAnterior={volverPersonaAnterior}
          onClose={cerrarPersona}
          onSelectPersona={(p) => abrirPersona(p, true)}
          onSelectCorrelativa={(p) => abrirPersona(p, false)}
          onOpenLightbox={(item) => setLightbox({ items: [item], index: 0 })}
          onGoToColor={() => {
            cerrarPersona();
            irASeccion('color');
          }}
          onGoToVida={() => {
            cerrarPersona();
            irASeccion('vida');
          }}
          onGoToTravesias={() => {
            cerrarPersona();
            irASeccion('travesias');
          }}
          audioActivo={audioActivo}
          reproduciendoAudio={reproduciendoAudio}
          onPlayAudio={activarAudio}
        />
      )}

      {/* Fullscreen Archival Lightbox */}
      {lightbox && (
        <LightboxModal
          items={lightbox.items}
          currentIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          onNavigate={(newIdx) =>
            setLightbox((prev) => (prev ? { ...prev, index: newIdx } : null))
          }
        />
      )}
    </div>
    </NavegacionContext.Provider>
  );
}
