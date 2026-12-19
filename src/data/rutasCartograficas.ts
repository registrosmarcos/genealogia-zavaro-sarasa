import type { RamaId } from './genealogia';

export type Coordenada = [number, number]; // [lat, lng]

export type TipoPuerto =
  | 'origen'
  | 'embarque'
  | 'escala'
  | 'arribo'
  | 'destino'
  | 'retorno';

export type CategoriaRuta = 'vapor' | 'temprana' | 'historica' | 'retorno';

export interface PuertoCartografico {
  id: string;
  nombre: string;
  subtitulo: string;
  pais: string;
  coordenadas: Coordenada;
  tipo: TipoPuerto;
  rama: RamaId;
  periodo: string;
  descripcion: string;
  /** ID coincidente con HITOS_TRAVESIA en genealogia.ts (si existe) */
  hitoId?: string;
  /** ID coincidente con CAPITULOS_CONTEXTO_MIGRATORIO en contextoMigratorio.ts (si existe) */
  contextoId?: string;
  /** IDs coincidentes con BARCOS_MIGRATORIOS en genealogia.ts */
  barcosIds?: string[];
  personasVinculadas: { id: string; nombre: string }[];
  imagenes: {
    src: string;
    pie: string;
    esRetratoVertical?: boolean;
  }[];
}

export interface TramoCartografico {
  tipo: 'maritimo' | 'terrestre' | 'aereo';
  puntos: Coordenada[];
}

export interface RutaCartografica {
  id: string;
  nombre: string;
  etiquetaCorta: string;
  categoria: CategoriaRuta;
  rama: RamaId;
  anio: string;
  compania?: string;
  color: string;
  /** ID coincidente con BARCOS_MIGRATORIOS en genealogia.ts (para los cuatro vapores) */
  barcoId?: string;
  /** ID coincidente con CAPITULOS_CONTEXTO_MIGRATORIO en contextoMigratorio.ts */
  contextoId?: string;
  pasajeros: string[];
  origenTexto: string;
  destinoTexto: string;
  resumen: string;
  /** IDs ordenados de los puertos de PUERTOS_CARTOGRAFICOS por los que pasa */
  puertosIds: string[];
  /** Secuencia de tramos (terrestre inicial, travesía marítima con waypoints náuticos reales y tramo final) */
  tramos: TramoCartografico[];
  imagenDestacada?: {
    src: string;
    pie: string;
  };
}

export const CONFIG_MAPA_ANTIGUO = {
  centroInicial: [8.5, -20.0] as Coordenada,
  zoomInicial: 3,
  zoomMinimo: 2,
  zoomMaximo: 14,
  /** Teselas cartográficas clásicas gratuitas sin API key (Esri National Geographic World Map), 100% compatibles con GitHub Pages. Aplicar filtro sepia editorial por CSS sobre .leaflet-tile-pane */
  tileUrl:
    'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}',
  tileAttribution:
    'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; National Geographic, GEBCO, NOAA',
  /** Filtro CSS recomendado para dar pátina de carta náutica antigua coherente con #F7F4EE y #0F5F63 */
  filtroCssVintage: 'sepia(0.38) contrast(0.94) brightness(1.01) saturate(0.78)',
};

export const PUERTOS_CARTOGRAFICOS: PuertoCartografico[] = [
  {
    id: 'puerto-girona',
    nombre: 'Girona',
    subtitulo: 'Call judío · Linaje Zabarra',
    pais: 'España',
    coordenadas: [41.9831, 2.8249],
    tipo: 'origen',
    rama: 'sefarad',
    periodo: 'Siglos XII – XV',
    descripcion:
      'Escenario medieval de los Zabarra gerundenses (Mair, Struch y Jucef Struch Çabarra) y testimonio documental de las raíces hispanojudías previas a 1492.',
    hitoId: 'girona-sefarad',
    contextoId: 'ctx-sefarad',
    personasVinculadas: [{ id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' }],
    imagenes: [
      {
        src: './images/historicas/biblia_kennicott_bodleian.jpg',
        pie: 'Biblia de Kennicott (1476), copiada por Moses ben Jacob Ibn Zabara en A Coruña.',
      },
    ],
  },
  {
    id: 'puerto-pedraza',
    nombre: 'Pedraza y Cuéllar',
    subtitulo: 'Aljama hebrea de Castilla',
    pais: 'España',
    coordenadas: [41.1304, -3.8114],
    tipo: 'origen',
    rama: 'sefarad',
    periodo: '1422 – 1492',
    descripcion:
      'Villa segoviana donde los protocolos de Juan Ferranz (1422–1430) registran a Yaco Zavaro, Orobella, Rabí Simanya, don Yuto Savaron, Çag, Levy y Abraham antes del Edicto de Expulsión de 1492.',
    hitoId: 'pedraza-aljama',
    contextoId: 'ctx-sefarad',
    personasVinculadas: [{ id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' }],
    imagenes: [
      {
        src: './images/historicas/juderia_medieval_pedraza.jpg',
        pie: 'Judería medieval de Pedraza (Segovia).',
      },
      {
        src: './images/historicas/pedraza_segovia_espana.jpg',
        pie: 'Panorámica de la villa amurallada de Pedraza.',
      },
    ],
  },
  {
    id: 'puerto-lisboa',
    nombre: 'Lisboa y puertos de Portugal',
    subtitulo: 'Raya portuguesa y embarque sefardí',
    pais: 'Portugal',
    coordenadas: [38.7223, -9.1393],
    tipo: 'embarque',
    rama: 'sefarad',
    periodo: '1492 – 1497',
    descripcion:
      'Tras cruzar la frontera por Ciudad Rodrigo y Zamora hacia el reino de Juan II de Portugal, las caravanas expulsadas embarcaron desde Lisboa, Oporto, Lagos y Faro hacia el Mediterráneo oriental.',
    hitoId: 'pedraza-aljama',
    contextoId: 'ctx-sefarad',
    personasVinculadas: [{ id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' }],
    imagenes: [
      {
        src: './images/historicas/ayuntamiento_pedraza_segovia.jpg',
        pie: 'Pedraza de la Sierra, punto de partida de la caravana hacia Portugal en 1492.',
      },
    ],
  },
  {
    id: 'puerto-constantinopla',
    nombre: 'Constantinopla (Estambul)',
    subtitulo: 'Cuatro siglos en Balat, Hasköy y Ortaköy',
    pais: 'Imperio Otomano / Turquía',
    coordenadas: [41.0082, 28.9784],
    tipo: 'origen',
    rama: 'sefarad',
    periodo: 'Siglo XVI – 1922',
    descripcion:
      'Refugio otomano donde los Zavaro conservaron el ladino durante cuatro siglos. Hogar de Nisim Zavaro, Avraham Zavaro (†1916 tras la campaña de Galípoli) y Sinyoru Nahamias (†1944, Ortaköy).',
    hitoId: 'constantinopla-galipoli',
    contextoId: 'ctx-sefarad',
    barcosIds: ['pincio'],
    personasVinculadas: [
      { id: 'nisim-zavaro', nombre: 'Nisim Zavaro' },
      { id: 'avraham-zavaro', nombre: 'Avraham Zavaro' },
      { id: 'sinyoru-nahamias', nombre: 'Sinyoru Nahamias' },
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
    ],
    imagenes: [
      {
        src: './images/familia/07_constantinopla_1905.png',
        pie: 'Constantinopla en 1905, durante la infancia de Roberto Zavaro.',
      },
      {
        src: './images/historicas/view_of_constantinople_sebah_1905.png',
        pie: 'Vista panorámica de Constantinopla por Jean Pascal Sébah (1905).',
      },
      {
        src: './images/familia/10_lapida_sefardi_rama_zavaro.png',
        pie: 'Lápida sefardí en hebreo de la rama Zavaro.',
      },
    ],
  },
  {
    id: 'puerto-marsella',
    nombre: 'Puerto de Marsella',
    subtitulo: 'Embarque del vapor Pincio (1922)',
    pais: 'Francia',
    coordenadas: [43.2965, 5.3698],
    tipo: 'embarque',
    rama: 'sefarad',
    periodo: 'Verano de 1922',
    descripcion:
      'Gran puerto de enlace mediterráneo de la diáspora sefardí levantina. Desde Marsella embarcaron Roberto Zavaro (Bejor Nissim) y Esther Pilosoff en el vapor Pincio rumbo a Buenos Aires.',
    hitoId: 'constantinopla-galipoli',
    contextoId: 'ctx-sefarad',
    barcosIds: ['pincio'],
    personasVinculadas: [{ id: 'roberto-zavaro', nombre: 'Roberto Zavaro' }],
    imagenes: [
      {
        src: './images/familia/roberto_zavaro_hd.jpg',
        pie: 'Roberto Zavaro (Bejor Nissim), llegado en el vapor Pincio el 10 de julio de 1922.',
        esRetratoVertical: true,
      },
    ],
  },
  {
    id: 'puerto-remscheid',
    nombre: 'Remscheid y Essen',
    subtitulo: 'Scheiderstraße 28 y Giselastraße 21',
    pais: 'Alemania',
    coordenadas: [51.1787, 7.1897],
    tipo: 'origen',
    rama: 'alemania',
    periodo: '1627 – 1951',
    descripcion:
      'Cuna de once generaciones desde Luther Böcker (1627) y sede desde 1848 de la herrería de cabrestantes Carl & Gustav Böcker. En Essen vivieron Max Kruße y Johanna Aline Böcker hasta su partida en 1951.',
    hitoId: 'remscheid-hamburgo',
    contextoId: 'ctx-alemania',
    barcosIds: ['jamaique', 'yapeyu'],
    personasVinculadas: [
      { id: 'luther-bocker', nombre: 'Luther Böcker' },
      { id: 'gottlieb-bocker', nombre: 'Gottlieb Böcker' },
      { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
    ],
    imagenes: [
      {
        src: './images/familia/01_herreria_scheiderstrasse_28_remscheid.png',
        pie: 'Herrería Carl & Gustav Böcker en Scheiderstraße 28, Remscheid (fundada en 1848).',
      },
      {
        src: './images/historicas/vieringhausen_133_remscheid.jpg',
        pie: 'Arquitectura tradicional de Vieringhausen, Remscheid.',
      },
      {
        src: './images/familia/max_krusse_posguerra_alemania.jpg',
        pie: 'Max Kruße entre las ruinas de posguerra antes de embarcar en 1951.',
      },
    ],
  },
  {
    id: 'puerto-hamburgo',
    nombre: 'Puerto de Hamburgo',
    subtitulo: 'Hogar de los Kruße · Embarque del Jamaïque (1937) y el Yapeyú (1951)',
    pais: 'Alemania',
    coordenadas: [53.5413, 9.9841],
    tipo: 'embarque',
    rama: 'alemania',
    periodo: '1871 · 1937 · 1951',
    descripcion:
      'Puerto hanseático donde se casaron Joachim Kruße y Anna Reimers (1871) y nació Max Kruße (1885). Desde sus muelles zarparon Herta Böcker en el Jamaïque (enero de 1937) y sus padres en el Yapeyú (julio de 1951).',
    hitoId: 'remscheid-hamburgo',
    contextoId: 'ctx-alemania',
    barcosIds: ['jamaique', 'yapeyu'],
    personasVinculadas: [
      { id: 'joachim-krusse', nombre: 'Joachim Kruße' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
    ],
    imagenes: [
      {
        src: './images/historicas/yapeyu_north_sea_canal_1955.jpeg',
        pie: 'El buque argentino Yapeyú (IMO 5395101) en el canal del Mar del Norte, 1955.',
      },
      {
        src: './images/familia/johanna_herta_bocker_joven.png',
        pie: 'Johanna Herta Böcker en los años de su partida en el vapor Jamaïque (1937).',
        esRetratoVertical: true,
      },
    ],
  },
  {
    id: 'puerto-ascara',
    nombre: 'Ascara y Santa Cilia de Jaca',
    subtitulo: 'Casa Custodio («La Tribuna») y Casa Escartín',
    pais: 'España',
    coordenadas: [42.5594, -0.7136],
    tipo: 'origen',
    rama: 'aragon',
    periodo: 'Siglo XVI – 1910 (reencuentro 2023)',
    descripcion:
      'Solares centenarios del Pirineo oscense. En Santa Cilia se casaron el 1/10/1910 Antonio Gregorio Sarasa Sánchez (Ascara) y Valentina Garós Sieso (Santa Cilia) un mes antes de zarpar hacia la Argentina.',
    hitoId: 'ascara-santa-cilia',
    contextoId: 'ctx-aragon',
    barcosIds: ['principe-de-piemonte'],
    personasVinculadas: [
      { id: 'custodio-sarasa', nombre: 'Custodio Sarasa' },
      { id: 'mariano-sarasa-antoni', nombre: 'Mariano Sarasa Antoni' },
      { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      { id: 'valentina-garos-sieso', nombre: 'Valentina Garós Sieso' },
    ],
    imagenes: [
      {
        src: './images/familia/03_casa_custodio_ascara_1931_reforma_1950.png',
        pie: 'Casa Custodio («La Tribuna») en Ascara, 1931 y reforma de los años cincuenta.',
      },
      {
        src: './images/familia/05_casa_custodio_ascara_inscripcion_1881.png',
        pie: 'Dintel de piedra fechado en 1881 en Casa Custodio.',
      },
      {
        src: './images/familia/06_casa_escartin_santa_cilia_calle_mayor_12.jpg',
        pie: 'Casa Escartín en Calle Mayor 12, Santa Cilia de Jaca.',
      },
    ],
  },
  {
    id: 'puerto-barcelona',
    nombre: 'Puerto de Barcelona',
    subtitulo: 'Escala mediterránea del vapor Príncipe de Piemonte (1910)',
    pais: 'España',
    coordenadas: [41.375, 2.18],
    tipo: 'embarque',
    rama: 'aragon',
    periodo: '2 de noviembre de 1910',
    descripcion:
      'Principal puerta marítima hacia América para los emigrantes del Alto Aragón. En la línea Génova–Barcelona–Buenos Aires del Lloyd Sabaudo zarpó el vapor Príncipe de Piemonte con los recién casados Antonio Gregorio Sarasa y Valentina Garós.',
    hitoId: 'ascara-santa-cilia',
    contextoId: 'ctx-aragon',
    barcosIds: ['principe-de-piemonte'],
    personasVinculadas: [
      { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      { id: 'valentina-garos-sieso', nombre: 'Valentina Garós Sieso' },
    ],
    imagenes: [
      {
        src: './images/familia/17_retrato_antonio_gregorio_sarasa_sanchez.png',
        pie: 'Antonio Gregorio Sarasa Sánchez (Ascara, 1886 – Mar del Plata, 1937).',
        esRetratoVertical: true,
      },
      {
        src: './images/familia/18_retrato_valentina_garos_sieso.png',
        pie: 'Valentina Garós Sieso (Santa Cilia, 1891 – Mar del Plata, 1950).',
        esRetratoVertical: true,
      },
    ],
  },
  {
    id: 'puerto-sant-angelo',
    nombre: "Sant'Angelo in Vado",
    subtitulo: 'Le Marche · Cadena migratoria vadesa (1897)',
    pais: 'Italia',
    coordenadas: [43.6653, 12.4119],
    tipo: 'origen',
    rama: 'italia',
    periodo: '1842 – 1897',
    descripcion:
      'Localidad apenina de Pesaro e Urbino de donde partieron Félix Tiribelli (junio de 1897) y Agata Gostoli con sus hijos menores (diciembre de 1897) tras recibir las cartas de su yerno Alberto Dini desde Mar del Plata.',
    hitoId: 'sant-angelo-in-vado',
    contextoId: 'ctx-italia',
    personasVinculadas: [
      { id: 'leopoldo-tiribelli', nombre: 'Leopoldo Tiribelli' },
      { id: 'felice-tiribelli', nombre: 'Félix Tiribelli' },
      { id: 'agata-gostoli', nombre: 'Agata Gostoli' },
      { id: 'giuseppe-tiribelli', nombre: 'José «Pepe» Tiribelli' },
    ],
    imagenes: [
      {
        src: './images/historicas/sant_angelo_in_vado.jpg',
        pie: "Vista histórica de Sant'Angelo in Vado (Le Marche, Italia).",
      },
      {
        src: './images/familia/21_retrato_figlio_di_felice_tiribelli.png',
        pie: 'Figlio di Felice (Félix) Tiribelli, zapatero y patriarca de la rama italiana.',
        esRetratoVertical: true,
      },
      {
        src: './images/familia/22_retrato_agata_agueda_gostoli.png',
        pie: 'Agata (Águeda) Gostoli (1848–1926).',
        esRetratoVertical: true,
      },
    ],
  },
  {
    id: 'puerto-pontevedra',
    nombre: 'Pontevedra y Ría de Vigo',
    subtitulo: 'Emigración gallega temprana hacia el Atlántico Sur',
    pais: 'España',
    coordenadas: [42.431, -8.6444],
    tipo: 'origen',
    rama: 'galicia',
    periodo: 'Década de 1880 (anterior a 1886)',
    descripcion:
      'Tierra de Ignacio Sueiro y Purificación García, quienes cruzaron el Atlántico en la oleada temprana gallega rumbo a la costa bonaerense, donde en 1886 nació su hija Josefa «Pepa» Sueyro.',
    hitoId: 'pontevedra-galicia',
    contextoId: 'ctx-galicia',
    personasVinculadas: [
      { id: 'ignacio-sueiro', nombre: 'Ignacio Sueiro' },
      { id: 'purificacion-garcia', nombre: 'Purificación García' },
      { id: 'josefa-sueyro', nombre: 'Josefa «Pepa» Sueyro' },
    ],
    imagenes: [
      {
        src: './images/familia/ignacio_sueiro_archivo.png',
        pie: 'Retrato de archivo de Ignacio Sueiro (Pontevedra).',
        esRetratoVertical: true,
      },
      {
        src: './images/familia/purificacion_garcia_archivo.png',
        pie: 'Retrato de archivo de Purificación García (Pontevedra).',
        esRetratoVertical: true,
      },
    ],
  },
  {
    id: 'puerto-dakar',
    nombre: 'Escala atlántica de Dakar',
    subtitulo: 'Avituallamiento rumbo a Sudamérica',
    pais: 'Senegal (África Occidental)',
    coordenadas: [14.6928, -17.4467],
    tipo: 'escala',
    rama: 'sefarad',
    periodo: '1922 · 1937',
    descripcion:
      'Escala clásica de carboneo, agua y correo de las navieras francesas e italianas (SGTM / Chargeurs Réunis) antes de emprender el cruce del Atlántico Ecuatorial hacia Brasil y el Río de la Plata.',
    barcosIds: ['pincio', 'jamaique'],
    personasVinculadas: [
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
    ],
    imagenes: [],
  },
  {
    id: 'puerto-buenos-aires',
    nombre: 'Puerto de Buenos Aires',
    subtitulo: 'Desembarco de los cuatro vapores (1910–1951)',
    pais: 'Argentina',
    coordenadas: [-34.5975, -58.3685],
    tipo: 'arribo',
    rama: 'convergencia',
    periodo: '1880s – 1951',
    descripcion:
      'Puerta de entrada al país y sede del Hotel de Inmigrantes y registros del CEMLA. Allí arribaron el Príncipe de Piemonte (1910), el Pincio (1922), el Jamaïque (1937) y el Yapeyú (1951). Hoy es también el hogar de Alejo Zavaro y su familia.',
    hitoId: 'mar-del-plata-convergencia',
    contextoId: 'ctx-convergencia-retorno',
    barcosIds: ['principe-de-piemonte', 'pincio', 'jamaique', 'yapeyu'],
    personasVinculadas: [
      { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      { id: 'alejo-zavaro', nombre: 'Alejo Zavaro' },
    ],
    imagenes: [
      {
        src: './images/historicas/yapeyu_north_sea_canal_1955.jpeg',
        pie: 'El buque argentino Yapeyú (FANU), último de los cuatro vapores familiares en arribar a Buenos Aires (1951).',
      },
      {
        src: './images/familia/familia_alejo_karina_maria.jpg',
        pie: 'Alejo Zavaro, Karina Lorena Martin y María Agustina Zavaro en Buenos Aires.',
        esRetratoVertical: true,
      },
    ],
  },
  {
    id: 'puerto-mar-del-plata',
    nombre: 'Mar del Plata',
    subtitulo: 'Convergencia de las cinco ramas · Saavedra 2337 y 3 de Febrero 4071',
    pais: 'Argentina',
    coordenadas: [-38.0055, -57.5426],
    tipo: 'destino',
    rama: 'convergencia',
    periodo: '1897 – 2022',
    descripcion:
      'Punto de encuentro definitivo de las ramas sefardí, alemana, aragonesa, italiana y gallega: aserradero Tiribelli Hnos. (1905), embotelladora Sarasa & Letamendía «La Atlántica» (9 de Julio 4051), «Modas Ópera» y los hogares familiares de calle 3 de Febrero 4071 y Saavedra 2337.',
    hitoId: 'mar-del-plata-convergencia',
    contextoId: 'ctx-convergencia-retorno',
    barcosIds: ['principe-de-piemonte', 'pincio', 'jamaique', 'yapeyu'],
    personasVinculadas: [
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      { id: 'antonio-sarasa', nombre: 'Antonio Sarasa' },
      { id: 'mirta-esther-tiribelli', nombre: 'Mirta Esther Tiribelli' },
      { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
      { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
    ],
    imagenes: [
      {
        src: './images/historicas/mar_del_plata_sud.jpg',
        pie: 'Estación Mar del Plata Sud, puerta ferroviaria del auge marplatense.',
      },
      {
        src: './images/familia/08_casa_saavedra_2337_mar_del_plata.png',
        pie: 'Casa familiar de calle Saavedra 2337 (1953–2022).',
      },
      {
        src: './images/familia/09_casa_3_de_febrero_4071_mar_del_plata.png',
        pie: 'Casa familiar de calle 3 de Febrero 4071 (hogar Sarasa – Tiribelli).',
      },
      {
        src: './images/familia/tiribelli_hnos_camiones.jpg',
        pie: 'Aserradero y camiones de Tiribelli Hnos. en Av. Independencia 2301.',
      },
    ],
  },
  {
    id: 'puerto-espana-retorno',
    nombre: 'España (Retorno familiar)',
    subtitulo: 'Madrid · Valencia · Cartagena · Tarragona · Tenerife',
    pais: 'España',
    coordenadas: [40.4168, -3.7038],
    tipo: 'retorno',
    rama: 'convergencia',
    periodo: '2000 – 2027',
    descripcion:
      'Entre 2000 y 2003 cuatro de los cinco hijos Zavaro – Sarasa regresaron a España, seguidos por Carlos David y María Teresa el 12 de octubre de 2022, completando un arco histórico de cinco siglos.',
    hitoId: 'retorno-actual',
    contextoId: 'ctx-convergencia-retorno',
    personasVinculadas: [
      { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
      { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
      { id: 'eva-bocker', nombre: 'Eva Böcker' },
      { id: 'marcos-bocker', nombre: 'Marcos Böcker' },
      { id: 'rafael-zavaro-bocker', nombre: 'Rafael Zavaro Böcker' },
      { id: 'ana-zavaro', nombre: 'Ana Zavaro' },
    ],
    imagenes: [
      {
        src: './images/familia/familia_zavaro_sarasa_portada.jpg',
        pie: 'Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos reunidos.',
      },
      {
        src: './images/familia/carlos_y_teresa_juntos.jpg',
        pie: 'Carlos David y María Teresa tras su llegada a España en octubre de 2022.',
      },
    ],
  },
];

export const RUTAS_CARTOGRAFICAS: RutaCartografica[] = [
  // =========================================================
  // LOS CUATRO VAPORES DOCUMENTADOS (1910 · 1922 · 1937 · 1951)
  // =========================================================
  {
    id: 'ruta-principe-de-piemonte',
    nombre: 'Vapor Príncipe de Piemonte',
    etiquetaCorta: 'Príncipe de Piemonte (1910)',
    categoria: 'vapor',
    rama: 'aragon',
    anio: '2 de noviembre de 1910',
    compania: 'Lloyd Sabaudo (línea Génova–Barcelona–Buenos Aires)',
    color: '#8C5A3C',
    barcoId: 'principe-de-piemonte',
    contextoId: 'ctx-aragon',
    pasajeros: ['Antonio Gregorio Sarasa Sánchez', 'Valentina Garós Sieso'],
    origenTexto: 'Ascara / Santa Cilia → Barcelona',
    destinoTexto: 'Buenos Aires → Mar del Plata',
    resumen:
      'Un mes después de casarse en Santa Cilia de Jaca (1/10/1910), Antonio Gregorio y Valentina bajaron del Pirineo oscense al Mediterráneo para zarpar hacia la Argentina del Centenario.',
    puertosIds: ['puerto-ascara', 'puerto-barcelona', 'puerto-buenos-aires', 'puerto-mar-del-plata'],
    tramos: [
      {
        tipo: 'terrestre',
        puntos: [
          [42.5594, -0.7136], // Ascara / Santa Cilia
          [41.65, 0.62], // Lleida
          [41.375, 2.18], // Barcelona
        ],
      },
      {
        tipo: 'maritimo',
        puntos: [
          [41.375, 2.18], // Barcelona
          [39.5, 1.3], // Canal de Ibiza
          [37.4, -0.3], // Mar frente a Cartagena
          [36.1, -4.0], // Mar de Alborán
          [35.98, -5.6], // Estrecho de Gibraltar
          [35.6, -8.0], // Golfo de Cádiz
          [28.2, -16.1], // Islas Canarias
          [16.5, -24.0], // Cabo Verde
          [3.0, -29.5], // Atlántico Ecuatorial
          [-8.2, -34.0], // Frente a Recife
          [-14.5, -38.0], // Frente a Bahía
          [-22.91, -43.17], // Río de Janeiro
          [-30.5, -49.5], // Sur de Brasil
          [-34.9, -56.16], // Montevideo
          [-34.5975, -58.3685], // Buenos Aires
        ],
      },
      {
        tipo: 'terrestre',
        puntos: [
          [-34.5975, -58.3685], // Buenos Aires
          [-38.0055, -57.5426], // Mar del Plata
        ],
      },
    ],
    imagenDestacada: {
      src: './images/familia/03_casa_custodio_ascara_1931_reforma_1950.png',
      pie: 'Casa Custodio («La Tribuna») en Ascara, origen de Antonio Gregorio Sarasa.',
    },
  },
  {
    id: 'ruta-pincio',
    nombre: 'Vapor Pincio',
    etiquetaCorta: 'Vapor Pincio (1922)',
    categoria: 'vapor',
    rama: 'sefarad',
    anio: '10 de julio de 1922',
    compania: 'Lloyd Latino / SGTM (vía Marsella)',
    color: '#0F5F63',
    barcoId: 'pincio',
    contextoId: 'ctx-sefarad',
    pasajeros: ['Roberto Zavaro (Bejor Nissim)', 'Esther Zavaro (Pilosoff)'],
    origenTexto: 'Constantinopla → Marsella',
    destinoTexto: 'Buenos Aires → Tandil → Mar del Plata',
    resumen:
      'Tras la muerte de Avraham Zavaro (1916) y el derrumbe del Imperio otomano, Roberto Zavaro y Esther Pilosoff cruzaron el Mediterráneo hasta Marsella y embarcaron en el Pincio rumbo a Buenos Aires.',
    puertosIds: [
      'puerto-constantinopla',
      'puerto-marsella',
      'puerto-dakar',
      'puerto-buenos-aires',
      'puerto-mar-del-plata',
    ],
    tramos: [
      {
        tipo: 'maritimo',
        puntos: [
          [41.0082, 28.9784], // Constantinopla
          [40.6, 27.6], // Mar de Mármara
          [40.0, 26.15], // Dardanelos
          [37.4, 24.5], // Mar Egeo
          [36.2, 22.4], // Cabo Matapán
          [37.4, 17.5], // Mar Jónico
          [38.2, 15.63], // Estrecho de Mesina
          [40.5, 11.8], // Mar Tirreno
          [43.15, 9.45], // Norte de Córcega
          [43.2965, 5.3698], // Marsella
          [41.8, 4.2], // Golfo de León
          [39.4, 1.4], // Baleares
          [36.4, -2.5], // Alborán
          [35.98, -5.6], // Estrecho de Gibraltar
          [35.5, -8.5], // Atlántico
          [28.1, -16.8], // Canarias
          [21.0, -18.2], // Frente a Cabo Blanco
          [14.6928, -17.4467], // Dakar
          [2.5, -27.5], // Atlántico Ecuatorial
          [-8.05, -34.2], // Frente a Recife
          [-14.2, -38.1], // Frente a Bahía
          [-22.91, -43.17], // Río de Janeiro
          [-30.0, -49.2], // Sur de Brasil
          [-34.9, -56.16], // Montevideo
          [-34.5975, -58.3685], // Buenos Aires
        ],
      },
      {
        tipo: 'terrestre',
        puntos: [
          [-34.5975, -58.3685], // Buenos Aires
          [-37.3217, -59.1332], // Tandil
          [-38.0055, -57.5426], // Mar del Plata
        ],
      },
    ],
    imagenDestacada: {
      src: './images/familia/07_constantinopla_1905.png',
      pie: 'Constantinopla en 1905, punto de partida de la rama Zavaro.',
    },
  },
  {
    id: 'ruta-jamaique',
    nombre: 'Vapor Jamaïque',
    etiquetaCorta: 'Vapor Jamaïque (1937)',
    categoria: 'vapor',
    rama: 'alemania',
    anio: '5 al 16 de enero de 1937',
    compania: 'Compagnie Maritime des Chargeurs Réunis',
    color: '#3B596A',
    barcoId: 'jamaique',
    contextoId: 'ctx-alemania',
    pasajeros: ['Johanna Herta Böcker'],
    origenTexto: 'Essen / Remscheid → Hamburgo',
    destinoTexto: 'Buenos Aires → Tandil → Mar del Plata',
    resumen:
      'Criada en Essen y tras vivir desde los 15 años en Holanda y Bélgica, Herta Böcker se convirtió al judaísmo a mediados de los años treinta y migró a la Argentina desde Hamburgo en enero de 1937 en el vapor Jamaïque.',
    puertosIds: [
      'puerto-remscheid',
      'puerto-hamburgo',
      'puerto-dakar',
      'puerto-buenos-aires',
      'puerto-mar-del-plata',
    ],
    tramos: [
      {
        tipo: 'terrestre',
        puntos: [
          [51.1787, 7.1897], // Remscheid / Essen
          [53.5413, 9.9841], // Hamburgo
        ],
      },
      {
        tipo: 'maritimo',
        puntos: [
          [53.5413, 9.9841], // Hamburgo
          [54.05, 8.2], // Desembocadura del Elba
          [52.8, 3.8], // Mar del Norte
          [51.0, 1.5], // Paso de Calais
          [49.5, -4.5], // Canal de la Mancha
          [48.6, -5.8], // Ouessant
          [45.2, -8.5], // Golfo de Vizcaya
          [43.1, -10.2], // Cabo Finisterre
          [38.6, -10.0], // Frente a Lisboa
          [32.6, -16.9], // Madeira
          [27.9, -17.2], // Canarias
          [21.0, -18.4], // Cabo Blanco
          [14.6928, -17.4467], // Dakar
          [2.0, -28.0], // Atlántico Ecuatorial
          [-8.3, -34.3], // Recife
          [-22.91, -43.17], // Río de Janeiro
          [-30.2, -49.4], // Sur de Brasil
          [-34.9, -56.16], // Montevideo
          [-34.5975, -58.3685], // Buenos Aires
        ],
      },
      {
        tipo: 'terrestre',
        puntos: [
          [-34.5975, -58.3685], // Buenos Aires
          [-37.3217, -59.1332], // Tandil
          [-38.0055, -57.5426], // Mar del Plata
        ],
      },
    ],
    imagenDestacada: {
      src: './images/familia/johanna_herta_bocker_hd.jpg',
      pie: 'Johanna Herta Böcker, pasajera del vapor Jamaïque en enero de 1937.',
    },
  },
  {
    id: 'ruta-yapeyu',
    nombre: 'Vapor Yapeyú (IMO 5395101)',
    etiquetaCorta: 'Vapor Yapeyú (1951)',
    categoria: 'vapor',
    rama: 'alemania',
    anio: '20 de julio de 1951',
    compania: 'Flota Argentina de Navegación de Ultramar (FANU)',
    color: '#254252',
    barcoId: 'yapeyu',
    contextoId: 'ctx-alemania',
    pasajeros: ['Max Christien (Máximo) Kruße', 'Johanna Aline (Juana) Böcker'],
    origenTexto: 'Essen (Giselastraße 21) → Hamburgo',
    destinoTexto: 'Buenos Aires → Mar del Plata',
    resumen:
      'En plena posguerra alemana, los padres de Herta Böcker embarcaron en Hamburgo a bordo del flamante buque argentino de inmigrantes Yapeyú para reunirse definitivamente con su hija y nietos en Mar del Plata.',
    puertosIds: ['puerto-remscheid', 'puerto-hamburgo', 'puerto-buenos-aires', 'puerto-mar-del-plata'],
    tramos: [
      {
        tipo: 'terrestre',
        puntos: [
          [51.45, 7.01], // Essen
          [53.5413, 9.9841], // Hamburgo
        ],
      },
      {
        tipo: 'maritimo',
        puntos: [
          [53.5413, 9.9841], // Hamburgo
          [53.5, 5.2], // Mar del Norte
          [52.45, 4.3], // Frente a Ámsterdam / Canal del Mar del Norte
          [51.05, 1.55], // Paso de Calais
          [49.6, -4.2], // Canal de la Mancha
          [48.65, -5.8], // Ouessant
          [45.4, -8.8], // Golfo de Vizcaya
          [42.2, -9.6], // Frente a Vigo
          [38.7, -9.8], // Frente a Lisboa
          [28.15, -15.4], // Canarias
          [16.8, -24.5], // Cabo Verde
          [3.2, -29.2], // Atlántico Ecuatorial
          [-8.1, -34.1], // Recife
          [-22.91, -43.17], // Río de Janeiro
          [-30.4, -49.6], // Sur de Brasil
          [-34.9, -56.16], // Montevideo
          [-34.5975, -58.3685], // Buenos Aires
        ],
      },
      {
        tipo: 'terrestre',
        puntos: [
          [-34.5975, -58.3685], // Buenos Aires
          [-38.0055, -57.5426], // Mar del Plata
        ],
      },
    ],
    imagenDestacada: {
      src: './images/historicas/yapeyu_north_sea_canal_1955.jpeg',
      pie: 'El buque argentino Yapeyú navegando por el canal del Mar del Norte (1955).',
    },
  },

  // =========================================================
  // TRAVESÍAS TEMPRANAS (1880s y 1897)
  // =========================================================
  {
    id: 'ruta-italia-1897',
    nombre: 'Cadena migratoria Tiribelli – Gostoli',
    etiquetaCorta: 'Le Marche → MDP (1897)',
    categoria: 'temprana',
    rama: 'italia',
    anio: 'Junio y diciembre de 1897',
    color: '#6E5D4F',
    contextoId: 'ctx-italia',
    pasajeros: [
      'Figlio di Felice (Félix) Tiribelli',
      'Agata (Águeda) Gostoli',
      'Giuseppe «Pepe» Tiribelli y hermanos',
    ],
    origenTexto: "Sant'Angelo in Vado → Génova",
    destinoTexto: 'Buenos Aires → Mar del Plata',
    resumen:
      'Siguiendo la cadena iniciada en 1886 por Antonio Valentini y María Zaccagni, once años después (1897) Alberto Dini llamó a la familia de su esposa María Tiribelli: Félix cruzó en junio y Águeda Gostoli con sus hijos menores en diciembre.',
    puertosIds: ['puerto-sant-angelo', 'puerto-buenos-aires', 'puerto-mar-del-plata'],
    tramos: [
      {
        tipo: 'terrestre',
        puntos: [
          [43.6653, 12.4119], // Sant'Angelo in Vado
          [44.4056, 8.9463], // Génova
        ],
      },
      {
        tipo: 'maritimo',
        puntos: [
          [44.4056, 8.9463], // Génova
          [43.2, 7.2], // Mar de Liguria
          [39.6, 1.8], // Baleares
          [36.3, -2.8], // Alborán
          [35.98, -5.6], // Estrecho de Gibraltar
          [28.0, -15.8], // Canarias
          [16.0, -24.2], // Cabo Verde
          [2.8, -29.0], // Atlántico Ecuatorial
          [-13.8, -37.9], // Bahía
          [-22.91, -43.17], // Río de Janeiro
          [-34.9, -56.16], // Montevideo
          [-34.5975, -58.3685], // Buenos Aires
        ],
      },
      {
        tipo: 'terrestre',
        puntos: [
          [-34.5975, -58.3685],
          [-38.0055, -57.5426],
        ],
      },
    ],
    imagenDestacada: {
      src: './images/familia/tiribelli_hnos_camiones.jpg',
      pie: 'Aserradero Tiribelli Hnos. en Mar del Plata, fundado en 1905.',
    },
  },
  {
    id: 'ruta-galicia-1886',
    nombre: 'Travesía temprana Sueiro – García',
    etiquetaCorta: 'Pontevedra → Mar de Ajó (<1886)',
    categoria: 'temprana',
    rama: 'galicia',
    anio: 'Anterior a 1886',
    color: '#2D6A6E',
    contextoId: 'ctx-galicia',
    pasajeros: ['Ignacio Sueiro', 'Purificación García'],
    origenTexto: 'Pontevedra / Vigo',
    destinoTexto: 'Buenos Aires → Mar de Ajó → Mar del Plata',
    resumen:
      'La partida más temprana de la genealogía: desde Pontevedra hacia la frontera costera bonaerense, donde en octubre de 1886 nació Josefa «Pepa» Sueyro en Mar de Ajó.',
    puertosIds: ['puerto-pontevedra', 'puerto-buenos-aires', 'puerto-mar-del-plata'],
    tramos: [
      {
        tipo: 'maritimo',
        puntos: [
          [42.2406, -8.7207], // Vigo / Pontevedra
          [38.8, -10.5], // Atlántico portugués
          [28.1, -16.5], // Canarias
          [16.2, -24.8], // Cabo Verde
          [2.5, -29.5], // Atlántico Ecuatorial
          [-8.2, -34.2], // Recife
          [-23.2, -42.8], // Frente a Río
          [-34.9, -56.16], // Montevideo
          [-34.5975, -58.3685], // Buenos Aires
        ],
      },
      {
        tipo: 'terrestre',
        puntos: [
          [-34.5975, -58.3685], // Buenos Aires
          [-36.7234, -56.6763], // Mar de Ajó
          [-38.0055, -57.5426], // Mar del Plata
        ],
      },
    ],
    imagenDestacada: {
      src: './images/familia/josefa_sueyro_hd.jpg',
      pie: 'Josefa «Pepa» Sueyro (Mar de Ajó, 1886 – Mar del Plata, 1956).',
    },
  },

  // =========================================================
  // DIÁSPORA SEFARDÍ (1492) Y RETORNO DEL SIGLO XXI (2000–2022)
  // =========================================================
  {
    id: 'ruta-diaspora-1492',
    nombre: 'Diáspora de Sefarad (1492–1497)',
    etiquetaCorta: 'Exilio 1492 → Constantinopla',
    categoria: 'historica',
    rama: 'sefarad',
    anio: '1492 – 1497',
    color: '#9E7B4F',
    contextoId: 'ctx-sefarad',
    pasajeros: ['Estirpe Zavaro de Pedraza y Cuéllar (Rabí Simanya)'],
    origenTexto: 'Pedraza y Cuéllar → Portugal',
    destinoTexto: 'Constantinopla (Imperio Otomano)',
    resumen:
      'Ruta del Edicto de Granada: caravanas castellanas hacia la frontera portuguesa y embarque hacia el Mediterráneo oriental hasta arraigar cuatro siglos en Constantinopla.',
    puertosIds: ['puerto-pedraza', 'puerto-lisboa', 'puerto-constantinopla'],
    tramos: [
      {
        tipo: 'terrestre',
        puntos: [
          [41.1304, -3.8114], // Pedraza
          [40.6, -6.53], // Ciudad Rodrigo
          [38.7223, -9.1393], // Lisboa
        ],
      },
      {
        tipo: 'maritimo',
        puntos: [
          [38.7223, -9.1393], // Lisboa
          [36.9, -9.2], // Cabo de San Vicente
          [35.98, -5.6], // Estrecho de Gibraltar
          [37.2, 2.5], // Mediterráneo occidental
          [37.3, 12.0], // Canal de Sicilia
          [36.6, 18.5], // Mar Jónico
          [37.4, 24.5], // Mar Egeo
          [40.0, 26.15], // Dardanelos
          [41.0082, 28.9784], // Constantinopla
        ],
      },
    ],
    imagenDestacada: {
      src: './images/historicas/juderia_medieval_pedraza.jpg',
      pie: 'Judería medieval de Pedraza, origen castellano antes de 1492.',
    },
  },
  {
    id: 'ruta-retorno-siglo-xxi',
    nombre: 'El retorno a España (2000–2022)',
    etiquetaCorta: 'Retorno MDP → España (2000–2022)',
    categoria: 'retorno',
    rama: 'convergencia',
    anio: '2000 – 2022',
    color: '#0B7A75',
    contextoId: 'ctx-convergencia-retorno',
    pasajeros: [
      'Marcos, Rafael, Eva y Ana (2000–2003)',
      'Carlos David Zavaro y María Teresa Sarasa (12/10/2022)',
    ],
    origenTexto: 'Mar del Plata / Buenos Aires',
    destinoTexto: 'Tenerife · Madrid · Cartagena · Valencia · Tarragona',
    resumen:
      'Cinco siglos después de 1492 y un siglo después de las travesías en vapor, la corriente se invierte por vía aérea cerrando el círculo familiar en España.',
    puertosIds: ['puerto-mar-del-plata', 'puerto-buenos-aires', 'puerto-espana-retorno'],
    tramos: [
      {
        tipo: 'aereo',
        puntos: [
          [-38.0055, -57.5426], // Mar del Plata
          [-34.5975, -58.3685], // Buenos Aires
          [-16.0, -37.0], // Atlántico Sur
          [8.0, -24.0], // Atlántico Norte
          [28.4682, -16.2546], // Tenerife
          [40.4168, -3.7038], // Madrid (centro del retorno peninsular)
        ],
      },
    ],
    imagenDestacada: {
      src: './images/familia/familia_zavaro_sarasa_portada.jpg',
      pie: 'Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos.',
    },
  },
];
