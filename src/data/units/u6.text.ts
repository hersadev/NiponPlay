import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u6: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u6-nanigasuki', 'なに|nani が|ga すき|suki です|desu か|ka', '¿Qué te gusta?'),
    P('u6-sushi', 'すし|sushi が|ga すき|suki です|desu', 'Me gusta el sushi'),
    P('u6-anime', 'アニメ|anime が|ga だいすき|daisuki です|desu', 'Me encanta el anime', 'だいすき (daisuki) = «me encanta».'),
    P('u6-nattou', 'なっとう|nattou は|wa あまり|amari すき|suki じゃ|ja ありません|arimasen', 'No me gusta mucho el natto', 'El natto es soja fermentada: o lo amas o lo odias.'),
    P('u6-watashimo', 'わたし|watashi も|mo です|desu', 'Yo también'),
    P('u6-iidesune', 'いい|ii です|desu ね|ne', '¡Qué bien!'),
    P('u6-shumi', 'しゅみ|shumi は|wa なん|nan です|desu か|ka', '¿Cuáles son tus aficiones?'),
    P('u6-ongaku', 'しゅみ|shumi は|wa おんがく|ongaku です|desu', 'Mi afición es la música'),
    P('u6-sakkaa', 'サッカー|sakkaa を|o します|shimasu か|ka', '¿Juegas al fútbol?'),
    P('u6-yoku', 'はい|hai 、 よく|yoku します|shimasu', 'Sí, juego a menudo'),
    P('u6-issho', 'いっしょ|issho に|ni いきません|ikimasen か|ka', '¿Vamos juntos?', 'Preguntar en negativo (〜ませんか) es la forma educada de invitar.'),
    P('u6-zehi', 'はい|hai 、 ぜひ|zehi', '¡Sí, me encantaría!'),
  ],
  respond: {
    'u6-l1': [
      { npc: 'u6-nanigasuki', answer: 'u6-anime', wrong: ['u3-okuni', 'u5-eki'] },
    ],
    'u6-l2': [
      { context: 'A ti también te gusta el sushi.', npc: 'u6-sushi', answer: 'u6-watashimo', wrong: ['u6-nattou', 'u21-wakarimasen'] },
      { npc: L('なっとう|nattou は|wa すき|suki です|desu か|ka 。', '¿Te gusta el natto?'), context: 'No te convence nada.', answer: 'u6-nattou', wrong: ['u6-anime', 'u6-iidesune'] },
    ],
    'u6-l3': [
      { npc: 'u6-shumi', answer: 'u6-ongaku', wrong: ['u6-sakkaa', 'u3-oosaka'] },
      { npc: 'u6-sakkaa', answer: 'u6-yoku', wrong: ['u6-shumi', 'u4-ikura'] },
      { npc: 'u6-ongaku', answer: 'u6-iidesune', wrong: ['u4-gochisousama', 'u5-chikai'] },
    ],
    'u6-l4': [
      {
        npc: L('こんど|kondo 、 コンサート|konsaato が|ga あります|arimasu 。 いっしょ|issho に|ni いきません|ikimasen か|ka 。', 'Pronto hay un concierto. ¿Vamos juntos?'),
        answer: 'u6-zehi',
        wrong: ['u6-shumi', 'u4-gochisousama'],
      },
    ],
  },
  turns: {
    'u6-c': [
        { npc: L('アレックス|arekkusu さん|san は|wa なに|nani が|ga すき|suki です|desu か|ka 。', 'Alex, ¿qué te gusta?') },
        { me: { answer: 'u6-anime', wrong: ['u6-iidesune', 'u6-zehi'] } },
        { npc: L('わたし|watashi も|mo ！ しゅみ|shumi は|wa なん|nan です|desu か|ka 。', '¡A mí también! ¿Y qué aficiones tienes?') },
        { me: { answer: 'u6-ongaku', wrong: ['u6-watashimo', 'u5-gofun'] } },
        { npc: L('いい|ii です|desu ね|ne 。 なっとう|nattou は|wa すき|suki です|desu か|ka 。', '¡Qué bien! ¿Te gusta el natto?') },
        { me: { answer: 'u6-nattou', wrong: ['u6-anime', 'u6-issho'], hint: 'Su sabor no te convence.' } },
        { npc: L('あはは|ahaha 。 こんど|kondo 、 いっしょ|issho に|ni カラオケ|karaoke に|ni いきません|ikimasen か|ka 。', '¡Jaja! Oye, ¿vamos juntos al karaoke un día?') },
        { me: { answer: 'u6-zehi', wrong: ['u6-shumi', 'u6-sakkaa'] } },
    ],
  },
};

export default text;
