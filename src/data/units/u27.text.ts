import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u27: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const HOTERU = L('ホテル|hoteru は|wa たかかった|takakatta です|desu か|ka 。', '¿El hotel era caro?');

const text: LineText = {
  phrases: [
    P('u27-takakunai', 'この|kono ラーメン|raamen は|wa たかくない|takakunai です|desu', 'Este ramen no es caro', 'Adjetivos en い: la い final pasa a く y se añade ない. たかい → たかくない. Con です detrás suena educado.'),
    P('u27-samukunai', 'きょう|kyou は|wa さむくない|samukunai です|desu', 'Hoy no hace frío'),
    P('u27-yokunai', 'あまり|amari よくない|yokunai です|desu', 'No es muy bueno', 'いい es irregular: su negativa es よくない. あまり + negativa = «no mucho».'),
    P('u27-muzukashikunai', 'にほんご|nihongo は|wa むずかしくない|muzukashikunai です|desu よ|yo', 'El japonés no es difícil', 'Con よ al final lo dices para animar a alguien o para darle una información.'),
    P('u27-shizukajanai', 'この|kono へや|heya は|wa しずか|shizuka じゃない|janai です|desu', 'Esta habitación no es tranquila', 'Adjetivos en な: se añade じゃないです. じゃありません dice lo mismo y suena algo más formal.'),
    P('u27-sukijanai', 'さかな|sakana は|wa あまり|amari すき|suki じゃない|janai です|desu', 'No me gusta mucho el pescado', 'すき funciona como un adjetivo en な. Con あまり suena más suave que decir que no te gusta nada.'),
    P('u27-himajanai', 'きょう|kyou は|wa ひま|hima じゃない|janai です|desu', 'Hoy no estoy libre', 'ひま (libre, sin nada que hacer) es un adjetivo en な.'),
    P('u27-oishikatta', 'とても|totemo おいしかった|oishikatta です|desu', 'Estaba buenísimo', 'Pasado de un adjetivo en い: la い final pasa a かった. おいしい → おいしかった.'),
    P('u27-kireideshita', 'けしき|keshiki が|ga きれい|kirei でした|deshita', 'El paisaje era precioso', 'Adjetivos en な: です pasa a でした, igual que con los sustantivos. Ojo: きれい acaba en い, pero es un adjetivo en な.'),
    P('u27-takakunakatta', 'あまり|amari たかくなかった|takakunakatta です|desu', 'No era muy caro', 'Pasado negativo: くない pasa a くなかった. たかくない → たかくなかった.'),
    P('u27-samukatta', 'きのう|kinou は|wa さむかった|samukatta です|desu ね|ne', 'Ayer hizo frío, ¿eh?'),
    P('u27-yori', 'とうきょう|toukyou は|wa おおさか|oosaka より|yori おおきい|ookii です|desu', 'Tokio es más grande que Osaka', 'A は B より + adjetivo: «A es más … que B». El adjetivo no cambia: no hace falta ninguna palabra para «más».'),
    P('u27-dochira', 'コーヒー|koohii と|to こうちゃ|koucha と|to どちら|dochira が|ga すき|suki です|desu か|ka', '¿Qué te gusta más, el café o el té?', 'Para elegir entre dos: A と B と どちらが 〜. Entre amigos se dice どっち.'),
    P('u27-hougasuki', 'こうちゃ|koucha の|no ほう|hou が|ga すき|suki です|desu', 'Prefiero el té', 'Para responder: lo que eliges + の ほうが. ほう es «lado»: literalmente, «el lado del té me gusta».'),
    P('u27-ichiban', 'すし|sushi が|ga いちばん|ichiban すき|suki です|desu', 'Lo que más me gusta es el sushi', 'いちばん significa «número uno». Delante de un adjetivo, «el más»: いちばん おいしい (el más rico).'),
  ],
  respond: {
    'u27-l1': [
      { context: 'Un amigo no se decide a entrar en un puesto de ramen porque cree que será caro.', npc: L('たかい|takai です|desu か|ka 。', '¿Es caro?'), answer: 'u27-takakunai', wrong: ['u11-samui', 'u1-oyasumi'] },
      { context: 'Es primavera y tu amiga ha traído un abrigo enorme.', npc: L('きょう|kyou は|wa さむい|samui です|desu か|ka 。', '¿Hoy hace frío?'), answer: 'u27-samukunai', wrong: ['u11-yuki', 'u27-takakunai'] },
      { context: 'Una compañera de clase está desanimada.', npc: L('にほんご|nihongo は|wa むずかしい|muzukashii です|desu ね|ne 。', 'El japonés es difícil, ¿eh?'), answer: 'u27-muzukashikunai', wrong: ['u27-samukunai', 'u11-sugoi'] },
    ],
    'u27-l2': [
      { context: 'Un amigo te propone ir al cine hoy, pero tienes muchísimo trabajo.', npc: L('きょう|kyou 、 えいが|eiga を|o みません|mimasen か|ka 。', '¿Vemos una peli hoy?'), answer: 'u27-himajanai', wrong: ['u11-tenki', 'u27-takakunai'] },
      { context: 'En una cena te ofrecen sashimi, pero el pescado no te va mucho.', npc: L('さしみ|sashimi は|wa どう|dou です|desu か|ka 。', '¿Quieres un poco de sashimi?'), answer: 'u27-sukijanai', wrong: ['u27-himajanai', 'u11-kirei'] },
      { context: 'Tu habitación de hotel da a una calle con mucho tráfico.', npc: L('へや|heya は|wa どう|dou です|desu か|ka 。', '¿Qué tal la habitación?'), answer: 'u27-shizukajanai', wrong: ['u27-muzukashikunai', 'u27-sukijanai'] },
    ],
    'u27-l3': [
      { context: 'Acabas de cenar en un izakaya y el dueño se acerca a tu mesa.', npc: L('りょうり|ryouri は|wa どう|dou でした|deshita か|ka 。', '¿Qué tal la comida?'), answer: 'u27-oishikatta', wrong: ['u27-samukunai', 'u27-himajanai'] },
      { context: 'Vuelves de una excursión a un lago en un día de sol.', npc: L('みずうみ|mizuumi は|wa どう|dou でした|deshita か|ka 。', '¿Qué tal el lago?'), answer: 'u27-kireideshita', wrong: ['u27-sukijanai', 'u27-takakunai'] },
      { context: 'Un amigo pregunta por el albergue barato en el que dormiste.', npc: HOTERU, answer: 'u27-takakunakatta', wrong: ['u27-oishikatta', 'u27-shizukajanai'] },
    ],
    'u27-l4': [
      { context: 'En una cafetería, una amiga va a pedir por los dos.', npc: 'u27-dochira', answer: 'u27-hougasuki', wrong: ['u27-takakunakatta', 'u27-yori'] },
      { context: 'Un compañero de clase quiere saber tu comida japonesa favorita.', npc: L('にほん|nihon の|no たべもの|tabemono は|wa なに|nani が|ga すき|suki です|desu か|ka 。', '¿Qué comida japonesa te gusta?'), answer: 'u27-ichiban', wrong: ['u27-sukijanai', 'u27-dochira'] },
      { context: 'Alguien duda qué ciudad es más grande.', npc: L('とうきょう|toukyou と|to おおさか|oosaka と|to どちら|dochira が|ga おおきい|ookii です|desu か|ka 。', '¿Qué es más grande, Tokio u Osaka?'), answer: 'u27-yori', wrong: ['u27-ichiban', 'u27-kireideshita'] },
    ],
  },
  turns: {
    'u27-c': [
        { npc: L('おはよう|ohayou ございます|gozaimasu 。 きょうと|kyouto は|wa どう|dou でした|deshita か|ka 。', 'Buenos días. ¿Qué tal Kioto?') },
        { me: { answer: 'u27-kireideshita', wrong: ['u27-himajanai', 'u27-dochira'] } },
        { npc: HOTERU },
        { me: { answer: 'u27-takakunakatta', wrong: ['u27-ichiban', 'u27-samukunai'] } },
        { npc: L('きょうと|kyouto の|no りょうり|ryouri は|wa どう|dou でした|deshita か|ka 。', '¿Y la comida de Kioto?') },
        { me: { answer: 'u27-oishikatta', wrong: ['u27-shizukajanai', 'u27-yori'] } },
        { npc: L('とうきょう|toukyou と|to きょうと|kyouto と|to どちら|dochira が|ga すき|suki です|desu か|ka 。', '¿Qué te gusta más, Tokio o Kioto?') },
        { me: { answer: L('きょうと|kyouto の|no ほう|hou が|ga すき|suki です|desu', 'Prefiero Kioto'), wrong: ['u27-sukijanai', 'u27-takakunai'], hint: 'Elige una de las dos ciudades con の ほうが.', phrase: 'u27-hougasuki' } },
        { npc: L('わたし|watashi も|mo です|desu 。 あき|aki の|no きょうと|kyouto が|ga いちばん|ichiban きれい|kirei です|desu よ|yo 。', 'Yo también. Kioto en otoño es lo más bonito.') },
        { me: { answer: 'u6-iidesune', wrong: ['u27-yokunai', 'u10-gomennasai'] } },
    ],
  },
};

export default text;
