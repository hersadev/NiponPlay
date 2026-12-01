/**
 * Curiosidades de Japón: un texto corto en español y cuatro palabras para practicar.
 * Cada palabra es `kana|romaji|significado`. Los significados no se repiten entre
 * curiosidades, porque se usan como opciones incorrectas unas de otras.
 */

export interface CuriosityWord {
  jp: string;
  ro: string;
  es: string;
}

export interface Curiosity {
  id: string;
  emoji: string;
  title: string;
  titleJp: string;
  /** Una línea para la lista. */
  summary: string;
  body: string[];
  words: CuriosityWord[];
}

const words = (src: string): CuriosityWord[] =>
  src.split(',').map((w) => {
    const [jp, ro, es] = w.trim().split('|');
    return { jp, ro, es };
  });

export const CURIOSITIES: Curiosity[] = [
  {
    id: 'c1',
    emoji: '🍜',
    title: 'Sorber es de buena educación',
    titleJp: 'すする',
    summary: 'Por qué en Japón los fideos se comen haciendo ruido.',
    body: [
      'En Japón, sorber con ruido el ramen, la soba o el udon no es de mala educación: enfría los fideos mientras comes y le dice al cocinero que te está gustando. Comer en silencio no ofende a nadie, pero sorber es lo normal.',
      'Lo que sí está mal visto es clavar los palillos de pie en el arroz o pasar comida de unos palillos a otros: las dos cosas recuerdan a los ritos funerarios.',
    ],
    words: words('ラーメン|raamen|ramen, はし|hashi|palillos, すする|susuru|sorber, ごはん|gohan|arroz cocido'),
  },
  {
    id: 'c2',
    emoji: '👟',
    title: 'Los zapatos se quedan en la entrada',
    titleJp: 'げんかん',
    summary: 'El genkan, las zapatillas de casa… y las del baño.',
    body: [
      'Al entrar en una casa japonesa te quitas los zapatos en el genkan, un pequeño recibidor un escalón más bajo que el resto de la casa. Allí suelen esperarte unas zapatillas para andar por dentro.',
      'En el baño hay otras zapatillas, solo para el baño. Y sobre el tatami no se pisa con zapatillas, sino descalzo o con calcetines. El despiste clásico del turista es volver al salón con las zapatillas del baño puestas.',
    ],
    words: words('げんかん|genkan|recibidor, くつ|kutsu|zapatos, スリッパ|surippa|zapatillas de casa, たたみ|tatami|estera de tatami'),
  },
  {
    id: 'c3',
    emoji: '4️⃣',
    title: 'El número que se evita',
    titleJp: 'よん',
    summary: 'Por qué el cuatro y el nueve dan mala suerte.',
    body: [
      'El cuatro se puede leer し, igual que 死 (muerte). Por eso se suele decir よん, muchos hospitales y hoteles se saltan la habitación o la planta 4 y se evita regalar cosas en juegos de cuatro.',
      'Con el nueve pasa algo parecido: una de sus lecturas, く, suena igual que 苦 (sufrimiento), así que se prefiere decir きゅう.',
    ],
    words: words('よん|yon|cuatro, きゅう|kyuu|nueve, びょういん|byouin|hospital, ホテル|hoteru|hotel'),
  },
  {
    id: 'c4',
    emoji: '🏪',
    title: 'El konbini lo tiene todo',
    titleJp: 'コンビニ',
    summary: 'Mucho más que una tienda abierta toda la noche.',
    body: [
      'Las tiendas de conveniencia (konbini) están en casi cada esquina y la mayoría abre las 24 horas. Además de comida, en ellas se pagan facturas, se recogen paquetes, se imprimen documentos y se compran entradas para conciertos.',
      'Al pagar un bento te preguntarán あたためますか (¿se lo caliento?). La estrella es la onigiri, una bola de arroz envuelta en alga: el envoltorio se abre en tres tirones para que el alga llegue crujiente.',
    ],
    words: words('コンビニ|konbini|tienda 24 horas, おにぎり|onigiri|bola de arroz, べんとう|bentou|comida en caja, レジ|reji|caja para pagar'),
  },
  {
    id: 'c5',
    emoji: '♨️',
    title: 'Las normas del onsen',
    titleJp: 'おんせん',
    summary: 'Cómo bañarse en aguas termales sin meter la pata.',
    body: [
      'Los onsen son baños de aguas termales. Se entra desnudo, en zonas separadas para hombres y mujeres, y antes de meterse hay que lavarse bien sentado en los grifos de fuera: el agua del baño es para relajarse, no para enjabonarse.',
      'La toallita pequeña no se mete en el agua (mucha gente se la pone en la cabeza). Y ojo: en bastantes onsen no dejan entrar con tatuajes porque se asocian a la yakuza, aunque cada vez más los permiten o dejan taparlos.',
    ],
    words: words('おんせん|onsen|aguas termales, おふろ|ofuro|bañera, タオル|taoru|toalla, いれずみ|irezumi|tatuaje'),
  },
  {
    id: 'c6',
    emoji: '🚄',
    title: 'Trenes al segundo',
    titleJp: 'しんかんせん',
    summary: 'Una disculpa pública por 25 segundos.',
    body: [
      'El retraso medio del shinkansen, el tren bala, se mide en segundos. En 2018 una compañía ferroviaria pidió perdón públicamente porque uno de sus trenes salió 25 segundos antes de la hora.',
      'En la estación de Tokio, el equipo de limpieza deja un shinkansen listo en unos siete minutos, y al terminar hace una reverencia a los pasajeros que esperan en el andén.',
    ],
    words: words('しんかんせん|shinkansen|tren bala, でんしゃ|densha|tren, えき|eki|estación, じかん|jikan|tiempo'),
  },
  {
    id: 'c7',
    emoji: '🗑️',
    title: '¿Dónde están las papeleras?',
    titleJp: 'ごみばこ',
    summary: 'Calles limpias casi sin papeleras.',
    body: [
      'En las calles de Japón apenas hay papeleras: muchas se retiraron después del atentado con gas sarín en el metro de Tokio en 1995. La gente lleva una bolsa y se lleva la basura a casa.',
      'Y en casa se separa con mucho cuidado: cada barrio tiene un calendario que dice qué día se saca la basura que se quema (もえるごみ), el plástico, las latas o las botellas.',
    ],
    words: words('ごみ|gomi|basura, ごみばこ|gomibako|papelera, ふくろ|fukuro|bolsa, もえる|moeru|arder'),
  },
  {
    id: 'c8',
    emoji: '🙇',
    title: 'El arte de la reverencia',
    titleJp: 'おじぎ',
    summary: 'Cuánto inclinarse y cómo dar una tarjeta de visita.',
    body: [
      'La reverencia (おじぎ) hace el papel del apretón de manos. Cuanto más profunda, más respeto: unos 15 grados para saludar, unos 30 para agradecer algo a un cliente y 45 o más para una disculpa seria.',
      'Las tarjetas de visita (めいし) se dan y se reciben con las dos manos y una pequeña reverencia. La que te dan se mira un momento antes de guardarla: guardarla sin mirar es como no escuchar a quien te la da.',
    ],
    words: words('おじぎ|ojigi|reverencia, めいし|meishi|tarjeta de visita, あいさつ|aisatsu|saludo, て|te|mano'),
  },
  {
    id: 'c9',
    emoji: '💴',
    title: 'Aquí no se deja propina',
    titleJp: 'チップ',
    summary: 'Y si la dejas, puede que te la devuelvan.',
    body: [
      'En Japón no se deja propina en restaurantes, taxis ni hoteles. El buen servicio ya va incluido, y si dejas dinero en la mesa es probable que alguien salga detrás de ti para devolvértelo.',
      'Si quieres agradecer algo especial, por ejemplo en un ryokan, se hace con un pequeño regalo o con dinero dentro de un sobre, nunca con billetes sueltos.',
    ],
    words: words('チップ|chippu|propina, おかね|okane|dinero, レストラン|resutoran|restaurante, タクシー|takushii|taxi'),
  },
  {
    id: 'c10',
    emoji: '🌸',
    title: 'Hanami, mirar las flores',
    titleJp: 'はなみ',
    summary: 'El país entero pendiente de los cerezos.',
    body: [
      'Cada primavera las noticias siguen el «frente de los cerezos» (さくらぜんせん), que avanza de sur a norte. Cuando florecen, la gente hace hanami: comidas y fiestas bajo los árboles con amigos o compañeros de trabajo.',
      'La flor dura apenas una o dos semanas. En los parques más famosos, algunas empresas mandan al empleado más nuevo a guardar sitio con una lona desde primera hora.',
    ],
    words: words('はなみ|hanami|ver los cerezos en flor, さくら|sakura|cerezo, こうえん|kouen|parque, はる|haru|primavera'),
  },
  {
    id: 'c11',
    emoji: '🍫',
    title: 'El KitKat que da suerte',
    titleJp: 'きっと かつ',
    summary: 'Un juego de palabras convertido en amuleto.',
    body: [
      'En Japón ha habido más de 300 sabores de KitKat: té verde, sake, wasabi, boniato… Su nombre en japonés, キットカット (kitto katto), suena parecido a きっと かつ: «seguro que ganas».',
      'Por eso se regala a los estudiantes antes de los exámenes de acceso a la universidad, como amuleto de buena suerte.',
    ],
    words: words('きっと|kitto|seguro que, かつ|katsu|ganar, しけん|shiken|examen, まっちゃ|matcha|té verde en polvo'),
  },
  {
    id: 'c12',
    emoji: '🐱',
    title: 'El gato que llama',
    titleJp: 'まねきねこ',
    summary: 'No está diciendo adiós.',
    body: [
      'El maneki-neko es el gato de la suerte de tiendas y restaurantes. No dice adiós: en Japón, mover la mano con la palma hacia abajo significa «ven aquí».',
      'Se dice que, si levanta la pata derecha, atrae el dinero, y si levanta la izquierda, a los clientes. Los hay con las dos patas en alto, por si acaso.',
    ],
    words: words('ねこ|neko|gato, みぎ|migi|derecha, ひだり|hidari|izquierda, おきゃくさん|okyakusan|cliente'),
  },
  {
    id: 'c13',
    emoji: '♻️',
    title: 'La basura tiene calendario',
    titleJp: 'ぶんべつ',
    summary: 'Cada tipo de basura sale un día concreto… y bien separada.',
    body: [
      'Cada ayuntamiento reparte un calendario: la basura que se quema suele salir dos días por semana, y el plástico, las latas, las botellas y el papel tienen sus propios días. Se saca por la mañana temprano, a menudo antes de las 8:30, en el punto de recogida del barrio, y muchas ciudades obligan a usar sus bolsas oficiales, que se compran en el súper o en el konbini.',
      'Si algo está mal separado, puede que no se lo lleven y lo dejen allí con una pegatina que explica el error. Las botellas de plástico (ペットボトル) van sin tapón y sin etiqueta, y para tirar un mueble o una bici hay que pedir día y pagar una pegatina de «basura grande» (そだいごみ).',
    ],
    words: words('ぶんべつ|bunbetsu|separar los residuos, ペットボトル|pettobotoru|botella de plástico, かん|kan|lata, そだいごみ|sodaigomi|basura grande'),
  },
  {
    id: 'c14',
    emoji: '🎁',
    title: 'Los regalos del viaje',
    titleJp: 'おみやげ',
    summary: 'Si te vas de viaje, vuelves con dulces para todos.',
    body: [
      'Cuando alguien en Japón se va de viaje, aunque sea un fin de semana, al volver trae omiyage para la familia, los amigos y los compañeros de trabajo. Lo típico son dulces o galletas de la zona, envueltos uno a uno para poder repartirlos en la oficina.',
      'Cada región presume de los suyos, muchos solo se venden allí y las estaciones están llenas de tiendas de omiyage. Más que un recuerdo, es una forma de dar las gracias a quien te cubrió mientras no estabas. Y si te invitan a una casa, también se lleva un detalle: el てみやげ.',
    ],
    words: words('おみやげ|omiyage|regalo del viaje, おかし|okashi|dulces, りょこう|ryokou|viaje, かいしゃ|kaisha|empresa'),
  },
  {
    id: 'c15',
    emoji: '📵',
    title: 'Silencio en el tren',
    titleJp: 'マナーモード',
    summary: 'El móvil en silencio y nada de llamadas.',
    body: [
      'En los trenes japoneses no se habla por teléfono. Los avisos piden poner el móvil en «modo modales» (マナーモード, el modo silencio) y, si te llaman, se contesta en voz baja que estás en el tren y se cuelga. En los trenes de cercanías tampoco se habla alto ni se come.',
      'Hay más normas no escritas: la mochila se lleva delante o en la rejilla, se hace cola en las marcas del andén y se deja salir antes de entrar. Junto a las puertas hay asientos reservados (ゆうせんせき) para mayores, embarazadas o personas con discapacidad, y muchas líneas tienen vagones solo para mujeres en hora punta.',
    ],
    words: words('マナーモード|manaamoodo|modo silencio, でんわ|denwa|teléfono, ゆうせんせき|yuusenseki|asiento reservado, しずか|shizuka|tranquilo'),
  },
  {
    id: 'c16',
    emoji: '🔴',
    title: 'El sello que firma por ti',
    titleJp: 'はんこ',
    summary: 'En Japón muchos papeles no se firman: se sellan.',
    body: [
      'Muchos documentos japoneses no se firman: se sellan con un hanko (o inkan), un sello pequeño con el apellido grabado que se moja en tinta roja. Se ha usado para recibir paquetes, abrir una cuenta en el banco, firmar contratos o dar el visto bueno a un papel en la oficina.',
      'Hay uno sencillo para el día a día y otro registrado en el ayuntamiento para lo importante, como comprar una casa. El gobierno lleva años reduciendo su uso y cada vez más trámites aceptan la firma, pero todavía es fácil verlo. Los extranjeros pueden encargar uno con su nombre en katakana.',
    ],
    words: words('はんこ|hanko|sello personal, なまえ|namae|nombre, ぎんこう|ginkou|banco, あか|aka|rojo'),
  },
  {
    id: 'c17',
    emoji: '🎍',
    title: 'Año Nuevo, la gran fiesta',
    titleJp: 'おしょうがつ',
    summary: 'Campanadas en el templo, fideos largos y sobres con dinero.',
    body: [
      'El Año Nuevo (おしょうがつ) es la fiesta más importante de Japón: mucha gente vuelve a casa de sus padres y muchas empresas y oficinas cierran varios días. La noche del 31 se cenan toshikoshi soba, unos fideos largos que desean una vida larga, y los templos budistas tocan la campana 108 veces, una por cada deseo terrenal del que hay que librarse.',
      'En los primeros días se va a un santuario o templo a pedir por el año (はつもうで), se come osechi, la comida de Año Nuevo en cajas, y los niños reciben dinero en sobres (おとしだま). Además se mandan postales de Año Nuevo, y correos las guarda para repartirlas todas la mañana del 1 de enero.',
    ],
    words: words('おしょうがつ|oshougatsu|Año Nuevo, そば|soba|fideos de alforfón, おとしだま|otoshidama|dinero de Año Nuevo, じんじゃ|jinja|santuario'),
  },
];

/** Color de las curiosidades en la app. */
export const CURIOSITY_COLOR = '#c92a2a';

export const curiosityById = (id: string) => CURIOSITIES.find((c) => c.id === id);
