import type { LightboxItem } from '../components/LightboxModal';

export interface ComicPagina {
  numero: number;
  src: string;
  titulo: string;
  pie: string;
}

export const COMIC_CUATRO_MUNDOS = {
  titulo: 'La casa de los cuatro mundos',
  subtitulo: 'Relato gráfico introductorio de la historia familiar',
  descripcion:
    'Recorrido ilustrado en once láminas que parte de la casa de la calle Saavedra 2337 en Mar del Plata para seguir el hilo de los oficios, barcos y geografías que confluyeron en nuestra familia.',
  paginas: [
    {
      numero: 1,
      src: './images/notebooklm/comic/pagina_01.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 1',
      pie: 'Mar del Plata, octubre de 2022. En la casa de la calle Saavedra 2337 se guardan los álbumes, cartas y retratos de cuatro mundos.',
    },
    {
      numero: 2,
      src: './images/notebooklm/comic/pagina_02.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 2',
      pie: 'Entre 1897 y 1951, la expansión de Mar del Plata atrajo oficios desde Remscheid, Constantinopla, el Pirineo aragonés y Sant’Angelo in Vado.',
    },
    {
      numero: 3,
      src: './images/notebooklm/comic/pagina_03.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 3',
      pie: 'Lámina 3 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 4,
      src: './images/notebooklm/comic/pagina_04.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 4',
      pie: 'Lámina 4 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 5,
      src: './images/notebooklm/comic/pagina_05.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 5',
      pie: 'Lámina 5 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 6,
      src: './images/notebooklm/comic/pagina_06.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 6',
      pie: 'Lámina 6 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 7,
      src: './images/notebooklm/comic/pagina_07.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 7',
      pie: 'Lámina 7 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 8,
      src: './images/notebooklm/comic/pagina_08.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 8',
      pie: 'Lámina 8 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 9,
      src: './images/notebooklm/comic/pagina_09.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 9',
      pie: 'Lámina 9 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 10,
      src: './images/notebooklm/comic/pagina_10.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 10',
      pie: 'Lámina 10 del relato gráfico introductorio de la memoria familiar Zavaro – Sarasa.',
    },
    {
      numero: 11,
      src: './images/notebooklm/comic/pagina_11.jpg',
      titulo: 'La casa de los cuatro mundos · Lámina 11',
      pie: 'De cuatro mundos distintos a un solo hogar: recordar sus nombres y caminos mantiene viva la historia que cruzó el océano.',
    },
  ] as ComicPagina[],
};

export const INFOGRAFIA_GENEALOGIA: LightboxItem = {
  src: './images/notebooklm/genealogia_familiar_zavaro_sarasa.jpg',
  titulo: 'Genealogía Zavaro – Sarasa (1627–2027)',
  pie: 'Infografía panorámica de las 11 generaciones, las cinco raíces culturales (Sefarad, Alemania, Aragón, Italia y Galicia), el registro demográfico de los apellidos y los buques migratorios clave.',
  anio: '1627–2027',
  lugar: 'Cinco ramas · Mar del Plata y retorno a España',
};

export const INFOGRAFIA_LINEA_TIEMPO_ZAVARO: LightboxItem = {
  src: './images/notebooklm/linea_tiempo_zavaro.jpg',
  titulo: 'Travesía genealógica de la familia Zavaro',
  pie: 'Línea de tiempo etimológica, social y migratoria del apellido Zavaro: origen en Al-Ándalus (siglos X–XII), aljama de Pedraza (siglo XV), expulsión y bifurcación de 1492, cuatro siglos en Constantinopla y diáspora y retorno contemporáneos.',
  anio: 'Siglos X–XXI',
  lugar: 'Al-Ándalus · Pedraza · Constantinopla · Argentina · España',
};

export const VIDEO_APELLIDO_ZAVARO = {
  src: './video/el_viaje_de_500_anos_del_apellido_zavaro.mp4',
  titulo: 'El viaje de 500 años del apellido Zavaro',
  subtitulo: 'Síntesis audiovisual · Historia del apellido',
  descripcion:
    'Recorrido narrado en vídeo desde la hipótesis etimológica de la raíz andalusí żabbàr (podador de viñas) y la judería medieval de Pedraza hasta el exilio sefardí de 1492, cuatro siglos en Constantinopla y el retorno contemporáneo.',
};
