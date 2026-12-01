import type { Unit } from '../../types';
import { L, P } from '../line';

export const u5: Unit = {
  id: 'u5',
  title: 'Preguntar el camino',
  titleJp: 'みちを きく',
  description: 'Encuentra la estación, entiende las indicaciones y pide que te repitan.',
  color: '#f76707',
  n5: ['どこ (¿dónde?)', '〜て ください', 'みぎ・ひだり・まっすぐ', 'Adjetivos い: ちかい, とおい'],
  phrases: [
    P('u5-eki', 'えき|eki は|wa どこ|doko です|desu か|ka', '¿Dónde está la estación?'),
    P('u5-toire', 'トイレ|toire は|wa どこ|doko です|desu か|ka', '¿Dónde está el baño?'),
    P('u5-asoko', 'あそこ|asoko です|desu', 'Está allí'),
    P('u5-massugu', 'まっすぐ|massugu いって|itte ください|kudasai', 'Siga recto'),
    P('u5-migi', 'みぎ|migi に|ni まがって|magatte ください|kudasai', 'Gire a la derecha'),
    P('u5-hidari', 'ひだり|hidari に|ni まがって|magatte ください|kudasai', 'Gire a la izquierda'),
    P('u5-chikai', 'ちかい|chikai です|desu か|ka', '¿Está cerca?'),
    P('u5-tooi', 'ちょっと|chotto とおい|tooi です|desu', 'Está un poco lejos'),
    P('u5-gofun', 'あるいて|aruite ごふん|gofun です|desu', 'Son cinco minutos a pie'),
    P('u5-wakarimasen', 'わかりません|wakarimasen', 'No lo entiendo'),
    P('u5-mouichido', 'もう|mou いちど|ichido おねがいします|onegaishimasu', 'Otra vez, por favor'),
    P('u5-yukkuri', 'ゆっくり|yukkuri おねがいします|onegaishimasu', 'Más despacio, por favor'),
  ],
  lessons: [
    {
      id: 'u5-l1',
      title: '¿Dónde está…?',
      kind: 'learn',
      phrases: ['u5-eki', 'u5-toire', 'u5-asoko'],
      respond: [
        { context: 'Te preguntan por el baño, que se ve al fondo.', npc: 'u5-toire', answer: 'u5-asoko', wrong: ['u5-eki', 'u4-kore'] },
      ],
    },
    {
      id: 'u5-l2',
      title: 'Indicaciones',
      kind: 'learn',
      phrases: ['u5-massugu', 'u5-migi', 'u5-hidari'],
      respond: [
        { context: 'La estación queda a la derecha.', npc: 'u5-eki', answer: 'u5-migi', wrong: ['u5-hidari', 'u5-toire'] },
        { context: 'La estación queda a la izquierda.', npc: 'u5-eki', answer: 'u5-hidari', wrong: ['u5-migi', 'u4-ikura'] },
      ],
    },
    {
      id: 'u5-l3',
      title: '¿Cerca o lejos?',
      kind: 'learn',
      phrases: ['u5-chikai', 'u5-tooi', 'u5-gofun'],
      respond: [
        { context: 'Está a cinco minutos andando.', npc: 'u5-chikai', answer: 'u5-gofun', wrong: ['u5-toire', 'u4-oishii'] },
        { context: 'Está a media hora en autobús.', npc: 'u5-chikai', answer: 'u5-tooi', wrong: ['u5-asoko', 'u5-gofun'] },
      ],
    },
    {
      id: 'u5-l4',
      title: 'Cuando no entiendes',
      kind: 'learn',
      phrases: ['u5-wakarimasen', 'u5-mouichido', 'u5-yukkuri'],
      respond: [
        {
          context: 'Te han contestado demasiado rápido.',
          npc: L('えき|eki は|wa あの|ano かど|kado を|o みぎ|migi です|desu よ|yo 。', 'La estación está girando a la derecha en aquella esquina.'),
          answer: 'u5-yukkuri',
          wrong: ['u4-itadakimasu', 'u2-kochirakoso'],
        },
        { context: 'No lo has oído bien.', npc: 'u5-gofun', answer: 'u5-mouichido', wrong: ['u4-gochisousama', 'u5-asoko'] },
      ],
    },
    {
      id: 'u5-c',
      title: 'Perdido/a en Shibuya',
      kind: 'conversation',
      conversation: {
        scene: 'Buscas la estación y te acercas a un kōban, un pequeño puesto de policía.',
        partner: { name: 'Policía', avatar: '👮', voice: 'm' },
        turns: [
          { me: { answer: L('すみません|sumimasen 。 えき|eki は|wa どこ|doko です|desu か|ka 。', 'Disculpe, ¿dónde está la estación?'), wrong: ['u4-irasshaimase', 'u5-asoko'], hint: 'Llama su atención y pregunta.' } },
          { npc: L('えき|eki です|desu か|ka 。 まっすぐ|massugu いって|itte 、 みぎ|migi に|ni まがって|magatte ください|kudasai 。', '¿La estación? Siga recto y gire a la derecha.') },
          { me: { answer: 'u5-chikai', wrong: ['u5-hidari', 'u1-oyasumi'], hint: 'Quieres saber si está cerca.' } },
          { npc: L('はい|hai 、 あるいて|aruite ごふん|gofun です|desu 。 しんごう|shingou を|o わたって|watatte …', 'Sí, cinco minutos a pie. Cruzando el semáforo…') },
          { me: { answer: 'u5-yukkuri', wrong: ['u4-oishii', 'u3-sukoshi'], hint: 'Habla demasiado rápido.' } },
          { npc: L('まっすぐ|massugu 、 それから|sorekara みぎ|migi 。', 'Recto, y luego a la derecha.') },
          { me: { answer: 'u1-arigatou', wrong: ['u1-douitashimashite', 'u4-itadakimasu'], hint: 'Ahora sí lo has entendido.' } },
          { npc: L('どういたしまして|douitashimashite 。 きをつけて|kiotsukete 。', 'De nada. ¡Vaya con cuidado!') },
          { me: { answer: 'u1-sayounara', wrong: ['u1-ohayou', 'u5-mouichido'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: 'どこ (¿dónde?)',
      body: 'Lugar + は どこ ですか = «¿dónde está…?». Para responder sirven ここ (aquí), そこ (ahí) y あそこ (allí).',
      examples: [{ jp: 'トイレは どこですか。', ro: 'toire wa doko desu ka.', es: '¿Dónde está el baño?' }],
    },
    {
      title: 'Pedir algo: 〜て ください (…, por favor)',
      body: 'La forma en て + ください convierte un verbo en una petición educada: まがって ください (gire), いって ください (vaya).',
    },
    {
      title: 'Izquierda, derecha, recto',
      body: 'みぎ = derecha, ひだり = izquierda, まっすぐ = recto. に marca hacia dónde giras.',
    },
    {
      title: 'Tu salvavidas',
      body: 'もういちど おねがいします (otra vez, por favor) y ゆっくり おねがいします (más despacio, por favor) te sacan de cualquier apuro. Nadie se molesta por oírlas.',
    },
  ],
};
