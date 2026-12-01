import type { GuideSection } from '../../types';

/** Guía de la línea u15: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'LINE, la app de Japón',
    body: 'En Japón casi todo el mundo usa LINE en lugar de WhatsApp: para chatear, llamar y hasta pagar. Los contactos se pasan escaneando el código QR del otro, y los stickers (スタンプ) son media conversación.',
  },
  {
    title: '〜て: pedir algo entre amigos',
    body: 'Entre amigos, para pedir algo basta la forma en て, sin ください: れんらくして (avísame), タグつけて (etiquétame). Con ね suena más suave: フォローしてね.',
    examples: [{ jp: 'れんらく して ください → れんらく して', ro: 'renraku shite kudasai → renraku shite', es: 'Avíseme → avísame' }],
  },
  {
    title: '〜ても いい？ (¿puedo…?)',
    body: 'La versión informal de 〜ても いいですか: しゃしん、アップしても いい？ Respuesta: いいよ (claro) o ちょっと… (mejor no).',
  },
  {
    title: 'Fotos: pregunta antes',
    body: 'En Japón se cuida mucho la imagen propia. Antes de subir una foto en la que sale otra persona, se pregunta; y en muchos sitios (templos, tiendas, eventos) no se permite hacer fotos.',
  },
];

export default guide;
