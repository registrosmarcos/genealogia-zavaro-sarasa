import type { RamaId } from './genealogia';
import type { DestinoSeccion } from './relatosArticulados';

export type DestinoTermino =
  | { tipo: 'persona'; personaId: string }
  | { tipo: 'travesia'; hitoId: string }
  | { tipo: 'zabbar'; capituloId?: string }
  | { tipo: 'seccion'; seccion: DestinoSeccion; ramaFiltro?: RamaId };

export interface TerminoClave {
  id: string;
  patrones: string[];
  destino: DestinoTermino;
  descripcion: string;
  seccionDestino: DestinoSeccion;
}

export const TERMINOS_CLAVE: TerminoClave[] = [
  // --- Personas clave ---
  {
    id: 'persona-roberto-zavaro',
    patrones: ['Roberto Zavaro'],
    destino: { tipo: 'persona', personaId: 'roberto-zavaro' },
    descripcion: 'Abrir ficha biográfica de Roberto Zavaro (1899–1973)',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-herta-bocker',
    patrones: ['Johanna Herta Böcker', 'Herta Böcker'],
    destino: { tipo: 'persona', personaId: 'johanna-herta-bocker' },
    descripcion: 'Abrir ficha biográfica de Johanna Herta Böcker (1913–1986)',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-avraham-zavaro',
    patrones: ['Avraham Zavaro'],
    destino: { tipo: 'persona', personaId: 'avraham-zavaro' },
    descripcion: 'Abrir ficha biográfica de Avraham Zavaro (f. 1916)',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-sinyoru-nahamias',
    patrones: ['Sinyoru Nahamias'],
    destino: { tipo: 'persona', personaId: 'sinyoru-nahamias' },
    descripcion: 'Abrir ficha biográfica de Sinyoru Nahamias',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-luther-bocker',
    patrones: ['Luther Böcker'],
    destino: { tipo: 'persona', personaId: 'luther-bocker' },
    descripcion: 'Abrir ficha biográfica de Luther Böcker (1627)',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-carl-gustav-bocker',
    patrones: ['Carl Gustav Böcker', 'Carl & Gustav Böcker'],
    destino: { tipo: 'persona', personaId: 'carl-gustav-bocker' },
    descripcion: 'Abrir ficha de Carl Gustav Böcker y la fábrica de 1848',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-max-krusse',
    patrones: ['Max Kruße'],
    destino: { tipo: 'persona', personaId: 'max-krusse' },
    descripcion: 'Abrir ficha biográfica de Max Kruße',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-johanna-aline-bocker',
    patrones: ['Johanna Aline Böcker'],
    destino: { tipo: 'persona', personaId: 'johanna-aline-bocker' },
    descripcion: 'Abrir ficha biográfica de Johanna Aline Böcker',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-antonio-gregorio-sarasa',
    patrones: ['Antonio Gregorio Sarasa'],
    destino: { tipo: 'persona', personaId: 'antonio-gregorio-sarasa' },
    descripcion: 'Abrir ficha biográfica de Antonio Gregorio Sarasa',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-valentina-garos',
    patrones: ['Valentina Garós Sieso', 'Valentina Garós'],
    destino: { tipo: 'persona', personaId: 'valentina-garos-sieso' },
    descripcion: 'Abrir ficha biográfica de Valentina Garós Sieso',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-antonio-sarasa',
    patrones: ['Antonio Sarasa'],
    destino: { tipo: 'persona', personaId: 'antonio-sarasa' },
    descripcion: 'Abrir ficha biográfica de Antonio Sarasa',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-mirta-tiribelli',
    patrones: ['Mirta Esther Tiribelli', 'Mirta Tiribelli'],
    destino: { tipo: 'persona', personaId: 'mirta-esther-tiribelli' },
    descripcion: 'Abrir ficha biográfica de Mirta Esther Tiribelli',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-felice-tiribelli',
    patrones: ['Félix Tiribelli', 'Felice Tiribelli'],
    destino: { tipo: 'persona', personaId: 'felice-tiribelli' },
    descripcion: 'Abrir ficha biográfica de Félix (Felice) Tiribelli',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-agata-gostoli',
    patrones: ['Águeda Gostoli', 'Agata Gostoli'],
    destino: { tipo: 'persona', personaId: 'agata-gostoli' },
    descripcion: 'Abrir ficha biográfica de Águeda (Agata) Gostoli',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-giuseppe-tiribelli',
    patrones: ['José «Pepe» Tiribelli', 'Giuseppe «Pepe» Tiribelli', 'José Tiribelli'],
    destino: { tipo: 'persona', personaId: 'giuseppe-tiribelli' },
    descripcion: 'Abrir ficha biográfica de José «Pepe» Tiribelli',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-josefa-sueyro',
    patrones: ['Josefa «Pepa» Sueyro', 'Josefa Sueyro'],
    destino: { tipo: 'persona', personaId: 'josefa-sueyro' },
    descripcion: 'Abrir ficha biográfica de Josefa «Pepa» Sueyro',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-carlos-david',
    patrones: ['Carlos David Zavaro'],
    destino: { tipo: 'persona', personaId: 'carlos-david-zavaro' },
    descripcion: 'Abrir ficha biográfica de Carlos David Zavaro',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-maria-teresa',
    patrones: ['María Teresa Sarasa'],
    destino: { tipo: 'persona', personaId: 'maria-teresa-sarasa' },
    descripcion: 'Abrir ficha biográfica de María Teresa Sarasa',
    seccionDestino: 'arbol',
  },
  {
    id: 'persona-rafael',
    patrones: ['Rafael Zavaro Böcker', 'Rafael Böcker Zavaro'],
    destino: { tipo: 'persona', personaId: 'rafael-zavaro-bocker' },
    descripcion: 'Abrir ficha de Rafael Böcker Zavaro',
    seccionDestino: 'arbol',
  },

  // --- Estudio del apellido (Zabbar de Sefarad) ---
  {
    id: 'zabbar-etimologia',
    patrones: ['żabbàr', 'Zabbar de Sefarad'],
    destino: { tipo: 'zabbar', capituloId: 'cap-etimologia' },
    descripcion: 'Leer estudio etimológico en Zabbar de Sefarad',
    seccionDestino: 'zabbar',
  },
  {
    id: 'zabbar-kennicott',
    patrones: ['Biblia de Kennicott'],
    destino: { tipo: 'zabbar', capituloId: 'cap-sefarad' },
    descripcion: 'Ver la Biblia de Kennicott en Zabbar de Sefarad',
    seccionDestino: 'zabbar',
  },
  {
    id: 'zabbar-pedraza',
    patrones: ['aljama medieval de Pedraza', 'aljama de Pedraza', 'Rabí Simanya', 'Yaco Zavaro'],
    destino: { tipo: 'zabbar', capituloId: 'cap-pedraza' },
    descripcion: 'Leer el capítulo de Pedraza en Zabbar de Sefarad',
    seccionDestino: 'zabbar',
  },
  {
    id: 'zabbar-1492',
    patrones: ['Edicto de 1492', 'Decreto de 1492', 'expulsión de 1492'],
    destino: { tipo: 'zabbar', capituloId: 'cap-diaspora' },
    descripcion: 'Leer sobre el exilio de 1492 en Zabbar de Sefarad',
    seccionDestino: 'zabbar',
  },

  // --- Lugares, casas solares y barcos (Travesías) ---
  {
    id: 'travesia-girona',
    patrones: ['Girona'],
    destino: { tipo: 'travesia', hitoId: 'girona-sefarad' },
    descripcion: 'Ver Girona en Ruta de las travesías',
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-pedraza',
    patrones: ['Pedraza'],
    destino: { tipo: 'travesia', hitoId: 'pedraza-aljama' },
    descripcion: 'Ver Pedraza en Ruta de las travesías',
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-constantinopla',
    patrones: ['Constantinopla', 'Galípoli', 'Hasköy', 'Balat', 'vapor Pincio', 'Pincio'],
    destino: { tipo: 'travesia', hitoId: 'constantinopla-galipoli' },
    descripcion: 'Ver Constantinopla, Galípoli y el vapor Pincio en Travesías',
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-remscheid',
    patrones: ['Scheiderstraße 28', 'Remscheid', 'Hamburgo', 'Jamaïque', 'Yapeyú'],
    destino: { tipo: 'travesia', hitoId: 'remscheid-hamburgo' },
    descripcion: 'Ver Remscheid, Hamburgo y los buques Jamaïque / Yapeyú en Travesías',
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-ascara',
    patrones: [
      'Casa Custodio',
      'Casa Escartín',
      'Santa Cilia de Jaca',
      'Santa Cilia',
      'Ascara',
      'Príncipe de Piemonte',
    ],
    destino: { tipo: 'travesia', hitoId: 'ascara-santa-cilia' },
    descripcion: 'Ver Ascara, Santa Cilia y las casas solares del Pirineo en Travesías',
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-italia',
    patrones: ["Sant'Angelo in Vado", 'Sant’Angelo in Vado', 'Le Marche'],
    destino: { tipo: 'travesia', hitoId: 'sant-angelo-in-vado' },
    descripcion: "Ver Sant'Angelo in Vado (Le Marche) en Travesías",
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-galicia',
    patrones: ['Pontevedra'],
    destino: { tipo: 'travesia', hitoId: 'pontevedra-galicia' },
    descripcion: 'Ver Pontevedra (Galicia) en Travesías',
    seccionDestino: 'travesias',
  },
  {
    id: 'travesia-mdp',
    patrones: [
      'Saavedra 2337',
      '3 de Febrero 4071',
      'Tiribelli Hnos.',
      'Mar del Plata',
    ],
    destino: { tipo: 'travesia', hitoId: 'mar-del-plata-convergencia' },
    descripcion: 'Ver la convergencia en Mar del Plata en Travesías',
    seccionDestino: 'travesias',
  },
];
