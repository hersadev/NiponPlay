import type { Unit } from '../../types';
import { L, P } from '../line';

export const u13: Unit = {
  id: 'u13',
  title: 'Verbos: forma simple',
  titleJp: 'ふつうけい',
  description: 'La forma de diccionario, la negativa en ない y el pasado en た: el japonés de los amigos, el manga y las series.',
  color: '#a0522d',
  n5: ['Forma de diccionario', 'Negativa: 〜ない', 'Pasado: 〜た', 'Pasado negativo: 〜なかった', 'Adjetivos い en pasado: 〜かった'],
  phrases: [
    P('u13-iku', 'あした|ashita だいがく|daigaku に|ni いく|iku', 'Mañana voy a la uni', 'いく es いきます sin cortesía: la forma que viene en el diccionario.'),
    P('u13-taberu', 'ラーメン|raamen を|o たべる|taberu', 'Voy a comer ramen', 'Verbo en る: たべます → たべる.'),
    P('u13-miru', 'よる|yoru は|wa アニメ|anime を|o みる|miru', 'Por la noche veo anime'),
    P('u13-suru', 'どようび|doyoubi は|wa バイト|baito を|o する|suru', 'Los sábados trabajo a tiempo parcial', 'バイト (de アルバイト, del alemán Arbeit) es un trabajo a tiempo parcial. する es irregular: します → する.'),
    P('u13-tabenai', 'なっとう|nattou は|wa たべない|tabenai', 'El natto no lo como', 'Verbos en る: se quita る y se pone ない.'),
    P('u13-ikanai', 'きょう|kyou は|wa いかない|ikanai', 'Hoy no voy', 'Verbos en う: la u final pasa a a y se añade ない. いく → いかない.'),
    P('u13-wakaranai', 'ぜんぜん|zenzen わからない|wakaranai', 'No entiendo nada', 'ぜんぜん + negativa: «nada en absoluto». Es la versión informal de わかりません.'),
    P('u13-issho', 'いっしょ|issho に|ni いかない|ikanai ？', '¿Te vienes conmigo?', 'Entre amigos, 〜ませんか se convierte en 〜ない？ con la entonación de pregunta.'),
    P('u13-tabeta', 'もう|mou たべた|tabeta', 'Ya he comido', 'Verbos en る: se quita る y se pone た.'),
    P('u13-mita', 'きのう|kinou えいが|eiga を|o みた|mita', 'Ayer vi una peli'),
    P('u13-itta', 'しゅうまつ|shuumatsu 、 どこ|doko に|ni いった|itta ？', '¿Adónde fuiste el finde?', 'Ojo: el pasado de いく es irregular, いった.'),
    P('u13-tanoshikatta', 'すごく|sugoku たのしかった|tanoshikatta', 'Me lo pasé genial', 'Los adjetivos en い también tienen pasado: たのしい → たのしかった.'),
    P('u13-nenakatta', 'きのう|kinou は|wa ねなかった|nenakatta', 'Ayer no dormí', 'Pasado negativo: ない → なかった. ねる → ねない → ねなかった.'),
    P('u13-minakatta', 'その|sono アニメ|anime は|wa みなかった|minakatta', 'Ese anime no lo vi'),
    P('u13-owatta', 'レポート|repooto 、 おわった|owatta ？', '¿Has terminado el trabajo de clase?', 'En informal es normal quitar la partícula: レポート(は)おわった？'),
  ],
  lessons: [
    {
      id: 'u13-l1',
      title: 'La forma de diccionario',
      kind: 'learn',
      phrases: ['u13-iku', 'u13-taberu', 'u13-miru', 'u13-suru'],
      respond: [
        { context: 'Esta noche no tienes planes y te apetece ver una serie.', npc: L('こんばん|konban なに|nani する|suru ？', '¿Qué haces esta noche?'), answer: 'u13-miru', wrong: ['u13-iku', 'u13-suru'] },
        { context: 'Mañana tienes clase.', npc: L('あした|ashita 、 なに|nani する|suru ？', '¿Qué haces mañana?'), answer: 'u13-iku', wrong: ['u13-taberu', 'u12-hisashiburi'] },
      ],
    },
    {
      id: 'u13-l2',
      title: 'Negativa: 〜ない',
      kind: 'learn',
      phrases: ['u13-tabenai', 'u13-ikanai', 'u13-wakaranai', 'u13-issho'],
      respond: [
        { context: 'Te ofrecen natto y no te gusta nada.', npc: L('なっとう|nattou 、 たべる|taberu ？', '¿Quieres natto?'), answer: 'u13-tabenai', wrong: ['u13-taberu', 'u13-issho'] },
        { context: 'Un amigo te explica algo de física y te pierdes.', npc: L('わかった|wakatta ？', '¿Lo has entendido?'), answer: 'u13-wakaranai', wrong: ['u13-issho', 'u13-iku'] },
      ],
    },
    {
      id: 'u13-l3',
      title: 'Pasado: 〜た',
      kind: 'learn',
      phrases: ['u13-tabeta', 'u13-mita', 'u13-itta', 'u13-tanoshikatta'],
      respond: [
        { context: 'Te invitan a comer, pero acabas de hacerlo.', npc: L('ひるごはん|hirugohan 、 いっしょ|issho に|ni たべない|tabenai ？', '¿Comemos juntos?'), answer: 'u13-tabeta', wrong: ['u13-mita', 'u13-iku'] },
        { context: 'Te preguntan por la fiesta de ayer, que fue genial.', npc: L('きのう|kinou の|no パーティー|paatii 、 どう|dou だった|datta ？', '¿Qué tal la fiesta de ayer?'), answer: 'u13-tanoshikatta', wrong: ['u13-tabenai', 'u13-itta'] },
      ],
    },
    {
      id: 'u13-l4',
      title: 'Pasado negativo: 〜なかった',
      kind: 'learn',
      phrases: ['u13-nenakatta', 'u13-minakatta', 'u13-owatta'],
      respond: [
        { context: 'Llegas a clase con cara de sueño.', npc: L('だいじょうぶ|daijoubu ？ つかれてる|tsukareteru ね|ne 。', '¿Estás bien? Se te ve cansado/a.'), answer: 'u13-nenakatta', wrong: ['u13-tanoshikatta', 'u13-owatta'] },
        { context: 'No has visto el anime del que te habla tu amiga.', npc: L('あの|ano アニメ|anime 、 みた|mita ？', '¿Viste ese anime?'), answer: 'u13-minakatta', wrong: ['u13-tabeta', 'u13-owatta'] },
      ],
    },
    {
      id: 'u13-c',
      title: 'Lunes en la uni',
      kind: 'conversation',
      conversation: {
        scene: 'Lunes por la mañana en la universidad. Tu amigo Kenta te pregunta por el fin de semana.',
        partner: { name: 'Kenta', avatar: '🧑', voice: 'm' },
        turns: [
          { npc: 'u13-itta' },
          { me: { answer: L('きょうと|kyouto に|ni いった|itta よ|yo 。', 'Fui a Kioto.'), wrong: ['u13-ikanai', 'u13-tabeta'], hint: 'Cuéntale tu escapada.' } },
          { npc: L('いい|ii ね|ne ！ どう|dou だった|datta ？', '¡Qué bien! ¿Qué tal?') },
          { me: { answer: 'u13-tanoshikatta', wrong: ['u13-wakaranai', 'u13-nenakatta'] } },
          { npc: L('ぼく|boku は|wa ずっと|zutto バイト|baito だった|datta 。', 'Yo me pasé el finde trabajando.') },
          { me: { answer: 'u13-owatta', wrong: ['u13-iku', 'u13-miru'], hint: 'Pregúntale por el trabajo de clase.' } },
          { npc: L('ううん|uun 、 まだ|mada 。 としょかん|toshokan に|ni いかない|ikanai ？', 'No, todavía no. ¿Vamos a la biblioteca?') },
          { me: { answer: 'u12-iiyo', wrong: ['u13-tabenai', 'u13-minakatta'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: 'La forma simple: ます sin cortesía',
      body: 'Cada verbo tiene una forma educada (たべます) y otra simple (たべる). La simple es la del diccionario, la de los amigos y la que vas a oír en series y manga. Significa lo mismo; solo cambia el tono.',
      examples: [
        { jp: 'たべます → たべる', ro: 'tabemasu → taberu', es: 'comer' },
        { jp: 'いきます → いく', ro: 'ikimasu → iku', es: 'ir' },
        { jp: 'します → する', ro: 'shimasu → suru', es: 'hacer' },
      ],
    },
    {
      title: 'Tres grupos de verbos',
      body: 'Verbos en る (たべる, みる, ねる): la raíz no cambia. Verbos en う (いく, わかる, おわる): cambia la última sílaba. Irregulares: solo する (hacer) y くる (venir). Ojo: algunos verbos en う también acaban en る, como わかる.',
    },
    {
      title: 'Negativa: 〜ない',
      body: 'En verbos en る, se quita る y se pone ない. En verbos en う, la u final pasa a a: いく → いかない, わかる → わからない. Los irregulares: する → しない, くる → こない.',
      examples: [
        { jp: 'たべる → たべない', ro: 'taberu → tabenai', es: 'no comer' },
        { jp: 'わかる → わからない', ro: 'wakaru → wakaranai', es: 'no entender' },
      ],
    },
    {
      title: 'Pasado: 〜た',
      body: 'En verbos en る, se quita る y se pone た. En los verbos en う cambia según la última sílaba (おわる → おわった). Hay que aprenderse いく → いった, porque es irregular. する → した, くる → きた.',
      examples: [
        { jp: 'みる → みた', ro: 'miru → mita', es: 'vi' },
        { jp: 'いく → いった', ro: 'iku → itta', es: 'fui' },
      ],
    },
    {
      title: 'Pasado negativo: 〜なかった',
      body: 'Se parte de la negativa y ない pasa a ser なかった: みない → みなかった (no vi), いかない → いかなかった (no fui).',
    },
    {
      title: 'Adjetivos en い: también en pasado',
      body: 'La い final pasa a かった: たのしい → たのしかった (fue divertido), さむい → さむかった (hizo frío). La excepción es いい → よかった.',
      examples: [{ jp: 'すごく たのしかった', ro: 'sugoku tanoshikatta', es: 'Me lo pasé genial' }],
    },
  ],
};
