import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u15.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u15: Unit = {
  id: 'u15',
  title: 'Contactos y redes',
  titleJp: 'れんらくさき',
  description: 'Pasa tu LINE, contesta mensajes, sube fotos sin meter la pata y queda con gente por chat.',
  color: '#c2255c',
  n5: ['Forma simple en los mensajes', '〜て para pedir algo entre amigos', '〜ても いい？ (pedir permiso)', 'で para el lugar de encuentro', 'の まえ (delante de)'],
  phrases: [], // las frases están en u15.text.ts
  lessons: [
    {
      id: 'u15-l1',
      title: 'Pasar el contacto',
      kind: 'learn',
      phrases: ['u15-line', 'u15-insta', 'u15-koukan', 'u15-qr'],
    },
    {
      id: 'u15-l2',
      title: 'Mensajes',
      kind: 'learn',
      phrases: ['u15-henji', 'u15-tsuita', 'u15-okureru', 'u15-sutanpu'],
    },
    {
      id: 'u15-l3',
      title: 'Fotos y redes',
      kind: 'learn',
      phrases: ['u15-appu', 'u15-tagu', 'u15-follow', 'u15-iine'],
    },
    {
      id: 'u15-l4',
      title: 'Quedar por chat',
      kind: 'learn',
      phrases: ['u15-doko', 'u15-hachiko', 'u15-tsuitara', 'u15-wakatta'],
    },
    {
      id: 'u15-c',
      title: 'Quedamos en Shibuya',
      kind: 'conversation',
      conversation: {
        scene: 'Sota, a quien conociste la semana pasada, te escribe por LINE.',
        partner: { name: 'Sota', avatar: '🧑‍🎤', voice: 'm' },
        turns: [], // el diálogo está en u15.text.ts
      },
    },
  ],
};
