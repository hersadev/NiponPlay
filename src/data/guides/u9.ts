import type { GuideSection } from '../../types';

/** Guía de la línea u9: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: '〜を おねがいします (…, por favor)',
    body: 'Cosa + を おねがいします = «… por favor». Es más formal que 〜を ください (deme…, por favor) y encaja muy bien en hoteles.',
    examples: [{ jp: 'チェックインを おねがいします。', ro: 'chekkuin o onegaishimasu.', es: 'El check-in, por favor.' }],
  },
  {
    title: 'さま (señor/a), el さん de los clientes',
    body: 'En hoteles y tiendas te llamarán アレックスさま (señor/a Alex). Es la versión muy respetuosa de さん (señor/a). Tú nunca la usas con tu propio nombre.',
  },
  {
    title: 'から (desde) y まで (hasta)',
    body: 'から = «desde» y まで = «hasta». Sirven para horarios: しちじから くじまで (de siete a nueve).',
  },
  {
    title: 'Pedir un favor: 〜て もらえますか (¿me podría…?)',
    body: 'Verbo en forma て + もらえますか = «¿me podría…?». Suena amable y es muy útil en recepción.',
    examples: [{ jp: 'にもつを あずかって もらえますか。', ro: 'nimotsu o azukatte moraemasu ka.', es: '¿Me pueden guardar el equipaje?' }],
  },
];

export default guide;
