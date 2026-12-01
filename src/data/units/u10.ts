import type { Unit } from '../../types';
import { L, P } from '../line';

const OSOI = L('アレックス|arekkusu さん|san 、 おそい|osoi です|desu よ|yo ！', '¡Alex, llegas tarde!');

export const u10: Unit = {
  id: 'u10',
  title: 'Pedir perdón',
  titleJp: 'あやまる',
  description: 'Discúlpate según la situación y responde cuando otros se disculpan contigo.',
  color: '#74b816',
  n5: ['〜ないで ください (no hagas…)', 'Pasado educado: 〜でした', 'の (posesión: わたしの)', 'よ para informar'],
  phrases: [
    P('u10-gomennasai', 'ごめんなさい|gomennasai', 'Lo siento (con amigos y familia)', 'Más personal que すみません. Entre amigos, ごめん a secas.'),
    P('u10-moushiwake', 'もうしわけ|moushiwake ありません|arimasen', 'Lo siento muchísimo (muy formal)', 'La usan tiendas y empresas. Tú, para errores serios o con superiores.'),
    P('u10-hontouni', 'ほんとう|hontou に|ni すみません|sumimasen でした|deshita', 'De verdad, lo siento mucho', 'でした en pasado: te disculpas por algo que ya pasó.'),
    P('u10-okurete', 'おくれて|okurete すみません|sumimasen', 'Perdón por llegar tarde'),
    P('u10-omatase', 'おまたせ|omatase しました|shimashita', 'Siento haberte hecho esperar'),
    P('u10-daijoubuyo', 'だいじょうぶ|daijoubu です|desu よ|yo', 'No pasa nada'),
    P('u10-butsukatta', 'あ|a 、 すみません|sumimasen 。 だいじょうぶ|daijoubu です|desu か|ka', '¡Ay, perdón! ¿Está bien?'),
    P('u10-kinishinaide', 'き|ki に|ni しないで|shinaide ください|kudasai', 'No te preocupes', 'Literalmente «no lo lleves en el corazón».'),
    P('u10-watashinosei', 'わたし|watashi の|no せい|sei です|desu', 'Es culpa mía'),
    P('u10-shukudai', 'しゅくだい|shukudai を|o わすれました|wasuremashita', 'Se me han olvidado los deberes'),
    P('u10-korekara', 'これ|kore から|kara き|ki を|o つけます|tsukemasu', 'A partir de ahora tendré cuidado'),
    P('u10-shitsurei', 'しつれい|shitsurei します|shimasu', 'Con permiso', 'Al entrar o salir de un despacho, o al colgar el teléfono.'),
  ],
  lessons: [
    {
      id: 'u10-l1',
      title: 'Lo siento',
      kind: 'learn',
      phrases: ['u10-gomennasai', 'u10-moushiwake', 'u10-hontouni'],
      respond: [
        { context: 'Has pisado sin querer a tu hermano.', npc: L('いたい|itai ！', '¡Ay, qué daño!'), answer: 'u10-gomennasai', wrong: ['u8-iidesuyo', 'u6-iidesune'] },
        {
          context: 'Trabajas en un restaurante y te has equivocado con el pedido.',
          npc: L('これ|kore 、 ちゅうもん|chuumon と|to ちがいます|chigaimasu よ|yo 。', 'Esto no es lo que he pedido.'),
          answer: 'u10-moushiwake',
          wrong: ['u6-iidesune', 'u7-tanoshimi'],
        },
      ],
    },
    {
      id: 'u10-l2',
      title: 'Llegar tarde',
      kind: 'learn',
      phrases: ['u10-okurete', 'u10-omatase', 'u10-daijoubuyo'],
      respond: [
        { context: 'Llegas veinte minutos tarde.', npc: OSOI, answer: 'u10-okurete', wrong: ['u10-daijoubuyo', 'u9-checkin'] },
        { context: 'Apenas has esperado un momento.', npc: 'u10-omatase', answer: 'u10-daijoubuyo', wrong: ['u10-okurete', 'u8-urikire'] },
      ],
    },
    {
      id: 'u10-l3',
      title: 'Un tropiezo',
      kind: 'learn',
      phrases: ['u10-butsukatta', 'u10-kinishinaide', 'u10-watashinosei'],
      respond: [
        { context: 'Has chocado con alguien en el andén.', npc: L('いたい|itai ！', '¡Ay, qué daño!'), answer: 'u10-butsukatta', wrong: ['u9-taoru', 'u6-zehi'] },
        { context: 'Un amigo te ha manchado la camiseta y se disculpa.', npc: 'u10-gomennasai', answer: 'u10-kinishinaide', wrong: ['u10-watashinosei', 'u8-oshi'] },
        { context: 'El jarrón lo has roto tú.', npc: L('だれ|dare が|ga わりました|warimashita か|ka 。', '¿Quién lo ha roto?'), answer: 'u10-watashinosei', wrong: ['u10-kinishinaide', 'u4-oishii'] },
      ],
    },
    {
      id: 'u10-l4',
      title: 'Despistes',
      kind: 'learn',
      phrases: ['u10-shukudai', 'u10-korekara', 'u10-shitsurei'],
      respond: [
        { context: 'No traes los deberes a clase.', npc: L('しゅくだい|shukudai は|wa あります|arimasu か|ka 。', '¿Tienes los deberes?'), answer: 'u10-shukudai', wrong: ['u10-shitsurei', 'u9-sugu'] },
        { npc: L('つぎ|tsugi は|wa だいじょうぶ|daijoubu です|desu か|ka 。', '¿La próxima vez irá bien?'), answer: 'u10-korekara', wrong: ['u10-shukudai', 'u8-mainichi'] },
        { context: 'Sales del despacho del profesor.', npc: L('では|dewa 、 また|mata らいしゅう|raishuu 。', 'Bueno, hasta la semana que viene.'), answer: 'u10-shitsurei', wrong: ['u10-shukudai', 'u9-checkin'] },
      ],
    },
    {
      id: 'u10-c',
      title: 'Llego tarde',
      kind: 'conversation',
      conversation: {
        scene: 'Has quedado con Kenta, pero cogiste el tren equivocado y llegas tarde.',
        partner: { name: 'Kenta', avatar: '👦', voice: 'm' },
        turns: [
          { npc: OSOI },
          { me: { answer: 'u10-okurete', wrong: ['u10-daijoubuyo', 'u9-checkout'] } },
          { npc: L('なにか|nanika あった|atta ん|n です|desu か|ka 。', '¿Ha pasado algo?') },
          {
            me: {
              answer: L('でんしゃ|densha を|o まちがえました|machigaemashita 。', 'Me he equivocado de tren.'),
              wrong: ['u10-shukudai', 'u8-oshi'],
              hint: 'Cogiste el tren equivocado.',
            },
          },
          { npc: L('あはは|ahaha 、 だいじょうぶ|daijoubu です|desu よ|yo 。', 'Jaja, no pasa nada.') },
          { me: { answer: 'u10-hontouni', wrong: ['u10-kinishinaide', 'u7-juujini'], hint: 'Aun así, quieres disculparte de corazón.' } },
          { npc: 'u10-kinishinaide' },
          { me: { answer: 'u10-korekara', wrong: ['u8-iidesuyo', 'u9-juuichiji'] } },
          { npc: L('じゃあ|jaa 、 いきましょう|ikimashou か|ka 。', 'Bueno, ¿nos vamos?') },
          { me: { answer: L('はい|hai 、 いきましょう|ikimashou ！', '¡Sí, vamos!'), wrong: ['u10-moushiwake', 'u9-taoru'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: 'Tres niveles de disculpa',
      body: 'ごめんなさい (perdona) con gente cercana, すみません (perdone) para casi todo y もうしわけありません (lo siento muchísimo) cuando el error es serio o hablas con un cliente o un superior.',
    },
    {
      title: 'て + すみません (perdón por…)',
      body: 'Para decir por qué te disculpas, pon el verbo en forma て delante: おくれて すみません (perdón por llegar tarde).',
      examples: [{ jp: 'おそくなって すみません。', ro: 'osoku natte sumimasen.', es: 'Perdón por la tardanza.' }],
    },
    {
      title: 'Responder a una disculpa',
      body: 'Quita importancia con だいじょうぶですよ (no pasa nada) o きにしないでください (no te preocupes). よ al final suena tranquilizador.',
    },
    {
      title: 'しつれいします (con permiso)',
      body: 'Literalmente «cometo una descortesía». Se dice al entrar o salir de un despacho, al pasar entre gente y al colgar el teléfono.',
    },
  ],
};
