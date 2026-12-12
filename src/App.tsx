import { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Home,
  GitBranch,
  Compass,
  BookOpen,
  Images,
  Type,
  Palette,
  Sparkles,
} from 'lucide-react';
import { METADATOS_PROYECTO, PERSONAS } from './data/genealogia';
import type { Persona, RamaId } from './data/genealogia';
import { PortadaSection } from './components/PortadaSection';
import { ArbolSection } from './components/ArbolSection';
import { TravesiasSection } from './components/TravesiasSection';
import { ZabbarSection } from './components/ZabbarSection';
import { MemoriaColorSection } from './components/MemoriaColorSection';
import { CobrandoVidaSection } from './components/CobrandoVidaSection';
import { GaleriaSection } from './components/GaleriaSection';
import { PersonaModal } from './components/PersonaModal';
import { LightboxModal } from './components/LightboxModal';
import type { LightboxItem } from './components/LightboxModal';

type SectionId =
  | 'portada'
  | 'arbol'
  | 'travesias'
  | 'zabbar'
  | 'color'
  | 'vida'
  | 'galeria';

const NAV_ITEMS: { id: SectionId; label: string; icon: typeof Home }[] = [
  { id: 'portada', label: 'Portada', icon: Home },
  { id: 'arbol', label: 'Árbol', icon: GitBranch },
  { id: 'travesias', label: 'Travesías', icon: Compass },
  { id: 'zabbar', label: 'Zabbar de Sefarad', icon: BookOpen },
  { id: 'color', label: 'Fotos a Color', icon: Palette },
  { id: 'vida', label: 'Cobrando vida', icon: Sparkles },
  { id: 'galeria', label: 'Galería', icon: Images },
];

const VALID_SECTIONS: SectionId[] = [
  'portada',
  'arbol',
  'travesias',
  'zabbar',
  'color',
  'vida',
  'galeria',
];

export default function App() {
  const [seccion, setSeccion] = useState<SectionId>('portada');
  const [ramaArbol, setRamaArbol] = useState<RamaId | 'todas'>('todas');
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [lecturaGrande, setLecturaGrande] = useState(false);
  const [personaActiva, setPersonaActiva] = useState<Persona | null>(null);
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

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

  const irASeccion = (dest: SectionId) => {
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

  const abrirPersona = (p: Persona) => {
    setPersonaActiva(p);
    window.history.replaceState(null, '', `#persona/${p.id}`);
  };

  const cerrarPersona = () => {
    setPersonaActiva(null);
    window.history.replaceState(null, '', `#${seccion}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1F2421]">
      {/* Sticky Archival Header */}
      <header className="sticky top-0 z-30 bg-[#F7F4EE]/95 backdrop-blur-xs border-b border-[#D8CFC2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => irASeccion('portada')}
            className="text-left group cursor-pointer shrink-0"
          >
            <span className="font-serif text-lg sm:text-xl font-semibold text-[#1F2421] group-hover:text-[#0F5F63] transition-colors block leading-tight">
              Zavaro – Sarasa
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7355] block">
              Archivo Familiar · {METADATOS_PROYECTO.periodo}
            </span>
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
                  className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activo
                      ? 'bg-[#0F5F63] text-[#F7F4EE]'
                      : 'text-[#1F2421]/80 hover:text-[#0F5F63] hover:bg-[#EFEAE0]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Global Text Size + Mobile Drawer */}
          <div className="flex items-center gap-2">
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
        {seccion === 'portada' && (
          <PortadaSection
            onNavigateSection={(dest) => irASeccion(dest)}
            onSelectRama={irARamaEnArbol}
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
          />
        )}
        {seccion === 'arbol' && (
          <ArbolSection
            ramaActiva={ramaArbol}
            onChangeRama={setRamaArbol}
            onSelectPersona={abrirPersona}
          />
        )}
        {seccion === 'travesias' && (
          <TravesiasSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
          />
        )}
        {seccion === 'zabbar' && (
          <ZabbarSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onSelectPersona={abrirPersona}
          />
        )}
        {seccion === 'color' && (
          <MemoriaColorSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onSelectPersona={abrirPersona}
            onGoToVida={() => irASeccion('vida')}
          />
        )}
        {seccion === 'vida' && (
          <CobrandoVidaSection onSelectPersona={abrirPersona} />
        )}
        {seccion === 'galeria' && (
          <GaleriaSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
            onGoToColor={() => irASeccion('color')}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#D8CFC2] bg-[#EFEAE0]/70 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-display italic text-lg text-[#0F5F63]">
              {METADATOS_PROYECTO.lema}
            </p>
            <p className="text-xs sm:text-sm text-[#1F2421]/70 mt-1">
              Archivo genealógico {METADATOS_PROYECTO.titulo} ({METADATOS_PROYECTO.periodo}) ·
              Elaborado por {METADATOS_PROYECTO.autorInvestigacion}
            </p>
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
              Cobrando vida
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

      {/* Person Dossier Modal */}
      {personaActiva && (
        <PersonaModal
          persona={personaActiva}
          onClose={cerrarPersona}
          onSelectPersona={abrirPersona}
          onOpenLightbox={(item) => setLightbox({ items: [item], index: 0 })}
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
  );
}
