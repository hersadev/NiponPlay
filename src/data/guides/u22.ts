import type { GuideSection } from '../../types';

/** Guía de la línea u22: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'La máquina de tickets (しょっけんき)',
    body: 'En los locales de ramen, curry o gyudon se paga antes de comer: metes el dinero, pulsas el botón del plato y le das el ticket al cocinero. Si no entiendes los botones, pregunta: つかいかたを おしえて ください, o おすすめは どれですか.',
  },
  {
    title: 'No poder comer algo: 〜が たべられません',
    body: 'たべられません es la forma negativa de たべられます (poder comer). Sirve igual para una alergia, la religión o una dieta: no hace falta explicar el motivo.',
    examples: [
      { jp: 'ぶたにくが たべられません。', ro: 'butaniku ga taberaremasen.', es: 'No puedo comer cerdo.' },
      { jp: 'たまごが たべられません。', ro: 'tamago ga taberaremasen.', es: 'No puedo comer huevo.' },
    ],
  },
  {
    title: '¿Lleva…? 〜は はいって いますか',
    body: 'はいって います significa «está dentro». Para preguntar si un plato lleva algo: これに にくは はいって いますか. Si la respuesta es はい、はいって います, ese plato no es para ti.',
  },
  {
    title: 'Elegir una opción: 〜で おねがいします',
    body: 'Cuando te ofrecen varias opciones, nombra la tuya y añade で おねがいします: かためで (duros), べつべつで (por separado), ねぎぬきで (sin cebolleta).',
  },
  {
    title: 'Quitar un ingrediente: 〜ぬき',
    body: 'ぬき viene de ぬきます (quitar, sacar). Pegado a un ingrediente, lo quita del plato: わさびぬき, ねぎぬき, チャーシューぬき.',
  },
];

export default guide;
