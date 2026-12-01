import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Una mañana en el parque */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, tanaka: { name: 'Sra. Tanaka', avatar: '👵', voice: 'f' }, pochi: { name: 'Pochi', avatar: '🐕', voice: 'm' } },
  steps: [
    n('あさ|asa|mañana です|desu|es 。 アレックス|arekkusu|Alex は|wa|(tema) こうえん|kouen|parque に|ni|en います|imasu|está 。', 'Es por la mañana. Alex está en el parque.'),
    n('いぬ|inu|perro と|to|con おばあさん|obaasan|señora_mayor が|ga|(sujeto) きます|kimasu|viene 。', 'Viene una señora mayor con un perro.'),
    s('tanaka', 'おはよう|ohayou|buenos_días ございます|gozaimasu|(cortesía) 。', 'Buenos días.'),
    c(
      'Devuelve el saludo',
      [L('おはよう|ohayou|buenos_días ございます|gozaimasu|(cortesía) 。', 'Buenos días.'), 'tanaka', L('いい|ii|buen てんき|tenki|tiempo です|desu|hace ね|ne|¿verdad? 。', 'Hace buen tiempo, ¿verdad?')],
      [L('こんにちは|konnichiwa|hola 。', 'Hola.'), 'tanaka', L('あら|ara|vaya 、 もう|mou|ya こんにちは|konnichiwa|hola です|desu|es か|ka|(pregunta) 。 ふふ|fufu|jeje 。', 'Vaya, ¿ya es hora de «konnichiwa»? Jeje.')],
    ),
    n('いぬ|inu|perro の|no|de なまえ|namae|nombre は|wa|(tema) ポチ|pochi|Pochi です|desu|es 。', 'El perro se llama Pochi.'),
    s('pochi', 'ワン|wan|¡guau! ！', '¡Guau!'),
    q('¿Cómo se llama el perro?', 'Pochi', 'Tanaka', 'Alex'),
    s('tanaka', 'おげんき|ogenki|bien です|desu|estás か|ka|(pregunta) 。', '¿Qué tal estás?'),
    s('alex', 'はい|hai|sí 、 げんき|genki|bien です|desu|estoy 。 ありがとう|arigatou|gracias ございます|gozaimasu|(cortesía) 。', 'Sí, estoy bien. Muchas gracias.'),
    n('ポチ|pochi|Pochi が|ga|(sujeto) アレックス|arekkusu|Alex の|no|de くつ|kutsu|zapato を|o|(objeto) なめます|namemasu|lame 。', 'Pochi le lame el zapato a Alex.'),
    s('tanaka', 'あ|a|ay 、 すみません|sumimasen|perdone ！', '¡Ay, perdone!'),
    q('¿Por qué se disculpa la señora Tanaka?', 'Porque su perro lame el zapato de Alex', 'Porque llega tarde', 'Porque no sabe cómo se llama Alex'),
    s('tanaka', 'じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'Bueno, ¡hasta luego!'),
    c(
      'Despídete',
      [L('じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'Hasta luego.'), 'tanaka', L('また|mata|hasta_luego ね|ne|¿eh? 。', '¡Hasta luego!')],
      [L('さようなら|sayounara|adiós 。', 'Adiós.'), 'tanaka', L('さようなら|sayounara|adiós 、 アレックス|arekkusu|Alex さん|san|(sr./sra.) 。', 'Adiós, Alex.')],
    ),
  ],
};

export default story;
