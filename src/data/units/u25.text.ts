import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u25: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u25-nannin', 'なんにん|nannin かぞく|kazoku です|desu か|ka', '¿Cuántos sois en tu familia?', 'Literalmente, «¿familia de cuántas personas?». Se responde con el número: よにん かぞくです.'),
    P('u25-yonin', 'よにん|yonin かぞく|kazoku です|desu', 'Somos cuatro en mi familia', 'Personas: ひとり, ふたり, さんにん, よにん, ごにん… El cuatro es よにん, nunca しにん.'),
    P('u25-haha', 'はは|haha は|wa せんせい|sensei です|desu', 'Mi madre es profesora', 'Hablando de tu propia familia con otros, palabras humildes: はは (mi madre), ちち (mi padre).'),
    P('u25-chichi', 'ちち|chichi は|wa かいしゃいん|kaishain です|desu', 'Mi padre trabaja en una empresa'),
    P('u25-kyoudai', 'きょうだい|kyoudai は|wa います|imasu か|ka', '¿Tienes hermanos?', 'Para personas y animales se usa います; para cosas, あります.'),
    P('u25-ani', 'あに|ani が|ga ひとり|hitori います|imasu', 'Tengo un hermano mayor', 'En japonés no hay «hermano» a secas: あに es el mayor y おとうと, el menor. Igual con あね y いもうと.'),
    P('u25-imouto', 'いもうと|imouto が|ga ふたり|futari います|imasu', 'Tengo dos hermanas pequeñas'),
    P('u25-hitorikko', 'ひとりっこ|hitorikko です|desu', 'Soy hijo/a único/a'),
    P('u25-okaasan', 'おかあさん|okaasan は|wa おげんき|ogenki です|desu か|ka', '¿Qué tal está tu madre?', 'La madre de otra persona es おかあさん, la tuya es はは. En casa, para llamar a tu madre, también おかあさん.'),
    P('u25-otousan', 'おとうさん|otousan の|no おしごと|oshigoto は|wa なん|nan です|desu か|ka', '¿A qué se dedica tu padre?', 'の une dos palabras como el «de» español: おとうさんの おしごと, el trabajo de tu padre.'),
    P('u25-oneesan', 'おねえさん|oneesan は|wa なんさい|nansai です|desu か|ka', '¿Cuántos años tiene tu hermana mayor?', 'なんさい es «¿cuántos años?». A un niño se le pregunta así; a un adulto, mejor no.'),
    P('u25-nijuugo', 'にじゅうご|nijuugo さい|sai です|desu', 'Tiene veinticinco años', 'Número + さい. Ojo con algunos: いっさい (1), はっさい (8), じゅっさい (10). Y los 20 años tienen palabra propia: はたち.'),
    P('u25-dare', 'この|kono ひと|hito は|wa だれ|dare です|desu か|ka', '¿Quién es esta persona?', 'La pregunta de siempre cuando enseñas fotos en el móvil. Más educado: この かたは どなたですか.'),
    P('u25-tomodachi', 'だいがく|daigaku の|no ともだち|tomodachi です|desu', 'Es un amigo de la universidad'),
    P('u25-yasashii', 'とても|totemo やさしい|yasashii ひと|hito です|desu', 'Es una persona muy amable', 'Adjetivo + ひと para describir a alguien: おもしろい ひと (divertida), まじめな ひと (seria y responsable).'),
  ],
  respond: {
    'u25-l1': [
      { context: 'Sois tus padres, tu hermano y tú.', npc: 'u25-nannin', answer: 'u25-yonin', wrong: ['u25-haha', 'u3-sukoshi'] },
      { context: 'Tu madre da clases en un instituto.', npc: L('おかあさん|okaasan の|no おしごと|oshigoto は|wa ？', '¿Y tu madre, a qué se dedica?'), answer: 'u25-haha', wrong: ['u25-chichi', 'u2-gakusei'] },
      { context: 'Tu padre trabaja en una oficina.', npc: L('おとうさん|otousan は|wa ？', '¿Y tu padre?'), answer: 'u25-chichi', wrong: ['u25-haha', 'u2-kaishain'] },
    ],
    'u25-l2': [
      { context: 'Tienes un hermano mayor.', npc: 'u25-kyoudai', answer: 'u25-ani', wrong: ['u25-imouto', 'u25-hitorikko'] },
      { context: 'No tienes hermanos.', npc: 'u25-kyoudai', answer: 'u25-hitorikko', wrong: ['u25-ani', 'u2-haisou'] },
      { context: 'Tienes dos hermanas más pequeñas que tú.', npc: L('きょうだい|kyoudai は|wa なんにん|nannin です|desu か|ka 。', '¿Cuántos hermanos tienes?'), answer: 'u25-imouto', wrong: ['u25-ani', 'u25-yonin'] },
    ],
    'u25-l3': [
      { context: 'Una amiga te contó que su madre estaba resfriada.', npc: L('もしもし|moshimoshi 、 ゆい|yui です|desu 。', '¿Sí? Soy Yui.'), answer: 'u25-okaasan', wrong: ['u25-haha', 'u1-genki'] },
      { context: 'Un amigo te enseña una foto de su hermana mayor y te pica la curiosidad por su edad.', npc: L('これ|kore 、 あね|ane です|desu 。', 'Esta es mi hermana mayor.'), answer: 'u25-oneesan', wrong: ['u25-okaasan', 'u25-imouto'] },
      { context: 'Tu hermana mayor tiene 25 años.', npc: L('アレックス|arekkusu さん|san の|no おねえさん|oneesan は|wa ？', '¿Y tu hermana mayor, Alex?'), answer: 'u25-nijuugo', wrong: ['u25-oneesan', 'u25-hitorikko'] },
    ],
    'u25-l4': [
      { context: 'Le enseñas fotos a una compañera. Señala a un chico que estudia contigo.', npc: 'u25-dare', answer: 'u25-tomodachi', wrong: ['u25-ani', 'u25-hitorikko'] },
      { context: 'Te preguntan cómo es Yui, que siempre te ayuda.', npc: L('ゆい|yui さん|san は|wa どんな|donna ひと|hito です|desu か|ka 。', '¿Cómo es Yui?'), answer: 'u25-yasashii', wrong: ['u25-tomodachi', 'u25-dare'] },
      { context: 'En la foto de grupo de un amigo hay una chica que no conoces.', npc: L('みて|mite 、 この|kono しゃしん|shashin 。', 'Mira esta foto.'), answer: 'u25-dare', wrong: ['u25-yasashii', 'u25-hitorikko'] },
    ],
  },
  turns: {
    'u25-c': [
      { npc: L('あ|a 、 この|kono ひと|hito は|wa だれ|dare です|desu か|ka 。', 'Anda, ¿quién es esta persona?') },
      { me: { answer: L('はは|haha です|desu 。', 'Es mi madre.'), wrong: ['u25-okaasan', 'u25-dare'], hint: 'Es tu madre.', phrase: 'u25-haha' } },
      { npc: L('きれい|kirei な|na ひと|hito です|desu ね|ne 。 なんにん|nannin かぞく|kazoku です|desu か|ka 。', 'Qué guapa. ¿Cuántos sois en tu familia?') },
      { me: { answer: 'u25-yonin', wrong: ['u25-hitorikko', 'u25-nijuugo'], hint: 'Tus padres, tu hermano mayor y tú.' } },
      { npc: 'u25-otousan' },
      { me: { answer: 'u25-chichi', wrong: ['u25-haha', 'u2-gakusei'], hint: 'Tu padre trabaja en una oficina.' } },
      { npc: L('きょうだい|kyoudai は|wa ？', '¿Y hermanos?') },
      { me: { answer: 'u25-ani', wrong: ['u25-imouto', 'u25-hitorikko'], hint: 'Tienes un hermano mayor.' } },
      { npc: L('いい|ii です|desu ね|ne 。 わたし|watashi は|wa ひとりっこ|hitorikko です|desu 。', 'Qué bien. Yo soy hija única.') },
      { me: { answer: 'u25-otousan', wrong: ['u25-chichi', 'u25-ani'], hint: 'Ahora pregúntale tú a qué se dedica su padre.' } },
      { npc: L('ちち|chichi は|wa いしゃ|isha です|desu 。 とても|totemo やさしい|yasashii ひと|hito です|desu よ|yo 。', 'Mi padre es médico. Es muy buena persona.') },
      { me: { answer: L('いい|ii です|desu ね|ne ！', '¡Qué bien!'), wrong: ['u21-wakarimasen', 'u25-dare'], phrase: null } },
    ],
  },
};

export default text;
