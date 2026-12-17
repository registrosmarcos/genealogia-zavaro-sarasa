import type { RamaId } from './genealogia';
import type { DestinoSeccion } from './relatosArticulados';

export interface FilaComparativaMigracion {
  id: string;
  capituloId: string;
  rama: RamaId;
  etiquetaRama: string;
  origen: string;
  periodo: string;
  contextoOrigen: string;
  detonante: string;
  mecanismoTravesia: string;
  insercionDestino: string;
}

export interface SubbloqueContexto {
  titulo?: string;
  etiqueta?: string;
  parrafos?: string[];
  puntos?: {
    titulo?: string;
    texto: string;
  }[];
}

export interface CapituloContextoHistorico {
  id: string;
  numero: string;
  rama: RamaId;
  etiquetaRama: string;
  periodo: string;
  titulo: string;
  parrafosIniciales: string[];
  subbloques: SubbloqueContexto[];
  parrafosCierre?: string[];
  imagenes: {
    src: string;
    titulo: string;
    pie: string;
    anio?: string;
    lugar?: string;
    esRetratoVertical?: boolean;
  }[];
  personasVinculadas: { id: string; nombre: string }[];
  enlaceRelacionado?: {
    etiqueta: string;
    seccion: DestinoSeccion;
    ramaFiltro?: RamaId;
  };
}

export const INTRO_CONTEXTO =
  'Las migraciones que dieron origen a la familia Zavaro – Sarasa no fueron desplazamientos aislados ni meros episodios de azar individual: responden a cinco procesos estructurales que transformaron Europa y el Mediterráneo oriental entre finales del siglo XIX y mediados del siglo XX. Al cruzar la situación socioeconómica y cultural de cada región de partida con el auge urbano de Mar del Plata, se ilumina con precisión tanto el por qué de cada partida como el cómo de su inserción en la Argentina.';

export const TABLA_COMPARATIVA_MIGRACIONES: FilaComparativaMigracion[] = [
  {
    id: 'comp-galicia',
    capituloId: 'cap-galicia',
    rama: 'galicia',
    etiquetaRama: 'Galicia',
    origen: 'Pontevedra',
    periodo: 'Década de 1880',
    contextoOrigen:
      'Economía campesina de minifundio, foros agrarios y fuerte orientación marítima atlántica.',
    detonante:
      'Presión demográfica rural y búsqueda de tierras y trabajo en la expansión bonaerense.',
    mecanismoTravesia:
      'Emigración temprana (anterior a 1886) hacia la costa atlántica argentina (Mar de Ajó).',
    insercionDestino:
      'Arraigo familiar en la costa bonaerense y enlace en Mar del Plata con la rama italiana.',
  },
  {
    id: 'comp-italia',
    capituloId: 'cap-italia',
    rama: 'italia',
    etiquetaRama: 'Italia',
    origen: "Sant'Angelo in Vado (Le Marche)",
    periodo: '1897',
    contextoOrigen:
      'Antigua región pontificia incorporada a Italia en 1860; economía agraria y artesanal apenina en reajuste.',
    detonante:
      'Desequilibrio agrario-artesanal italiano y atracción por el progreso marplatense.',
    mecanismoTravesia:
      'Cadena migratoria familiar abierta por los Valentini y el cuñado Alberto Dini (junio y diciembre de 1897).',
    insercionDestino:
      'Fundadores de la industria maderera Tiribelli Hnos. (1905), clave en el auge edilicio.',
  },
  {
    id: 'comp-aragon',
    capituloId: 'cap-aragon',
    rama: 'aragon',
    etiquetaRama: 'Aragón',
    origen: 'Ascara y Santa Cilia (Huesca)',
    periodo: '1910',
    contextoOrigen:
      'Sociedad pirenaica regida por la Casa y el sistema foral de heredero único.',
    detonante:
      'Presión familiar en Casa Custodio (12 hijos) y crisis agraria en el cambio de siglo.',
    mecanismoTravesia:
      'Partida recién casados en el vapor Príncipe de Piemonte (Lloyd Sabaudo, nov. 1910).',
    insercionDestino:
      'Industria local de bebidas: Sarasa & Letamendía (La Atlántica, Crush, La Tribuna).',
  },
  {
    id: 'comp-sefarad',
    capituloId: 'cap-sefarad',
    rama: 'sefarad',
    etiquetaRama: 'Sefarad / Imperio otomano',
    origen: 'Constantinopla (Estambul)',
    periodo: '1492 y 1922',
    contextoOrigen:
      'Minoría sefardí ladinoparlante en Balat, Hasköy y Ortaköy bajo el fin del Imperio otomano.',
    detonante:
      'Servicio militar obligatorio (desde 1909), muerte del padre tras Galípoli (1916) y ocupación aliada (1918–1923).',
    mecanismoTravesia:
      'Ruta mediterránea vía Marsella en el vapor Pincio (Lloyd Latino / SGTM, julio de 1922).',
    insercionDestino:
      'Comercio textil (Casa La Moda en Tandil; Modas Ópera en Mar del Plata).',
  },
  {
    id: 'comp-alemania',
    capituloId: 'cap-alemania',
    rama: 'alemania',
    etiquetaRama: 'Alemania',
    origen: 'Remscheid, Düsseldorf, Essen y Hamburgo',
    periodo: '1937 y 1951',
    contextoOrigen:
      'Cuenca metalúrgica del Bergisches Land (herreros desde 1627), puerto hanseático y polo industrial del Ruhr.',
    detonante:
      '1937: persecución nazi tras la conversión de Herta al judaísmo. 1951: devastación de Essen y posguerra.',
    mecanismoTravesia:
      '1937: vapor Jamaïque (Chargeurs Réunis, Hamburgo). 1951: buque de inmigrantes Yapeyú (FANU).',
    insercionDestino:
      'Comercio familiar en Tandil y Mar del Plata; reunificación de tres generaciones en 1951.',
  },
];

export const CAPITULOS_CONTEXTO: CapituloContextoHistorico[] = [
  {
    id: 'cap-galicia',
    numero: '01',
    rama: 'galicia',
    etiquetaRama: 'Galicia · Pontevedra',
    periodo: 'Década de 1880',
    titulo: 'Galicia (Pontevedra): minifundio, salida atlántica y frontera costera',
    parrafosIniciales: [
      'La rama Sueiro – García encarna la oleada más temprana del tronco familiar, previa a 1886. En la segunda mitad del siglo XIX, la provincia de Pontevedra reunía los rasgos que convirtieron a Galicia en el principal foco emisor español hacia el Río de la Plata: una elevadísima densidad de población rural, la fragmentación extrema de la tierra en parcelas diminutas (minifundio) y la persistencia de los foros —contratos agrarios arcaicos que gravaban a los campesinos con rentas perpetuas—. A ello se sumaba una cultura marítima consolidada y la proximidad a puertos con salidas regulares hacia América como Vigo.',
      'En paralelo, la Argentina de las décadas de 1870 y 1880 promovía activamente la inmigración europea (Ley Avellaneda de 1876) y expandía su frontera productiva hacia el sudeste de la provincia de Buenos Aires. Que Josefa «Pepa» Sueyro naciera en Mar de Ajó en octubre de 1886 sitúa la llegada de Ignacio Sueiro y Purificación García en esa fase pionera de poblamiento costero bonaerense —vinculada entonces a la actividad ganadera, saladeril y portuaria de la zona de Ajó—, antes de que la siguiente generación se integrara en el polo urbano de Mar del Plata.',
    ],
    subbloques: [],
    imagenes: [
      {
        src: './images/familia/ignacio_sueiro_archivo.png',
        titulo: 'Ignacio Sueiro',
        pie: 'Oriundo de Pontevedra (Galicia), protagonista de la llegada temprana a la costa bonaerense previa a 1886.',
        anio: 'Finales s. XIX',
        lugar: 'Pontevedra / Costa bonaerense',
        esRetratoVertical: true,
      },
      {
        src: './images/familia/josefa_sueyro_hd.jpg',
        titulo: 'Josefa «Pepa» Sueyro',
        pie: 'Nacida en Mar de Ajó en octubre de 1886, enlazó la rama gallega con la italiana en Mar del Plata.',
        anio: '1886–1956',
        lugar: 'Mar de Ajó / Mar del Plata',
        esRetratoVertical: true,
      },
    ],
    personasVinculadas: [
      { id: 'ignacio-sueiro', nombre: 'Ignacio Sueiro' },
      { id: 'purificacion-garcia', nombre: 'Purificación García' },
      { id: 'josefa-sueyro', nombre: 'Josefa «Pepa» Sueyro' },
    ],
    enlaceRelacionado: {
      etiqueta: 'Ver la rama Galicia en el Árbol',
      seccion: 'arbol',
      ramaFiltro: 'galicia',
    },
  },
  {
    id: 'cap-italia',
    numero: '02',
    rama: 'italia',
    etiquetaRama: "Italia · Sant'Angelo in Vado (Le Marche)",
    periodo: '1897',
    titulo:
      "Italia (Sant'Angelo in Vado, Le Marche): de la artesanía apenina a la cadena migratoria marplatense",
    parrafosIniciales: [
      "Sant'Angelo in Vado, en la provincia de Pesaro e Urbino (región de Le Marche), formó parte de los Estados Pontificios hasta su anexión al Reino de Italia en 1860. En las últimas décadas del siglo XIX, esta Italia recién unificada atravesó un profundo reajuste agrario y fiscal: lejos de responder únicamente a una miseria estática, las grandes salidas migratorias funcionaron como válvula de escape ante la reestructuración ocupacional provocada por la modernización económica y el declive de los pequeños oficios tradicionales. En ese entorno semi-rural, un artesano como Félix Tiribelli —zapatero que fabricaba calzado para que sus hijos lo vendieran de pueblo en pueblo— afrontaba horizontes cada vez más estrechos para sostener a una familia de ocho hijos.",
      "El traslado de los Tiribelli constituye un caso de libro —documentado incluso en la investigación de historia oral de Mónica Bartolucci y Elisa Pastoriza (Altreitalie, n.º 27, 2003, UNMdP)— de cadena migratoria familiar entre Sant'Angelo in Vado y Mar del Plata:",
    ],
    subbloques: [
      {
        puntos: [
          {
            titulo: 'El origen de la red (1886)',
            texto:
              "La cadena se abrió con la llegada a Mar del Plata del boticario marchigiano Antonio Valentini (de Belforte all'Isauro) y su esposa María Zaccagni, atraídos por las perspectivas de progreso profesional y afinidad liberal.",
          },
          {
            titulo: 'El eslabón directo de los Tiribelli',
            texto:
              'Tras ellos llegó Alberto Dini —amigo de Valentini y casado con María Tiribelli—; al comprobar la pujanza de la ciudad, escribió a sus suegros y cuñados relatando que Mar del Plata era un lugar próspero, lo que decidió la partida de toda la familia Tiribelli.',
          },
          {
            titulo: 'Viaje escalonado y efecto multiplicador (1897)',
            texto:
              'Siguiendo la pauta clásica de exploración y reunificación, Félix Tiribelli cruzó primero en junio de 1897 y seis meses después, en diciembre, lo siguió Agata Gostoli con los hijos menores, entre ellos José «Pepe» Tiribelli (de 19 años). El flujo santangiolés llegó a superar las doscientas personas documentadas entre 1886 y 1961, con un bajísimo índice de retorno y una sólida red de ayuda laboral, matrimonial y vecinal.',
          },
        ],
      },
    ],
    parrafosCierre: [
      'Llegar a Mar del Plata en 1897 resultó decisivo: la ciudad vivía su primera gran explosión constructiva tras la llegada del ferrocarril en 1886, lo que permitió a los hermanos Tiribelli pasar en apenas ocho años del oficio artesanal a fundar en 1905 la carpintería y aserradero Tiribelli Hnos.',
    ],
    imagenes: [
      {
        src: './images/historicas/sant_angelo_in_vado.jpg',
        titulo: "Sant'Angelo in Vado (Le Marche)",
        pie: "Vista histórica de Sant'Angelo in Vado, localidad natal de Félix Tiribelli, Agata Gostoli y sus hijos.",
        lugar: "Sant'Angelo in Vado, Italia",
      },
      {
        src: './images/familia/tiribelli_hnos_camiones.jpg',
        titulo: 'Aserradero Tiribelli Hnos.',
        pie: 'Instalaciones y camiones cargados de madera de Tiribelli Hnos. (Av. Independencia 2301, Mar del Plata), fundada en 1905.',
        anio: 'Década de 1920–1930',
        lugar: 'Mar del Plata, Argentina',
      },
    ],
    personasVinculadas: [
      { id: 'felice-tiribelli', nombre: 'Félix Tiribelli' },
      { id: 'agata-gostoli', nombre: 'Agata Gostoli' },
      { id: 'giuseppe-tiribelli', nombre: 'José «Pepe» Tiribelli' },
    ],
    enlaceRelacionado: {
      etiqueta: 'Ver la rama Italia en el Árbol',
      seccion: 'arbol',
      ramaFiltro: 'italia',
    },
  },
  {
    id: 'cap-aragon',
    numero: '03',
    rama: 'aragon',
    etiquetaRama: 'Aragón · Ascara y Santa Cilia de Jaca',
    periodo: '1910',
    titulo:
      'Aragón (Ascara y Santa Cilia de Jaca): el sistema de la «Casa» pirenaica y la oleada del Centenario',
    parrafosIniciales: [
      'En la Canal de Berdún y La Jacetania (Huesca), la vida socioeconómica y cultural durante los siglos XVIII al XX giró en torno a una institución central del derecho foral altoaragonés: la Casa (Casa Custodio en Ascara, Casa Escartín en Santa Cilia). Para evitar la fragmentación inviable de las tierras de montaña, el sistema consuetudinario imponía la figura del heredero único (hereu o sucesor elegido), quien recibía íntegro el solar y las fincas con la obligación de sostener a los padres y a los hermanos solteros que permanecieran en el hogar (tiones).',
      'Para los hijos no herederos (segundones), las salidas tradicionales eran tres: casarse como consorte en otra casa que necesitara brazos, quedar soltero trabajando para el solar familiar o emigrar. En Casa Custodio, la convivencia simultánea de los hermanos Mariano y José Sarasa Antoni junto a sus esposas (las hermanas Vicenta y Martina Sánchez Calvo) y sus doce hijos generó una presión demográfica evidente sobre una economía estrictamente agropecuaria. A ello se sumaban tres factores de la España de 1909–1910:',
    ],
    subbloques: [
      {
        puntos: [
          {
            texto:
              'La crisis agraria de finales del siglo XIX y principios del XX en el Pirineo oscense, con escasa industrialización local.',
          },
          {
            texto:
              'El clima de incertidumbre social y las levas militares para la guerra del Rif en Marruecos (1909), que empujaron a muchos jóvenes varones en edad militar a buscar futuro en ultramar.',
          },
          {
            texto:
              'El magnetismo de la Argentina del Centenario (1910), año pico de la inmigración española hacia el Río de la Plata, cuando los salarios urbanos duplicaban o triplicaban los jornales rurales españoles.',
          },
        ],
      },
    ],
    parrafosCierre: [
      'En ese contexto exacto, Antonio Gregorio Sarasa Sánchez (24 años) y Valentina Garós Sieso (19 años) contrajeron matrimonio el 1 de octubre de 1910 en Santa Cilia de Jaca y, apenas un mes después —el 2 de noviembre de 1910—, zarparon rumbo a Buenos Aires a bordo del transatlántico italiano Príncipe de Piemonte (Lloyd Sabaudo, botado en 1907, 6.365 toneladas, habitual en la ruta Génova–Barcelona–Buenos Aires). La decisión de partir ya casados denota un proyecto migratorio definitivo, no golondrina. En Mar del Plata no abandonaron la identidad de su solar: al levantar su fábrica de gaseosas y soda (Sarasa & Letamendía / La Atlántica), bautizaron su lavandina «La Tribuna», el mismo nombre con el que la familia recordaba a Casa Custodio en Ascara.',
    ],
    imagenes: [
      {
        src: './images/familia/03_casa_custodio_ascara_1931_reforma_1950.png',
        titulo: 'Casa Custodio («La Tribuna») en Ascara',
        pie: 'Casa Custodio en 1931 y tras la reforma de los años cincuenta, solar altoaragonés donde convivieron doce hijos.',
        anio: '1931 / 1950',
        lugar: 'Ascara, Huesca, Aragón',
      },
      {
        src: './images/familia/06_casa_escartin_santa_cilia_calle_mayor_12.png',
        titulo: 'Casa Escartín en Santa Cilia de Jaca',
        pie: 'Casa solar de los Pueyo, Ascaso y Garós en Calle Mayor 12, Santa Cilia de Jaca.',
        lugar: 'Santa Cilia de Jaca, Aragón',
      },
    ],
    personasVinculadas: [
      { id: 'custodio-sarasa', nombre: 'Custodio Sarasa' },
      { id: 'mariano-sarasa-antoni', nombre: 'Mariano Sarasa Antoni' },
      { id: 'antonio-gregorio-sarasa', nombre: 'Antonio Gregorio Sarasa' },
      { id: 'valentina-garos-sieso', nombre: 'Valentina Garós Sieso' },
    ],
    enlaceRelacionado: {
      etiqueta: 'Ver la rama Aragón en el Árbol',
      seccion: 'arbol',
      ramaFiltro: 'aragon',
    },
  },
  {
    id: 'cap-sefarad',
    numero: '04',
    rama: 'sefarad',
    etiquetaRama: 'Sefarad y Constantinopla · Zavaro – Nahamias',
    periodo: '1492 y 1922',
    titulo:
      'Sefarad y Constantinopla (Zavaro – Nahamias): del colapso otomano al Atlántico Sur',
    parrafosIniciales: [
      'La historia migratoria de los Zavaro abarca dos exilios separados por más de cuatro siglos pero unidos por una misma identidad cultural y lingüística.',
    ],
    subbloques: [
      {
        etiqueta: '1492 – Siglo XIX',
        titulo: 'El primer exilio (1492) y cuatro siglos en el Bósforo',
        parrafos: [
          'Arraigados en la aljama de Pedraza y Cuéllar como comerciantes, recaudadores, albarderos y rabinos, los Zavaro fueron empujados por el Edicto de Granada (1492) hacia la frontera portuguesa y, tras la expulsión de Portugal (1496–1497), hacia el Imperio otomano. Allí el sistema administrativo de los millet concedió a las comunidades judías autonomía religiosa, jurídica y fiscal. Durante cuatro siglos, en barrios de Constantinopla como Balat, Hasköy y Ortaköy, los descendientes de Sefarad preservaron el judeoespañol (ladino), sus costumbres y apellidos, desempeñándose en oficios artesanales y textiles —como la fábrica de hilado dirigida por Avraham Zavaro a finales del siglo XIX—.',
        ],
      },
      {
        etiqueta: '1908 – 1922',
        titulo: 'El desplome del Imperio otomano y la partida de 1922',
        parrafos: [
          'Ese equilibrio secular se quebró de golpe entre 1908 y 1922 por una concatenación de catástrofes:',
        ],
        puntos: [
          {
            titulo: 'Fin de la exención militar (1909)',
            texto:
              'Tras la revolución de los Jóvenes Turcos, el Estado abolió el impuesto de exención (bedel-i askeri) e instauró el servicio militar obligatorio para las minorías no musulmanas. Esto llevó a miles de judíos sefardíes al frente durante las guerras balcánicas (1912–1913) y la Primera Guerra Mundial; en ese marco, Avraham Zavaro fue movilizado —presumiblemente en la campaña de Galípoli— y falleció de escorbuto el 20 de enero de 1916, dejando viuda a Sinyoru Nahamias con cinco hijos.',
          },
          {
            titulo: 'Ocupación aliada, guerra y hundimiento económico (1918–1922)',
            texto:
              'Tras la derrota otomana, Constantinopla vivió bajo ocupación militar aliada (noviembre de 1918 – octubre de 1923), sacudida por la guerra greco-turca, una inflación desbocada, incendios en los barrios judíos y el auge del nacionalismo turco que disolvió el imperio cosmopolita y restringió el espacio económico de las minorías.',
          },
          {
            titulo: 'Por qué Argentina y cómo fue la ruta',
            texto:
              'Frente al cierre progresivo de Estados Unidos (leyes de cuotas de 1921 y 1924), Argentina se consolidó como destino privilegiado para los sefardíes otomanos —donde eran llamados genéricamente «turcos» por su pasaporte imperial— gracias a la proximidad lingüística entre el ladino y el castellano y a la demanda comercial de sus ciudades. El itinerario habitual unía Constantinopla con Marsella por vapores mediterráneos y, desde allí, el cruce atlántico. Roberto Zavaro (Bejor Nissim) y su primera esposa Esther Pilosoff tomaron esa ruta en el vapor Pincio (operado en el servicio rápido a Sudamérica por Lloyd Latino / SGTM, con escalas desde Génova y Marsella hacia puertos españoles, Dakar, Brasil, Montevideo y Buenos Aires), desembarcando en Buenos Aires el 10 de julio de 1922.',
          },
        ],
      },
    ],
    imagenes: [
      {
        src: './images/historicas/juderia_medieval_pedraza.jpg',
        titulo: 'Judería medieval de Pedraza',
        pie: 'Villa castellana donde los protocolos notariales de 1422–1430 documentan a la estirpe Zavaro antes de 1492.',
        lugar: 'Pedraza, Segovia',
      },
      {
        src: './images/familia/07_constantinopla_1905.png',
        titulo: 'Constantinopla en 1905',
        pie: 'Vista histórica del Cuerno de Oro en los años de infancia de Roberto Zavaro, poco antes del derrumbe imperial.',
        anio: '1905',
        lugar: 'Constantinopla (Estambul)',
      },
    ],
    personasVinculadas: [
      { id: 'estirpe-zavaro-sefarad', nombre: 'Estirpe Zavaro (Sefarad)' },
      { id: 'avraham-zavaro', nombre: 'Avraham Zavaro' },
      { id: 'sinyoru-nahamias', nombre: 'Sinyoru Nahamias' },
      { id: 'roberto-zavaro', nombre: 'Roberto Zavaro' },
    ],
    enlaceRelacionado: {
      etiqueta: 'Profundizar en «Zabbar de Sefarad»',
      seccion: 'zabbar',
    },
  },
  {
    id: 'cap-alemania',
    numero: '05',
    rama: 'alemania',
    etiquetaRama: 'Alemania · Böcker – Kruße – Engels – Reimers',
    periodo: '1937 y 1951',
    titulo:
      'Alemania (Böcker – Kruße – Engels – Reimers): de la forja del Bergisches Land a las fracturas del siglo XX',
    parrafosIniciales: [
      'A diferencia de las ramas campesinas de Galicia, Italia y Aragón, los ancestros alemanes procedían de dos entornos urbanos e industriales altamente cualificados:',
    ],
    subbloques: [
      {
        etiqueta: 'Raíces industriales y portuarias',
        puntos: [
          {
            titulo: 'Remscheid (Bergisches Land)',
            texto:
              'Conocida históricamente como la «ciudad de las herramientas» (Werkzeugstadt), pasó de la protoindustria gremial de herreros (Bogknieschmiede y Windenschmiede) en los siglos XVII y XVIII a la industrialización mecánica del siglo XIX. En 1848 —año de las revoluciones liberales alemanas y del despegue industrial renano—, Gottlieb Böcker fundó en Scheiderstraße 28 la fábrica de cabrestantes Carl & Gustav Böcker, consolidando a la familia en una burguesía industrial y artesanal luterana.',
          },
          {
            titulo: 'Hamburgo y la cuenca del Ruhr (Düsseldorf y Essen)',
            texto:
              'La línea Kruße–Reimers unía la tradición artesanal del gran puerto hanseático (Joachim Kruße, maestro carpintero) con el corazón minero-siderúrgico del Ruhr (Essen), donde se asentaron Max Kruße y Johanna Aline Böcker.',
          },
        ],
      },
      {
        etiqueta: 'Dos fracturas del siglo XX',
        parrafos: [
          'Aquí la migración no nació de la pobreza rural, sino de las dos mayores catástrofes políticas y bélicas del siglo XX europeo, en dos tiempos distintos:',
        ],
        puntos: [
          {
            titulo: 'La huida del nazismo (enero de 1937)',
            texto:
              'Johanna Herta Böcker (nacida en Düsseldorf en 1913 y criada en Essen) vivió desde los quince años en Holanda y Bélgica y se convirtió al judaísmo a mediados de la década de 1930. Tras la llegada de Hitler al poder (1933) y la promulgación de las Leyes de Núremberg (1935), la vida de los judíos y conversos en Alemania se volvió rápidamente inviable por la exclusión civil, la persecución política y las crecientes trabas fiscales a la emigración. Antes del cierre casi total de las fronteras argentinas a los refugiados europeos (Circular 11 de julio de 1938), Herta logró embarcar en Hamburgo entre el 5 y el 16 de enero de 1937 en el vapor francés Jamaïque, de la Compagnie Maritime des Chargeurs Réunis, rumbo a Buenos Aires.',
          },
          {
            titulo: 'La posguerra y la reunificación familiar (julio de 1951)',
            texto:
              'Essen, sede de las factorías Krupp, fue una de las ciudades más duramente bombardeadas de Alemania durante la Segunda Guerra Mundial. La postal familiar de Max Kruße de pie entre edificios en ruinas resume la Trümmerzeit («tiempo de escombros», 1945–1950): escasez de alimentos, viviendas destruidas, desplazamiento y fractura del país. En 1951, la Flota Argentina de Navegación de Ultramar (FANU) puso en servicio tres modernos buques construidos en Holanda específicamente diseñados para trasladar inmigrantes europeos y reagrupar familias en la Argentina de posguerra. A bordo de uno de ellos, el flamante buque argentino Yapeyú, Max Kruße y Johanna Aline Böcker dejaron su último domicilio en Giselastraße 21 (Essen) y zarparon desde Hamburgo el 20 de julio de 1951 para reunirse definitivamente con Herta y sus nietos en Mar del Plata.',
          },
        ],
      },
    ],
    imagenes: [
      {
        src: './images/familia/max_krusse_posguerra_alemania.jpg',
        titulo: 'Max Christien Kruße durante la Trümmerzeit',
        pie: 'Postal familiar original de Max Kruße de pie entre edificios devastados en la posguerra alemana (1945–1950).',
        anio: 'c. 1945–1950',
        lugar: 'Alemania (Essen / Remscheid)',
      },
      {
        src: './images/historicas/yapeyu_north_sea_canal_1955.jpeg',
        titulo: 'Buque argentino Yapeyú (FANU)',
        pie: 'El buque de inmigrantes Yapeyú navegando por el canal del Mar del Norte; en él zarparon Max Kruße y Johanna Aline Böcker en julio de 1951.',
        anio: '1955',
        lugar: 'Canal del Mar del Norte',
      },
    ],
    personasVinculadas: [
      { id: 'gottlieb-bocker', nombre: 'Gottlieb Böcker' },
      { id: 'johanna-herta-bocker', nombre: 'Herta Böcker' },
      { id: 'max-krusse', nombre: 'Max (Máximo) Kruße' },
      { id: 'johanna-aline-bocker', nombre: 'Johanna Aline Böcker' },
    ],
    enlaceRelacionado: {
      etiqueta: 'Ver la rama Alemania en el Árbol',
      seccion: 'arbol',
      ramaFiltro: 'alemania',
    },
  },
  {
    id: 'cap-convergencia',
    numero: '06',
    rama: 'convergencia',
    etiquetaRama: 'Convergencia · Mar del Plata y el Retorno',
    periodo: '1897–1955 y 2000–2022',
    titulo:
      'El punto de encuentro: por qué Mar del Plata (1897–1955) y el ciclo del retorno (2000–2022)',
    parrafosIniciales: [
      'Que cinco linajes tan diversos coincidieran en Mar del Plata tiene una explicación urbana y económica precisa. Fundada en 1874 como poblado saladeril, la llegada del Ferrocarril Sud en 1886 y la inauguración del Hotel Bristol (1888) desencadenaron una transformación vertiginosa: primero como villa balnearia de la élite porteña y, desde las décadas de 1930 y 1940, como gran ciudad portuaria y capital del turismo masivo argentino.',
      'Esa economía en expansión constante creó exactamente los nichos que permitieron prosperar a cada rama:',
    ],
    subbloques: [
      {
        etiqueta: 'Tres nichos del despegue marplatense',
        puntos: [
          {
            titulo: 'Construcción y urbanización acelerada',
            texto:
              'La edificación masiva de chalets, hoteles, ramblas y viviendas dio sustento industrial a Tiribelli Hnos. desde 1905.',
          },
          {
            titulo: 'Turismo, gastronomía y consumo popular',
            texto:
              'La multiplicación de bares en la Rambla, hoteles y hogares durante el verano impulsó la embotelladora de soda y gaseosas Sarasa & Letamendía («La Atlántica») en 9 de Julio 4051.',
          },
          {
            titulo: 'Comercio urbano y servicios',
            texto:
              'El crecimiento de una clase media estable sostuvo tiendas especializadas como «Modas Ópera» de Roberto Zavaro y Herta Böcker en Av. Independencia 1667, y abrió el paso a la generación universitaria de sus hijos arquitectos (Carlos David Zavaro y María Teresa Sarasa).',
          },
        ],
      },
      {
        etiqueta: '2000 – 2022 · El ciclo del retorno',
        parrafos: [
          'Finalmente, el cambio de milenio invirtió la dirección histórica de la corriente. La crisis socioeconómica argentina de 2001 y el estancamiento posterior reabrieron la vía migratoria en sentido inverso, facilitada por un recurso jurídico que unía el pasado con el presente: la recuperación de las nacionalidades heredadas —la alemana a través del linaje Böcker y la española a través de los Sarasa y las leyes de memoria histórica—. Entre 2000 y 2003 emigraron a España cuatro de los cinco hijos Zavaro – Sarasa, y en octubre de 2022 lo hicieron sus padres, cerrando un arco migratorio que había comenzado entre la Sefarad medieval, las fraguas de Remscheid, las piedras del Pirineo, las colinas de Le Marche y la costa de Pontevedra.',
        ],
      },
    ],
    imagenes: [
      {
        src: './images/historicas/mar_del_plata_sud.jpg',
        titulo: 'Estación Mar del Plata Sud',
        pie: 'La llegada del Ferrocarril Sud en 1886 transformó Mar del Plata en el polo urbano donde convergieron las cinco ramas.',
        anio: 'Principios s. XX',
        lugar: 'Mar del Plata, Argentina',
      },
      {
        src: './images/familia/familia_zavaro_sarasa_portada.jpg',
        titulo: 'Familia Zavaro – Sarasa',
        pie: 'Carlos David Zavaro, María Teresa Sarasa y sus cinco hijos: el arco migratorio completado entre Argentina y España.',
        anio: 'Presente familiar',
        lugar: 'Reencuentro familiar',
      },
    ],
    personasVinculadas: [
      { id: 'carlos-david-zavaro', nombre: 'Carlos David Zavaro' },
      { id: 'maria-teresa-sarasa', nombre: 'María Teresa Sarasa' },
      { id: 'rafael-zavaro-bocker', nombre: 'Rafael Zavaro Böcker' },
    ],
    enlaceRelacionado: {
      etiqueta: 'Recorrer la cartografía en Travesías',
      seccion: 'travesias',
    },
  },
];
