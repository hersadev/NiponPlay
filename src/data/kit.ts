import type { LineRef } from '../types';
import { L } from './line';

/*
 * Kit de viaje: frases para enseñar el móvil en Japón, por situación. Cada tarjeta es una
 * frase del curso (por su id) o una propia (L). Se escriben con kanji al enseñarlas, así
 * que cada palabra con kanji debe estar en kanjiDict.ts (verify lo comprueba).
 */

export interface KitCard {
  id: string;
  line: LineRef;
  /** Un consejo para quien la usa (no se enseña al otro). */
  note?: string;
}

export interface KitSection {
  id: string;
  title: string;
  emoji: string;
  cards: KitCard[];
}

const ref = (id: string, note?: string): KitCard => ({ id, line: id, ...(note ? { note } : {}) });

export const KIT: KitSection[] = [
  {
    id: 'ayuda',
    title: 'Cuando no entiendes',
    emoji: '💬',
    cards: [
      {
        id: 'kit-hanasemasen',
        line: L('すみません|sumimasen 。 にほんご|nihongo が|ga あまり|amari はなせません|hanasemasen 。', 'Perdone, apenas hablo japonés.'),
        note: 'Para empezar: enséñala antes de la frase que necesites.',
      },
      { id: 'kit-yonde', line: L('これ|kore を|o よんで|yonde|leer ください|kudasai 。', 'Lea esto, por favor.') },
      ref('u21-kaite', 'Te lo escribirán en el móvil o en un papel: luego puedes enseñárselo a otra persona.'),
      { id: 'kit-yubi', line: L('ゆび|yubi で|de さして|sashite ください|kudasai 。', 'Señálemelo con el dedo, por favor.'), note: 'Con una carta, un mapa o un plano del metro delante.' },
      ref('u21-yukkuri'),
      ref('u21-mouichido'),
      ref('u21-eigo'),
    ],
  },
  {
    id: 'alergias',
    title: 'Alergias y dieta',
    emoji: '🥜',
    cards: [
      {
        id: 'kit-abunai',
        line: L('すこし|sukoshi でも|demo たべる|taberu と|to あぶない|abunai です|desu 。', 'Aunque sea un poco, es peligroso para mí.'),
        note: 'Añádela a tu alergia para que se la tomen en serio.',
      },
      ref('u22-arerugii'),
      { id: 'kit-kani', line: L('かに|kani アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia al cangrejo') },
      ref('u18-arerugii'),
      { id: 'kit-gyuunyuu', line: L('ぎゅうにゅう|gyuunyuu アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia a la leche') },
      { id: 'kit-komugi', line: L('こむぎ|komugi アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia al trigo'), note: 'Ojo: la salsa de soja lleva trigo.' },
      { id: 'kit-soba', line: L('そば|soba アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia al alforfón (soba)'), note: 'En algunos locales los udon se cuecen en la misma agua que la soba.' },
      { id: 'kit-rakkasei', line: L('らっかせい|rakkasei アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia al cacahuete') },
      { id: 'kit-nattsu', line: L('ナッツ|nattsu アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia a los frutos secos') },
      { id: 'kit-goma', line: L('ごま|goma アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia al sésamo') },
      { id: 'kit-hyou', line: L('アレルギー|arerugii ひょう|hyou は|wa あります|arimasu か|ka 。', '¿Tienen la tabla de alérgenos?'), note: 'Muchas cadenas la tienen, a veces también en inglés.' },
      { id: 'kit-haitte', line: L('これ|kore に|ni はいって|haitte います|imasu か|ka 。', '¿Esto lo lleva?'), note: 'Después de enseñar tu alergia, señalando el plato.' },
      ref('u22-taberaremasen'),
      { id: 'kit-niku', line: L('にく|niku が|ga たべられません|taberaremasen', 'No puedo comer carne') },
      { id: 'kit-sakana', line: L('さかな|sakana が|ga たべられません|taberaremasen', 'No puedo comer pescado') },
      ref('u22-bejitarian'),
      { id: 'kit-dashi', line: L('だし|dashi に|ni さかな|sakana や|ya にく|niku は|wa はいって|haitte います|imasu か|ka 。', '¿El caldo lleva pescado o carne?'), note: 'La だし suele ser de bonito, aunque el plato parezca vegetal.' },
      { id: 'kit-osake', line: L('おさけ|osake が|ga のめません|nomemasen', 'No puedo beber alcohol') },
    ],
  },
  {
    id: 'emergencias',
    title: 'Salud y emergencias',
    emoji: '🚑',
    cards: [
      ref('u18-tasukete'),
      ref('u18-kyuukyuusha', 'Ambulancia y bomberos: 119. Policía: 110.'),
      { id: 'kit-keisatsu', line: L('けいさつ|keisatsu を|o よんで|yonde ください|kudasai 。', 'Llame a la policía, por favor.') },
      ref('u18-guai'),
      ref('u18-byouin'),
      ref('u18-eigo'),
      ref('u18-hoken'),
      ref('u23-saifu', 'En Japón se devuelve casi todo: pregunta en el こうばん (puesto de policía) más cercano.'),
      ref('u23-kouban'),
      { id: 'kit-pasupooto', line: L('パスポート|pasupooto を|o なくしました|nakushimashita 。', 'He perdido el pasaporte.') },
      { id: 'kit-taishikan', line: L('たいしかん|taishikan に|ni れんらく|renraku したい|shitai です|desu 。', 'Quiero contactar con mi embajada.') },
      ref('u23-hinanjo', 'Tras un terremoto fuerte: suelen ser colegios o polideportivos.'),
    ],
  },
  {
    id: 'transporte',
    title: 'Transporte',
    emoji: '🚃',
    cards: [
      { id: 'kit-ikitai', line: L('ここ|koko に|ni いきたい|ikitai です|desu 。', 'Quiero ir aquí.'), note: 'Con el mapa o la dirección en pantalla.' },
      ref('u17-takushii'),
      ref('u5-mayoimashita'),
      ref('u17-norikae'),
      ref('u17-nanbansen'),
      ref('u17-norisugoshita'),
    ],
  },
  {
    id: 'comer',
    title: 'Comer y comprar',
    emoji: '🍜',
    cards: [
      { id: 'kit-menyuu', line: L('えいご|eigo の|no メニュー|menyuu は|wa あります|arimasu か|ka 。', '¿Tienen carta en inglés?') },
      ref('u22-osusume'),
      ref('u4-kore'),
      ref('u22-tsukaikata', 'Delante de la máquina de tickets.'),
      ref('u4-kaado'),
      ref('u16-okaikei'),
      ref('u22-betsubetsu'),
      ref('u20-mochikaeri'),
    ],
  },
  {
    id: 'hotel',
    title: 'Hotel',
    emoji: '🏨',
    cards: [ref('u9-checkin'), ref('u9-nimotsu'), ref('u9-wifi'), ref('u9-kagi'), ref('u9-eakon')],
  },
];

export const KIT_CARDS: KitCard[] = KIT.flatMap((s) => s.cards);
export const kitCard = (id: string) => KIT_CARDS.find((c) => c.id === id);
