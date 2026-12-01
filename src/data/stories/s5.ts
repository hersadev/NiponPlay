import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El niño perdido */
const story: StoryContent = {
  cast: {
    narrador: NARRADOR,
    alex: ALEX,
    taro: { name: 'Taro', avatar: '👦', voice: 'm' },
    policia: { name: 'Policía', avatar: '👮', voice: 'm' },
    mama: { name: 'Madre de Taro', avatar: '👩', voice: 'f' },
  },
  steps: [
    n('えき|eki|estación の|no|de ちかく|chikaku|cerca で|de|en おとこ|otoko|chico の|no|(de) こ|ko|niño が|ga|(sujeto) ないて|naite|llorando います|imasu|está 。', 'Cerca de la estación, un niño está llorando.'),
    c(
      'Acércate a él',
      [L('だいじょうぶ|daijoubu|bien です|desu|estás か|ka|(pregunta) 。', '¿Estás bien?'), 'taro', L('ママ|mama|mamá が|ga|(sujeto) いません|imasen|no_está … 。', 'Mi mamá no está…')],
      [L('どう|dou|qué しました|shimashita|pasó か|ka|(pregunta) 。', '¿Qué te pasa?'), 'taro', L('ママ|mama|mamá が|ga|(sujeto) いません|imasen|no_está … 。', 'Mi mamá no está…')],
    ),
    q('¿Qué le pasa al niño?', 'No encuentra a su madre', 'Tiene hambre', 'Le duele un pie'),
    s('alex', 'ママ|mama|mamá は|wa|(tema) どこ|doko|dónde です|desu|está か|ka|(pregunta) 。', '¿Dónde está tu mamá?'),
    s('taro', 'わかりません|wakarimasen|no_lo_sé 。 デパート|depaato|grandes_almacenes に|ni|a いきました|ikimashita|fuimos 。', 'No lo sé. Fuimos a los grandes almacenes.'),
    n('アレックス|arekkusu|Alex は|wa|(tema) おまわりさん|omawarisan|policía に|ni|a ききます|kikimasu|pregunta 。', 'Alex le pregunta a un policía.'),
    s('alex', 'すみません|sumimasen|disculpe 。 デパート|depaato|grandes_almacenes は|wa|(tema) どこ|doko|dónde です|desu|está か|ka|(pregunta) 。', 'Disculpe, ¿dónde están los grandes almacenes?'),
    s('policia', 'まっすぐ|massugu|recto いって|itte|vaya 、 ひだり|hidari|izquierda に|ni|a まがって|magatte|gire ください|kudasai|por_favor 。', 'Siga recto y gire a la izquierda.'),
    q('¿Cómo se llega a los grandes almacenes?', 'Recto y luego a la izquierda', 'Recto y luego a la derecha', 'Están detrás de la estación'),
    n('デパート|depaato|grandes_almacenes の|no|de まえ|mae|delante に|ni|en おんな|onna|mujer の|no|(de) ひと|hito|persona が|ga|(sujeto) います|imasu|hay 。', 'Delante de los grandes almacenes hay una mujer.'),
    s('mama', 'たろう|tarou|Taro ！', '¡Taro!'),
    s('taro', 'ママ|mama|mamá ！', '¡Mamá!'),
    s('mama', 'ほんとうに|hontouni|de_verdad ありがとう|arigatou|gracias ございました|gozaimashita|(cortesía) 。', 'Muchísimas gracias, de verdad.'),
    c(
      'Responde',
      [L('どういたしまして|douitashimashite|de_nada 。', 'De nada.'), 'taro', L('ありがとう|arigatou|gracias ！ バイバイ|baibai|adiós ！', '¡Gracias! ¡Adiós!')],
      [L('いいえ|iie|no 、 いいえ|iie|no 。 じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'No hay de qué. Hasta luego.'), 'taro', L('バイバイ|baibai|adiós ！', '¡Adiós!')],
    ),
    q('¿Dónde estaba la madre de Taro?', 'Delante de los grandes almacenes', 'En la estación', 'Con el policía'),
  ],
};

export default story;
