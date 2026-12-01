import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u10.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u10: Unit = {
  id: 'u10',
  title: 'Pedir perdón',
  titleJp: 'あやまる',
  description: 'Discúlpate según la situación y responde cuando otros se disculpan contigo.',
  color: '#74b816',
  n5: ['〜ないで ください (no hagas…)', 'Pasado educado: 〜でした', 'の (posesión: わたしの)', 'よ para informar'],
  phrases: [], // las frases están en u10.text.ts
  lessons: [
    {
      id: 'u10-l1',
      title: 'Lo siento',
      kind: 'learn',
      phrases: ['u10-gomennasai', 'u10-moushiwake', 'u10-hontouni'],
    },
    {
      id: 'u10-l2',
      title: 'Llegar tarde',
      kind: 'learn',
      phrases: ['u10-okurete', 'u10-omatase', 'u10-daijoubuyo'],
    },
    {
      id: 'u10-l3',
      title: 'Un tropiezo',
      kind: 'learn',
      phrases: ['u10-butsukatta', 'u10-kinishinaide', 'u10-watashinosei'],
    },
    {
      id: 'u10-l4',
      title: 'Despistes',
      kind: 'learn',
      phrases: ['u10-shukudai', 'u10-korekara', 'u10-shitsurei'],
    },
    {
      id: 'u10-c',
      title: 'Llego tarde',
      kind: 'conversation',
      conversation: {
        scene: 'Has quedado con Kenta, pero cogiste el tren equivocado y llegas tarde.',
        partner: { name: 'Kenta', avatar: '👦', voice: 'm' },
        turns: [], // el diálogo está en u10.text.ts
      },
    },
  ],
};
