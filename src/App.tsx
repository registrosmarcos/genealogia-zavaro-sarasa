import { useState } from 'react';
import {
  Menu,
  X,
  Home,
  GitBranch,
  Compass,
  BookOpen,
  Images,
} from 'lucide-react';
import { METADATOS_PROYECTO } from './data/genealogia';
import type { Persona, RamaId } from './data/genealogia';
import { PortadaSection } from './components/PortadaSection';
import { ArbolSection } from './components/ArbolSection';
import { TravesiasSection } from './components/TravesiasSection';
import { ZabbarSection } from './components/ZabbarSection';
import { GaleriaSection } from './components/GaleriaSection';
import { PersonaModal } from './components/PersonaModal';
import { LightboxModal } from './components/LightboxModal';
import type { LightboxItem } from './components/LightboxModal';

type SectionId = 'portada' | 'arbol' | 'travesias' | 'zabbar' | 'galeria';

const NAV_ITEMS: { id: SectionId; label: string; icon: typeof Home }[] = [
  { id: 'portada', label: 'Portada y Documental', icon: Home },
  { id: 'arbol', label: 'Árbol Genealógico', icon: GitBranch },
  { id: 'travesias', label: 'Travesías y Casas', icon: Compass },
  { id: 'zabbar', label: 'Zabbar de Sefarad', icon: BookOpen },
  { id: 'galeria', label: 'Galería', icon: Images },
];

export default function App() {
  const [seccion, setSeccion] = useState<SectionId>('portada');
  const [ramaArbol, setRamaArbol] = useState<RamaId | 'todas'>('todas');
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [personaActiva, setPersonaActiva] = useState<Persona | null>(null);
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  const irASeccion = (dest: SectionId) => {
    setSeccion(dest);
    setMenuMovilAbierto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const irARamaEnArbol = (rama: RamaId) => {
    setRamaArbol(rama);
    irASeccion('arbol');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1F2421]">
      {/* Sticky Archival Header */}
      <header className="sticky top-0 z-30 bg-[#F7F4EE]/95 backdrop-blur-xs border-b border-[#D8CFC2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => irASeccion('portada')}
            className="text-left group cursor-pointer"
          >
            <span className="font-serif text-lg sm:text-xl font-semibold text-[#1F2421] group-hover:text-[#0F5F63] transition-colors block leading-tight">
              Zavaro – Sarasa
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7355] block">
              Archivo Familiar · {METADATOS_PROYECTO.periodo}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const activo = seccion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => irASeccion(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                    activo
                      ? 'bg-[#0F5F63] text-[#F7F4EE]'
                      : 'text-[#1F2421]/80 hover:text-[#0F5F63] hover:bg-[#EFEAE0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuMovilAbierto((v) => !v)}
            className="md:hidden p-2.5 rounded-md border border-[#D8CFC2] text-[#1F2421] hover:bg-[#EFEAE0] cursor-pointer"
            aria-label={menuMovilAbierto ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuMovilAbierto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuMovilAbierto && (
          <nav
            className="md:hidden border-t border-[#D8CFC2] bg-[#FCFBF8] px-4 py-3 space-y-1 shadow-md"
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
          />
        )}
        {seccion === 'arbol' && (
          <ArbolSection
            ramaActiva={ramaArbol}
            onChangeRama={setRamaArbol}
            onSelectPersona={(p) => setPersonaActiva(p)}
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
          />
        )}
        {seccion === 'galeria' && (
          <GaleriaSection
            onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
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
          onClose={() => setPersonaActiva(null)}
          onSelectPersona={(p) => setPersonaActiva(p)}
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
