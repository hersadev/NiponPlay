import type { Unit } from '../../types';
import { L, P } from '../line';

export const u7: Unit = {
  id: 'u7',
  title: 'La hora y los planes',
  titleJp: 'じかんと やくそく',
  description: 'Pregunta la hora, queda con amigos y acuerda dónde veros.',
  color: '#4263eb',
  n5: ['La hora: 〜じ y 〜はん', 'に para el momento', 'で para el lugar de una acción', '〜ましょう (proponer)', 'Días de la semana'],
  phrases: [
    P('u7-nanji', 'いま|ima なんじ|nanji です|desu か|ka', '¿Qué hora es?'),
    P('u7-sanji', 'さんじ|sanji です|desu', 'Son las tres'),
    P('u7-kujihan', 'くじ|kuji はん|han です|desu', 'Son las nueve y media', 'はん (han) = «y media».'),
    P('u7-hima', 'あした|ashita ひま|hima です|desu か|ka', '¿Estás libre mañana?'),
    P('u7-isogashii', 'すみません|sumimasen 、 ちょっと|chotto いそがしい|isogashii です|desu', 'Lo siento, estoy algo ocupado/a', 'ちょっと… sirve para rechazar algo con suavidad.'),
    P('u7-doyoubi', 'どようび|doyoubi は|wa どう|dou です|desu か|ka', '¿Qué tal el sábado?'),
    P('u7-daijoubu', 'だいじょうぶ|daijoubu です|desu', 'Me va bien'),
    P('u7-nanjini', 'なんじ|nanji に|ni あいましょう|aimashou か|ka', '¿A qué hora quedamos?'),
    P('u7-juujini', 'じゅうじ|juuji に|ni あいましょう|aimashou', 'Quedemos a las diez'),
    P('u7-ekide', 'えき|eki で|de あいましょう|aimashou', 'Quedemos en la estación'),
    P('u7-tanoshimi', 'たのしみ|tanoshimi です|desu', '¡Qué ganas!'),
    P('u7-jaane', 'じゃあ|jaa 、 また|mata どようび|doyoubi に|ni', 'Hasta el sábado, entonces'),
  ],
  lessons: [
    {
      id: 'u7-l1',
      title: 'La hora',
      kind: 'learn',
      phrases: ['u7-nanji', 'u7-sanji', 'u7-kujihan'],
      respond: [
        { context: 'Tu reloj marca las 3:00.', npc: 'u7-nanji', answer: 'u7-sanji', wrong: ['u7-kujihan', 'u5-gofun'] },
        { context: 'Tu reloj marca las 9:30.', npc: 'u7-nanji', answer: 'u7-kujihan', wrong: ['u7-sanji', 'u4-gohyaku'] },
      ],
    },
    {
      id: 'u7-l2',
      title: '¿Tienes tiempo?',
      kind: 'learn',
      phrases: ['u7-hima', 'u7-isogashii', 'u7-doyoubi', 'u7-daijoubu'],
      respond: [
        { context: 'Mañana trabajas todo el día.', npc: 'u7-hima', answer: 'u7-isogashii', wrong: ['u7-daijoubu', 'u6-zehi'] },
        { context: 'El sábado no tienes planes.', npc: 'u7-doyoubi', answer: 'u7-daijoubu', wrong: ['u7-isogashii', 'u7-sanji'] },
      ],
    },
    {
      id: 'u7-l3',
      title: 'Quedar',
      kind: 'learn',
      phrases: ['u7-nanjini', 'u7-juujini', 'u7-ekide'],
      respond: [
        { npc: 'u7-nanjini', answer: 'u7-juujini', wrong: ['u7-ekide', 'u5-asoko'] },
        { npc: L('どこ|doko で|de あいましょう|aimashou か|ka 。', '¿Dónde quedamos?'), answer: 'u7-ekide', wrong: ['u7-juujini', 'u7-nanji'] },
      ],
    },
    {
      id: 'u7-l4',
      title: 'Hasta pronto',
      kind: 'learn',
      phrases: ['u7-tanoshimi', 'u7-jaane'],
      respond: [
        {
          npc: L('どようび|doyoubi 、 たのしみ|tanoshimi です|desu ね|ne 。', 'Qué ganas de que llegue el sábado, ¿eh?'),
          answer: L('わたし|watashi も|mo たのしみ|tanoshimi です|desu', '¡Yo también tengo ganas!'),
          wrong: ['u7-isogashii', 'u4-ikura'],
        },
      ],
    },
    {
      id: 'u7-c',
      title: '¿Quedamos?',
      kind: 'conversation',
      conversation: {
        scene: 'Yuki te escribe para quedar este fin de semana.',
        partner: { name: 'Yuki', avatar: '👧', voice: 'f' },
        turns: [
          { npc: L('アレックス|arekkusu さん|san 、 あした|ashita ひま|hima です|desu か|ka 。', 'Alex, ¿estás libre mañana?') },
          { me: { answer: 'u7-isogashii', wrong: ['u7-tanoshimi', 'u7-sanji'], hint: 'Mañana tienes que trabajar.' } },
          { npc: L('そう|sou です|desu か|ka 。 じゃあ|jaa 、 どようび|doyoubi は|wa どう|dou です|desu か|ka 。', 'Vaya. Entonces, ¿qué tal el sábado?') },
          { me: { answer: 'u7-daijoubu', wrong: ['u7-isogashii', 'u6-nattou'], hint: 'El sábado lo tienes libre.' } },
          { npc: L('やった|yatta ！ なんじ|nanji に|ni あいましょう|aimashou か|ka 。', '¡Bien! ¿A qué hora quedamos?') },
          { me: { answer: 'u7-juujini', wrong: ['u7-ekide', 'u7-nanji'] } },
          { npc: L('はい|hai 。 どこ|doko で|de あいましょう|aimashou か|ka 。', 'Vale. ¿Dónde quedamos?') },
          { me: { answer: 'u7-ekide', wrong: ['u7-juujini', 'u5-toire'] } },
          { npc: L('わかりました|wakarimashita 。 カラオケ|karaoke 、 たのしみ|tanoshimi です|desu ！', '¡Entendido! ¡Qué ganas de karaoke!') },
          { me: { answer: 'u7-jaane', wrong: ['u4-itadakimasu', 'u1-ohayou'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: 'Las horas: 〜じ (… en punto)',
      body: 'Número + じ. Ojo con tres irregulares: よじ (4), しちじ (7) y くじ (9). Para «y media», añade はん (media).',
      examples: [
        { jp: 'いちじ・にじ・さんじ・よじ', ro: 'ichiji, niji, sanji, yoji', es: 'la una, las dos, las tres, las cuatro' },
        { jp: 'じゅうじはん', ro: 'juuji han', es: 'las diez y media' },
      ],
    },
    {
      title: 'に (a, en) para el momento',
      body: 'に marca cuándo pasa algo con horas y días concretos: じゅうじに (a las diez), どようびに (el sábado).',
    },
    {
      title: 'で (en) para el lugar de una acción',
      body: 'で indica dónde ocurre algo: えきで あいましょう = «quedemos (nos vemos) en la estación».',
    },
    {
      title: 'Proponer con 〜ましょう (hagamos…)',
      body: 'Cambiar ます (la terminación educada) por ましょう equivale a «hagamos…». Con か al final se vuelve una pregunta abierta: なんじに あいましょうか (¿a qué hora quedamos?).',
    },
  ],
};
