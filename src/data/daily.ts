/**
 * Lo nuevo de cada día en la portada: fiestas y costumbres de temporada y una frase del día.
 *
 * `jp` se escribe como en kanji.ts: cada kanji (o grupo) con su lectura entre llaves,
 * 大晦日{おおみそか}. `npm run verify` comprueba que la lectura coincide con el romaji.
 */

export interface DailyItem {
  id: string;
  emoji: string;
  jp: string;
  ro: string;
  es: string;
  /** Una o dos frases de contexto. */
  note: string;
  /** Lo que se dice ese día, si hay una frase típica. */
  say?: { jp: string; ro: string; es: string };
}

export interface SeasonalItem extends DailyItem {
  /** Primer y último día ('MM-DD'), ambos incluidos. Puede cruzar el año: 12-20 → 01-07. */
  from: string;
  to: string;
  /** Se anuncia con una cuenta atrás en las semanas de antes. */
  countdown?: boolean;
}

/**
 * Fiestas (de uno a cuatro días: salen esos días) y temas de temporada (periodos más
 * largos: se alternan con la frase del día). Ordenados por fecha.
 */
export const SEASON: SeasonalItem[] = [
  // Enero
  {
    id: 'shougatsu', from: '01-01', to: '01-03', countdown: true, emoji: '🌅',
    jp: 'お正月{しょうがつ}', ro: 'oshougatsu', es: 'Año Nuevo',
    note: 'La fiesta más importante del año. Los tres primeros días de enero casi todo cierra y las familias se reúnen a comer osechi y a ver la tele juntas.',
    say: { jp: 'あけましておめでとうございます', ro: 'akemashite omedetou gozaimasu', es: '¡Feliz año nuevo!' },
  },
  {
    id: 'kakizome', from: '01-02', to: '01-02', emoji: '🖌️',
    jp: '書{か}き初{ぞ}め', ro: 'kakizome', es: 'la primera caligrafía del año',
    note: 'El 2 de enero se escribe con pincel un deseo o un propósito para el año que empieza. En los colegios es un deber de las vacaciones.',
  },
  {
    id: 'nanakusa', from: '01-07', to: '01-07', emoji: '🥣',
    jp: '七草{ななくさ}がゆ', ro: 'nanakusagayu', es: 'arroz caldoso de siete hierbas',
    note: 'El 7 de enero se toman unas gachas de arroz con siete hierbas de primavera: piden salud para el año y dan descanso al estómago después de tanto banquete.',
  },
  {
    id: 'hatsumoude', from: '01-04', to: '01-20', emoji: '⛩️',
    jp: '初詣{はつもうで}', ro: 'hatsumoude', es: 'la primera visita del año al santuario',
    note: 'En los primeros días de enero millones de personas van a un santuario o un templo a pedir suerte. Se compra un omamori nuevo y se saca una omikuji, un papelito que predice tu suerte.',
  },
  {
    id: 'otoshidama', from: '01-04', to: '01-15', emoji: '🧧',
    jp: 'お年玉{としだま}', ro: 'otoshidama', es: 'el dinero de Año Nuevo',
    note: 'Padres, abuelos y tíos dan a los niños dinero en sobrecitos decorados, los pochibukuro. Para muchos es la paga más grande del año.',
  },
  {
    id: 'osechi', from: '01-04', to: '01-10', emoji: '🍱',
    jp: 'おせち', ro: 'osechi', es: 'la comida de Año Nuevo',
    note: 'Se prepara antes y se sirve en cajas lacadas por pisos. Cada plato es un deseo: las judías negras (kuromame), salud para trabajar; las huevas de arenque (kazunoko), muchos hijos.',
  },
  {
    id: 'seijin', from: '01-05', to: '01-15', emoji: '👘',
    jp: '成人{せいじん}の日{ひ}', ro: 'seijin no hi', es: 'el Día de la Mayoría de Edad',
    note: 'El segundo lunes de enero los ayuntamientos celebran a los jóvenes de 20 años (la mayoría de edad bajó a 18 en 2022, pero la fiesta sigue siendo a los 20). Muchas chicas van con furisode, un kimono de mangas largas.',
  },
  {
    id: 'daikan', from: '01-20', to: '02-02', emoji: '🥶',
    jp: '大寒{だいかん}', ro: 'daikan', es: '«el gran frío»',
    note: 'El antiguo calendario divide el año en 24 estaciones cortas. Esta, hacia el 20 de enero, es la más fría, y aun así hay quien se baña en agua helada para fortalecer el espíritu.',
  },
  // Febrero
  {
    id: 'setsubun', from: '02-03', to: '02-03', countdown: true, emoji: '👹',
    jp: '節分{せつぶん}', ro: 'setsubun', es: 'la víspera de la primavera',
    note: 'Se lanzan judías tostadas para echar a los demonios de casa y luego se come una por cada año que tienes.',
    say: { jp: '鬼{おに}は外{そと}、福{ふく}は内{うち}', ro: 'oni wa soto, fuku wa uchi', es: '¡Fuera los demonios, que entre la suerte!' },
  },
  {
    id: 'yukimatsuri', from: '02-01', to: '02-11', emoji: '⛄',
    jp: '雪{ゆき}まつり', ro: 'yuki matsuri', es: 'el festival de la nieve',
    note: 'A principios de febrero, en Sapporo, se exponen esculturas de nieve y hielo del tamaño de un edificio. Por la noche las iluminan.',
  },
  {
    id: 'valentine', from: '02-14', to: '02-14', emoji: '🍫',
    jp: 'バレンタインデー', ro: 'barentaindee', es: 'San Valentín',
    note: 'En Japón regalan chocolate sobre todo las mujeres: honmei choko a quien les gusta y giri choko, «de compromiso», a compañeros y jefes.',
  },
  {
    id: 'ume', from: '02-10', to: '03-10', emoji: '💮',
    jp: '梅{うめ}', ro: 'ume', es: 'el ciruelo',
    note: 'Antes que el cerezo florece el ciruelo, aún en invierno. Ir a ver sus flores es señal de que la primavera ya está cerca.',
  },
  // Marzo
  {
    id: 'hinamatsuri', from: '03-03', to: '03-03', emoji: '🎎',
    jp: 'ひな祭{まつ}り', ro: 'hinamatsuri', es: 'la Fiesta de las Niñas',
    note: 'Las familias con hijas ponen en casa muñecas vestidas como la corte imperial, en una escalera forrada de rojo. Dicen que si no se guardan pronto, la hija tardará en casarse.',
  },
  {
    id: 'whiteday', from: '03-14', to: '03-14', emoji: '🍬',
    jp: 'ホワイトデー', ro: 'howaitodee', es: 'el Día Blanco',
    note: 'Un mes después de San Valentín, quien recibió chocolate devuelve el regalo. La broma es que hay que devolver el triple: sanbai gaeshi.',
  },
  {
    id: 'sotsugyou', from: '03-01', to: '03-25', emoji: '🎓',
    jp: '卒業{そつぎょう}', ro: 'sotsugyou', es: 'la graduación',
    note: 'En Japón el curso escolar acaba en marzo y empieza en abril, así que marzo es el mes de las graduaciones y las despedidas.',
  },
  {
    id: 'hanami', from: '03-20', to: '04-15', emoji: '🌸',
    jp: '花見{はなみ}', ro: 'hanami', es: 'ver los cerezos en flor',
    note: 'Cuando florecen los cerezos, se hacen picnics bajo los árboles. La flor dura una semana y las noticias siguen el «frente de los cerezos», que sube de sur a norte.',
  },
  // Abril
  {
    id: 'nyuugaku', from: '04-01', to: '04-15', emoji: '🏫',
    jp: '入学式{にゅうがくしき}', ro: 'nyuugakushiki', es: 'la ceremonia de ingreso',
    note: 'Abril empieza el curso escolar y también el año en las empresas: colegios y oficinas dan la bienvenida a los nuevos, muchas veces con los cerezos en flor.',
  },
  {
    id: 'shincha', from: '04-20', to: '05-20', emoji: '🍵',
    jp: '新茶{しんちゃ}', ro: 'shincha', es: 'el té nuevo',
    note: 'El té verde de la primera cosecha de la primavera, más suave y aromático. Se dice que beberlo da salud para todo el año.',
  },
  {
    id: 'goldenweek', from: '04-27', to: '05-04', emoji: '🚅',
    jp: 'ゴールデンウィーク', ro: 'goorudenwiiku', es: 'la Golden Week',
    note: 'Entre el 29 de abril y el 5 de mayo se juntan cuatro festivos. Media país se va de viaje y trenes y aeropuertos se llenan.',
  },
  // Mayo
  {
    id: 'kodomo', from: '05-05', to: '05-05', countdown: true, emoji: '🎏',
    jp: 'こどもの日{ひ}', ro: 'kodomo no hi', es: 'el Día de los Niños',
    note: 'Se cuelgan koinobori, banderas con forma de carpa: la carpa remonta los ríos y simboliza la fuerza. Es el último día de la Golden Week.',
  },
  {
    id: 'gogatsubyou', from: '05-07', to: '05-31', emoji: '😮‍💨',
    jp: '五月病{ごがつびょう}', ro: 'gogatsubyou', es: '«la enfermedad de mayo»',
    note: 'Tras la Golden Week, muchos estudiantes y empleados que empezaron en abril se sienten cansados y sin ganas. Tiene hasta nombre propio.',
  },
  // Junio
  {
    id: 'tsuyu', from: '06-01', to: '07-15', emoji: '☔',
    jp: '梅雨{つゆ}', ro: 'tsuyu', es: 'la temporada de lluvias',
    note: 'De junio a mediados de julio llueve casi cada día en casi todo Japón (Hokkaido se libra). Se escribe con «ciruela» y «lluvia»: es cuando maduran las ciruelas.',
  },
  {
    id: 'ajisai', from: '06-05', to: '06-30', emoji: '💠',
    jp: 'あじさい', ro: 'ajisai', es: 'la hortensia',
    note: 'La flor de la temporada de lluvias. Cambia de color según la tierra: azul en suelo ácido y rosa en suelo alcalino.',
  },
  // Julio
  {
    id: 'tanabata', from: '07-07', to: '07-07', countdown: true, emoji: '🎋',
    jp: '七夕{たなばた}', ro: 'tanabata', es: 'la Fiesta de las Estrellas',
    note: 'Orihime y Hikoboshi, dos amantes separados por la Vía Láctea, solo pueden verse esta noche. Se escriben deseos en tiras de papel y se cuelgan de una rama de bambú.',
  },
  {
    id: 'fuurin', from: '07-01', to: '08-31', emoji: '🎐',
    jp: '風鈴{ふうりん}', ro: 'fuurin', es: 'la campanilla de viento',
    note: 'Campanillas de cristal o de metal que se cuelgan en verano. Su tintineo con la brisa da sensación de frescor aunque haga 35 grados.',
  },
  {
    id: 'kakigoori', from: '07-10', to: '08-31', emoji: '🍧',
    jp: 'かき氷{ごおり}', ro: 'kakigoori', es: 'el granizado',
    note: 'Hielo raspado muy fino con sirope por encima: fresa, melón, té verde… El postre del verano en las fiestas de barrio.',
  },
  // Agosto
  {
    id: 'hanabi', from: '07-20', to: '08-31', emoji: '🎆',
    jp: '花火大会{はなびたいかい}', ro: 'hanabi taikai', es: 'el festival de fuegos artificiales',
    note: 'Las noches de verano se llenan de fuegos artificiales junto a ríos y playas. Mucha gente va en yukata, un kimono ligero de algodón.',
  },
  {
    id: 'suikawari', from: '07-20', to: '08-31', emoji: '🍉',
    jp: 'すいか割{わ}り', ro: 'suikawari', es: '«partir la sandía»',
    note: 'Un juego de playa: con los ojos vendados y un palo hay que partir una sandía mientras los demás te guían a gritos.',
  },
  {
    id: 'obon', from: '08-13', to: '08-16', countdown: true, emoji: '🏮',
    jp: 'お盆{ぼん}', ro: 'obon', es: 'la fiesta de los antepasados',
    note: 'Se cree que los espíritus de los antepasados vuelven a casa estos días. Mucha gente viaja a su pueblo, se encienden farolillos para guiarlos y se baila el bon odori.',
  },
  // Septiembre
  {
    id: 'keirou', from: '09-15', to: '09-21', emoji: '🍡',
    jp: '敬老{けいろう}の日{ひ}', ro: 'keirou no hi', es: 'el Día del Respeto a los Mayores',
    note: 'Festivo el tercer lunes de septiembre para honrar a las personas mayores. Japón es uno de los países con más centenarios del mundo.',
  },
  {
    id: 'tsukimi', from: '09-10', to: '10-05', emoji: '🌕',
    jp: 'お月見{つきみ}', ro: 'otsukimi', es: 'contemplar la luna',
    note: 'En la luna llena de otoño se mira el cielo con dangos blancos y espigas de susuki. En las manchas de la luna los japoneses no ven una cara: ven un conejo haciendo mochi.',
  },
  // Octubre
  {
    id: 'dokusho', from: '10-01', to: '11-10', emoji: '📚',
    jp: '読書{どくしょ}の秋{あき}', ro: 'dokusho no aki', es: '«el otoño de la lectura»',
    note: 'Con noches largas y buena temperatura, el otoño se considera la estación ideal para leer. También es «el otoño del apetito» y «el otoño del deporte».',
  },
  {
    id: 'kouyou', from: '10-15', to: '11-30', emoji: '🍁',
    jp: '紅葉{こうよう}', ro: 'kouyou', es: 'las hojas rojas del otoño',
    note: 'Los arces se tiñen de rojo y los ginkgos de amarillo. Ir a verlos, el momijigari («caza de hojas rojas»), es tan popular como el hanami en primavera.',
  },
  // Noviembre
  {
    id: 'yakiimo', from: '11-01', to: '02-28', emoji: '🍠',
    jp: '焼{や}き芋{いも}', ro: 'yakiimo', es: 'el boniato asado',
    note: 'En otoño e invierno pasan furgonetas que venden boniatos asados sobre piedras calientes. Se anuncian con una melodía lenta: «いしや〜きいも〜».',
  },
  {
    id: 'shichigosan', from: '11-15', to: '11-15', emoji: '🧒',
    jp: '七五三{しちごさん}', ro: 'shichigosan', es: '«siete, cinco, tres»',
    note: 'Los niños de 3 y 5 años y las niñas de 3 y 7 van al santuario vestidos de kimono. Se les regala chitoseame, un caramelo larguísimo que desea una vida larga.',
  },
  {
    id: 'kinrou', from: '11-23', to: '11-23', emoji: '🙏',
    jp: '勤労感謝{きんろうかんしゃ}の日{ひ}', ro: 'kinrou kansha no hi', es: 'el Día de Gracias por el Trabajo',
    note: 'Festivo nacional para agradecer el trabajo de todos. Viene de una antigua fiesta de la cosecha del arroz.',
  },
  // Diciembre
  {
    id: 'shiwasu', from: '12-01', to: '12-31', emoji: '🏃',
    jp: '師走{しわす}', ro: 'shiwasu', es: 'diciembre (nombre tradicional)',
    note: 'Se escribe con «maestro» y «correr»: según la explicación popular, en diciembre hay tanto que hacer que hasta los maestros van corriendo de un lado a otro.',
  },
  {
    id: 'bounenkai', from: '12-01', to: '12-28', emoji: '🍻',
    jp: '忘年会{ぼうねんかい}', ro: 'bounenkai', es: 'la cena de fin de año',
    note: 'Literalmente, «reunión para olvidar el año». Compañeros de trabajo y amigos cenan y beben juntos para dejar atrás lo malo del año. En diciembre hay una tras otra.',
  },
  {
    id: 'nengajou', from: '12-01', to: '12-25', emoji: '✉️',
    jp: '年賀状{ねんがじょう}', ro: 'nengajou', es: 'la postal de Año Nuevo',
    note: 'Se escriben en diciembre y, si se echan antes del 25, Correos las guarda y las reparte todas el 1 de enero. Suelen llevar el animal del zodiaco del año que llega.',
  },
  {
    id: 'kotatsu', from: '12-01', to: '02-28', emoji: '🔥',
    jp: 'こたつ', ro: 'kotatsu', es: 'la mesa con brasero',
    note: 'Una mesa baja con un calefactor debajo y una manta encima. En invierno la familia mete las piernas debajo… y cuesta mucho salir. Su compañera de siempre: las mandarinas.',
  },
  {
    id: 'oosouji', from: '12-15', to: '12-30', emoji: '🧹',
    jp: '大掃除{おおそうじ}', ro: 'oosouji', es: 'la limpieza de fin de año',
    note: 'Antes de Año Nuevo se limpia la casa a fondo, y también colegios y oficinas, para recibir el año nuevo sin el polvo del viejo.',
  },
  {
    id: 'kadomatsu', from: '12-20', to: '01-07', emoji: '🎍',
    jp: '門松{かどまつ}', ro: 'kadomatsu', es: 'el adorno de pino y bambú',
    note: 'A finales de diciembre se ponen a los dos lados de la puerta para recibir al dios del año nuevo. Se retiran a principios de enero.',
  },
  {
    id: 'touji', from: '12-21', to: '12-22', emoji: '🍊',
    jp: '冬至{とうじ}', ro: 'touji', es: 'el solsticio de invierno',
    note: 'En la noche más larga del año es costumbre bañarse con yuzus flotando en el agua y comer calabaza para no resfriarse en todo el invierno.',
  },
  {
    id: 'christmas', from: '12-24', to: '12-25', emoji: '🎄',
    jp: 'クリスマス', ro: 'kurisumasu', es: 'Navidad',
    note: 'En Japón no es una fiesta familiar sino de pareja: Nochebuena es noche de citas. Lo típico es cenar pollo frito y una tarta de nata con fresas.',
  },
  {
    id: 'oomisoka', from: '12-31', to: '12-31', countdown: true, emoji: '🔔',
    jp: '大晦日{おおみそか}', ro: 'oomisoka', es: 'Nochevieja',
    note: 'Se cenan toshikoshi soba, fideos largos para «cruzar» al año nuevo, y a medianoche los templos tocan la campana 108 veces, una por cada deseo mundano según el budismo.',
    say: { jp: 'よいお年{とし}を', ro: 'yoi otoshi o', es: '¡Buen fin de año! (al despedirse antes del 1 de enero)' },
  },
];

/** Frases del día: expresiones de todos los días, refranes y palabras sin traducción exacta. */
export const DAILY_PHRASES: DailyItem[] = [
  {
    id: 'itadakimasu', emoji: '🍚', jp: 'いただきます', ro: 'itadakimasu', es: 'Antes de comer',
    note: 'Se dice juntando las manos antes de empezar a comer: da las gracias por la comida. Al terminar se dice ごちそうさまでした.',
  },
  {
    id: 'otsukaresama', emoji: '💼', jp: 'お疲{つか}れさまです', ro: 'otsukaresama desu', es: 'Buen trabajo, gracias por el esfuerzo',
    note: 'En el trabajo es casi un saludo: al cruzarte con un compañero, al acabar una reunión o cuando alguien se va a casa.',
  },
  {
    id: 'yoroshiku', emoji: '🤝', jp: 'よろしくお願{ねが}いします', ro: 'yoroshiku onegaishimasu', es: 'Cuento contigo / Encantado',
    note: 'No tiene traducción exacta. Se dice al conocer a alguien, al pedir un favor y al empezar algo juntos: «trátame bien, que yo haré lo mismo».',
  },
  {
    id: 'ittekimasu', emoji: '🚪', jp: 'いってきます', ro: 'ittekimasu', es: 'Me voy (y vuelvo)',
    note: 'Lo dice quien sale de casa. Quien se queda contesta いってらっしゃい: «ve y vuelve».',
  },
  {
    id: 'tadaima', emoji: '🏠', jp: 'ただいま', ro: 'tadaima', es: '¡Ya estoy en casa!',
    note: 'Al volver a casa. La respuesta es おかえりなさい, «bienvenido de vuelta».',
  },
  {
    id: 'shikataganai', emoji: '🤷', jp: '仕方{しかた}がない', ro: 'shikata ga nai', es: 'No hay nada que hacer',
    note: 'Se dice ante lo que no se puede cambiar: aceptarlo y seguir adelante. Hablando se acorta a しょうがない.',
  },
  {
    id: 'mottainai', emoji: '♻️', jp: 'もったいない', ro: 'mottainai', es: '¡Qué desperdicio!',
    note: 'Al tirar comida o desaprovechar algo que aún sirve. También se dice, con modestia, de algo que te parece demasiado bueno para ti.',
  },
  {
    id: 'ganbatte', emoji: '💪', jp: '頑張{がんば}って', ro: 'ganbatte', es: '¡Ánimo! ¡Tú puedes!',
    note: 'Para animar a alguien antes de un examen, una entrevista o una carrera. Para uno mismo: 頑張ります, «me esforzaré».',
  },
  {
    id: 'kiotsukete', emoji: '🌙', jp: '気{き}をつけて', ro: 'ki o tsukete', es: 'Ten cuidado',
    note: 'Al despedirse de alguien que se va de viaje o vuelve a casa de noche. Es más cariñoso que un simple adiós.',
  },
  {
    id: 'naruhodo', emoji: '💡', jp: 'なるほど', ro: 'naruhodo', es: 'Ya veo / Claro',
    note: 'Lo que dices cuando algo por fin tiene sentido. Con un jefe mejor no abusar de ella: puede sonar algo condescendiente.',
  },
  {
    id: 'ojamashimasu', emoji: '👞', jp: 'お邪魔{じゃま}します', ro: 'ojama shimasu', es: 'Con permiso (al entrar en una casa)',
    note: 'Literalmente, «voy a molestar». Se dice al entrar en casa de otra persona, justo después de quitarse los zapatos.',
  },
  {
    id: 'ichigoichie', emoji: '🍵', jp: '一期一会{いちごいちえ}', ro: 'ichigo ichie', es: 'Un encuentro, una ocasión',
    note: 'Viene de la ceremonia del té: cada encuentro es único y no se repetirá, así que hay que vivirlo con toda la atención.',
  },
  {
    id: 'nanakorobi', emoji: '🎎', jp: '七転{ななころ}び八起{やお}き', ro: 'nanakorobi yaoki', es: 'Caer siete veces, levantarse ocho',
    note: 'Lo que importa no es no caerse, sino levantarse siempre una vez más. El muñeco daruma, que siempre vuelve a ponerse de pie, es su símbolo.',
  },
  {
    id: 'keizoku', emoji: '🔥', jp: '継続{けいぞく}は力{ちから}なり', ro: 'keizoku wa chikara nari', es: 'La constancia es poder',
    note: 'Un poco cada día llega más lejos que mucho de golpe. Es el lema de cualquier racha.',
  },
  {
    id: 'saru', emoji: '🐒', jp: '猿{さる}も木{き}から落{お}ちる', ro: 'saru mo ki kara ochiru', es: 'Hasta los monos se caen de los árboles',
    note: 'Hasta el más experto se equivoca alguna vez. Es nuestro «el mejor escribano echa un borrón».',
  },
  {
    id: 'hanayoridango', emoji: '🍡', jp: '花{はな}より団子{だんご}', ro: 'hana yori dango', es: 'Mejor dangos que flores',
    note: 'Preferir lo práctico a lo bonito. Viene del hanami, donde a muchos les interesa más la comida que los cerezos.',
  },
  {
    id: 'juunintoiro', emoji: '🎨', jp: '十人十色{じゅうにんといろ}', ro: 'juunin toiro', es: 'Diez personas, diez colores',
    note: 'Cada persona tiene sus gustos y su forma de pensar. Sobre gustos no hay nada escrito.',
  },
  {
    id: 'ishinoue', emoji: '🪨', jp: '石{いし}の上{うえ}にも三年{さんねん}', ro: 'ishi no ue ni mo sannen', es: 'Tres años incluso sobre una piedra',
    note: 'Hasta una piedra fría se calienta si te sientas en ella tres años: con paciencia, todo llega.',
  },
  {
    id: 'chiri', emoji: '⛰️', jp: '塵{ちり}も積{つ}もれば山{やま}となる', ro: 'chiri mo tsumoreba yama to naru', es: 'El polvo, acumulado, se hace montaña',
    note: 'Las cosas pequeñas, sumadas, se vuelven grandes. Como cinco minutos de japonés al día.',
  },
  {
    id: 'kawazu', emoji: '🐸', jp: '井{い}の中{なか}の蛙{かわず}', ro: 'i no naka no kawazu', es: 'La rana en el pozo',
    note: 'La frase sigue: «…no conoce el gran mar». Se dice de quien cree que su pequeño mundo es todo lo que hay.',
  },
  {
    id: 'hara', emoji: '🍙', jp: '腹{はら}が減{へ}っては戦{いくさ}はできぬ', ro: 'hara ga hette wa ikusa wa dekinu', es: 'Con hambre no se puede luchar',
    note: 'Antes de un gran esfuerzo, primero hay que comer. Excusa perfecta para parar a merendar.',
  },
  {
    id: 'isogaba', emoji: '🐢', jp: '急{いそ}がば回{まわ}れ', ro: 'isogaba maware', es: 'Si tienes prisa, da un rodeo',
    note: 'El camino seguro, aunque sea más largo, suele ser el más rápido. Es nuestro «vísteme despacio, que tengo prisa».',
  },
  {
    id: 'nekonikoban', emoji: '🐈', jp: '猫{ねこ}に小判{こばん}', ro: 'neko ni koban', es: 'Monedas de oro a un gato',
    note: 'Dar algo valioso a quien no sabe apreciarlo. Es nuestro «echar margaritas a los cerdos».',
  },
  {
    id: 'ame', emoji: '🌧️', jp: '雨{あめ}降{ふ}って地{じ}固{かた}まる', ro: 'ame futte ji katamaru', es: 'Tras la lluvia, la tierra se endurece',
    note: 'Después de una pelea o de un mal momento, las cosas quedan más firmes que antes.',
  },
  {
    id: 'deru', emoji: '🔨', jp: '出{で}る杭{くい}は打{う}たれる', ro: 'deru kui wa utareru', es: 'Al clavo que sobresale le dan un martillazo',
    note: 'Destacar demasiado trae problemas. Refleja lo mucho que se valora en Japón la armonía del grupo.',
  },
  {
    id: 'isseki', emoji: '🐦', jp: '一石二鳥{いっせきにちょう}', ro: 'isseki nichou', es: 'Un tiro, dos pájaros',
    note: 'Literalmente, «una piedra, dos pájaros»: conseguir dos cosas con un solo esfuerzo, como aprender japonés mientras esperas el autobús.',
  },
  {
    id: 'komorebi', emoji: '🌳', jp: '木漏{こも}れ日{び}', ro: 'komorebi', es: 'la luz que se filtra entre las hojas',
    note: 'Una de esas palabras que no tienen traducción exacta: el sol que pasa entre las ramas de los árboles y hace manchas de luz en el suelo.',
  },
  {
    id: 'tsundoku', emoji: '📚', jp: '積読{つんどく}', ro: 'tsundoku', es: 'comprar libros y apilarlos sin leer',
    note: 'Juega con «apilar» y «leer». Si tienes una pila de libros pendientes en la mesilla, ya sabes cómo se llama.',
  },
  {
    id: 'ikigai', emoji: '🌅', jp: '生{い}き甲斐{がい}', ro: 'ikigai', es: 'la razón de vivir',
    note: 'Aquello que te hace levantarte cada mañana con ganas: un trabajo, una afición, una persona.',
  },
  {
    id: 'wabisabi', emoji: '🍂', jp: '侘{わ}び寂{さ}び', ro: 'wabi sabi', es: 'la belleza de lo imperfecto',
    note: 'Encontrar belleza en lo sencillo, en lo gastado y en lo que no dura: una taza con una grieta, un jardín cubierto de musgo.',
  },
  {
    id: 'kaizen', emoji: '📈', jp: '改善{かいぜん}', ro: 'kaizen', es: 'la mejora continua',
    note: 'Mejorar un poco cada día en lugar de cambiarlo todo de golpe. Se hizo famosa en las fábricas japonesas y sirve igual para aprender un idioma.',
  },
  {
    id: 'gochisousama', emoji: '🥢', jp: 'ごちそうさまでした', ro: 'gochisousama deshita', es: 'Gracias por la comida',
    note: 'Al terminar de comer, a quien ha cocinado o ha invitado. En un restaurante, se dice al pagar o al salir.',
  },
];
