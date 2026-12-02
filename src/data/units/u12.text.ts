import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u12: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u12-genki', 'げんき|genki ？', '¿Qué tal? (entre amigos)', 'おげんきですか sin お, sin です y sin か: la pregunta se nota en la entonación, que sube al final.'),
    P('u12-genkidayo', 'うん|un 、 げんき|genki だ|da よ|yo', 'Sí, muy bien (entre amigos)', 'うん es el «sí» informal y だ, la forma simple de です.'),
    P('u12-hisashiburi', 'ひさしぶり|hisashiburi ！', '¡Cuánto tiempo!', 'Con alguien a quien debes respeto: おひさしぶりです.'),
    P('u12-sousoudayo', 'うん|un 、 そう|sou だ|da よ|yo', 'Sí, eso es (entre amigos)', 'La versión informal de はい、そうです.'),
    P('u12-uun', 'ううん|uun 、 ちがう|chigau よ|yo', 'No, qué va (entre amigos)', 'Ojo: ううん es «no» y うん es «sí». ちがう es la forma simple de ちがいます.'),
    P('u12-ii', 'いい|ii ？', '¿Puedo? / ¿Te parece bien? (entre amigos)', 'いいですか sin です ni か. Sirve para pedir permiso y para proponer algo.'),
    P('u12-iiyo', 'いい|ii よ|yo', '¡Claro, vale! (entre amigos)', 'いいですよ se queda en いいよ.'),
    P('u12-yabai', 'やばい|yabai ！', '¡Qué pasada! (o ¡qué mal!)', 'Jerga: vale para lo muy bueno y lo muy malo, y el tono lo aclara. Nunca con profesores, jefes ni clientes.'),
    P('u12-majide', 'マジで|majide ？', '¿Va en serio?', 'Jerga juvenil para ほんとうですか. Solo con amigos.'),
    P('u12-ukeru', 'うける|ukeru', '¡Me parto! / ¡Qué risa!', 'Jerga: algo te hace mucha gracia. En boca de un adulto en el trabajo suena raro.'),
    P('u12-ganbatte', 'がんばって|ganbatte ！', '¡Ánimo, tú puedes!', 'Con amigos basta がんばって; a alguien de más edad, がんばってください.'),
    P('u12-nanishiteru', 'いま|ima なに|nani してる|shiteru ？', '¿Qué haces ahora?', 'してる es している con la い que se come al hablar.'),
    P('u12-ashitahima', 'あした|ashita ひま|hima ？', '¿Estás libre mañana? (entre amigos)', 'Compárala con あした ひまですか: sin です ni か.'),
    P('u12-ryoukai', 'りょうかい|ryoukai ！', '¡Entendido!', 'Muy usado en mensajes. A un jefe o a un profesor, mejor わかりました.'),
    P('u12-matane', 'また|mata ね|ne', '¡Nos vemos!', 'Despedida informal. じゃあね también vale.'),
  ],
  respond: {
    'u12-l1': [
      { context: 'Te lo pregunta tu mejor amiga.', npc: 'u12-genki', answer: 'u12-genkidayo', wrong: ['u1-genki', 'u12-hisashiburi'] },
      { context: 'Te lo pregunta tu profesora de japonés.', npc: 'u1-ogenki', answer: 'u1-genki', wrong: ['u12-genkidayo', 'u12-genki'] },
    ],
    'u12-l2': [
      { context: 'Un amigo te pide el cargador del móvil.', npc: L('これ|kore 、 かりて|karite も|mo いい|ii ？', '¿Te cojo esto?'), answer: 'u12-iiyo', wrong: ['u12-ii', 'u12-genki'] },
      { context: 'Tu amiga cree que eres de Madrid, pero eres de Sevilla.', npc: L('マドリード|madoriido の|no ひと|hito ？', '¿Eres de Madrid?'), answer: 'u12-uun', wrong: ['u12-sousoudayo', 'u12-iiyo'] },
    ],
    'u12-l3': [
      { context: 'Un amigo te enseña un vídeo del concierto de ayer. Fue increíble.', npc: L('みて|mite ！ きのう|kinou の|no ライブ|raibu ！', '¡Mira! El concierto de ayer.'), answer: 'u12-yabai', wrong: ['u12-ganbatte', 'u12-hisashiburi'] },
      { context: 'Mañana tu amiga tiene un examen muy difícil.', npc: L('あした|ashita 、 しけん|shiken なんだ|nanda 。', 'Mañana tengo examen.'), answer: 'u12-ganbatte', wrong: ['u12-ukeru', 'u12-hisashiburi'] },
      { context: 'Te cuentan que a Kenta le ha tocado un viaje a Japón.', npc: L('けんた|kenta 、 にほん|nihon りょこう|ryokou が|ga あたった|atatta よ|yo 。', 'A Kenta le ha tocado un viaje a Japón.'), answer: 'u12-majide', wrong: ['u12-ganbatte', 'u12-iiyo'] },
    ],
    'u12-l4': [
      { context: 'Un amigo te escribe para quedar.', npc: L('しちじ|shichiji に|ni えき|eki で|de ね|ne 。', 'A las siete en la estación, ¿vale?'), answer: 'u12-ryoukai', wrong: ['u12-nanishiteru', 'u12-genki'] },
      { context: 'Tu amiga se despide hasta otro día.', npc: L('じゃあ|jaa 、 また|mata ね|ne ！', '¡Bueno, nos vemos!'), answer: 'u12-matane', wrong: ['u12-ashitahima', 'u12-genki'] },
    ],
  },
  turns: {
    'u12-c': [
        { npc: L('ひさしぶり|hisashiburi ！ げんき|genki ？', '¡Cuánto tiempo! ¿Qué tal?') },
        { me: { answer: 'u12-genkidayo', wrong: ['u1-genki', 'u12-ryoukai'], hint: 'Es tu amiga: habla en informal.' } },
        { npc: 'u12-nanishiteru' },
        { me: { answer: L('いえ|ie で|de アニメ|anime を|o みてる|miteru 。', 'Estoy en casa viendo anime.'), wrong: ['u12-hisashiburi', 'u12-matane'], phrase: 'u12-nanishiteru' } },
        { npc: L('あした|ashita ひま|hima ？ カラオケ|karaoke いかない|ikanai ？', '¿Estás libre mañana? ¿Vamos al karaoke?') },
        { me: { answer: 'u12-iiyo', wrong: ['u12-uun', 'u12-genki'], hint: 'Te apetece ir.' } },
        { npc: L('じゃあ|jaa 、 ろくじ|rokuji に|ni えき|eki で|de ！', 'Pues a las seis en la estación.') },
        { me: { answer: 'u12-ryoukai', wrong: ['u12-majide', 'u12-hisashiburi'] } },
        { npc: L('やった|yatta ！ たのしみ|tanoshimi ！', '¡Bien! ¡Qué ganas!') },
        { me: { answer: 'u12-matane', wrong: ['u12-genki', 'u12-ii'] } },
    ],
  },
};

export default text;
