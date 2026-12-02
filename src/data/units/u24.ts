import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u24.text.ts, que se carga aparte (loadLines, en data/index.ts).
 *
 * Va justo después de «La hora y los planes» (u7): continúa las invitaciones con 〜ませんか de
 * «Gustos y aficiones» (u6) y el すみません、ちょっと いそがしいです de u7.
 */
export const u24: Unit = {
  id: 'u24',
  title: 'Decir que no con tacto',
  titleJp: 'ことわりかた',
  description: 'Rechaza un plan sin decir «no»: ちょっと…, また こんど, 〜は ちょっと にがてで. Y aprende a reconocer un «no» cuando te lo dicen a ti.',
  color: '#8c6d1f',
  n5: ['ちょっと… (dejar la frase a medias)', '〜て くれて ありがとう', 'また こんど (otra vez será)', '〜は ちょっと にがてで', 'Pasado de 〜たい: いきたかった'],
  phrases: [], // las frases están en u24.text.ts
  lessons: [
    {
      id: 'u24-l1',
      title: 'Sin decir que no',
      kind: 'learn',
      phrases: ['u24-sasotte', 'u24-chotto', 'u24-zannen', 'u24-ikitakatta'],
    },
    {
      id: 'u24-l2',
      title: 'Otra vez será',
      kind: 'learn',
      phrases: ['u24-yotei', 'u24-matakondo', 'u24-raishuu', 'u24-mata'],
    },
    {
      id: 'u24-l3',
      title: 'No es lo mío',
      kind: 'learn',
      phrases: ['u24-nigate', 'u24-osake', 'u24-enryo'],
    },
    {
      id: 'u24-l4',
      title: 'Cuando el «no» es para ti',
      kind: 'learn',
      phrases: ['u24-muzukashii', 'u24-murishinaide', 'u24-jaamata'],
    },
    {
      id: 'u24-c',
      title: 'Karaoke, no; ramen, sí',
      kind: 'conversation',
      conversation: {
        scene: 'Takeshi, un compañero de clase que te cae muy bien, quiere llevarte al karaoke y luego de copas. Tú no cantas y casi no bebes.',
        partner: { name: 'Takeshi', avatar: '👦', voice: 'm' },
        turns: [], // el diálogo está en u24.text.ts
      },
    },
  ],
};
