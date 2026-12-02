import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u15: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u15-line', 'ライン|rain やってる|yatteru ？', '¿Tienes LINE?', 'やってる (de やる, hacer) se usa con redes y apps: «¿lo usas?».'),
    P('u15-insta', 'インスタ|insuta やってる|yatteru ？', '¿Tienes Instagram?'),
    P('u15-koukan', 'ライン|rain 、 こうかん|koukan しない|shinai ？', '¿Nos pasamos el LINE?', 'こうかん es intercambiar. 〜しない？ es la forma informal de proponer algo.'),
    P('u15-qr', 'キューアール|kyuuaaru コード|koodo 、 だす|dasu ね|ne', 'Te saco el código QR', 'En LINE los contactos se pasan casi siempre escaneando el QR del otro.'),
    P('u15-henji', 'へんじ|henji 、 おそく|osoku なって|natte ごめん|gomen', 'Perdona por tardar en contestar'),
    P('u15-tsuita', 'いま|ima ついた|tsuita', 'Acabo de llegar', 'ついた es el pasado de つく (llegar).'),
    P('u15-okureru', 'ごめん|gomen 、 ちょっと|chotto おくれる|okureru', 'Perdona, llego un poco tarde'),
    P('u15-sutanpu', 'その|sono スタンプ|sutanpu 、 かわいい|kawaii', '¡Qué mono ese sticker!', 'En LINE los stickers se llaman スタンプ (sellos).'),
    P('u15-appu', 'しゃしん|shashin 、 アップ|appu して|shite も|mo いい|ii ？', '¿Puedo subir la foto?', 'En Japón se pregunta siempre antes de publicar una foto en la que sale otra persona.'),
    P('u15-tagu', 'タグ|tagu つけて|tsukete', 'Etiquétame'),
    P('u15-follow', 'フォロー|foroo して|shite ね|ne', '¡Sígueme!'),
    P('u15-iine', 'いいね|iine 、 ありがとう|arigatou', 'Gracias por el «me gusta»'),
    P('u15-doko', 'どこ|doko で|de あう|au ？', '¿Dónde quedamos?'),
    P('u15-hachiko', 'ハチこう|hachikou の|no まえ|mae は|wa どう|dou ？', '¿Qué tal delante de Hachiko?', 'La estatua del perro Hachiko, en Shibuya, es el punto de encuentro más famoso de Tokio.'),
    P('u15-tsuitara', 'ついたら|tsuitara れんらく|renraku して|shite', 'Avísame cuando llegues'),
    P('u15-wakatta', 'わかった|wakatta 、 じゃあ|jaa あとで|atode', 'Vale, luego nos vemos'),
  ],
  respond: {
    'u15-l1': [
      { context: 'Has conocido a alguien en una fiesta y quieres seguir en contacto.', npc: L('また|mata あおう|aou ね|ne ！', '¡A ver si nos vemos otra vez!'), answer: 'u15-koukan', wrong: ['u12-ganbatte', 'u12-ukeru'] },
      { context: 'Te pide el contacto y le vas a enseñar tu código.', npc: 'u15-koukan', answer: 'u15-qr', wrong: ['u15-insta', 'u12-majide'] },
    ],
    'u15-l2': [
      { context: 'Contestas a tu amiga tres días tarde.', npc: L('おーい|ooi 、 みてる|miteru ？', '¡Eh! ¿Lo estás viendo?'), answer: 'u15-henji', wrong: ['u15-tsuita', 'u15-sutanpu'] },
      { context: 'Habéis quedado a las seis, son las seis y cinco y aún vas en el tren.', npc: L('いま|ima どこ|doko ？', '¿Dónde estás?'), answer: 'u15-okureru', wrong: ['u15-tsuita', 'u15-sutanpu'] },
    ],
    'u15-l3': [
      { context: 'Te has hecho una foto con un amigo y la quieres publicar.', npc: L('いい|ii しゃしん|shashin だ|da ね|ne 。', '¡Qué buena foto!'), answer: 'u15-appu', wrong: ['u15-follow', 'u15-henji'] },
      { context: 'Tu amiga ha dado «me gusta» a tu última foto.', npc: L('あの|ano しゃしん|shashin 、 よかった|yokatta よ|yo 。', 'Esa foto estaba genial.'), answer: 'u15-iine', wrong: ['u15-tagu', 'u15-okureru'] },
    ],
    'u15-l4': [
      { context: 'Vais a quedar en Shibuya.', npc: 'u15-doko', answer: 'u15-hachiko', wrong: ['u15-wakatta', 'u15-tsuitara'] },
      { context: 'Tu amigo te dice dónde. Te parece bien.', npc: L('じゃあ|jaa 、 ハチこう|hachikou の|no まえ|mae で|de ！', 'Pues delante de Hachiko.'), answer: 'u15-wakatta', wrong: ['u15-doko', 'u15-hachiko'] },
    ],
  },
  turns: {
    'u15-c': [
        { npc: L('しゅうまつ|shuumatsu 、 しぶや|shibuya に|ni いかない|ikanai ？', '¿Vamos a Shibuya el finde?') },
        { me: { answer: 'u12-iiyo', wrong: ['u15-insta', 'u15-sutanpu'] } },
        { npc: 'u15-doko' },
        { me: { answer: 'u15-hachiko', wrong: ['u15-follow', 'u15-iine'] } },
        { npc: L('おっけー|okkee ！ じゅういちじ|juuichiji ね|ne 。', '¡Vale! A las once, entonces.') },
        { me: { answer: 'u15-tsuitara', wrong: ['u15-insta', 'u15-appu'], hint: 'Pídele que te avise al llegar.' } },
        { npc: L('ごめん|gomen 、 でんしゃ|densha が|ga おくれてる|okureteru 。', 'Perdona, el tren va con retraso.') },
        { me: { answer: L('だいじょうぶ|daijoubu だ|da よ|yo 。', 'No pasa nada.'), wrong: ['u15-sutanpu', 'u15-hachiko'], phrase: 'u10-daijoubuyo' } },
    ],
  },
};

export default text;
