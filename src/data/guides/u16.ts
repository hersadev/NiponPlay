import type { GuideSection } from '../../types';

/** Guía de la línea u16: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Contar personas',
    body: 'Las dos primeras son especiales: ひとり (1) y ふたり (2). Desde el tres, número + にん: さんにん, よにん (no よんにん), ごにん… Para preguntar: なんにん, o なんめいさま en un restaurante.',
    examples: [{ jp: 'ひとり・ふたり・さんにん・よにん', ro: 'hitori, futari, sannin, yonin', es: '1, 2, 3 y 4 personas' }],
  },
  {
    title: 'とりあえず ビール',
    body: 'El clásico para empezar: «de momento, cervezas», mientras se mira la carta. Para pedir cosas se cuenta con ひとつ, ふたつ, みっつ, よっつ…',
  },
  {
    title: 'Pagar: おかいけい y わりかん',
    body: 'おかいけい おねがいします pide la cuenta. En muchos izakaya se paga en la caja al salir, no en la mesa. わりかん es dividir a partes iguales, y おごる, invitar.',
  },
  {
    title: 'La segunda ronda y el último tren',
    body: 'Tras la cena viene la にじかい (segunda ronda), a menudo en un karaoke. Pero ojo con la しゅうでん: el metro y los trenes dejan de pasar hacia medianoche.',
  },
];

export default guide;
