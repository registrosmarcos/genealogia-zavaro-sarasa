import { PERSONAS, type Persona, type RamaId } from './genealogia';
import type { TextoCabeceraSeccion } from './relatosArticulados';

export type EraId =
  | 'raices'
  | 'siglo-xix'
  | 'gran-oleada'
  | 'posguerra-convergencia'
  | 'retorno';

export interface EraHistorica {
  id: EraId;
  etiqueta: string;
  rango: string;
  resumen: string;
}

export type AmbitoMundial =
  | 'Politica y guerras'
  | 'Migracion y leyes'
  | 'Economia y sociedad'
  | 'Argentina y Mar del Plata'
  | 'Cultura y memoria';

export interface LadoMundial {
  titular: string;
  descripcion: string;
  ambito: AmbitoMundial;
  region: string;
}

export interface LadoFamiliar {
  titular: string;
  descripcion: string;
  lugar: string;
  personasVinculadas: { id: string; nombre: string }[];
  barcosIds?: string[];
  rutaId?: string;
  contextoId?: string;
  hitoId?: string;
  imagen?: {
    src: string;
    pie: string;
    esRetratoVertical?: boolean;
  };
}

export interface HitoParalelo {
  id: string;
  /** Año numérico principal para ordenar y vincular con la regla interactiva */
  anio: number;
  /** Mes y día exactos opcionales para calcular edades con precisión */
  mes?: number;
  dia?: number;
  /** Si el hito solo conoce el año (p. ej. 1848), marca aproximación en edades por mes */
  fechaSoloAnio?: boolean;
  etiquetaFecha: string;
  era: EraId;
  rama: RamaId;
  esDestacado?: boolean;
  /** Nota breve opcional que resume el cruce entre ambos planos */
  puenteSincronico?: string;
  mundo: LadoMundial;
  familia: LadoFamiliar;
}

export interface EdadEnMomento {
  id: string;
  nombreCorto: string;
  rolGeneracional: string;
  generacion: number;
  rama: RamaId;
  edadTexto: string;
  edadNumero: number | null;
  estado: 'vivo' | 'nace' | 'fallecido_reciente';
  anioNacimiento: number;
  anioFallecimiento?: number;
}

export const CABECERA_LINEA_PARALELA: TextoCabeceraSeccion = {
  eyebrow: 'Sincronía entre el mundo y el hogar',
  titulo: 'Historia del Mundo vs. Historia Familiar',
  subtitulo: 'Cuatro siglos leídos en dos columnas paralelas (1422–2025)',
  entradilla:
    'Ninguna biografía sucede al margen de su época. Esta vista enfrenta en paralelo los acontecimientos políticos, bélicos, económicos y migratorios de Europa, el Mediterráneo y la Argentina con los momentos exactos de la familia Zavaro – Sarasa —mostrando, en cada fecha, qué edad exacta tenían los bisabuelos, abuelos y tatarabuelos con fecha documentada.',
};

export const ERAS_HISTORICAS: EraHistorica[] = [
  {
    id: 'raices',
    etiqueta: 'Sefarad y Edad Moderna',
    rango: '1422 – 1799',
    resumen: 'Protocolos de Pedraza, Edicto de 1492 y los primeros Böcker en Bruch (Remscheid).',
  },
  {
    id: 'siglo-xix',
    etiqueta: 'Industrialización y redes',
    rango: '1800 – 1899',
    resumen: 'Revoluciones de 1848, unificaciones europeas, ferrocarril marplatense y primeras partidas.',
  },
  {
    id: 'gran-oleada',
    etiqueta: 'Travesías y guerras mundiales',
    rango: '1900 – 1945',
    resumen: 'Príncipe de Piemonte (1910), Galípoli (1916), Pincio (1922), Jamaïque (1937) y II Guerra Mundial.',
  },
  {
    id: 'posguerra-convergencia',
    etiqueta: 'Posguerra y Mar del Plata',
    rango: '1946 – 1989',
    resumen: 'Yapeyú (1951), Saavedra 2337, «La Atlántica» y boda Zavaro – Sarasa (1970).',
  },
  {
    id: 'retorno',
    etiqueta: 'Quinto centenario y retorno',
    rango: '1990 – 2025',
    resumen: '«Bella eres Granada» (1992), crisis de 2001 y regreso a España cinco siglos después.',
  },
];

export const HITOS_PARALELOS: HitoParalelo[] = [
  {
    id: 'lp-1422-pedraza',
    anio: 1422,
    fechaSoloAnio: true,
    etiquetaFecha: '1422 – 1430',
    era: 'raices',
    rama: 'sefarad',
    puenteSincronico: 'La aljama prosperaba en vida cotidiana antes de los decretos de expulsión.',
    mundo: {
      titular: 'Castilla bajo el reinado de Juan II',
      descripcion:
        'En la Corona de Castilla de comienzos del siglo XV, las aljamas hebreas recuperan cierta estabilidad tras los pogromos de 1391 y se integran en la vida económica y notarial de villas de señorío.',
      ambito: 'Economia y sociedad',
      region: 'Corona de Castilla',
    },
    familia: {
      titular: 'Los Zavaro en los protocolos de Juan Ferranz',
      descripcion:
        'Los registros notariales de Pedraza (Segovia) documentan a Yaco Zavaro (albardero), Orobella, Rabí Simanya, don Yuto Savaron, Çag (recaudador de la martiniega), Levy y Abraham Zavaro.',
      lugar: 'Pedraza, Segovia',
      personasVinculadas: [{ id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' }],
      hitoId: 'pedraza-aljama',
      imagen: {
        src: './images/historicas/juderia_medieval_pedraza.jpg',
        pie: 'Antigua judería medieval de Pedraza (Segovia).',
      },
    },
  },
  {
    id: 'lp-1492-expulsion',
    anio: 1492,
    mes: 3,
    dia: 31,
    etiquetaFecha: '31 de marzo de 1492',
    era: 'raices',
    rama: 'sefarad',
    esDestacado: true,
    puenteSincronico: 'El mismo año que abre el mapa atlántico expulsa a la familia hacia Oriente.',
    mundo: {
      titular: 'Edicto de Granada y apertura del Atlántico',
      descripcion:
        'Tras la toma de Granada (enero de 1492), los Reyes Católicos firman el Decreto de la Alhambra ordenando la conversión o expulsión de los judíos de Castilla y Aragón. Meses después, Colón llega a América.',
      ambito: 'Migracion y leyes',
      region: 'España y Mediterráneo',
    },
    familia: {
      titular: 'Caravana de Pedraza y Cuéllar hacia Portugal',
      descripcion:
        'Con el bloqueo inmobiliario del condestable Bernardino de Velasco, Rabí Simanya (ya octogenario) parte al exilio dejando contratos a su hermano bautizado Fernán Gómez de la Cueva, camino de Portugal.',
      lugar: 'Pedraza y Cuéllar → Portugal',
      personasVinculadas: [{ id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' }],
      rutaId: 'ruta-diaspora-1492',
      contextoId: 'ctx-sefarad',
      hitoId: 'pedraza-aljama',
    },
  },
  {
    id: 'lp-1496-portugal',
    anio: 1496,
    fechaSoloAnio: true,
    etiquetaFecha: '1496 – 1497',
    era: 'raices',
    rama: 'sefarad',
    mundo: {
      titular: 'Expulsión y conversión forzosa en Portugal',
      descripcion:
        'El rey Manuel I cierra el refugio portugués y fuerza la salida o el bautismo de los judíos refugiados; el Imperio otomano abre sus puertos a las comunidades sefardíes.',
      ambito: 'Migracion y leyes',
      region: 'Portugal e Imperio otomano',
    },
    familia: {
      titular: 'Asentamiento de cuatro siglos en Constantinopla',
      descripcion:
        'Por los puertos portugueses (Oporto, Lisboa, Lagos, Faro), la diáspora sefardí alcanza el Bósforo y arraiga en Balat, Hasköy y Ortaköy manteniendo vivo el judeoespañol (ladino).',
      lugar: 'Constantinopla (Estambul)',
      personasVinculadas: [{ id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' }],
      rutaId: 'ruta-diaspora-1492',
      hitoId: 'constantinopla-galipoli',
    },
  },
  {
    id: 'lp-1627-luther',
    anio: 1627,
    fechaSoloAnio: true,
    etiquetaFecha: '1627',
    era: 'raices',
    rama: 'alemania',
    esDestacado: true,
    puenteSincronico: 'Mientras Europa arde en la Guerra de los Treinta Años, inicia la línea continua de Remscheid.',
    mundo: {
      titular: 'Guerra de los Treinta Años en el mundo germánico',
      descripcion:
        'Europa Central atraviesa uno de los conflictos religiosos y dinásticos más devastadores de la Edad Moderna (1618–1648), que transforma el equilibrio de los territorios luteranos y católicos.',
      ambito: 'Politica y guerras',
      region: 'Sacro Imperio / Prusia',
    },
    familia: {
      titular: 'Nacimiento de Luther Böcker en Bruch',
      descripcion:
        'En el núcleo rural y protoindustrial de Bruch (Remscheid, Ducado de Prusia) nace el ancestro directo más antiguo documentado de las once generaciones continuas del archivo.',
      lugar: 'Bruch, Remscheid (Alemania)',
      personasVinculadas: [{ id: 'luther-bocker', nombre: 'Luther Böcker' }],
      hitoId: 'remscheid-hamburgo',
    },
  },
  {
    id: 'lp-1702-kirchmeister',
    anio: 1702,
    fechaSoloAnio: true,
    etiquetaFecha: '1702 – 1739',
    era: 'raices',
    rama: 'alemania',
    mundo: {
      titular: 'Consolidación del Reino de Prusia y auge gremial',
      descripcion:
        'Proclamado el Reino de Prusia en 1701, las comarcas del Bergisches Land desarrollan una tupida red de herrerías especializadas en herramientas, limas y sierras.',
      ambito: 'Economia y sociedad',
      region: 'Reino de Prusia',
    },
    familia: {
      titular: 'Johann Böcker, Maestro de Iglesia (Kirchmeister)',
      descripcion:
        'Hijo de Luther, administra durante 37 años el fondo parroquial de Bruch y rinde cuentas ante el Concejo; su hijo Arnold se consagra al oficio gremial de herrero (Bogknieschmied).',
      lugar: 'Bruch, Remscheid',
      personasVinculadas: [
        { id: 'johann-bocker', nombre: 'Johann Böcker' },
        { id: 'arnold-bocker', nombre: 'Arnold Böcker' },
      ],
    },
  },
  {
    id: 'lp-1839-ascara',
    anio: 1839,
    fechaSoloAnio: true,
    etiquetaFecha: '1839',
    era: 'siglo-xix',
    rama: 'aragon',
    mundo: {
      titular: 'Fin de la Primera Guerra Carlista y desamortización',
      descripcion:
        'En España concluye la Primera Guerra Carlista (Convenio de Vergara, 1839) mientras las leyes desamortizadoras ponen en subasta bienes y montes eclesiásticos.',
      ambito: 'Economia y sociedad',
      region: 'España (Aragón)',
    },
    familia: {
      titular: 'Custodio Sarasa adquiere tierras de San Juan de la Peña',
      descripcion:
        'El titular de Casa Custodio (Ascara) compra tierras y monte de pino en la desamortización del Real Monasterio de San Juan de la Peña, consolidando el patrimonio rural del solar.',
      lugar: 'Ascara, Huesca (Aragón)',
      personasVinculadas: [{ id: 'custodio-sarasa', nombre: 'Custodio Sarasa' }],
      hitoId: 'ascara-santa-cilia',
      imagen: {
        src: './images/familia/02_casa_custodio_ascara_aspecto_actual.png',
        pie: 'Casa Custodio («La Tribuna») en Ascara, solar de los Sarasa.',
      },
    },
  },
  {
    id: 'lp-1848-bocker',
    anio: 1848,
    mes: 3,
    dia: 18,
    fechaSoloAnio: true,
    etiquetaFecha: '1848',
    era: 'siglo-xix',
    rama: 'alemania',
    esDestacado: true,
    puenteSincronico: 'El año de las revoluciones liberales alemanas nace la fábrica que aún lleva el apellido Böcker.',
    mundo: {
      titular: 'Revoluciones alemanas («Primavera de los Pueblos»)',
      descripcion:
        'Una oleada de revoluciones liberales y nacionales sacude Europa y los Estados alemanes (marzo de 1848, Parlamento de Fráncfort), acelerando la modernización industrial renana.',
      ambito: 'Politica y guerras',
      region: 'Confederación Germánica',
    },
    familia: {
      titular: 'Fundación de la fábrica Carl & Gustav Böcker',
      descripcion:
        'Gottlieb Böcker (33–34 años) funda en Scheiderstraße 28 (Remscheid) la fábrica artesanal de cabrestantes (Windenfabrik) Carl & Gustav Böcker, origen industrial de la rama alemana.',
      lugar: 'Scheiderstraße 28, Remscheid',
      personasVinculadas: [
        { id: 'gottlieb-bocker', nombre: 'Gottlieb Böcker' },
        { id: 'carl-gustav-bocker', nombre: 'Carl Gustav Böcker' },
      ],
      contextoId: 'ctx-alemania',
      hitoId: 'remscheid-hamburgo',
      imagen: {
        src: './images/familia/01_herreria_scheiderstrasse_28_remscheid.png',
        pie: 'Herrería y fábrica Carl & Gustav Böcker, Scheiderstraße 28 (Remscheid).',
      },
    },
  },
  {
    id: 'lp-1860-marche',
    anio: 1860,
    fechaSoloAnio: true,
    etiquetaFecha: '1860',
    era: 'siglo-xix',
    rama: 'italia',
    mundo: {
      titular: 'Anexión de Le Marche al Reino de Italia',
      descripcion:
        'Durante el Risorgimento, la región de Le Marche pasa de los Estados Pontificios al nuevo Reino de Italia, abriendo un ciclo de reajustes fiscales y agrarios para las comunidades apeninas.',
      ambito: 'Politica y guerras',
      region: 'Italia (Le Marche)',
    },
    familia: {
      titular: 'Los Tiribelli en Sant’Angelo in Vado',
      descripcion:
        'Leopoldo Tiribelli y Mariana Ridarelli habitan Sant’Angelo in Vado mientras su hijo Félix (17–18 años) se forma en el oficio artesanal de zapatero que luego precedería al salto atlántico.',
      lugar: "Sant'Angelo in Vado, Pesaro e Urbino",
      personasVinculadas: [
        { id: 'leopoldo-tiribelli', nombre: 'Leopoldo Tiribelli' },
        { id: 'felice-tiribelli', nombre: 'Félix Tiribelli' },
      ],
      contextoId: 'ctx-italia',
    },
  },
  {
    id: 'lp-1871-hamburgo',
    anio: 1871,
    mes: 4,
    dia: 2,
    etiquetaFecha: '2 de abril de 1871',
    era: 'siglo-xix',
    rama: 'alemania',
    mundo: {
      titular: 'Proclamación del Imperio Alemán',
      descripcion:
        'Pocos meses después de la proclamación del II Reich en enero de 1871 tras la guerra franco-prusiana, Hamburgo vive una expansión portuaria y comercial sin precedentes.',
      ambito: 'Politica y guerras',
      region: 'Imperio Alemán',
    },
    familia: {
      titular: 'Boda de Joachim Kruße y Anna Reimers',
      descripcion:
        'El maestro carpintero Joachim Heinrich Christoph Kruße (25 años) y Anna Margaretha Dorothea Reimers (21 años) contraen matrimonio en Hamburgo; allí nacería Max Kruße en 1885.',
      lugar: 'Hamburgo, Alemania',
      personasVinculadas: [
        { id: 'joachim-krusse', nombre: 'Joachim Kruße' },
        { id: 'anna-reimers', nombre: 'Anna Reimers' },
      ],
      imagen: {
        src: './images/familia/12_retrato_joachim_heinrich_christoph_krusse.png',
        pie: 'Joachim Heinrich Christoph Kruße (1846–), maestro carpintero en Hamburgo.',
        esRetratoVertical: true,
      },
    },
  },
  {
    id: 'lp-1881-ascara',
    anio: 1881,
    fechaSoloAnio: true,
    etiquetaFecha: '1881',
    era: 'siglo-xix',
    rama: 'aragon',
    mundo: {
      titular: 'Restauración borbónica y expansión agroexportadora argentina',
      descripcion:
        'Mientras la España rural afronta los límites de la agricultura de montaña, Argentina consolida el modelo agroexportador y la Ley Avellaneda (1876) atrae millones de europeos.',
      ambito: 'Argentina y Mar del Plata',
      region: 'España y Argentina',
    },
    familia: {
      titular: 'El dintel de 1881 en Casa Custodio',
      descripcion:
        'Se talla la fecha «AÑO 1881» en el dintel de piedra de Casa Custodio (Ascara), testimonio aún en pie de la convivencia de Mariano y José Sarasa con las hermanas Sánchez Calvo y sus doce hijos.',
      lugar: 'Ascara, Huesca',
      personasVinculadas: [
        { id: 'mariano-sarasa-antoni', nombre: 'Mariano Sarasa Antoni' },
        { id: 'custodio-sarasa', nombre: 'Custodio Sarasa' },
      ],
      imagen: {
        src: './images/familia/05_casa_custodio_ascara_inscripcion_1881.png',
        pie: 'Inscripción «AÑO 1881» tallada en el dintel de Casa Custodio.',
      },
    },
  },
  {
    id: 'lp-1886-mdp-galicia',
    anio: 1886,
    mes: 10,
    dia: 6,
    etiquetaFecha: '1886',
    era: 'siglo-xix',
    rama: 'galicia',
    esDestacado: true,
    puenteSincronico: 'El mismo año que el tren llega a Mar del Plata nacen en dos continentes dos bisabuelos clave.',
    mundo: {
      titular: 'El Ferrocarril Sud llega a Mar del Plata',
      descripcion:
        'Fundada en 1874 como poblado saladeril, la llegada del ferrocarril en septiembre de 1886 transforma a Mar del Plata en un polo constructivo, balneario y portuario capaz de absorber inmigración masiva.',
      ambito: 'Argentina y Mar del Plata',
      region: 'Mar del Plata, Argentina',
    },
    familia: {
      titular: 'Nacen Josefa Sueyro (Mar de Ajó) y Antonio Gregorio Sarasa (Ascara)',
      descripcion:
        'Los gallegos Ignacio Sueiro y Purificación García ya estaban instalados en la costa bonaerense al nacer Josefa «Pepa» (6/10/1886); cinco meses antes nacía Antonio Gregorio Sarasa en Ascara (9/5/1886).',
      lugar: 'Mar de Ajó (Arg.) · Ascara (Esp.)',
      personasVinculadas: [
        { id: 'josefa-sueyro', nombre: 'Josefa «Pepa» Sueyro' },
        { id: 'ignacio-sueiro', nombre: 'Ignacio Sueiro' },
        { id: 'purificacion-garcia', nombre: 'Purificación García' },
        { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      ],
      rutaId: 'ruta-galicia-1886',
      contextoId: 'ctx-galicia',
      imagen: {
        src: './images/historicas/mar_del_plata_sud.jpg',
        pie: 'Histórica Estación Mar del Plata Sud, motor urbano desde 1886.',
      },
    },
  },
  {
    id: 'lp-1897-tiribelli',
    anio: 1897,
    mes: 12,
    dia: 18,
    etiquetaFecha: 'Junio – diciembre de 1897',
    era: 'siglo-xix',
    rama: 'italia',
    esDestacado: true,
    puenteSincronico: 'La crisis agraria italiana y las cartas desde Mar del Plata activan la cadena vadesa.',
    mundo: {
      titular: 'Éxodo masivo italiano y auge del Hotel Bristol en Mar del Plata',
      descripcion:
        'Las transformaciones económicas de la Italia posunitaria impulsan salidas masivas desde Le Marche, mientras la construcción de chalets y hoteles multiplica la demanda de oficios en Mar del Plata.',
      ambito: 'Economia y sociedad',
      region: 'Italia → Mar del Plata',
    },
    familia: {
      titular: 'Félix Tiribelli y Agata Gostoli cruzan el Atlántico',
      descripcion:
        'Guiados por las cartas de su yerno Alberto Dini, Félix (55 años) viaja el 17/6/1897 y Agata (49 años) llega el 18/12/1897 junto a sus hijos menores, incluido José «Pepe» Tiribelli (19 años).',
      lugar: "Sant'Angelo in Vado → Mar del Plata",
      personasVinculadas: [
        { id: 'felice-tiribelli', nombre: 'Félix Tiribelli' },
        { id: 'agata-gostoli', nombre: 'Agata Gostoli' },
        { id: 'giuseppe-tiribelli', nombre: 'José «Pepe» Tiribelli' },
      ],
      rutaId: 'ruta-italia-1897',
      contextoId: 'ctx-italia',
      hitoId: 'sant-angelo-in-vado',
      imagen: {
        src: './images/familia/21_retrato_figlio_di_felice_tiribelli.png',
        pie: 'Figlio di Felice (Félix) Tiribelli (1842–1922).',
        esRetratoVertical: true,
      },
    },
  },
  {
    id: 'lp-1898-constantinopla',
    anio: 1898,
    mes: 5,
    dia: 15,
    etiquetaFecha: '15 de mayo de 1898',
    era: 'siglo-xix',
    rama: 'sefarad',
    mundo: {
      titular: 'Vísperas del fin de siglo en el Imperio otomano y España',
      descripcion:
        'Mientras España pierde sus últimas colonias americanas (1898), la comunidad sefardí de Constantinopla aún goza del marco comunitario tradicional de los millet antes de las reformas de 1909.',
      ambito: 'Cultura y memoria',
      region: 'Constantinopla / España',
    },
    familia: {
      titular: 'Boda de Avraham Zavaro y Sinyoru Nahamias',
      descripcion:
        'El registro de la Comunidad Judía de Turquía asienta el enlace (23 Iyar 5658) entre el industrial textil Avraham Zavaro y Sinyoru Nahamias; al año siguiente nace su primogénito Roberto (15/8/1899).',
      lugar: 'Constantinopla (Estambul)',
      personasVinculadas: [
        { id: 'avraham-zavaro', nombre: 'Avraham Zavaro' },
        { id: 'sinyoru-nahamias', nombre: 'Sinyoru Nahamias' },
        { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
      ],
      imagen: {
        src: './images/familia/11_retrato_sinyoru_eugenia_nahamias.png',
        pie: 'Sinyoru (Eugenia) Nahamias (†1944, Estambul).',
        esRetratoVertical: true,
      },
    },
  },
  {
    id: 'lp-1905-tiribelli-hnos',
    anio: 1905,
    mes: 6,
    dia: 1,
    fechaSoloAnio: true,
    etiquetaFecha: '1905',
    era: 'gran-oleada',
    rama: 'italia',
    mundo: {
      titular: 'Años de expansión urbana en la Argentina precentenaria',
      descripcion:
        'En 1905 —año de la Revolución rusa y del auge editorial y balneario porteño—, Mar del Plata crece aceleradamente en edificación, madera y obras portuarias.',
      ambito: 'Argentina y Mar del Plata',
      region: 'Mar del Plata / Mundo',
    },
    familia: {
      titular: 'Fundación de Tiribelli Hnos. en Mar del Plata',
      descripcion:
        'A ocho años de su llegada, José «Pepe» Tiribelli (26–27 años) y sus hermanos fundan la carpintería y aserradero industrial Tiribelli Hnos. (Rioja 2163 y luego Av. Independencia 2301).',
      lugar: 'Mar del Plata, Argentina',
      personasVinculadas: [{ id: 'giuseppe-tiribelli', nombre: 'José «Pepe» Tiribelli' }],
      hitoId: 'sant-angelo-in-vado',
      imagen: {
        src: './images/familia/tiribelli_hnos_camiones.jpg',
        pie: 'Camiones y aserradero de Tiribelli Hnos. en Mar del Plata.',
      },
    },
  },
  {
    id: 'lp-1910-aragon',
    anio: 1910,
    mes: 11,
    dia: 2,
    etiquetaFecha: '2 de noviembre de 1910',
    era: 'gran-oleada',
    rama: 'aragon',
    esDestacado: true,
    puenteSincronico: 'La Argentina del Centenario coincide con la salida de los recién casados de Ascara y Santa Cilia.',
    mundo: {
      titular: 'Centenario argentino y presión militar en España',
      descripcion:
        'Argentina celebra el Centenario de la Revolución de Mayo en su pico histórico de inmigración europea. En España pesan la crisis rural pirenaica y las levas para la guerra del Rif (1909).',
      ambito: 'Migracion y leyes',
      region: 'Aragón → Argentina',
    },
    familia: {
      titular: 'Embarque en el vapor Príncipe de Piemonte',
      descripcion:
        'Un mes después de casarse en Santa Cilia (1/10/1910), Antonio Gregorio Sarasa (24 años) y Valentina Garós Sieso (19 años) zarpan rumbo a la Argentina, donde fundarían «La Atlántica» y la lavandina «La Tribuna».',
      lugar: 'Barcelona → Buenos Aires → Mar del Plata',
      personasVinculadas: [
        { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
        { id: 'valentina-garos-sieso', nombre: 'Valentina Garós Sieso' },
      ],
      barcosIds: ['principe-de-piemonte'],
      rutaId: 'ruta-principe-de-piemonte',
      contextoId: 'ctx-aragon',
      imagen: {
        src: './images/familia/17_retrato_antonio_gregorio_sarasa_sanchez.png',
        pie: 'Antonio Gregorio Sarasa Sánchez (1886–1937).',
        esRetratoVertical: true,
      },
    },
  },
  {
    id: 'lp-1913-herta',
    anio: 1913,
    mes: 8,
    dia: 15,
    etiquetaFecha: '15 de agosto de 1913',
    era: 'gran-oleada',
    rama: 'alemania',
    mundo: {
      titular: 'Vísperas de la Primera Guerra Mundial y guerras balcánicas',
      descripcion:
        'Último verano de paz en Europa occidental mientras las guerras balcánicas (1912–1913) sacuden ya el entorno otomano de los Zavaro en Constantinopla.',
      ambito: 'Politica y guerras',
      region: 'Europa / Imperio otomano',
    },
    familia: {
      titular: 'Nacimiento de Johanna Herta Böcker en Düsseldorf',
      descripcion:
        'Nace la hija de Johanna Aline Böcker (29 años), reconocida en diciembre de 1913 por Max Kruße (28 años). Ese mismo día cumplía 14 años en Estambul su futuro esposo Roberto Zavaro (ambos nacieron un 15 de agosto).',
      lugar: 'Düsseldorf, Imperio Alemán',
      personasVinculadas: [
        { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
        { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
        { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      ],
    },
  },
  {
    id: 'lp-1916-galipoli',
    anio: 1916,
    mes: 1,
    dia: 20,
    etiquetaFecha: '20 de enero de 1916',
    era: 'gran-oleada',
    rama: 'sefarad',
    esDestacado: true,
    puenteSincronico: 'Once días después del final de la batalla de Galípoli muere el bisabuelo Avraham Zavaro.',
    mundo: {
      titular: 'Fin de la campaña de Galípoli (I Guerra Mundial)',
      descripcion:
        'Tras la abolición en 1909 del impuesto de exención militar (bedel-i askeri), las minorías no musulmanas sirven en el ejército otomano. El 9 de enero de 1916 concluye la evacuación aliada de Galípoli.',
      ambito: 'Politica y guerras',
      region: 'Dardanelos / Imperio otomano',
    },
    familia: {
      titular: 'Muerte de Avraham Zavaro (sepultado en Hasköy)',
      descripcion:
        'Movilizado durante la guerra, Avraham Zavaro muere de escorbuto dejando viuda a Sinyoru Nahamias y huérfano al joven Roberto (16 años). Cinco meses después nacería Antonio Sarasa al otro lado del mundo (4/7/1916).',
      lugar: 'Constantinopla / Galípoli',
      personasVinculadas: [
        { id: 'avraham-zavaro', nombre: 'Avraham Zavaro' },
        { id: 'sinyoru-nahamias', nombre: 'Sinyoru Nahamias' },
        { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
      ],
      contextoId: 'ctx-sefarad',
      hitoId: 'constantinopla-galipoli',
      imagen: {
        src: './images/familia/10_lapida_sefardi_rama_zavaro.png',
        pie: 'Lápida sefardí en hebreo de la rama Zavaro.',
      },
    },
  },
  {
    id: 'lp-1922-pincio',
    anio: 1922,
    mes: 7,
    dia: 10,
    etiquetaFecha: '10 de julio de 1922',
    era: 'gran-oleada',
    rama: 'sefarad',
    esDestacado: true,
    puenteSincronico: 'En pleno derrumbe del Imperio otomano, el ladino tiende un puente hacia Buenos Aires.',
    mundo: {
      titular: 'Ocupación aliada de Constantinopla y cuotas de EE. UU.',
      descripcion:
        'Constantinopla atraviesa el final del sultanato otomano (abolido en noviembre de 1922), inflación y la guerra greco-turca. Las cuotas migratorias estadounidenses (1921) redirigen flujos hacia Sudamérica.',
      ambito: 'Migracion y leyes',
      region: 'Turquía / EE. UU. / Argentina',
    },
    familia: {
      titular: 'Arribo de Roberto Zavaro en el vapor Pincio',
      descripcion:
        'Desde Marsella, Roberto Zavaro (22 años) y Esther Pilosoff llegan a Buenos Aires inscritos en el CEMLA con nacionalidad «judía», iniciando la etapa argentina de la rama sefardí.',
      lugar: 'Marsella → Buenos Aires',
      personasVinculadas: [{ id: 'roberto-zavaro', nombre: 'Roberto Zavaro' }],
      barcosIds: ['pincio'],
      rutaId: 'ruta-pincio',
      contextoId: 'ctx-sefarad',
      imagen: {
        src: './images/familia/roberto_zavaro_hd.jpg',
        pie: 'Roberto Zavaro (Bejor Nissim, 1899–1973).',
        esRetratoVertical: true,
      },
    },
  },
  {
    id: 'lp-1935-1937-jamaique',
    anio: 1937,
    mes: 1,
    dia: 5,
    etiquetaFecha: '1935 – enero de 1937',
    era: 'gran-oleada',
    rama: 'alemania',
    esDestacado: true,
    puenteSincronico: 'Herta cruza el Atlántico antes del cierre migratorio argentino de 1938.',
    mundo: {
      titular: 'Leyes de Núremberg (1935) y antesala de la Circular 11',
      descripcion:
        'El régimen nazi despoja de derechos civiles a judíos y conversos (septiembre de 1935). En España estalla la Guerra Civil (1936) y en Argentina se prepara el endurecimiento migratorio de 1938 (Circular 11).',
      ambito: 'Migracion y leyes',
      region: 'Alemania / Argentina',
    },
    familia: {
      titular: 'Herta Böcker emigra en el vapor Jamaïque',
      descripcion:
        'Criada en Essen, residente desde los 15 años en Holanda y Bélgica y convertida al judaísmo a mediados de los años treinta, Johanna Herta Böcker (23 años) zarpa desde Hamburgo hacia Buenos Aires del 5 al 16 de enero de 1937.',
      lugar: 'Hamburgo → Buenos Aires',
      personasVinculadas: [
        { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
        { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
        { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
      ],
      barcosIds: ['jamaique'],
      rutaId: 'ruta-jamaique',
      contextoId: 'ctx-alemania',
      imagen: {
        src: './images/familia/johanna_herta_bocker_joven.png',
        pie: 'Johanna Herta Böcker en los años de su emigración (1937).',
        esRetratoVertical: true,
      },
    },
  },
  {
    id: 'lp-1941-1944-wwii',
    anio: 1944,
    mes: 6,
    dia: 7,
    etiquetaFecha: '1941 – 1944',
    era: 'gran-oleada',
    rama: 'convergencia',
    puenteSincronico: 'Mientras Europa sufre la Segunda Guerra Mundial, en Argentina nacen los dos protagonistas de la convergencia.',
    mundo: {
      titular: 'Segunda Guerra Mundial y bombardeos sobre Essen',
      descripcion:
        'La guerra devasta la cuenca industrial del Ruhr —Essen incluida— y golpea a las comunidades judías europeas. En junio de 1944 tiene lugar el desembarco de Normandía.',
      ambito: 'Politica y guerras',
      region: 'Europa / Argentina',
    },
    familia: {
      titular: 'Bodas, despedida en Estambul y nacimientos de 1941 y 1944',
      descripcion:
        'Nacen Carlos David Zavaro (Tandil, 30/8/1941) y María Teresa Sarasa (Mar del Plata, 7/6/1944). Se casan Roberto y Herta (México, 1942) y Max y Johanna Aline (Essen, 1943). El 21/2/1944 muere Sinyoru Nahamias en Estambul.',
      lugar: 'Tandil · Mar del Plata · Essen · Estambul',
      personasVinculadas: [
        { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
        { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
        { id: 'sinyoru-nahamias', nombre: 'Sinyoru Nahamias' },
        { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      ],
      imagen: {
        src: './images/familia/max_krusse_posguerra_alemania.jpg',
        pie: 'Max Christien Kruße fotografiado entre las ruinas de posguerra en Alemania.',
      },
    },
  },
  {
    id: 'lp-1951-yapeyu',
    anio: 1951,
    mes: 7,
    dia: 20,
    etiquetaFecha: '20 de julio de 1951',
    era: 'posguerra-convergencia',
    rama: 'alemania',
    esDestacado: true,
    puenteSincronico: 'La flota argentina de posguerra (FANU) reúne a tres generaciones en Mar del Plata.',
    mundo: {
      titular: 'Posguerra en Essen (Trümmerzeit) y buques de la FANU',
      descripcion:
        'En medio de la reconstrucción alemana de posguerra, la Flota Argentina de Navegación de Ultramar estrena en 1951 modernos buques diseñados para trasladar inmigrantes y reagrupar familias.',
      ambito: 'Migracion y leyes',
      region: 'Essen / Hamburgo → Argentina',
    },
    familia: {
      titular: 'Viaje de Max Kruße y Johanna Aline en el Yapeyú',
      descripcion:
        'Dejando Giselastraße 21 (Essen), Max (65 años) y Johanna Aline (67 años) embarcan en Hamburgo en el Yapeyú para reunirse con Herta (37 años) y su nieto Carlos David (9 años) en Mar del Plata.',
      lugar: 'Hamburgo → Buenos Aires → Mar del Plata',
      personasVinculadas: [
        { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
        { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
        { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      ],
      barcosIds: ['yapeyu'],
      rutaId: 'ruta-yapeyu',
      contextoId: 'ctx-alemania',
      imagen: {
        src: './images/historicas/yapeyu_north_sea_canal_1955.jpeg',
        pie: 'El buque argentino Yapeyú (IMO 5395101) en el canal del Mar del Norte, 1955.',
      },
    },
  },
  {
    id: 'lp-1953-1955-mdp',
    anio: 1955,
    mes: 2,
    dia: 1,
    etiquetaFecha: '1953 – febrero de 1955',
    era: 'posguerra-convergencia',
    rama: 'convergencia',
    mundo: {
      titular: 'Mar del Plata, capital del turismo masivo',
      descripcion:
        'En los años cincuenta el turismo social y la expansión urbana multiplican el comercio de ropa, los bares de la Rambla y el consumo de gaseosas. En febrero de 1955 sale el n.º 1 de La Revista de Mar del Plata.',
      ambito: 'Argentina y Mar del Plata',
      region: 'Mar del Plata, Argentina',
    },
    familia: {
      titular: 'Saavedra 2337 y auge de «La Atlántica» (9 de Julio 4051)',
      descripcion:
        'En 1953 Roberto Zavaro y Herta Böcker se mudan a Saavedra 2337 («Modas Ópera»). En febrero de 1955 La Revista de Mar del Plata anuncia Sarasa & Letamendía / Crush, Bidú, Vascolet y Bieckert en 9 de Julio 4051.',
      lugar: 'Mar del Plata, Argentina',
      personasVinculadas: [
        { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
        { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
        { id: 'antonio-sarasa', nombre: 'Antonio Sarasa' },
      ],
      imagen: {
        src: './images/familia/08_casa_saavedra_2337_mar_del_plata.png',
        pie: 'Casa familiar de calle Saavedra 2337, Mar del Plata (1953–2022).',
      },
    },
  },
  {
    id: 'lp-1970-boda',
    anio: 1970,
    mes: 12,
    dia: 17,
    etiquetaFecha: '17 de diciembre de 1970',
    era: 'posguerra-convergencia',
    rama: 'convergencia',
    esDestacado: true,
    puenteSincronico: 'La generación universitaria sintetiza las cinco migraciones bajo un mismo techo.',
    mundo: {
      titular: 'Ascenso profesional de las clases medias en los años 70',
      descripcion:
        'La primera generación plenamente formada en la universidad pública argentina protagoniza la movilidad social urbana heredera de los talleres y comercios de abuelos inmigrantes.',
      ambito: 'Economia y sociedad',
      region: 'Argentina',
    },
    familia: {
      titular: 'Boda de Carlos David Zavaro y María Teresa Sarasa',
      descripcion:
        'Los arquitectos Carlos David (29 años) y María Teresa (26 años) unen definitivamente las cinco ramas (sefardí, alemana, aragonesa, italiana y gallega) en la casa de Saavedra 2337, donde criarán a sus cinco hijos.',
      lugar: 'Mar del Plata, Argentina',
      personasVinculadas: [
        { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
        { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
      ],
      hitoId: 'mar-del-plata-convergencia',
      imagen: {
        src: './images/familia/familia_zavaro_sarasa_e_hijos.jpg',
        pie: 'Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos en Mar del Plata.',
      },
    },
  },
  {
    id: 'lp-1992-granada',
    anio: 1992,
    fechaSoloAnio: true,
    etiquetaFecha: '1992',
    era: 'retorno',
    rama: 'sefarad',
    mundo: {
      titular: 'Quinto centenario de 1492',
      descripcion:
        'A quinientos años de la llegada de Colón a América y del Edicto de Granada, España y el mundo hispano conmemoran el aniversario y revisitan la memoria sefardí.',
      ambito: 'Cultura y memoria',
      region: 'España y América',
    },
    familia: {
      titular: '«Bella eres Granada»',
      descripcion:
        'Al cumplirse cinco siglos de la expulsión de sus antepasados de Pedraza, Carlos David Zavaro (50–51 años) escribe el poema «Bella eres Granada», pieza emblemática del estudio Zabbar de Sefarad.',
      lugar: 'Mar del Plata, Argentina',
      personasVinculadas: [{ id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' }],
    },
  },
  {
    id: 'lp-2000-2003-retorno',
    anio: 2002,
    fechaSoloAnio: true,
    etiquetaFecha: '2000 – 2003',
    era: 'retorno',
    rama: 'convergencia',
    esDestacado: true,
    puenteSincronico: 'Un siglo después de los vapores, el puente migratorio invierte su dirección.',
    mundo: {
      titular: 'Crisis argentina de 2001 y entrada física del euro (2002)',
      descripcion:
        'La severa crisis económica y social de 2001 en Argentina coincide con una Europa en expansión e integración monetaria, reactivando la emigración de jóvenes profesionales con ciudadanía europea.',
      ambito: 'Economia y sociedad',
      region: 'Argentina → España',
    },
    familia: {
      titular: 'Cuatro hijos Zavaro – Sarasa emigran a España',
      descripcion:
        'Marcos (2000), Rafael (2002), Eva (2003) y Ana (2003) se trasladan a España valiéndose de las nacionalidades heredadas, abriendo el camino del retorno familiar mientras Alejo echa raíces en Buenos Aires.',
      lugar: 'Valencia · Madrid · Reus · Cartagena · Tenerife',
      personasVinculadas: [
        { id: 'marcos-bocker', nombre: 'Marcos Böcker' },
        { id: 'rafael-zavaro-bocker', nombre: 'Rafael Zavaro Böcker' },
        { id: 'eva-bocker', nombre: 'Eva Böcker' },
        { id: 'ana-zavaro', nombre: 'Ana Zavaro' },
        { id: 'alejo-zavaro', nombre: 'Alejo Zavaro' },
      ],
      rutaId: 'ruta-retorno-siglo-xxi',
      contextoId: 'ctx-convergencia-retorno',
    },
  },
  {
    id: 'lp-2022-2025-cierre',
    anio: 2022,
    mes: 10,
    dia: 12,
    etiquetaFecha: '2022 – 2025',
    era: 'retorno',
    rama: 'convergencia',
    esDestacado: true,
    puenteSincronico: 'Quinientos años después de 1492 y un siglo después del Pincio, el círculo se cierra en persona.',
    mundo: {
      titular: 'Movilidad global, memoria histórica y archivo digital',
      descripcion:
        'Las leyes de ciudadanía y memoria, junto con los archivos digitalizados, permiten a las familias transatlánticas reconstruir linajes completos y visitar los solares originales de sus mayores.',
      ambito: 'Cultura y memoria',
      region: 'España · Turquía · Alemania',
    },
    familia: {
      titular: 'Retorno de los padres y viajes a los solares (2022–2025)',
      descripcion:
        'El 12/10/2022 Carlos David y María Teresa emigran a España. La familia se reúne en Casa Custodio (Ascara, julio de 2023), halla la tumba de Sinyoru Nahamias en Ortaköy (Estambul, 2024) y celebra el nacimiento de David / Uma en Tarragona (2025).',
      lugar: 'España · Ascara · Estambul · Pedraza',
      personasVinculadas: [
        { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
        { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
        { id: 'rafael-zavaro-bocker', nombre: 'Rafael Zavaro Böcker' },
      ],
      rutaId: 'ruta-retorno-siglo-xxi',
      hitoId: 'retorno-actual',
      imagen: {
        src: './images/familia/familia_zavaro_sarasa_portada.jpg',
        pie: 'Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos reunidos.',
      },
    },
  },
];

// =====================================================================
// UTILIDAD: CÁLCULO DINÁMICO DE EDADES SOBRE `PERSONAS` (genealogia.ts)
// =====================================================================

interface FechaSimple {
  anio: number;
  mes?: number;
  dia?: number;
}

function parsearFecha(raw?: string): FechaSimple | null {
  if (!raw) return null;
  const texto = raw.trim();
  const dmy = texto.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dmy) {
    return {
      dia: Number(dmy[1]),
      mes: Number(dmy[2]),
      anio: Number(dmy[3]),
    };
  }
  const soloAnio = texto.match(/^(\d{4})$/);
  if (soloAnio) {
    return { anio: Number(soloAnio[1]) };
  }
  return null;
}

function etiquetaRol(generacion: number): string {
  switch (generacion) {
    case 6:
      return '5.º abuelo/a';
    case 7:
      return 'Tatarabuelo/a';
    case 8:
      return 'Bisabuelo/a';
    case 9:
      return 'Abuelo/a';
    case 10:
      return 'Padre / madre';
    case 11:
      return 'Hijo/a (gen. XI)';
    default:
      return `Gen. ${generacion}`;
  }
}

function estaFallecidoEn(fall: FechaSimple | null, target: FechaSimple): boolean {
  if (!fall) return false;
  if (target.anio > fall.anio) return true;
  if (target.anio < fall.anio) return false;
  if (fall.mes && target.mes) {
    if (target.mes > fall.mes) return true;
    if (target.mes < fall.mes) return false;
    if (fall.dia && target.dia && target.dia > fall.dia) return true;
  }
  return false;
}

function evaluarEdad(
  persona: Persona,
  target: FechaSimple,
  incluirSoloAnioAprox = false
): EdadEnMomento | null {
  const nac = parsearFecha(persona.nacimientoFecha);
  if (!nac) return null;
  const fall = parsearFecha(persona.fallecimientoFecha);

  if (target.anio < nac.anio) return null;
  if (target.anio === nac.anio) {
    if (nac.mes && target.mes && target.mes < nac.mes) return null;
    if (nac.mes && target.mes && target.mes === nac.mes && nac.dia && target.dia && target.dia < nac.dia) {
      return null;
    }
    return {
      id: persona.id,
      nombreCorto: persona.nombreCorto,
      rolGeneracional: etiquetaRol(persona.generacion),
      generacion: persona.generacion,
      rama: persona.rama,
      edadTexto: 'nace ese año',
      edadNumero: 0,
      estado: 'nace',
      anioNacimiento: nac.anio,
      anioFallecimiento: fall?.anio,
    };
  }

  // Evita atribuir edades irreales si falta la fecha de defunción en el archivo (p. ej. s. XVIII–XIX)
  const diferenciaBase = target.anio - nac.anio;
  if (!fall && diferenciaBase > 95) return null;

  if (estaFallecidoEn(fall, target)) {
    // Muestra únicamente fallecimientos recientes (<= 5 años) como contexto opcional
    if (fall && target.anio - fall.anio <= 5) {
      return {
        id: persona.id,
        nombreCorto: persona.nombreCorto,
        rolGeneracional: etiquetaRol(persona.generacion),
        generacion: persona.generacion,
        rama: persona.rama,
        edadTexto: `† ${fall.anio}`,
        edadNumero: null,
        estado: 'fallecido_reciente',
        anioNacimiento: nac.anio,
        anioFallecimiento: fall.anio,
      };
    }
    return null;
  }

  let edad = diferenciaBase;
  let texto = `${edad} años`;
  if (nac.mes && target.mes && !incluirSoloAnioAprox) {
    if (target.mes < nac.mes || (target.mes === nac.mes && nac.dia && target.dia && target.dia < nac.dia)) {
      edad -= 1;
      texto = edad === 0 ? 'menos de 1 año' : edad === 1 ? '1 año' : `${edad} años`;
    } else if (edad === 1) {
      texto = '1 año';
    }
  } else if (nac.mes) {
    // Cuando el hito no especifica mes/día, indicamos el rango exacto posible
    texto = `${Math.max(0, edad - 1)}–${edad} años`;
  }

  return {
    id: persona.id,
    nombreCorto: persona.nombreCorto,
    rolGeneracional: etiquetaRol(persona.generacion),
    generacion: persona.generacion,
    rama: persona.rama,
    edadTexto: texto,
    edadNumero: edad,
    estado: 'vivo',
    anioNacimiento: nac.anio,
    anioFallecimiento: fall?.anio,
  };
}

/**
 * Devuelve la edad exacta de cada persona con fecha documentada en `PERSONAS`
 * para un año/mes/día dados. Prioriza generaciones 8 (bisabuelos), 9 (abuelos) y 7 (tatarabuelos).
 */
export function calcularEdadesEnFecha(
  anio: number,
  mes?: number,
  dia?: number,
  opciones?: {
    soloBisabuelos?: boolean;
    incluirFallecidosRecientes?: boolean;
    fechaSoloAnio?: boolean;
  }
): EdadEnMomento[] {
  const target: FechaSimple = { anio, mes, dia };
  const resultados: EdadEnMomento[] = [];

  for (const p of PERSONAS) {
    if (opciones?.soloBisabuelos && p.generacion !== 8) continue;
    const item = evaluarEdad(p, target, opciones?.fechaSoloAnio);
    if (!item) continue;
    if (item.estado === 'fallecido_reciente' && !opciones?.incluirFallecidosRecientes) continue;
    resultados.push(item);
  }

  return resultados.sort((a, b) => a.generacion - b.generacion || a.anioNacimiento - b.anioNacimiento);
}

/**
 * Devuelve el hito paralelo más próximo al año seleccionado en la regla del tiempo.
 */
export function obtenerHitoMasCercano(anio: number): HitoParalelo {
  return HITOS_PARALELOS.reduce((mejor, actual) =>
    Math.abs(actual.anio - anio) < Math.abs(mejor.anio - anio) ? actual : mejor
  );
}
