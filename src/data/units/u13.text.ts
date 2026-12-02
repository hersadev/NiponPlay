import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u13: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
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
  respond: {
    'u13-l1': [
      { context: 'Esta noche no tienes planes y te apetece ver una serie.', npc: L('こんばん|konban なに|nani する|suru ？', '¿Qué haces esta noche?'), answer: 'u13-miru', wrong: ['u13-iku', 'u13-suru'] },
      { context: 'Mañana tienes clase.', npc: L('あした|ashita 、 なに|nani する|suru ？', '¿Qué haces mañana?'), answer: 'u13-iku', wrong: ['u13-taberu', 'u12-hisashiburi'] },
    ],
    'u13-l2': [
      { context: 'Te ofrecen natto y no te gusta nada.', npc: L('なっとう|nattou 、 たべる|taberu ？', '¿Quieres natto?'), answer: 'u13-tabenai', wrong: ['u13-taberu', 'u13-issho'] },
      { context: 'Un amigo te explica algo de física y te pierdes.', npc: L('わかった|wakatta ？', '¿Lo has entendido?'), answer: 'u13-wakaranai', wrong: ['u13-issho', 'u13-iku'] },
    ],
    'u13-l3': [
      { context: 'Te invitan a comer, pero acabas de hacerlo.', npc: L('ひるごはん|hirugohan 、 いっしょ|issho に|ni たべない|tabenai ？', '¿Comemos juntos?'), answer: 'u13-tabeta', wrong: ['u13-mita', 'u13-iku'] },
      { context: 'Te preguntan por la fiesta de ayer, que fue genial.', npc: L('きのう|kinou の|no パーティー|paatii 、 どう|dou だった|datta ？', '¿Qué tal la fiesta de ayer?'), answer: 'u13-tanoshikatta', wrong: ['u13-tabenai', 'u13-itta'] },
    ],
    'u13-l4': [
      { context: 'Llegas a clase con cara de sueño.', npc: L('だいじょうぶ|daijoubu ？ つかれてる|tsukareteru ね|ne 。', '¿Estás bien? Se te ve cansado/a.'), answer: 'u13-nenakatta', wrong: ['u13-tanoshikatta', 'u13-owatta'] },
      { context: 'No has visto el anime del que te habla tu amiga.', npc: L('あの|ano アニメ|anime 、 みた|mita ？', '¿Viste ese anime?'), answer: 'u13-minakatta', wrong: ['u13-tabeta', 'u13-owatta'] },
    ],
  },
  turns: {
    'u13-c': [
        { npc: 'u13-itta' },
        { me: { answer: L('きょうと|kyouto に|ni いった|itta よ|yo 。', 'Fui a Kioto.'), wrong: ['u13-ikanai', 'u13-tabeta'], hint: 'Cuéntale tu escapada.', phrase: 'u13-itta' } },
        { npc: L('いい|ii ね|ne ！ どう|dou だった|datta ？', '¡Qué bien! ¿Qué tal?') },
        { me: { answer: 'u13-tanoshikatta', wrong: ['u13-wakaranai', 'u13-nenakatta'] } },
        { npc: L('ぼく|boku は|wa ずっと|zutto バイト|baito だった|datta 。', 'Yo me pasé el finde trabajando.') },
        { me: { answer: 'u13-owatta', wrong: ['u13-iku', 'u13-miru'], hint: 'Pregúntale por el trabajo de clase.' } },
        { npc: L('ううん|uun 、 まだ|mada 。 としょかん|toshokan に|ni いかない|ikanai ？', 'No, todavía no. ¿Vamos a la biblioteca?') },
        { me: { answer: 'u12-iiyo', wrong: ['u13-tabenai', 'u13-minakatta'] } },
    ],
  },
};

export default text;
