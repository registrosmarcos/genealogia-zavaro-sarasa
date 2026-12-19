import type { RamaId } from './genealogia';

export interface EpisodioAudio {
  id: string;
  numero: string;
  src: string;
  portada: string;
  esRetratoVertical?: boolean;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  duracion: string;
  rama: RamaId | 'general';
  etiquetaRama: string;
  periodo: string;
  esIntroduccion?: boolean;
}

export const AUDIOS_FAMILIA: EpisodioAudio[] = [
  {
    id: 'audio-intro',
    numero: '00',
    src: './audio/00_cinco_caminos_hasta_mar_del_plata.m4a',
    portada: './images/familia/familia_zavaro_sarasa_portada.jpg',
    titulo: 'Cinco caminos hasta Mar del Plata',
    subtitulo: 'Introducción general a la historia familiar Zavaro – Sarasa',
    descripcion:
      'Recorrido sonoro introductorio que enlaza las cinco geografías de partida —Sefarad y Constantinopla, Alemania, Aragón, Italia y Galicia—, su encuentro en la Mar del Plata del siglo XX y el regreso a España cinco siglos después.',
    duracion: '04:49',
    rama: 'general',
    etiquetaRama: 'Introducción general',
    periodo: '1627–2027',
    esIntroduccion: true,
  },
  {
    id: 'audio-sefarad',
    numero: '01',
    src: './audio/01_los_zavaro_cinco_siglos_de_memoria.m4a',
    portada: './images/familia/07_constantinopla_1905.png',
    titulo: 'Los Zavaro: cinco siglos de memoria',
    subtitulo: 'Rama Sefarad y Constantinopla · Zavaro – Nahamias',
    descripcion:
      'Desde la aljama medieval de Pedraza y el Edicto de 1492 hasta cuatro siglos de vida ladinoparlante en Balat, Hasköy y Ortaköy, la muerte de Avraham Zavaro tras Galípoli y el viaje de Roberto en el vapor Pincio (1922).',
    duracion: '05:14',
    rama: 'sefarad',
    etiquetaRama: 'Sefarad y Constantinopla',
    periodo: 'Siglo XV – 1973',
  },
  {
    id: 'audio-alemania',
    numero: '02',
    src: './audio/02_de_remscheid_a_mar_del_plata.m4a',
    portada: './images/familia/01_herreria_scheiderstrasse_28_remscheid.png',
    titulo: 'De Remscheid a Mar del Plata',
    subtitulo: 'Rama Alemania · Böcker – Kruße – Engels – Reimers',
    descripcion:
      'Once generaciones desde Luther Böcker (1627) y la herrería de cabrestantes Carl & Gustav Böcker (1848) hasta la migración de Herta Böcker a la Argentina en el Jamaïque (enero de 1937) y el reencuentro de sus padres en el Yapeyú (1951).',
    duracion: '04:53',
    rama: 'alemania',
    etiquetaRama: 'Alemania',
    periodo: '1627 – 1986',
  },
  {
    id: 'audio-aragon',
    numero: '03',
    src: './audio/03_dos_casas_del_pirineo_en_mar_del_plata.m4a',
    portada: './images/familia/03_casa_custodio_ascara_1931_reforma_1950.png',
    titulo: 'Dos casas del Pirineo en Mar del Plata',
    subtitulo: 'Rama Aragón · Sarasa – Garós · Casa Custodio y Casa Escartín',
    descripcion:
      'La vida pirenaica en Ascara y Santa Cilia de Jaca, el sistema foral de la Casa, la partida recién casados de Antonio Gregorio Sarasa y Valentina Garós en 1910 y el recuerdo de «La Tribuna» en Mar del Plata.',
    duracion: '04:49',
    rama: 'aragon',
    etiquetaRama: 'Aragón',
    periodo: '1793 – 1960',
  },
  {
    id: 'audio-italia',
    numero: '04',
    src: './audio/04_los_tiribelli_de_italia_a_mar_del_plata.m4a',
    portada: './images/familia/tiribelli_hnos_camiones.jpg',
    titulo: 'Los Tiribelli: de Italia a Mar del Plata',
    subtitulo: "Rama Italia · Tiribelli – Gostoli (Sant'Angelo in Vado)",
    descripcion:
      "La cadena migratoria desde Sant'Angelo in Vado (Le Marche) en 1897, el zapatero Félix Tiribelli y Águeda Gostoli, y el despegue industrial del aserradero Tiribelli Hnos. fundado en 1905.",
    duracion: '04:58',
    rama: 'italia',
    etiquetaRama: 'Italia',
    periodo: '1842 – 2012',
  },
  {
    id: 'audio-galicia',
    numero: '05',
    src: './audio/05_de_sueiro_a_sueyro_la_rama_gallega.m4a',
    portada: './images/familia/josefa_sueyro_hd.jpg',
    esRetratoVertical: true,
    titulo: 'De Sueiro a Sueyro: la rama gallega',
    subtitulo: 'Rama Galicia · Sueiro – García (Pontevedra y Mar de Ajó)',
    descripcion:
      'La emigración temprana desde Pontevedra hacia la costa bonaerense previa a 1886, Ignacio Sueiro y Purificación García, y el enlace en Mar del Plata de su hija Josefa «Pepa» Sueyro con José «Pepe» Tiribelli.',
    duracion: '04:39',
    rama: 'galicia',
    etiquetaRama: 'Galicia',
    periodo: 'Siglo XIX – 1956',
  },
];

export const AUDIO_INTRODUCCION: EpisodioAudio = AUDIOS_FAMILIA[0];

export function obtenerAudioDeRama(rama: RamaId | 'todas'): EpisodioAudio {
  if (rama === 'todas' || rama === 'convergencia') {
    return AUDIO_INTRODUCCION;
  }
  return AUDIOS_FAMILIA.find((a) => a.rama === rama) ?? AUDIO_INTRODUCCION;
}
