import { METADATOS_PROYECTO, RAMAS, PERSONAS, GALERIA } from './data/genealogia';

export default function App() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#1F2421] p-8">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-[#8C7355]">{METADATOS_PROYECTO.periodo}</p>
        <h1 className="text-4xl font-semibold text-[#0F5F63] mt-2">{METADATOS_PROYECTO.titulo}</h1>
        <p className="italic mt-3 text-lg">{METADATOS_PROYECTO.lema}</p>
        <p className="mt-6 text-sm text-[#1F2421]/80">
          Base cargada: {RAMAS.length} bloques de ramas, {PERSONAS.length} fichas biográficas, {GALERIA.length} piezas de archivo.
        </p>
      </div>
    </main>
  );
}
