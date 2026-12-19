export interface CapituloSumario {
  id: string;
  codigo: string;
  titulo: string;
}

export interface HipotesisFilologica {
  id: string;
  validada: boolean;
  etiquetaEstado: string;
  termino: string;
  lengua: string;
  acepcion: string;
  explicacion: string;
}

export interface FiguraCulturalSefarad {
  id: string;
  ubicacionFecha: string;
  nombre: string;
  obra: string;
  descripcion: string;
}

export interface EslabonCatalan {
  id: string;
  nombre: string;
  fechas: string;
  descripcion: string;
}

export interface ProtagonistaPedraza {
  id: string;
  nombre: string;
  ubicacionFecha: string;
  rol: string;
  descripcion: string;
}

export interface EtapaDiaspora {
  paso: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
}

export interface NodoContinuidad {
  numero: number;
  personaId: string;
  nombre: string;
  subtitulo: string;
}

export interface RegistroProsopografico {
  id: string;
  nombre: string;
  siglo: 'Siglo XII' | 'Siglo XIII' | 'Siglo XIV' | 'Siglo XV';
  periodoDoc: string;
  lugar: string;
  territorio: 'Cataluña y Al-Ándalus' | 'Pedraza y Cuéllar' | 'Galicia y Aragón';
  oficio: string;
  variantes: string[];
  resumen: string;
  fuente: string;
}

export interface FuenteBibliograficaDestacada {
  numero: string;
  autorAnio: string;
  titulo: string;
  nota: string;
}

export const SUMARIO_CAPITULOS: CapituloSumario[] = [
  { id: 'cap-etimologia', codigo: 'CAP. I', titulo: 'I. Etimología (زبّار)' },
  { id: 'cap-cataluna', codigo: 'CAP. II', titulo: 'II. Cataluña (s. XIII–XV)' },
  { id: 'cap-pedraza', codigo: 'CAP. III', titulo: 'III. Pedraza y Cuéllar' },
  { id: 'cap-exilio', codigo: 'CAP. IV', titulo: 'IV. Exilio de 1492' },
  { id: 'epilogo-poema', codigo: 'EPÍLOGO', titulo: '«Bella eres Granada»' },
  { id: 'indice-prosopografico', codigo: 'ÍNDICE', titulo: 'Índice prosopográfico' },
  { id: 'bibliografia-academica', codigo: 'FUENTES', titulo: 'Bibliografía académica' },
];

export const VARIANTES_ONOMASTICAS: string[] = [
  'Zavaro',
  'Zabarra',
  'Zabarro',
  'Zabaro',
  'Zabara (ibn)',
  'Çabara / Çabarra',
  'Sberro / Ezberro',
  'זבארו · זבארה · זברון',
];

export const HIPOTESIS_FILOLOGICAS: HipotesisFilologica[] = [
  {
    id: 'hip-zabbar',
    validada: true,
    etiquetaEstado: 'HIPÓTESIS PRINCIPAL DEL ESTUDIO',
    termino: 'زبّار · żabbàr / zabbār',
    lengua: 'Árabe andalusí y judeoárabe (raíz hebrea זבר · Z-B-R)',
    acepcion: '«Podador de viñas» y «vinatero» (viticultura y elaboración de vino kosher).',
    explicacion:
      'Explica con regularidad fonética y ortográfica tanto la consonante inicial zayin (ז) como la evolución oral desde Al-Ándalus hacia las grafías castellanas y catalanas Zabara, Zabarra, Savarro, Zavaron, Sberro y Zavaro (Corriente 1997; Faiguenboim et al. 2009; Montaner Frutos 2011; Hull 2015).',
  },
  {
    id: 'hip-seber',
    validada: false,
    etiquetaEstado: 'HIPÓTESIS DESCARTADA',
    termino: 'שֵׂבֶר · seber',
    lengua: 'Hebreo bíblico / arameo sabar',
    acepcion: '«Esperar» o «esperanza».',
    explicacion:
      'Sugerida tentativamente por Sobrequés Vidal (1947), resulta incompatible en el plano ortográfico: el sustantivo hebreo seber se escribe con sin/shin (ש) y nunca con zayin (ז), presente de forma invariable en זבארה y זבארו.',
  },
  {
    id: 'hip-mur-barra',
    validada: false,
    etiquetaEstado: 'HIPÓTESIS DESCARTADA',
    termino: '«Mur de barra» / «Sa Barra»',
    lengua: 'Etimología popular toponímica en Girona',
    acepcion: 'Casa situada junto al muro «de barra» en el call gerundense.',
    explicacion:
      'Refutada por testimonios anteriores en más de siglo y medio, como Yosef ibn Zabara en Barcelona (c. 1140) y Jaffia Avinzabarra en Tortosa (1258), que prueban un patronímico judeoárabe previo al asentamiento gerundense.',
  },
];

export const FIGURAS_CULTURALES_SEFARAD: FiguraCulturalSefarad[] = [
  {
    id: 'yosef-ibn-zabara',
    ubicacionFecha: 'BARCELONA · C. 1140',
    nombre: 'Yosef ben Meir ibn Zabara',
    obra: 'Sefer Sha’ashu’im (Libro de las Delicias)',
    descripcion:
      'Médico, poeta y escritor hispanojudío de ascendencia andalusí refugiado en la Barcelona cristiana. Uno de los primeros autores judíos en incorporar la tradición literaria árabe a la prosa hebrea medieval.',
  },
  {
    id: 'moses-ibn-zabara',
    ubicacionFecha: 'A CORUÑA · 1476',
    nombre: 'Moses ben Jacob Ibn Zabara',
    obra: 'Biblia de Kennicott (Bodleian Library, Oxford)',
    descripcion:
      'Excepcional calígrafo y escriba sefardí que copió en diez meses el célebre manuscrito iluminado por Joseph ibn Hayyim para el comerciante Isaac ben Salomón de Braga antes de partir al exilio en 1492.',
  },
];

export const LINAJE_CATALAN_ZABARRA: EslabonCatalan[] = [
  {
    id: 'mair-zabarra',
    nombre: 'Mair Zabarra (Mayr Çabarra)',
    fechas: 'n. ~1250 · doc. 1319',
    descripcion:
      'Oriundo de Besalú o Manresa (probablemente hijo de Jucef Zabarra y sobrino de Anoch, Astruch y Vidal), pasó por Ripoll y se estableció en la Casa Cardona de Girona, poseyendo parte de la casa lindante con el hospicio del call.',
  },
  {
    id: 'struch-zabarra',
    nombre: 'Struch Zabarra',
    fechas: 'doc. 1410 – 1416',
    descripcion:
      'Descendiente directo de Mair que reaparece en el call gerundense tras los pogromos de 1391. Vendió parte de la casa solariega a la Almoyna del Pa de la Seo en 1416 y figuró en la Ordenación de los Jurados.',
  },
  {
    id: 'jucef-struch-cabarra',
    nombre: 'Jucef Struch Çabarra',
    fechas: 'doc. 1451 · Bautizado 22/01/1453',
    descripcion:
      'Hijo único de Struch y Priçosa. Tras litigios fiscales en 1451, recibió el bautismo en la Seo de Girona como Juan Narciso Zarrieta (Sarriera), aunque su casa en la calle San Lorenzo (actual Força) siguió siendo foco activo de judaísmo.',
  },
];

export const PROTAGONISTAS_PEDRAZA_CUELLAR: ProtagonistaPedraza[] = [
  {
    id: 'yuto-savaron',
    nombre: 'Don Yuto Savaron (Yuçe Zavaro / Zavarro)',
    ubicacionFecha: 'PEDRAZA · 1425–1429',
    rol: 'Comerciante principal, prestamista y fiador',
    descripcion:
      'Vecino de la calle de Mediavilla (hoy calle del Matadero) en la colación de Santo Domingo. Honrado con el tratamiento de «don» por judíos y cristianos, negoció trigo, cebada, mosto, lienzos y estopa, y salió como fiador de Mosé Caro.',
  },
  {
    id: 'cag-zavaro',
    nombre: 'Çag (Isaac) Zavaro / Savaron',
    ubicacionFecha: 'PEDRAZA · 1422–1429',
    rol: 'Cogedor de la martiniega (recaudador señorial)',
    descripcion:
      'Residente en la colación de Santo Domingo. En 1423 recaudaba la martiniega correspondiente a don Pedro Núñez de Herrera, II señor de Pedraza, ejerciendo cargos de confianza económica en la villa.',
  },
  {
    id: 'levy-abraham-zavaro',
    nombre: 'Levy Zavarron y Abraham Zavaro',
    ubicacionFecha: 'PEDRAZA · 1429–1430',
    rol: 'Arrendatarios en el arrabal y ermita de San Salvador',
    descripcion:
      'Hermanos moradores del arrabal extramuros. En julio de 1429 Levy alquiló casas con bodega al alguacil Lucas Ferranz por 160 maravedís y un par de gallinas; en 1430 ambos arrendaron una huerta junto a San Salvador.',
  },
  {
    id: 'yaco-orobella',
    nombre: 'Yoçe / Yaco (Jacob) Zavaro y Orobella',
    ubicacionFecha: 'PEDRAZA · 1422–1429',
    rol: 'Albardero y padres de Rabí Simanya',
    descripcion:
      'Yaco fabricaba y vendía albardas en Pedraza en 1422 y falleció entre 1428 y principios de 1429. El 7 de julio de 1429 su viuda Orobella compareció ante el escribano Juan Ferranz junto a su hijo Symanya y Levy Savaro.',
  },
];

export const RABI_SIMANYA_SPOTLIGHT = {
  eyebrow: 'FIGURA CLAVE · PEDRAZA Y CUÉLLAR (1425–1495)',
  etiquetas: 'Proceso Arias Dávila (1488–1489) · Exilio 1492',
  titulo: 'Rabí Simanya (Rabí Samaya / Symanya Savaron) y sus hermanos',
  descripcion:
    'Hijo de Yaco Zavaro y Orobella, propietario de un telar, uno de los rabinos de la aljama de Pedraza junto a Çag de Aza (1422–1432) y mayordomo de García de Herrera, señor de la villa. Hacia 1488 residía en Cuéllar y declaró como testigo en el proceso inquisitorial contra los Arias Dávila. Al llegar el Decreto de 1492 —con unos 80 años— partió al exilio dejando contratos y deudas traspasados a su hermano bautizado Fernán Gómez de la Cueva, quien reclamó judicialmente en 1493–1495 casas vendidas en la judería segoviana en un pleito que menciona a «un hermano suyo, llamado rabí Simón» (posible variante fonética o gráfica del propio Simanya/Simuel según el estudio).',
};

export const ITINERARIO_DIASPORA: EtapaDiaspora[] = [
  {
    paso: '01',
    etiqueta: 'SEFARAD',
    titulo: 'Pedraza y Cuéllar',
    descripcion:
      'Aljamas segovianas (1422–1492) sometidas en 1492 al bloqueo inmobiliario del condestable Bernardino de Velasco.',
  },
  {
    paso: '02',
    etiqueta: 'FRONTERA',
    titulo: 'Ciudad Rodrigo y Zamora',
    descripcion:
      'Caravanas hacia la raya portuguesa tras la negociación del rabino Isaac Aboab con el rey Juan II de Portugal.',
  },
  {
    paso: '03',
    etiqueta: 'EMBARQUE',
    titulo: 'Oporto, Lisboa, Lagos y Faro',
    descripcion:
      'Salida por los puertos portugueses hacia el Mediterráneo ante la expulsión definitiva de 1496–1497.',
  },
  {
    paso: '04',
    etiqueta: 'ORIENTE Y AMÉRICA',
    titulo: 'Constantinopla → Mar del Plata',
    descripcion:
      'Cuatro siglos en Balat, Hasköy y Ortaköy (Nisim 20, Avraham 27), vapor Pincio (Roberto 34, 1922) y retorno actual.',
  },
];

export const NODOS_CONTINUIDAD: NodoContinuidad[] = [
  {
    numero: 13,
    personaId: 'estirpe-zavaro-sefarad',
    nombre: 'Estirpe medieval Zavaro',
    subtitulo: 'Sefarad (Pedraza / Cuéllar) · s. XII–XV',
  },
  {
    numero: 20,
    personaId: 'nisim-zavaro',
    nombre: 'Nisim Zavaro (נסים זאבארו)',
    subtitulo: 'Constantinopla · Imperio Otomano (s. XIX)',
  },
  {
    numero: 27,
    personaId: 'avraham-zavaro',
    nombre: 'Avraham (Alberto) Zavaro',
    subtitulo: 'Constantinopla – Galípoli (†20/1/1916)',
  },
  {
    numero: 34,
    personaId: 'roberto-zavaro',
    nombre: 'Roberto Zavaro (Bejor Nissim)',
    subtitulo: 'Estambul 1899 – Mar del Plata 1973',
  },
  {
    numero: 38,
    personaId: 'carlos-david-zavaro',
    nombre: 'Carlos David Zavaro (Böcker)',
    subtitulo: 'Tandil 1941 · Saavedra 2337 · España 2022',
  },
  {
    numero: 42,
    personaId: 'rafael-zavaro-bocker',
    nombre: 'Rafael Zavaro Böcker',
    subtitulo: 'Mar del Plata 1977 · Tarragona · Autor 1998–2025',
  },
];

export const INDICE_PROSOPOGRAFICO: RegistroProsopografico[] = [
  {
    id: 'reg-yosef-zabara',
    nombre: 'Yosef ben Meir ibn Zabara',
    siglo: 'Siglo XII',
    periodoDoc: 'n. c. 1140',
    lugar: 'Barcelona (Corona de Aragón)',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Médico, poeta y escritor (Sefer Sha’ashu’im)',
    variantes: ['ibn Zabara', 'ibn Zabarrah', 'Ibn Zabāra'],
    resumen:
      'Primer gran testimonio literario del patronímico en la Península Ibérica. Su familia procedía probablemente de Al-Ándalus tras la invasión almohade.',
    fuente: 'Abrahams (2011); Montaner Frutos (2011); Cazalé Bérard (2019).',
  },
  {
    id: 'reg-jaffia-avinzabarra',
    nombre: 'Jaffia Avinzabarra / Jafre Abenzabarre',
    siglo: 'Siglo XIII',
    periodoDoc: 'doc. 1258',
    lugar: 'Tortosa y Barcelona',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Propietario y vecino documentado en Tortosa',
    variantes: ['Avinzabarra', 'Avinzabarre', 'Abenzabarre'],
    resumen:
      'El prefijo «Avin-» demuestra una larga residencia previa en tierra musulmana anterior a 1149, descartando un origen meramente latino o gerundense.',
    fuente: 'Sobrequés Vidal (1947); Montaner Frutos (2011).',
  },
  {
    id: 'reg-hermanos-manresa',
    nombre: 'Anoch, Jucef, Astruch y Vidal Zabarra',
    siglo: 'Siglo XIII',
    periodoDoc: 'fines s. XIII – 1310',
    lugar: 'Manresa y Cardona (Cataluña)',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Propietarios y censatarios de tierras y viñas',
    variantes: ['Zabarra'],
    resumen:
      'Cuatro hermanos documentados en el Liber Judeorum de Manresa; en 1310 Anoch Zabarra recibió en Cardona dos lotes de tierra y viña a censo anual.',
    fuente: 'Archivo Público de Manresa; Romano (1991); Montaner Frutos (2011).',
  },
  {
    id: 'reg-mair-zabarra',
    nombre: 'Mair Zabarra (Mayr Çabarra)',
    siglo: 'Siglo XIV',
    periodoDoc: 'n. ~1250 · doc. 1319',
    lugar: 'Besalú, Ripoll y Call de Girona',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Propietario en la Casa Cardona y junto al hospicio de barra',
    variantes: ['Mair Zabarra', 'Mayr Çabarra'],
    resumen:
      'Probable hijo de Jucef Zabarra de Manresa. Su presencia en Ripoll, Besalú y Girona enlaza el linaje de la Cataluña interior con el call gerundense.',
    fuente: 'Archivo Episcopal de Gerona (Cartoral 1319); Sobrequés Vidal (1947).',
  },
  {
    id: 'reg-benevist-zabara',
    nombre: 'Benevist Zabar / Zabara',
    siglo: 'Siglo XIV',
    periodoDoc: 'anterior a 1319',
    lugar: 'Aljama de Besalú (Girona)',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Secretario de la Aljama de Besalú',
    variantes: ['Zabar', 'Zabara'],
    resumen:
      'Su grafía «Zabar» coincide casi literalmente con la transliteración directa de la palabra árabe زبّار (żabbàr, «podador de viñas»).',
    fuente: 'Sobrequés Vidal (1947).',
  },
  {
    id: 'reg-leonus-zabarra',
    nombre: 'Leonus Zabarra',
    siglo: 'Siglo XIV',
    periodoDoc: 'doc. 1397 – 1398',
    lugar: 'Calatayud (Reino de Aragón)',
    territorio: 'Galicia y Aragón',
    oficio: 'Cirujano examinado',
    variantes: ['Zabarra'],
    resumen:
      'Atestigua la difusión del apellido en la Corona de Aragón fuera de Cataluña a finales del siglo XIV.',
    fuente: 'Sobrequés Vidal (1947).',
  },
  {
    id: 'reg-struch-zabarra',
    nombre: 'Struch Zabarra',
    siglo: 'Siglo XV',
    periodoDoc: 'doc. 1410 – 1416',
    lugar: 'Call judío de Girona',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Propietario notable del call gerundense',
    variantes: ['Struch Zabarra', 'Struch Cabana'],
    resumen:
      'Heredero de la casa de Mair junto al hospicio de barra; en 1416 vendió parte a la Almoyna del Pa de la Seo y fue notificado en la carnicería judía.',
    fuente: 'Sobrequés Vidal (1947).',
  },
  {
    id: 'reg-jucef-struch',
    nombre: 'Jucef Struch Çabarra (Juan Narciso Zarrieta)',
    siglo: 'Siglo XV',
    periodoDoc: 'doc. 1451 – 1453',
    lugar: 'Calle San Lorenzo (Força), Girona',
    territorio: 'Cataluña y Al-Ándalus',
    oficio: 'Notable del call; converso en 1453',
    variantes: ['Jucef Struch Çabarra', 'Astruc Çabara', 'Juan Narciso Zarrieta'],
    resumen:
      'Bautizado en la Seo de Girona el 22 de enero de 1453 para recuperar bienes retenidos; su casa siguió acogiendo celebraciones pascuales judaizantes.',
    fuente: 'A.C.A. Cancillería (1451); Sobrequés Vidal (1947).',
  },
  {
    id: 'reg-moses-coruna',
    nombre: 'Moses ben Jacob Ibn Zabara',
    siglo: 'Siglo XV',
    periodoDoc: 'doc. 1473 – 1476',
    lugar: 'A Coruña (Reino de Galicia)',
    territorio: 'Galicia y Aragón',
    oficio: 'Calígrafo y copista de manuscritos hebreos',
    variantes: ['Ibn Zabara', 'Ibn Zabāra'],
    resumen:
      'Copió en 1476 la Biblia de Kennicott en A Coruña. Tras el edicto de 1492 se refugió presumiblemente en el reino de Fez.',
    fuente: 'Richler (1992); Gerli (2003); Wischnitzer (1921).',
  },
  {
    id: 'reg-yuto-savaron',
    nombre: 'Don Yuto Savaron (Yuçe Zavaro / Zavarro)',
    siglo: 'Siglo XV',
    periodoDoc: 'doc. 1425 – 1429',
    lugar: 'Calle de Mediavilla, Pedraza (Segovia)',
    territorio: 'Pedraza y Cuéllar',
    oficio: 'Comerciante de cereales, mosto y paños; prestamista y fiador',
    variantes: ['Yuçe Zavaro', 'Yuçe Zavarro', 'don Yuto Savaron'],
    resumen:
      'Uno de los judíos principales de Pedraza, llamado «don» tanto por cristianos como por judíos en los asientos notariales de Juan Ferranz.',
    fuente: 'Protocolos de Juan Ferranz; Municio Gómez (1998, pp. 15, 183).',
  },
  {
    id: 'reg-cag-zavaro',
    nombre: 'Çag (Isaac) Zavaro / Savaron',
    siglo: 'Siglo XV',
    periodoDoc: 'doc. 1422 – 1429',
    lugar: 'Colación de Santo Domingo, Pedraza (Segovia)',
    territorio: 'Pedraza y Cuéllar',
    oficio: 'Cogedor de la martiniega (1423)',
    variantes: ['Çag Zavaro', 'Cag Zavaro', 'Savaron'],
    resumen:
      'Recaudador del tributo de San Martín para don Pedro Núñez de Herrera, señor de la villa de Pedraza.',
    fuente: 'Protocolos de Juan Ferranz; Municio Gómez (1998, 2007).',
  },
  {
    id: 'reg-simanya-familia',
    nombre: 'Yaco Zavaro, Orobella, Rabí Simanya, Levy, Abraham y Fernán Gómez de la Cueva',
    siglo: 'Siglo XV',
    periodoDoc: 'doc. 1422 – 1495',
    lugar: 'Pedraza y Cuéllar (Segovia)',
    territorio: 'Pedraza y Cuéllar',
    oficio: 'Albardero, rabino, tejedor y mayordomo señorial',
    variantes: ['Zavaro', 'Savarro', 'Zavarro', 'Zavaron', 'Rabí Samaya'],
    resumen:
      'Núcleo familiar central de Pedraza y Cuéllar. Rabí Simanya (hijo de Yaco y Orobella) partió al exilio en 1492 mientras su hermano converso Fernán Gómez de la Cueva regresó a reclamar los bienes familiares.',
    fuente: 'Municio Gómez (1998, 2007); Carrete Parrondo (1986, FIRC III); AGS RGS (1493–1495).',
  },
];

export const BIBLIOGRAFIA_DESTACADA: FuenteBibliograficaDestacada[] = [
  {
    numero: '01',
    autorAnio: 'Zavaro Böcker, Rafael (1998–2025)',
    titulo: 'Zabbar de Sefarad. Historia de un apellido y Árbol Genealógico Zavaro – Sarasa',
    nota: 'Investigación histórica, filológica y documental de la familia entre Sefarad, Constantinopla, Argentina y España.',
  },
  {
    numero: '02',
    autorAnio: 'Municio Gómez, Luciano (1998 / 2007)',
    titulo: 'La Aljama Hebrea de Pedraza',
    nota: 'Edición y estudio de los protocolos notariales de Juan Ferranz (1422–1431) que rescatan a los Zavaro de Pedraza.',
  },
  {
    numero: '03',
    autorAnio: 'Sobrequés Vidal, Santiago (1947)',
    titulo: 'Contribución a la historia de los judíos de Gerona: Familias hebreas gerundenses. Los Zabarra',
    nota: 'Reconstrucción documental del linaje catalán desde Mair Zabarra hasta Juan Narciso Zarrieta.',
  },
  {
    numero: '04',
    autorAnio: 'Montaner Frutos, Alberto (2011)',
    titulo: 'Sobre el origen árabe de Ibn Zabarrah y la etimología de zabbār',
    nota: 'Análisis filológico que vincula la grafía hebrea זבארה con el neoárabe zabbār («podador de viñas»).',
  },
  {
    numero: '05',
    autorAnio: 'Faiguenboim, Valadares y Campagnano (2009)',
    titulo: 'Dictionary of Sephardic Surnames (raíz זבר)',
    nota: 'Agrupa bajo la raíz hebrea común זבר las variantes Zabarra, Zabarro, Zabaro, Zabara, Çabara, Sberro y Zavaro.',
  },
  {
    numero: '06',
    autorAnio: 'Caselli, Elisa (2011 / 2017 / 2020)',
    titulo: 'Del exilio al terruño. Las reclamaciones ante la justicia de los judíos que regresaron bautizados (1492–1525)',
    nota: 'Documenta el despojo del condestable Bernardino de Velasco en Pedraza y las rutas de la frontera portuguesa.',
  },
  {
    numero: '07',
    autorAnio: 'Baer, Yitzhak Fritz (1981) y Beinart, Haim (1995)',
    titulo: 'Historia de los judíos en la España cristiana / Vuelta de los judíos tras 1492',
    nota: 'Marco general de las aljamas castellanas y los retornos de conversos tras el Decreto de la Alhambra.',
  },
  {
    numero: '08',
    autorAnio: 'Carrete Parrondo, Carlos (1986)',
    titulo: 'Fontes Iudaeorum Regni Castellae III: Proceso inquisitorial contra los Arias Dávila segovianos',
    nota: 'Contiene la testificación de Rabí Simanya («Rabí Samaya, veçino en Quéllar, mayordomo que fue de García de Herrera»).',
  },
];
