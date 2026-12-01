import type { Unit } from '../../types';
import { L, P } from '../line';

const RECEPCION = L('はい|hai 、 フロント|furonto です|desu 。', 'Recepción, dígame.');
const GOYOU = L('なにか|nanika ごよう|goyou です|desu か|ka 。', '¿Necesita algo?');

export const u9: Unit = {
  id: 'u9',
  title: 'En el hotel',
  titleJp: 'ホテルで',
  description: 'Haz el check-in, pregunta horarios, pide lo que necesites y avisa si algo falla.',
  color: '#1098ad',
  n5: ['〜を おねがいします', 'から (desde) y まで (hasta)', 'Pasado educado: 〜ました', 'に (dónde está algo)'],
  phrases: [
    P('u9-checkin', 'チェックイン|chekkuin を|o おねがいします|onegaishimasu', 'Quería hacer el check-in', '〜を おねがいします sirve para pedir casi cualquier cosa con educación.'),
    P('u9-yoyaku', 'アレックス|arekkusu の|no なまえ|namae で|de よやく|yoyaku して|shite います|imasu', 'Tengo una reserva a nombre de Alex'),
    P('u9-pasupooto', 'パスポート|pasupooto を|o おねがいします|onegaishimasu', 'Su pasaporte, por favor'),
    P('u9-choushoku', 'ちょうしょく|choushoku は|wa なんじ|nanji から|kara です|desu か|ka', '¿A qué hora empieza el desayuno?'),
    P('u9-shichiji', 'しちじ|shichiji から|kara です|desu', 'Desde las siete'),
    P('u9-checkout', 'チェックアウト|chekkuauto は|wa なんじ|nanji です|desu か|ka', '¿A qué hora es el check-out?'),
    P('u9-juuichiji', 'じゅういちじ|juuichiji です|desu', 'Es a las once'),
    P('u9-wifi', 'ワイファイ|waifai の|no パスワード|pasuwaado は|wa なん|nan です|desu か|ka', '¿Cuál es la contraseña del wifi?'),
    P('u9-nimotsu', 'にもつ|nimotsu を|o あずかって|azukatte もらえます|moraemasu か|ka', '¿Me pueden guardar el equipaje?', 'Casi todos los hoteles guardan maletas gratis antes del check-in y después del check-out.'),
    P('u9-taoru', 'タオル|taoru を|o もう|mou いちまい|ichimai おねがいします|onegaishimasu', 'Otra toalla, por favor', 'いちまい = una (para cosas planas: toallas, billetes, papel).'),
    P('u9-eakon', 'エアコン|eakon が|ga つきません|tsukimasen', 'El aire acondicionado no se enciende'),
    P('u9-kagi', 'へや|heya に|ni かぎ|kagi を|o わすれました|wasuremashita', 'Me he dejado la llave en la habitación'),
    P('u9-sugu', 'すぐ|sugu いきます|ikimasu', 'Enseguida voy'),
  ],
  lessons: [
    {
      id: 'u9-l1',
      title: 'Llegar al hotel',
      kind: 'learn',
      phrases: ['u9-checkin', 'u9-yoyaku', 'u9-pasupooto'],
      respond: [
        { context: 'Llegas a la recepción del hotel.', npc: 'u4-irasshaimase', answer: 'u9-checkin', wrong: ['u9-pasupooto', 'u8-figyua'] },
        { npc: L('おなまえ|onamae を|o おねがいします|onegaishimasu 。', 'Su nombre, por favor.'), answer: 'u9-yoyaku', wrong: ['u9-checkin', 'u6-ongaku'] },
        { npc: 'u9-pasupooto', answer: 'u4-haidouzo', wrong: ['u9-checkin', 'u8-urikire'] },
      ],
    },
    {
      id: 'u9-l2',
      title: 'Horarios',
      kind: 'learn',
      phrases: ['u9-choushoku', 'u9-shichiji', 'u9-checkout', 'u9-juuichiji'],
      respond: [
        { context: 'El desayuno se sirve de 7:00 a 10:00.', npc: 'u9-choushoku', answer: 'u9-shichiji', wrong: ['u9-juuichiji', 'u7-kujihan'] },
        { context: 'Hay que dejar la habitación a las 11:00.', npc: 'u9-checkout', answer: 'u9-juuichiji', wrong: ['u9-shichiji', 'u7-sanji'] },
      ],
    },
    {
      id: 'u9-l3',
      title: 'Pedir cosas',
      kind: 'learn',
      phrases: ['u9-wifi', 'u9-nimotsu', 'u9-taoru'],
      respond: [
        { context: 'Quieres conectarte a internet.', npc: GOYOU, answer: 'u9-wifi', wrong: ['u9-taoru', 'u9-checkin'] },
        { context: 'Ya has dejado la habitación, pero tu vuelo sale por la noche.', npc: GOYOU, answer: 'u9-nimotsu', wrong: ['u9-taoru', 'u9-wifi'] },
        { context: 'Solo hay una toalla y sois dos.', npc: GOYOU, answer: 'u9-taoru', wrong: ['u9-nimotsu', 'u9-choushoku'] },
      ],
    },
    {
      id: 'u9-l4',
      title: 'Algo no va bien',
      kind: 'learn',
      phrases: ['u9-eakon', 'u9-kagi', 'u9-sugu'],
      respond: [
        { context: 'Hace muchísimo calor en tu habitación.', npc: RECEPCION, answer: 'u9-eakon', wrong: ['u9-kagi', 'u9-taoru'] },
        { context: 'La puerta se ha cerrado y no puedes entrar.', npc: RECEPCION, answer: 'u9-kagi', wrong: ['u9-eakon', 'u9-wifi'] },
        { context: 'Trabajas en recepción y vas a ayudar.', npc: 'u9-eakon', answer: 'u9-sugu', wrong: ['u9-juuichiji', 'u8-urikire'] },
      ],
    },
    {
      id: 'u9-c',
      title: 'Llegada al ryokan',
      kind: 'conversation',
      conversation: {
        scene: 'Llegas a un ryokan, una posada tradicional. El recepcionista te recibe.',
        partner: { name: 'Sr. Sato', avatar: '🧑‍💼', voice: 'm' },
        turns: [
          { npc: 'u4-irasshaimase' },
          { me: { answer: 'u9-checkin', wrong: ['u9-checkout', 'u8-kosupure'] } },
          { npc: L('はい|hai 。 おなまえ|onamae を|o おねがいします|onegaishimasu 。', 'Muy bien. Su nombre, por favor.') },
          { me: { answer: 'u9-yoyaku', wrong: ['u9-sugu', 'u3-supeinjin'] } },
          { npc: L('アレックス|arekkusu さま|sama です|desu ね|ne 。 パスポート|pasupooto を|o おねがいします|onegaishimasu 。', 'Es usted Alex, ¿verdad? Su pasaporte, por favor.') },
          { me: { answer: 'u4-haidouzo', wrong: ['u9-taoru', 'u7-isogashii'] } },
          { npc: L('ありがとう|arigatou ございます|gozaimasu 。 なにか|nanika しつもん|shitsumon は|wa あります|arimasu か|ka 。', 'Gracias. ¿Tiene alguna pregunta?') },
          { me: { answer: 'u9-choushoku', wrong: ['u8-urikire', 'u1-oyasumi'], hint: 'Mañana quieres madrugar para desayunar.' } },
          { npc: L('しちじ|shichiji から|kara くじ|kuji まで|made です|desu 。', 'De siete a nueve.') },
          { me: { answer: 'u9-wifi', wrong: ['u9-kagi', 'u6-yoku'], hint: 'Ahora quieres conectarte a internet.' } },
          { npc: L('へや|heya の|no カード|kaado に|ni かいて|kaite あります|arimasu 。 ごゆっくり|goyukkuri どうぞ|douzo 。', 'Viene en la tarjeta de la habitación. Que disfrute de su estancia.') },
          { me: { answer: 'u1-arigatou', wrong: ['u4-itadakimasu', 'u5-yukkuri'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: '〜を おねがいします (…, por favor)',
      body: 'Cosa + を おねがいします = «… por favor». Es más formal que 〜を ください (deme…, por favor) y encaja muy bien en hoteles.',
      examples: [{ jp: 'チェックインを おねがいします。', ro: 'chekkuin o onegaishimasu.', es: 'El check-in, por favor.' }],
    },
    {
      title: 'さま (señor/a), el さん de los clientes',
      body: 'En hoteles y tiendas te llamarán アレックスさま (señor/a Alex). Es la versión muy respetuosa de さん (señor/a). Tú nunca la usas con tu propio nombre.',
    },
    {
      title: 'から (desde) y まで (hasta)',
      body: 'から = «desde» y まで = «hasta». Sirven para horarios: しちじから くじまで (de siete a nueve).',
    },
    {
      title: 'Pedir un favor: 〜て もらえますか (¿me podría…?)',
      body: 'Verbo en forma て + もらえますか = «¿me podría…?». Suena amable y es muy útil en recepción.',
      examples: [{ jp: 'にもつを あずかって もらえますか。', ro: 'nimotsu o azukatte moraemasu ka.', es: '¿Me pueden guardar el equipaje?' }],
    },
  ],
};
