import type { GuideSection } from '../../types';

/** Guía de la línea u14: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'El curso: 〜ねんせい',
    body: 'Número + ねんせい (año + estudiante): いちねんせい, にねんせい, さんねんせい… Para preguntar: なんねんせい？ Y せんこう es la carrera o especialidad.',
    examples: [{ jp: 'だいがくの にねんせいです', ro: 'daigaku no ninensei desu', es: 'Estoy en segundo de carrera' }],
  },
  {
    title: 'ある, la forma simple de あります',
    body: 'あります (hay, tengo) se vuelve ある entre amigos. Sirve para cosas y planes: じゅぎょう ある？ (¿tienes clase?), しけんが ある (tengo examen).',
  },
  {
    title: 'Frecuencia: しゅうに 〜かい',
    body: 'Periodo + に + número + かい (veces). しゅうに さんかい es «tres veces por semana»; いちにちに にかい, «dos veces al día».',
    examples: [{ jp: 'しゅうに さんかい', ro: 'shuu ni sankai', es: 'tres veces por semana' }],
  },
  {
    title: 'おつかれさまです',
    body: 'La frase estrella del trabajo en Japón: reconoce el esfuerzo del otro. Se dice al llegar, al cruzarte con alguien y al irte. Si te vas antes que nadie, おさきに しつれいします.',
  },
];

export default guide;
