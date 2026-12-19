import type { RamaId } from './genealogia';

export type DestinoSeccion =
  | 'portada'
  | 'arbol'
  | 'travesias'
  | 'contexto'
  | 'linea-tiempo'
  | 'zabbar'
  | 'color'
  | 'vida'
  | 'audioteca'
  | 'galeria';

export interface HiloMemoria {
  id: string;
  numero: string;
  eyebrow: string;
  titulo: string;
  cita: string;
  relato: string;
  ramas: RamaId[];
  accion: {
    etiqueta: string;
    seccion: DestinoSeccion;
    ramaFiltro?: RamaId;
  };
  personasDestacadas: { id: string; nombre: string }[];
}

export interface TextoCabeceraSeccion {
  eyebrow: string;
  titulo: string;
  subtitulo?: string;
  entradilla: string;
}

export const TEXTOS_SECCIONES: Record<
  | 'portada'
  | 'arbol'
  | 'travesias'
  | 'contexto'
  | 'color'
  | 'vida'
  | 'audioteca'
  | 'galeria',
  TextoCabeceraSeccion
> = {
  portada: {
    eyebrow: 'Historia Familiar',
    titulo: 'Nuestras raíces entre cinco mundos',
    subtitulo: 'Familia Zavaro – Sarasa · 1627–2027',
    entradilla:
      'Desde la aljama medieval de Pedraza y las calles de Constantinopla hasta las fraguas de Remscheid, los solares del Pirineo aragonés, los talleres de Le Marche y la costa de Pontevedra: cuatro siglos de la familia Zavaro – Sarasa que confluyeron en Mar del Plata y emprendieron el regreso.',
  },
  arbol: {
    eyebrow: 'Linajes y parentescos verificados',
    titulo: 'Once generaciones con nombre propio',
    subtitulo: 'De Luther Böcker (1627) y la Sefarad medieval hasta la generación actual',
    entradilla:
      'Cada ficha reúne fechas, oficios, casas solares y vínculos familiares documentados entre 1998 y 2025 por Rafael Zavaro Böcker, para que ninguna rama quede aislada del tronco común.',
  },
  travesias: {
    eyebrow: 'Geografía de la memoria',
    titulo: 'Cartografía del exilio, las casas y el retorno',
    subtitulo: 'Nueve hitos y cuatro buques entre el Mediterráneo, el Atlántico Sur y Europa',
    entradilla:
      'Las rutas de esta familia unen puertos de partida, barrios de acogida y hogares construidos a ambos lados del océano: de Girona, Pedraza, Estambul, Remscheid, Ascara, Sant’Angelo in Vado y Pontevedra a Tandil, Mar del Plata y el regreso a España.',
  },
  contexto: {
    eyebrow: 'Historia social y migratoria · Siglos XIX–XXI',
    titulo: 'Contexto histórico',
    subtitulo: 'Cinco procesos estructurales, Mar del Plata y el ciclo del retorno',
    entradilla:
      'Análisis histórico y socioeconómico de las cinco regiones de partida —Galicia, Italia, Aragón, Sefarad/Imperio otomano y Alemania—, su convergencia en el despegue marplatense y el retorno a España.',
  },
  color: {
    eyebrow: 'Laboratorio de restauración cromática',
    titulo: 'El álbum familiar, devuelto a su luz',
    subtitulo: 'Diez fotografías restauradas a color desde el archivo de Mar del Plata',
    entradilla:
      'La recuperación del color sobre retratos de estudio, escenas domésticas y el patio maderero de Tiribelli Hnos. acerca la textura cotidiana de bisabuelos y abuelos sin alterar un rasgo de los originales en blanco y negro.',
  },
  vida: {
    eyebrow: 'Archivo en movimiento',
    titulo: 'Memoria viva',
    subtitulo: '«Cuando la fotografía antigua vuelve a respirar»',
    entradilla:
      'Piezas audiovisuales animadas a partir de retratos y postales reales de todas las ramas: desde Constantinopla en 1905, la piedra de Casa Custodio (1881) en Ascara y la Alemania de posguerra antes del Yapeyú hasta la mirada compartida de abuelos y bisabuelos y el aserradero Tiribelli Hnos. en Mar del Plata.',
  },
  audioteca: {
    eyebrow: 'Relatos sonoros · NotebookLM',
    titulo: 'Audioteca',
    subtitulo: 'Seis episodios para escuchar la historia de cada rama',
    entradilla:
      'Una introducción general y un relato dedicado a cada una de las cinco ramas familiares. Puedes reproducirlos aquí o activarlos mientras navegas por el Árbol, la Portada o el Contexto histórico.',
  },
  galeria: {
    eyebrow: 'Fondo fotográfico y patrimonial',
    titulo: 'Archivo documental: rostros, casas y memoria',
    subtitulo: 'Retratos en alta resolución, casas solares, paisajes históricos y reuniones familiares',
    entradilla:
      'Inventario visual completo de las cinco ramas: los rostros digitalizados de estudio, las piedras de Casa Custodio y Casa Escartín, la herrería de Scheiderstraße 28, las vistas de Constantinopla y los hogares marplatenses de Saavedra 2337 y 3 de Febrero 4071.',
  },
};

export const HILOS_MEMORIA: HiloMemoria[] = [
  {
    id: 'hilo-oficios-materia',
    numero: '01',
    eyebrow: 'Trabajo, saber y sustento',
    titulo: 'Los oficios de la materia',
    cita: '«Cada apellido y cada taller guarda la huella de unas manos que aprendieron a transformar la vid, el hierro, la piedra, la madera y el cuero.»',
    relato:
      'La memoria laboral comienza en la hipótesis etimológica del apellido Zavaro, que lo vincula al término árabe y judeoárabe żabbàr («podador de viñas» o vinatero), y prosigue en los protocolos de Pedraza con Yaco Zavaro, albardero, y el telar de Rabí Simanya. Siglos más tarde, Avraham Zavaro dirigió una fábrica de hilado en Constantinopla; en Remscheid, Arnold, Johann Peter, Gottlieb y Carl Gustav Böcker forjaron herramientas y cabrestantes desde 1848 en la fábrica Carl & Gustav Böcker, mientras en Hamburgo Joachim Kruße ejercía de maestro carpintero. En el Pirineo aragonés, los Sarasa y Garós cultivaron la tierra antes de que Antonio Gregorio Sarasa fundara en Mar del Plata la fábrica de gaseosas «La Atlántica» y la lavandina «La Tribuna»; al mismo tiempo, el zapatero Félix Tiribelli dejaba Sant’Angelo in Vado para que su hijo José «Pepe» y sus hermanos levantaran en 1905 la maderera y aserradero Tiribelli Hnos. Del comercio textil de Roberto Zavaro y Herta Böcker («Casa La Moda» y «Modas Ópera») y la arquitectura de Carlos David Zavaro y María Teresa Sarasa, ese pulso llega hoy a la odontología, la psicología, la sociología universitaria y la prótesis dental.',
    ramas: ['sefarad', 'alemania', 'aragon', 'italia', 'convergencia'],
    accion: {
      etiqueta: 'Recorrer los oficios en el árbol',
      seccion: 'arbol',
    },
    personasDestacadas: [
      { id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (żabbàr)' },
      { id: 'avraham-zavaro', nombre: 'Avraham Zavaro' },
      { id: 'gottlieb-bocker', nombre: 'Gottlieb Böcker' },
      { id: 'joachim-krusse', nombre: 'Joachim Kruße' },
      { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      { id: 'felice-tiribelli', nombre: 'Félix Tiribelli' },
      { id: 'giuseppe-tiribelli', nombre: 'José «Pepe» Tiribelli' },
      { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
    ],
  },
  {
    id: 'hilo-cuatro-buques',
    numero: '02',
    eyebrow: 'Travesías transatlánticas',
    titulo: 'Cuatro buques hacia el Atlántico Sur',
    cita: '«Cuatro barcos y dos travesías tempranas bastaron para que cinco geografías distantes terminaran respirando el mismo aire salino en Mar del Plata.»',
    relato:
      'Antes de que el siglo XX acelerara los embarques, Ignacio Sueiro y Purificación García dejaron Pontevedra hacia la costa bonaerense —donde en 1886 nació Josefa «Pepa» Sueyro en Mar de Ajó—, y en 1897 Félix Tiribelli (junio) y Agata Gostoli con sus hijos menores (diciembre) continuaron la cadena migratoria entre Sant’Angelo in Vado y Mar del Plata iniciada en 1886 por Antonio Valentini y María Zaccagni, tras el llamado de su yerno Alberto Dini (casado con María Tiribelli). Después llegaron los cuatro vapores documentados en el archivo: el Príncipe de Piemonte, en el que Antonio Gregorio Sarasa y Valentina Garós zarparon el 2 de noviembre de 1910 un mes después de casarse en Santa Cilia de Jaca; el Pincio, que trajo a Buenos Aires el 10 de julio de 1922 desde Marsella a Roberto Zavaro y Esther Pilosoff tras el fin del Imperio Otomano; el Jamaïque, en el que Johanna Herta Böcker —criada en Essen, residente desde los 15 años en Holanda y Bélgica y convertida al judaísmo a mediados de los años treinta— cruzó desde Hamburgo entre el 5 y el 16 de enero de 1937; y el buque argentino Yapeyú, que el 20 de julio de 1951 embarcó en Hamburgo a sus padres Max Kruße y Johanna Aline Böcker para reunir a tres generaciones junto al mar.',
    ramas: ['italia', 'galicia', 'aragon', 'sefarad', 'alemania'],
    accion: {
      etiqueta: 'Seguir las rutas en Travesías',
      seccion: 'travesias',
    },
    personasDestacadas: [
      { id: 'felice-tiribelli', nombre: 'Félix Tiribelli' },
      { id: 'agata-gostoli', nombre: 'Agata Gostoli' },
      { id: 'ignacio-sueiro', nombre: 'Ignacio Sueiro' },
      { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      { id: 'valentina-garos-sieso', nombre: 'Valentina Garós Sieso' },
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
    ],
  },
  {
    id: 'hilo-casas-nombre',
    numero: '03',
    eyebrow: 'Arquitectura del arraigo',
    titulo: 'Las casas que guardaron el nombre',
    cita: '«Cuando las partidas y los viajes dispersan a una familia, las fachadas de piedra, ladrillo o entramado conservan intacta la memoria de quienes habitaron dentro.»',
    relato:
      'El itinerario doméstico comienza en la calle de Mediavilla (hoy del Matadero) en la parroquia de Santo Domingo de Pedraza, donde los asientos de Juan Ferranz sitúan a don Yuto Savaron, y en los arrabales donde Levy Zavarron alquiló vivienda en 1429. En el Bergisches Land alemán permanecen la casa 402 y la casa 403 de Bruch, la casa 546 de Vieringhausen y la herrería fundada por Gottlieb Böcker en Scheiderstraße 28 (Remscheid). En el Pirineo oscense siguen en pie dos solares centenarios: Casa Custodio en Ascara (construida entre 1500 y 1600, con dintel de 1881 y conocida en Argentina como «La Tribuna», donde convivieron Mariano y José Sarasa junto a Vicenta y Martina Sánchez Calvo y sus doce hijos) y Casa Escartín, la casa amarilla de Calle Mayor 12 en Santa Cilia de Jaca transmitida por los Pueyo, Ascaso y Garós. Al otro lado del océano, dos direcciones de Mar del Plata sellaron la síntesis final: 3 de Febrero 4071, hogar de Antonio Sarasa y Mirta Esther Tiribelli, y Saavedra 2337, morada de Roberto Zavaro y Herta Böcker desde 1953 y de Carlos David Zavaro y María Teresa Sarasa con sus cinco hijos hasta 2022.',
    ramas: ['sefarad', 'alemania', 'aragon', 'convergencia'],
    accion: {
      etiqueta: 'Visitar los solares en la Galería',
      seccion: 'galeria',
    },
    personasDestacadas: [
      { id: 'johannes-anthonius-bocker', nombre: 'Johannes Anthonius Böcker' },
      { id: 'gottlieb-bocker', nombre: 'Gottlieb Böcker' },
      { id: 'custodio-sarasa', nombre: 'Custodio Sarasa' },
      { id: 'mariano-sarasa-antoni', nombre: 'Mariano Sarasa Antoni' },
      { id: 'lorenzo-pueyo-gairin', nombre: 'Lorenzo Pueyo Gairín' },
      { id: 'antonio-sarasa', nombre: 'Antonio Sarasa' },
      { id: 'mirta-esther-tiribelli', nombre: 'Mirta Esther Tiribelli' },
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
    ],
  },
  {
    id: 'hilo-diaspora-regreso',
    numero: '04',
    eyebrow: 'Cinco siglos en arco completo',
    titulo: 'Cinco siglos entre la diáspora y el regreso',
    cita: '«Se olvida a una persona recién cuando se olvida su nombre…»',
    relato:
      'El 31 de marzo de 1492 el Edicto de Granada obligó a los Zavaro de Pedraza y Cuéllar a tomar el camino de Portugal y, desde sus puertos, embarcar hacia el Imperio otomano. Durante cuatro siglos mantuvieron vivo el judeoespañol en los barrios de Balat, Hasköy y Ortaköy de Constantinopla, hasta que la Primera Guerra Mundial y la campaña de Galípoli —donde Avraham Zavaro falleció de escorbuto el 20 de enero de 1916— precipitaron el éxodo de Roberto en 1922. Quince años después, Herta Böcker dejaba Alemania en enero de 1937 tras abrazar el judaísmo; de su unión nacieron nuevos lazos que el 17 de diciembre de 1970 convergieron con las ramas aragonesa, italiana y gallega en el matrimonio de Carlos David Zavaro y María Teresa Sarasa. Entre 2000 y 2003 cuatro de sus cinco hijos retornaron a España (Marcos, Rafael, Eva y Ana), seguidos por sus padres el 12 de octubre de 2022. Los viajes familiares de reencuentro —a Remscheid en 2011, a Ascara y Santa Cilia en 2022–2023 y a Estambul y Pedraza en 2024, donde localizaron la lápida de Sinyoru Nahamias en Ortaköy— cierran un arco histórico de quinientos años.',
    ramas: ['sefarad', 'alemania', 'aragon', 'convergencia'],
    accion: {
      etiqueta: 'Leer el estudio Zabbar de Sefarad',
      seccion: 'zabbar',
    },
    personasDestacadas: [
      { id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' },
      { id: 'avraham-zavaro', nombre: 'Avraham Zavaro' },
      { id: 'sinyoru-nahamias', nombre: 'Sinyoru Nahamias' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
      { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
      { id: 'rafael-zavaro-bocker', nombre: 'Rafael Zavaro Böcker' },
    ],
  },
];

const PARENTESCOS_POR_GENERACION: Record<
  number,
  { romano: string; parentesco: string; contexto: string }
> = {
  1: {
    romano: 'I',
    parentesco: 'Décimos ascendientes',
    contexto: '1627 en Bruch (Remscheid) y raíz medieval sefardí en Girona y Pedraza',
  },
  2: {
    romano: 'II',
    parentesco: 'Novenos ascendientes',
    contexto: 'Siglos XVII–XVIII · Maestros de iglesia en el Bergisches Land',
  },
  3: {
    romano: 'III',
    parentesco: 'Octavos ascendientes',
    contexto: 'Siglo XVIII · Casa 402 de Bruch y gremios de herreros en Remscheid',
  },
  4: {
    romano: 'IV',
    parentesco: 'Séptimos ascendientes',
    contexto: 'Siglos XVIII–XIX · Remscheid y Casa Escartín en Santa Cilia de Jaca',
  },
  5: {
    romano: 'V',
    parentesco: 'Sextos ascendientes',
    contexto: 'Siglos XVIII–XIX · Herreros de Remscheid, Casa Custodio en Ascara y Binacua',
  },
  6: {
    romano: 'VI',
    parentesco: 'Quintos abuelos',
    contexto: 'Siglo XIX · Carl & Gustav Böcker (1848), Ascara y Sant’Angelo in Vado',
  },
  7: {
    romano: 'VII',
    parentesco: 'Tatarabuelos',
    contexto: 'Siglo XIX · Constantinopla, Remscheid, Hamburgo, Aragón, Le Marche y Pontevedra',
  },
  8: {
    romano: 'VIII',
    parentesco: 'Bisabuelos',
    contexto: '1878–1969 · De Europa y el Bósforo hacia la costa argentina y Mar del Plata',
  },
  9: {
    romano: 'IX',
    parentesco: 'Abuelos',
    contexto: '1899–2012 · Hogares de calle Saavedra 2337 y 3 de Febrero 4071 en Mar del Plata',
  },
  10: {
    romano: 'X',
    parentesco: 'Padres',
    contexto: '1941–2027 · Matrimonio Zavaro – Sarasa (1970) y retorno a España en 2022',
  },
  11: {
    romano: 'XI',
    parentesco: 'Hijos Zavaro – Sarasa',
    contexto: '1972–2027 · Generación actual entre España y Argentina',
  },
};

export function obtenerParentescoLegible(generacion: number): {
  romano: string;
  parentesco: string;
  contexto: string;
} {
  return (
    PARENTESCOS_POR_GENERACION[generacion] ?? {
      romano: String(generacion),
      parentesco: `Generación ${generacion}`,
      contexto: 'Archivo genealógico Zavaro – Sarasa (1627–2027)',
    }
  );
}
