import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u18.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u18: Unit = {
  id: 'u18',
  title: 'Farmacia y médico',
  titleJp: 'くすりやと びょういん',
  description: 'Explica qué te pasa, compra medicinas y pide ayuda en una urgencia.',
  color: '#0b7285',
  n5: ['〜が いたいです (me duele…)', 'あります para síntomas: ねつが あります', '〜て ください', 'いつ (¿cuándo?)', 'から (desde)'],
  phrases: [], // las frases están en u18.text.ts
  lessons: [
    {
      id: 'u18-l1',
      title: '¿Qué te pasa?',
      kind: 'learn',
      phrases: ['u18-guai', 'u18-atama', 'u18-onaka', 'u18-netsu'],
    },
    {
      id: 'u18-l2',
      title: 'En la farmacia',
      kind: 'learn',
      phrases: ['u18-kusuri', 'u18-ichinichi', 'u18-shokugo', 'u18-arerugii'],
    },
    {
      id: 'u18-l3',
      title: 'En el médico',
      kind: 'learn',
      phrases: ['u18-byouin', 'u18-eigo', 'u18-itsukara', 'u18-kinou'],
    },
    {
      id: 'u18-l4',
      title: 'Urgencias',
      kind: 'learn',
      phrases: ['u18-kyuukyuusha', 'u18-tasukete', 'u18-hoken'],
    },
    {
      id: 'u18-c',
      title: 'En la farmacia',
      kind: 'conversation',
      conversation: {
        scene: 'Llevas desde ayer con dolor de cabeza y entras en una farmacia de Osaka.',
        partner: { name: 'Farmacéutica', avatar: '👩‍⚕️', voice: 'f' },
        turns: [], // el diálogo está en u18.text.ts
      },
    },
  ],
};
