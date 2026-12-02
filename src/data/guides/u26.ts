import type { GuideSection } from '../../types';

/** Guía de la línea u26: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Lo primero al llegar',
    body: 'Al aterrizar te dan la ざいりゅうカード (在留カード). En los 14 días siguientes a mudarte, ve al 区役所 (くやくしょ) a empadronarte: allí también te dan de alta en el seguro de salud nacional (こくみん けんこう ほけん). Con la dirección ya en la tarjeta, es más fácil conseguir SIM y cuenta bancaria.',
  },
  {
    title: 'Querer algo o querer hacer algo',
    body: 'Para una cosa, が ほしいです. Para una acción, el verbo sin ます + たいです.',
    examples: [
      { jp: 'シムカードが ほしいです。', ro: 'shimu kaado ga hoshii desu.', es: 'Quiero una tarjeta SIM.' },
      { jp: 'こうざを つくりたいです。', ro: 'kouza o tsukuritai desu.', es: 'Quiero abrir una cuenta.' },
    ],
  },
  {
    title: 'Alquilar en Japón',
    body: 'Al firmar se suele pagar el primer mes, la しききん (fianza, que te devuelven en parte), la れいきん (un regalo al casero que no vuelve) y la comisión de la inmobiliaria. Muchos pisos piden además un avalista o una empresa de garantía (ほしょうがいしゃ). Por eso tanta gente empieza en una シェアハウス.',
  },
  {
    title: 'Antes de…: までに',
    body: 'までに marca el límite: «antes de, como muy tarde». No confundir con まで, que es «hasta» (algo que dura).',
    examples: [
      { jp: 'あさ はちじまでに だして ください。', ro: 'asa hachiji made ni dashite kudasai.', es: 'Sáquela antes de las ocho de la mañana.' },
      { jp: 'ごじまで はたらきます。', ro: 'goji made hatarakimasu.', es: 'Trabajo hasta las cinco.' },
    ],
  },
  {
    title: 'La basura',
    body: 'Cada barrio reparte un calendario: もえる ごみ (la que se quema), もえない ごみ (la que no), しげん ごみ (reciclaje: latas, botellas, papel) y そだいごみ (muebles y trastos grandes, con cita y pegatina de pago). Lo cuenta la curiosidad «La basura tiene calendario».',
  },
];

export default guide;
