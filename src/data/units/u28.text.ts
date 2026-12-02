import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u28: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const NIHONGO = L('どうして|doushite にほんご|nihongo を|o べんきょう|benkyou して|shite います|imasu か|ka 。', '¿Por qué estudias japonés?');

const text: LineText = {
  phrases: [
    P('u28-doushite', 'どうして|doushite です|desu か|ka', '¿Por qué?', 'Entre amigos, どうして？ a secas, o なんで？.'),
    P('u28-sukidakara', 'にほん|nihon の|no アニメ|anime が|ga すき|suki だ|da から|kara です|desu', 'Porque me gusta el anime japonés', 'Motivo + から です: «es porque…». Con sustantivos y adjetivos en な se pone だ delante de から: すきだから.'),
    P('u28-onaka', 'おなか|onaka が|ga すいた|suita から|kara', 'Porque tengo hambre', 'Para responder a どうして basta con el motivo + から. おなかが すいた es, literalmente, «se me ha vaciado la tripa».'),
    P('u28-tsukareta', 'つかれた|tsukareta から|kara 、 かえります|kaerimasu', 'Me he cansado, así que me voy a casa', 'Motivo + から y, después, lo que haces: en japonés el porqué va primero. Delante de から vale la forma simple (つかれた) o la educada (つかれました).'),
    P('u28-takaikara', 'たかい|takai から|kara 、 かいません|kaimasen', 'Es caro, así que no lo compro'),
    P('u28-ameda', 'あめ|ame だ|da から|kara 、 タクシー|takushii で|de いきます|ikimasu', 'Como llueve, voy en taxi', 'Con un sustantivo, だ + から: あめだから (porque llueve).'),
    P('u28-shiken', 'あした|ashita しけん|shiken が|ga ある|aru から|kara 、 きょう|kyou は|wa いかない|ikanai', 'Mañana tengo examen, así que hoy no voy', 'Entre amigos todo va en forma simple: ある, いかない.'),
    P('u28-kodomo', 'こども|kodomo の|no とき|toki 、 おおさか|oosaka に|ni すんで|sunde いました|imashita', 'En mi infancia vivía en Osaka', 'Sustantivo + の とき: «cuando era…, en la época de…». すんで いました = vivía.'),
    P('u28-himanatoki', 'ひま|hima な|na とき|toki 、 なに|nani を|o します|shimasu か|ka', '¿Qué haces cuando tienes tiempo libre?', 'Adjetivo en な + な とき. Un adjetivo en い va tal cual: さむい とき.'),
    P('u28-ikutoki', 'にほん|nihon に|ni いく|iku とき|toki 、 パスポート|pasupooto が|ga いります|irimasu', 'Para ir a Japón hace falta pasaporte', 'Verbo en forma de diccionario + とき: «cuando…». Literalmente, «cuando vas a Japón, se necesita el pasaporte».'),
    P('u28-samuitoki', 'さむい|samui とき|toki は|wa おでん|oden を|o たべます|tabemasu', 'Cuando hace frío, como oden', 'おでん es un guiso de invierno que venden hasta en los konbini.'),
    P('u28-nerumaeni', 'ねる|neru まえに|maeni 、 シャワー|shawaa を|o あびます|abimasu', 'Antes de dormir me ducho', 'Verbo en forma de diccionario + まえに: «antes de…». Aunque hables del pasado, ese verbo no cambia.'),
    P('u28-shokujinomae', 'しょくじ|shokuji の|no まえに|maeni 、 て|te を|o あらいます|araimasu', 'Antes de comer me lavo las manos', 'Con un sustantivo: の まえに. しょくじ es «comida» y て, «mano».'),
    P('u28-shigotonoato', 'しごと|shigoto の|no あとで|atode 、 ジム|jimu に|ni いきます|ikimasu', 'Después del trabajo voy al gimnasio', 'Sustantivo + の あとで: «después de…».'),
    P('u28-tabetaato', 'たべた|tabeta あとで|atode 、 さんぽ|sanpo します|shimasu', 'Después de comer doy un paseo', 'Verbo en た + あとで. Ojo: aunque hables del futuro, ese verbo va en た.'),
  ],
  respond: {
    'u28-l1': [
      { context: 'Una compañera de clase se sorprende de que estudies japonés.', npc: NIHONGO, answer: 'u28-sukidakara', wrong: ['u27-yori', 'u27-himajanai'] },
      { context: 'Son las once de la mañana y ya estás mirando la carta del restaurante.', npc: L('もう|mou たべる|taberu の|no ？ どうして|doushite ？', '¿Ya vas a comer? ¿Por qué?'), answer: 'u28-onaka', wrong: ['u28-doushite', 'u27-samukunai'] },
      { context: 'Un amigo te dice que no irá a la fiesta y quieres saber el motivo.', npc: L('きょう|kyou は|wa いかない|ikanai 。', 'Hoy no voy.'), answer: 'u28-doushite', wrong: ['u28-sukidakara', 'u27-oishikatta'] },
    ],
    'u28-l2': [
      { context: 'Son las diez de la noche en el karaoke y no puedes más.', npc: L('もう|mou かえります|kaerimasu か|ka 。', '¿Ya te vas?'), answer: 'u28-tsukareta', wrong: ['u28-doushite', 'u27-ichiban'] },
      { context: 'En una tienda, el dependiente te enseña un reloj carísimo.', npc: L('これ|kore は|wa どう|dou です|desu か|ka 。', '¿Qué le parece este?'), answer: 'u28-takaikara', wrong: ['u28-onaka', 'u27-kireideshita'] },
      { context: 'Está diluviando y un amigo te pregunta cómo irás a la estación.', npc: L('えき|eki まで|made どう|dou やって|yatte いきます|ikimasu か|ka 。', '¿Cómo vas a ir hasta la estación?'), answer: 'u28-ameda', wrong: ['u28-sukidakara', 'u27-samukatta'] },
    ],
    'u28-l3': [
      { context: 'Un amigo nota que hablas con acento de Kansai.', npc: L('おおさか|oosaka に|ni すんで|sunde いました|imashita か|ka 。', '¿Has vivido en Osaka?'), answer: 'u28-kodomo', wrong: ['u28-ameda', 'u28-takaikara'] },
      { context: 'Un amigo prepara su primer viaje a Japón.', npc: L('なに|nani が|ga いります|irimasu か|ka 。', '¿Qué hace falta llevar?'), answer: 'u28-ikutoki', wrong: ['u28-tsukareta', 'u28-onaka'] },
      { context: 'Es enero y un compañero quiere saber qué te gusta comer en invierno.', npc: L('ふゆ|fuyu は|wa なに|nani を|o たべます|tabemasu か|ka 。', '¿Qué comes en invierno?'), answer: 'u28-samuitoki', wrong: ['u28-kodomo', 'u28-takaikara'] },
    ],
    'u28-l4': [
      { context: 'Una amiga japonesa te pregunta por tu rutina de noche.', npc: L('よる|yoru は|wa なに|nani を|o します|shimasu か|ka 。', '¿Qué haces por la noche?'), answer: 'u28-nerumaeni', wrong: ['u28-ikutoki', 'u27-yori'] },
      { context: 'Un compañero de trabajo quiere quedar a las seis, pero a esa hora vas a entrenar.', npc: L('しごと|shigoto の|no あとで|atode 、 なに|nani を|o します|shimasu か|ka 。', '¿Qué haces después del trabajo?'), answer: 'u28-shigotonoato', wrong: ['u28-shokujinomae', 'u28-kodomo'] },
      { context: 'Tu familia de acogida ve que sales de casa justo después de cenar.', npc: L('どこ|doko に|ni いきます|ikimasu か|ka 。', '¿Adónde vas?'), answer: 'u28-tabetaato', wrong: ['u28-nerumaeni', 'u28-himanatoki'] },
    ],
  },
  turns: {
    'u28-c': [
        { npc: NIHONGO },
        { me: { answer: 'u28-sukidakara', wrong: ['u28-takaikara', 'u28-nerumaeni'] } },
        { npc: L('いつ|itsu から|kara アニメ|anime が|ga すき|suki です|desu か|ka 。', '¿Desde cuándo te gusta el anime?') },
        { me: { answer: L('こども|kodomo の|no とき|toki から|kara です|desu', 'Desde la infancia'), wrong: ['u28-samuitoki', 'u28-shigotonoato'], hint: 'Te gusta desde hace muchos años.', phrase: 'u28-kodomo' } },
        { npc: 'u28-himanatoki' },
        { me: { answer: L('ひま|hima な|na とき|toki は|wa アニメ|anime を|o みます|mimasu', 'Cuando tengo tiempo, veo anime'), wrong: ['u28-doushite', 'u28-ikutoki'], phrase: 'u28-himanatoki' } },
        { npc: L('わたし|watashi も|mo ！ じゃあ|jaa 、 じゅぎょう|jugyou の|no あとで|atode 、 いっしょ|issho に|ni みません|mimasen か|ka 。', '¡Yo también! Pues después de clase, ¿lo vemos juntos?') },
        { me: { answer: 'u6-zehi', wrong: ['u27-yori', 'u28-kodomo'] } },
    ],
  },
};

export default text;
