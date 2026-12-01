import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u19.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u19: Unit = {
  id: 'u19',
  title: 'De compras: ropa',
  titleJp: 'ふくを かう',
  description: 'Mira sin agobios, pide otra talla u otro color, pruébatelo y paga con tax free.',
  color: '#862e9c',
  n5: ['〜だけ (solo)', 'ほかの (otro)', 'Colores: くろ, しろ, あか…', '〜に します (decidirse por algo)', 'いりません (no necesitar)'],
  phrases: [], // las frases están en u19.text.ts
  lessons: [
    {
      id: 'u19-l1',
      title: 'Mirar',
      kind: 'learn',
      phrases: ['u19-miteru', 'u19-shatsu', 'u19-iro', 'u19-kuro'],
    },
    {
      id: 'u19-l2',
      title: 'Tallas',
      kind: 'learn',
      phrases: ['u19-size', 'u19-ookii', 'u19-chiisai', 'u19-hitotsuue'],
    },
    {
      id: 'u19-l3',
      title: 'Probarse',
      kind: 'learn',
      phrases: ['u19-shichaku', 'u19-pittari', 'u19-kangaemasu'],
    },
    {
      id: 'u19-l4',
      title: 'Pagar',
      kind: 'learn',
      phrases: ['u19-koreni', 'u19-menzei', 'u19-fukuro'],
    },
    {
      id: 'u19-c',
      title: 'Una tienda en Harajuku',
      kind: 'conversation',
      conversation: {
        scene: 'Entras en una tienda de ropa de Harajuku. La dependienta se acerca enseguida.',
        partner: { name: 'Dependienta', avatar: '👩', voice: 'f' },
        turns: [], // el diálogo está en u19.text.ts
      },
    },
  ],
};
