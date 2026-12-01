import type { Unit } from '../../types';
import { L, P } from '../line';

export const u6: Unit = {
  id: 'u6',
  title: 'Gustos y aficiones',
  titleJp: 'すきな もの',
  description: 'Cuenta qué te gusta, pregunta por aficiones e invita a planes.',
  color: '#d6336c',
  n5: ['〜が すきです', 'は para contrastar', 'も (también)', '〜ませんか (invitar)', 'あまり + negativa'],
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
  lessons: [
    {
      id: 'u6-l1',
      title: 'Lo que me gusta',
      kind: 'learn',
      phrases: ['u6-nanigasuki', 'u6-sushi', 'u6-anime'],
      respond: [
        { npc: 'u6-nanigasuki', answer: 'u6-anime', wrong: ['u3-okuni', 'u5-eki'] },
      ],
    },
    {
      id: 'u6-l2',
      title: 'Lo que no tanto',
      kind: 'learn',
      phrases: ['u6-nattou', 'u6-watashimo', 'u6-iidesune'],
      respond: [
        { context: 'A ti también te gusta el sushi.', npc: 'u6-sushi', answer: 'u6-watashimo', wrong: ['u6-nattou', 'u5-wakarimasen'] },
        { npc: L('なっとう|nattou は|wa すき|suki です|desu か|ka 。', '¿Te gusta el natto?'), context: 'No te convence nada.', answer: 'u6-nattou', wrong: ['u6-anime', 'u6-iidesune'] },
      ],
    },
    {
      id: 'u6-l3',
      title: 'Aficiones',
      kind: 'learn',
      phrases: ['u6-shumi', 'u6-ongaku', 'u6-sakkaa', 'u6-yoku'],
      respond: [
        { npc: 'u6-shumi', answer: 'u6-ongaku', wrong: ['u6-sakkaa', 'u3-oosaka'] },
        { npc: 'u6-sakkaa', answer: 'u6-yoku', wrong: ['u6-shumi', 'u4-ikura'] },
        { npc: 'u6-ongaku', answer: 'u6-iidesune', wrong: ['u4-gochisousama', 'u5-chikai'] },
      ],
    },
    {
      id: 'u6-l4',
      title: 'Invitar',
      kind: 'learn',
      phrases: ['u6-issho', 'u6-zehi'],
      respond: [
        {
          npc: L('こんど|kondo 、 コンサート|konsaato が|ga あります|arimasu 。 いっしょ|issho に|ni いきません|ikimasen か|ka 。', 'Pronto hay un concierto. ¿Vamos juntos?'),
          answer: 'u6-zehi',
          wrong: ['u6-shumi', 'u4-gochisousama'],
        },
      ],
    },
    {
      id: 'u6-c',
      title: 'Nueva amistad',
      kind: 'conversation',
      conversation: {
        scene: 'En un intercambio de idiomas conoces a Yuki. Charláis sobre lo que os gusta.',
        partner: { name: 'Yuki', avatar: '👧', voice: 'f' },
        turns: [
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
    },
  ],
  guide: [
    {
      title: 'が すき です (me gusta)',
      body: 'Lo que te gusta + が すき です. Para «me encanta», だいすき.',
      examples: [{ jp: 'すしが すきです。', ro: 'sushi ga suki desu.', es: 'Me gusta el sushi.' }],
    },
    {
      title: 'は para contrastar',
      body: 'En negativas se suele cambiar が por は, que marca contraste: «el natto (a diferencia de otras cosas) no tanto». あまり + negativo = «no mucho».',
      examples: [{ jp: 'なっとうは あまり すきじゃありません。', ro: 'nattou wa amari suki ja arimasen.', es: 'El natto no me gusta mucho.' }],
    },
    {
      title: 'も (también)',
      body: 'も sustituye a は o が y significa «también». わたしもです = «yo también».',
    },
    {
      title: 'Invitar con 〜ませんか (¿por qué no…?)',
      body: 'Preguntar en negativo («¿no vamos…?») es la forma educada de proponer un plan. Para aceptar con entusiasmo: はい、ぜひ (¡sí, claro!).',
    },
  ],
};
