import type { GuideSection } from '../../types';

/** Guía de la línea u28: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Porque: から',
    body: 'El motivo va primero y から detrás: «motivo + から, lo que pasa». Delante de から vale la forma simple (つかれた) o la educada (つかれました). Con sustantivos y adjetivos en な se pone だ: あめだから, ひまだから. Para responder a どうして (¿por qué?) basta con el motivo + から, o からです si quieres sonar educado.',
    examples: [
      { jp: 'たかいから、かいません。', ro: 'takai kara, kaimasen.', es: 'Es caro, así que no lo compro.' },
      { jp: 'あめだから、タクシーで いきます。', ro: 'ame da kara, takushii de ikimasu.', es: 'Como llueve, voy en taxi.' },
      { jp: 'どうしてですか。— すきだからです。', ro: 'doushite desu ka. — suki da kara desu.', es: '¿Por qué? — Porque me gusta.' },
    ],
  },
  {
    title: 'から: «porque» y «desde»',
    body: 'Ya conocías から como «desde» (9じから, desde las nueve). Detrás de un sustantivo de tiempo o lugar es «desde»; detrás de una frase entera es «porque».',
    examples: [{ jp: 'こどもの ときから すきです。', ro: 'kodomo no toki kara suki desu.', es: 'Me gusta desde la infancia.' }],
  },
  {
    title: 'Cuando: とき',
    body: 'とき (momento) va detrás de lo que describe el momento. Con un sustantivo, の とき. Con un adjetivo en な, な とき. Con un adjetivo en い o un verbo en forma de diccionario, sin nada: さむい とき, いく とき.',
    examples: [
      { jp: 'こどもの とき', ro: 'kodomo no toki', es: 'en la infancia' },
      { jp: 'ひまな とき', ro: 'hima na toki', es: 'cuando tienes tiempo libre' },
      { jp: 'さむい とき', ro: 'samui toki', es: 'cuando hace frío' },
      { jp: 'にほんに いく とき', ro: 'nihon ni iku toki', es: 'cuando vas a Japón' },
    ],
  },
  {
    title: 'Antes de: まえに',
    body: 'Verbo en forma de diccionario + まえに: ねる まえに (antes de dormir). Con sustantivos, の まえに: しょくじの まえに (antes de comer). El verbo de delante no cambia aunque hables del pasado: ねる まえに シャワーを あびました.',
  },
  {
    title: 'Después de: あとで',
    body: 'Verbo en pasado (た) + あとで: たべた あとで (después de comer). Va en た aunque hables del futuro, porque esa acción ya habrá terminado. Con sustantivos, の あとで: しごとの あとで. あとで a secas significa «luego».',
    examples: [{ jp: 'じゅぎょうの あとで、あいましょう。', ro: 'jugyou no atode, aimashou.', es: 'Quedemos después de clase.' }],
  },
];

export default guide;
