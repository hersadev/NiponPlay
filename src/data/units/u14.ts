import type { Unit } from '../../types';
import { L, P } from '../line';

export const u14: Unit = {
  id: 'u14',
  title: 'Uni y バイト',
  titleJp: 'だいがくと バイト',
  description: 'La vida en la universidad y un trabajo a tiempo parcial: clases, exámenes, la entrevista y los compañeros.',
  color: '#495057',
  n5: ['ある (forma simple de あります)', 'に para la frecuencia: しゅうに 〜かい', 'Contadores 〜ねんせい y 〜かい', 'Pasado simple: つかれた', '〜て います (buscar, estudiar)'],
  phrases: [
    P('u14-nannensei', 'なんねんせい|nannensei ？', '¿En qué curso estás?', 'Entre estudiantes, sin です. En educado: なんねんせいですか.'),
    P('u14-ninensei', 'にねんせい|ninensei だ|da よ|yo', 'Estoy en segundo'),
    P('u14-senkou', 'せんこう|senkou は|wa なに|nani ？', '¿Qué estudias? (la carrera)', 'せんこう es la especialidad o carrera.'),
    P('u14-keizai', 'けいざい|keizai を|o べんきょう|benkyou してる|shiteru', 'Estudio Economía'),
    P('u14-jugyou', 'きょう|kyou 、 じゅぎょう|jugyou ある|aru ？', '¿Tienes clase hoy?', 'ある es la forma simple de あります.'),
    P('u14-yasumi', 'ううん|uun 、 やすみ|yasumi', 'No, tengo el día libre'),
    P('u14-shiken', 'らいしゅう|raishuu 、 しけん|shiken が|ga ある|aru', 'La semana que viene tengo examen'),
    P('u14-tsukareta', 'ああ|aa 、 つかれた|tsukareta', '¡Uf, qué cansancio!', 'つかれた va en pasado aunque hable de cómo estás ahora: «me he cansado».'),
    P('u14-baito', 'バイト|baito を|o さがして|sagashite います|imasu', 'Busco trabajo a tiempo parcial'),
    P('u14-shuu3', 'しゅう|shuu に|ni さんかい|sankai だいじょうぶ|daijoubu です|desu', 'Puedo tres días a la semana', 'しゅうに 〜かい: tantas veces por semana.'),
    P('u14-keiken', 'けいけん|keiken は|wa ありません|arimasen', 'No tengo experiencia'),
    P('u14-ganbarimasu', 'がんばります|ganbarimasu ！', '¡Me esforzaré!', 'Lo que se dice al final de una entrevista o al empezar algo nuevo.'),
    P('u14-otsukare', 'おつかれさま|otsukaresama です|desu', 'Buen trabajo (saludo entre compañeros)', 'Se dice al cruzarte con compañeros y al irte: hace de «hola» y de «adiós» en el trabajo.'),
    P('u14-osakini', 'おさき|osaki に|ni しつれい|shitsurei します|shimasu', 'Me voy antes, con permiso', 'Lo que se dice al salir del trabajo antes que los demás.'),
    P('u14-shift', 'あした|ashita の|no シフト|shifuto は|wa なんじ|nanji から|kara です|desu か|ka', '¿A qué hora empieza mi turno mañana?'),
  ],
  lessons: [
    {
      id: 'u14-l1',
      title: 'En el campus',
      kind: 'learn',
      phrases: ['u14-nannensei', 'u14-ninensei', 'u14-senkou', 'u14-keizai'],
      respond: [
        { context: 'Un compañero te pregunta el curso. Estás en segundo.', npc: 'u14-nannensei', answer: 'u14-ninensei', wrong: ['u14-senkou', 'u12-ii'] },
        { context: 'Estudias Economía.', npc: 'u14-senkou', answer: 'u14-keizai', wrong: ['u14-ninensei', 'u12-hisashiburi'] },
      ],
    },
    {
      id: 'u14-l2',
      title: 'Clases y exámenes',
      kind: 'learn',
      phrases: ['u14-jugyou', 'u14-yasumi', 'u14-shiken', 'u14-tsukareta'],
      respond: [
        { context: 'Hoy no tienes clase.', npc: 'u14-jugyou', answer: 'u14-yasumi', wrong: ['u14-shiken', 'u14-keizai'] },
        { context: 'Sales de un examen de cuatro horas.', npc: L('どう|dou だった|datta ？', '¿Qué tal ha ido?'), answer: 'u14-tsukareta', wrong: ['u14-jugyou', 'u14-nannensei'] },
      ],
    },
    {
      id: 'u14-l3',
      title: 'Buscar バイト',
      kind: 'learn',
      phrases: ['u14-baito', 'u14-shuu3', 'u14-keiken', 'u14-ganbarimasu'],
      respond: [
        { context: 'En la entrevista te preguntan si has trabajado antes. Nunca lo has hecho.', npc: L('バイト|baito の|no けいけん|keiken は|wa あります|arimasu か|ka 。', '¿Tienes experiencia trabajando?'), answer: 'u14-keiken', wrong: ['u14-baito', 'u14-ganbarimasu'] },
        { context: 'Te dicen que el puesto es tuyo.', npc: L('じゃあ|jaa 、 らいしゅう|raishuu から|kara おねがいします|onegaishimasu 。', 'Pues empiezas la semana que viene.'), answer: 'u14-ganbarimasu', wrong: ['u14-keiken', 'u14-tsukareta'] },
      ],
    },
    {
      id: 'u14-l4',
      title: 'Entre compañeros',
      kind: 'learn',
      phrases: ['u14-otsukare', 'u14-osakini', 'u14-shift'],
      respond: [
        { context: 'Llegas al trabajo y te cruzas con una compañera.', npc: 'u14-otsukare', answer: 'u14-otsukare', wrong: ['u14-osakini', 'u14-ganbarimasu'] },
        { context: 'Terminas tu turno antes que los demás.', npc: L('あ|a 、 もう|mou かえる|kaeru ？', 'Ah, ¿ya te vas?'), answer: 'u14-osakini', wrong: ['u14-shift', 'u14-ganbarimasu'] },
      ],
    },
    {
      id: 'u14-c',
      title: 'La entrevista',
      kind: 'conversation',
      conversation: {
        scene: 'Entrevista para trabajar en un café cerca de la universidad. Te recibe el encargado.',
        partner: { name: 'Sr. Ito', avatar: '👨‍💼', voice: 'm' },
        turns: [
          { npc: L('はじめまして|hajimemashite 。 てんちょう|tenchou の|no いとう|itou です|desu 。', 'Encantado. Soy Ito, el encargado.') },
          { me: { answer: 'u2-yoroshiku', wrong: ['u14-otsukare', 'u14-ninensei'] } },
          { npc: L('がくせい|gakusei さん|san です|desu か|ka 。', '¿Es usted estudiante?') },
          { me: { answer: 'u2-haisou', wrong: ['u14-ninensei', 'u12-uun'], hint: 'Es una entrevista: habla en educado.' } },
          { npc: L('しゅう|shuu に|ni なんにち|nannichi はたらけます|hatarakemasu か|ka 。', '¿Cuántos días a la semana puedes trabajar?') },
          { me: { answer: 'u14-shuu3', wrong: ['u14-keiken', 'u14-tsukareta'] } },
          { npc: L('けいけん|keiken は|wa あります|arimasu か|ka 。', '¿Tienes experiencia?') },
          { me: { answer: 'u14-keiken', wrong: ['u14-shuu3', 'u14-otsukare'] } },
          { npc: L('だいじょうぶ|daijoubu です|desu よ|yo 。 らいしゅう|raishuu から|kara よろしく|yoroshiku 。', 'No pasa nada. Empiezas la semana que viene.') },
          { me: { answer: 'u14-ganbarimasu', wrong: ['u14-osakini', 'u14-yasumi'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: 'El curso: 〜ねんせい',
      body: 'Número + ねんせい (año + estudiante): いちねんせい, にねんせい, さんねんせい… Para preguntar: なんねんせい？ Y せんこう es la carrera o especialidad.',
      examples: [{ jp: 'だいがくの にねんせいです', ro: 'daigaku no ninensei desu', es: 'Estoy en segundo de carrera' }],
    },
    {
      title: 'ある, la forma simple de あります',
      body: 'あります (hay, tengo) se vuelve ある entre amigos. Sirve para cosas y planes: じゅぎょう ある？ (¿tienes clase?), しけんが ある (tengo examen).',
    },
    {
      title: 'Frecuencia: しゅうに 〜かい',
      body: 'Periodo + に + número + かい (veces). しゅうに さんかい es «tres veces por semana»; いちにちに にかい, «dos veces al día».',
      examples: [{ jp: 'しゅうに さんかい', ro: 'shuu ni sankai', es: 'tres veces por semana' }],
    },
    {
      title: 'おつかれさまです',
      body: 'La frase estrella del trabajo en Japón: reconoce el esfuerzo del otro. Se dice al llegar, al cruzarte con alguien y al irte. Si te vas antes que nadie, おさきに しつれいします.',
    },
  ],
};
