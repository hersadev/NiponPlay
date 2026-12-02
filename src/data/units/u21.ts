import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u21.text.ts, que se carga aparte (loadLines, en data/index.ts).
 *
 * Es una línea corta y va pronto en la ruta (tras «¿De dónde eres?») porque sirve para todas
 * las demás. Sus tres primeras frases estaban antes en la línea u5 (migrate las traslada).
 */
export const u21: Unit = {
  id: 'u21',
  title: 'Cuando no entiendes',
  titleJp: 'わからない とき',
  description: 'Pide que te lo repitan, más despacio o por escrito, y pregunta qué significa una palabra. Te servirá en todas las demás líneas.',
  color: '#5f3dc4',
  n5: ['わかります・わかりません', 'もう いちど・ゆっくり', 'なん (¿qué?) y 〜って', '〜で: en japonés, en inglés'],
  phrases: [], // las frases están en u21.text.ts
  lessons: [
    {
      id: 'u21-l1',
      title: 'No lo entiendo',
      kind: 'learn',
      phrases: ['u21-wakarimasen', 'u21-mouichido', 'u21-yukkuri', 'u21-wakarimashita'],
    },
    {
      id: 'u21-l2',
      title: '¿Qué significa?',
      kind: 'learn',
      phrases: ['u21-ttenandesuka', 'u21-imi', 'u21-nihongode'],
    },
    {
      id: 'u21-l3',
      title: 'Plan B',
      kind: 'learn',
      phrases: ['u21-chotto', 'u21-kaite', 'u21-eigo'],
    },
    {
      id: 'u21-c',
      title: 'Recién llegado/a',
      kind: 'conversation',
      conversation: {
        scene: 'Es tu primer día en Japón. En la estación, una señora muy amable quiere ayudarte, pero habla muy deprisa.',
        partner: { name: 'Señora', avatar: '👵', voice: 'f' },
        turns: [], // el diálogo está en u21.text.ts
      },
    },
  ],
};
