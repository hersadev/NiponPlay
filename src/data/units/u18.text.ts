import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u18: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u18-guai', 'ぐあい|guai が|ga わるい|warui です|desu', 'No me encuentro bien'),
    P('u18-atama', 'あたま|atama が|ga いたい|itai です|desu', 'Me duele la cabeza', '〜が いたいです: «me duele…». Cambia la parte del cuerpo y listo.'),
    P('u18-onaka', 'おなか|onaka が|ga いたい|itai です|desu', 'Me duele la tripa'),
    P('u18-netsu', 'ねつ|netsu が|ga あります|arimasu', 'Tengo fiebre'),
    P('u18-kusuri', 'かぜ|kaze|resfriado の|no くすり|kusuri は|wa あります|arimasu か|ka', '¿Tienen algo para el resfriado?', 'かぜ es «resfriado» (y también «viento»: se escriben con kanji distintos).'),
    P('u18-ichinichi', 'いちにち|ichinichi なんかい|nankai のみます|nomimasu か|ka', '¿Cuántas veces al día me lo tomo?', 'Las medicinas «se beben» (のみます), también las pastillas.'),
    P('u18-shokugo', 'しょくご|shokugo に|ni のんで|nonde ください|kudasai', 'Tómeselo después de comer'),
    P('u18-arerugii', 'たまご|tamago アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia al huevo'),
    P('u18-byouin', 'ちかく|chikaku に|ni びょういん|byouin は|wa あります|arimasu か|ka', '¿Hay algún hospital cerca?'),
    P('u18-eigo', 'えいご|eigo の|no わかる|wakaru せんせい|sensei は|wa います|imasu か|ka', '¿Hay algún médico que hable inglés?', 'A los médicos también se les llama せんせい.'),
    P('u18-itsukara', 'いつ|itsu から|kara です|desu か|ka', '¿Desde cuándo?', 'Lo primero que te preguntará el médico.'),
    P('u18-kinou', 'きのう|kinou から|kara です|desu', 'Desde ayer'),
    P('u18-kyuukyuusha', 'きゅうきゅうしゃ|kyuukyuusha を|o よんで|yonde ください|kudasai', '¡Llame a una ambulancia!', 'Ambulancia y bomberos: 119. Policía: 110.'),
    P('u18-tasukete', 'たすけて|tasukete ！', '¡Socorro!'),
    P('u18-hoken', 'りょこう|ryokou ほけん|hoken に|ni はいって|haitte います|imasu', 'Tengo seguro de viaje'),
  ],
  respond: {
    'u18-l1': [
      { context: 'Tu amiga te ve pálido/a y no te encuentras bien.', npc: L('かお|kao が|ga しろい|shiroi よ|yo 。 だいじょうぶ|daijoubu ？', 'Estás blanco. ¿Estás bien?'), answer: 'u18-guai', wrong: ['u12-iiyo', 'u4-oishii'] },
      { context: 'Has comido algo en mal estado.', npc: L('どこ|doko が|ga いたい|itai です|desu か|ka 。', '¿Dónde le duele?'), answer: 'u18-onaka', wrong: ['u18-netsu', 'u18-guai'] },
    ],
    'u18-l2': [
      { context: 'Estás resfriado/a y entras en una farmacia.', npc: L('いらっしゃいませ|irasshaimase 。', '¡Bienvenido/a!'), answer: 'u18-kusuri', wrong: ['u18-shokugo', 'u18-ichinichi'] },
      { context: 'El huevo te sienta mal.', npc: L('アレルギー|arerugii は|wa あります|arimasu か|ka 。', '¿Tiene alguna alergia?'), answer: 'u18-arerugii', wrong: ['u18-kusuri', 'u18-shokugo'] },
    ],
    'u18-l3': [
      { context: 'Te has hecho daño en un tobillo y buscas dónde te atiendan.', npc: L('どう|dou しました|shimashita か|ka 。', '¿Qué le ocurre?'), answer: 'u18-byouin', wrong: ['u18-kinou', 'u18-itsukara'] },
      { context: 'Te duele desde ayer.', npc: 'u18-itsukara', answer: 'u18-kinou', wrong: ['u18-eigo', 'u18-byouin'] },
    ],
    'u18-l4': [
      { context: 'Alguien se ha desmayado en la calle y un señor se acerca.', npc: L('だいじょうぶ|daijoubu です|desu か|ka ！', '¿Está bien?'), answer: 'u18-kyuukyuusha', wrong: ['u18-hoken', 'u18-shokugo'] },
      { context: 'En el hospital te preguntan cómo vas a pagar.', npc: L('ほけん|hoken は|wa あります|arimasu か|ka 。', '¿Tiene seguro?'), answer: 'u18-hoken', wrong: ['u18-tasukete', 'u18-kyuukyuusha'] },
    ],
  },
  turns: {
    'u18-c': [
        { npc: L('いらっしゃいませ|irasshaimase 。 どう|dou しました|shimashita か|ka 。', 'Buenas. ¿Qué le ocurre?') },
        { me: { answer: 'u18-atama', wrong: ['u18-kyuukyuusha', 'u18-hoken'], hint: 'Te duele la cabeza.' } },
        { npc: 'u18-itsukara' },
        { me: { answer: 'u18-kinou', wrong: ['u18-shokugo', 'u18-tasukete'] } },
        { npc: L('ねつ|netsu は|wa あります|arimasu か|ka 。', '¿Tiene fiebre?') },
        { me: { answer: L('いいえ|iie 、 ありません|arimasen 。', 'No, no tengo.'), wrong: ['u18-arerugii', 'u18-byouin'], hint: 'No tienes fiebre.', phrase: null } },
        { npc: L('じゃあ|jaa 、 この|kono くすり|kusuri を|o どうぞ|douzo 。', 'Entonces, tome este medicamento.') },
        { me: { answer: 'u18-ichinichi', wrong: ['u18-guai', 'u18-tasukete'], hint: 'Pregunta cuántas veces al día.' } },
        { npc: L('いちにち|ichinichi さんかい|sankai 、 しょくご|shokugo に|ni のんで|nonde ください|kudasai 。', 'Tres veces al día, después de comer.') },
        { me: { answer: L('わかりました|wakarimashita 。 ありがとう|arigatou ございます|gozaimasu 。', 'Entendido. Muchas gracias.'), wrong: ['u18-onaka', 'u18-kyuukyuusha'], phrase: 'u1-arigatou' } },
    ],
  },
};

export default text;
