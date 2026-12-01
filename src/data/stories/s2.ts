import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** La clase nueva */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, sensei: { name: 'Prof. Yamamoto', avatar: '👨‍🏫', voice: 'm' }, kenta: { name: 'Kenta', avatar: '🧑', voice: 'm' } },
  steps: [
    n('きょう|kyou|hoy は|wa|(tema) にほんご|nihongo|japonés の|no|de クラス|kurasu|clase です|desu|hay 。', 'Hoy hay clase de japonés.'),
    s('sensei', 'みなさん|minasan|todos 、 おはよう|ohayou|buenos_días ございます|gozaimasu|(cortesía) 。 わたし|watashi|yo は|wa|(tema) やまもと|yamamoto|Yamamoto です|desu|soy 。', 'Buenos días a todos. Soy Yamamoto.'),
    s('sensei', 'にほんご|nihongo|japonés の|no|de せんせい|sensei|profesor です|desu|soy 。', 'Soy el profesor de japonés.'),
    q('¿Quién es Yamamoto?', 'El profesor de japonés', 'Un estudiante nuevo', 'El padre de Kenta'),
    n('クラス|kurasu|clase に|ni|en は|wa|(tema) がくせい|gakusei|estudiantes が|ga|(sujeto) ごにん|gonin|cinco_personas います|imasu|hay 。', 'En la clase hay cinco estudiantes.'),
    q('¿Cuántos estudiantes hay en la clase?', 'Cinco', 'Tres', 'Diez'),
    s('sensei', 'じゃあ|jaa|bueno 、 じこしょうかい|jikoshoukai|presentación を|o|(objeto) しましょう|shimashou|hagamos 。', 'Bueno, vamos a presentarnos.'),
    s('kenta', 'はじめまして|hajimemashite|encantado 。 けんた|kenta|Kenta です|desu|soy 。 がくせい|gakusei|estudiante です|desu|soy 。', 'Encantado. Soy Kenta. Soy estudiante.'),
    c(
      'Te toca presentarte',
      [
        L('はじめまして|hajimemashite|encantado/a 。 アレックス|arekkusu|Alex です|desu|soy 。 よろしく|yoroshiku|mucho_gusto おねがいします|onegaishimasu|(por_favor) 。', 'Encantado/a. Soy Alex. Mucho gusto.'),
        'sensei',
        L('よろしく|yoroshiku|mucho_gusto おねがいします|onegaishimasu|(por_favor) 。', 'Mucho gusto.'),
      ],
      [
        L('アレックス|arekkusu|Alex です|desu|soy 。 かいしゃいん|kaishain|empleado/a です|desu|soy 。', 'Soy Alex. Trabajo en una empresa.'),
        'sensei',
        L('へえ|hee|anda 、 かいしゃいん|kaishain|empleado/a です|desu|eres か|ka|(pregunta) 。 よろしく|yoroshiku|mucho_gusto 。', 'Anda, ¿trabajas en una empresa? Mucho gusto.'),
      ],
    ),
    s('kenta', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 えんぴつ|enpitsu|lápiz 、 あります|arimasu|tienes か|ka|(pregunta) 。', 'Alex, ¿tienes un lápiz?'),
    s('alex', 'はい|hai|sí 、 どうぞ|douzo|toma 。', 'Sí, toma.'),
    s('kenta', 'ありがとう|arigatou|gracias ！', '¡Gracias!'),
    q('¿Qué le pide Kenta a Alex?', 'Un lápiz', 'Su nombre', 'Agua'),
    s('sensei', 'じゃあ|jaa|bueno 、 はじめましょう|hajimemashou|empecemos ！', 'Bueno, ¡empecemos!'),
  ],
};

export default story;
