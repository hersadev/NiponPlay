import type { Unit } from '../../types';
import { L, P } from '../line';

export const u4: Unit = {
  id: 'u4',
  title: 'En la cafetería',
  titleJp: 'カフェで',
  description: 'Pide, pregunta el precio, paga y da las gracias por la comida.',
  color: '#0ca678',
  n5: ['〜を ください', 'これ・それ・あれ', 'Números y precios en 〜えん', 'いくら (¿cuánto?)', 'で (medio: カードで)'],
  phrases: [
    P('u4-irasshaimase', 'いらっしゃいませ|irasshaimase', '¡Bienvenido/a! (en tiendas)', 'Lo dice el personal cuando entras. No hace falta contestar: basta una leve inclinación.'),
    P('u4-koohii', 'コーヒー|koohii を|o ください|kudasai', 'Un café, por favor'),
    P('u4-ocha', 'おちゃ|ocha を|o ください|kudasai', 'Un té, por favor'),
    P('u4-mizu', 'みず|mizu を|o ください|kudasai', 'Agua, por favor'),
    P('u4-kore', 'これ|kore を|o ください|kudasai', 'Esto, por favor', 'Señala y di これ: funciona en cualquier tienda.'),
    P('u4-keeki', 'ケーキ|keeki を|o ひとつ|hitotsu ください|kudasai', 'Un trozo de pastel, por favor', 'ひとつ (hitotsu) = uno.'),
    P('u4-haidouzo', 'はい|hai 、 どうぞ|douzo', 'Aquí tiene'),
    P('u4-ikura', 'いくら|ikura です|desu か|ka', '¿Cuánto es?'),
    P('u4-gohyaku', 'ごひゃく|gohyaku えん|en です|desu', 'Son 500 yenes'),
    P('u4-kaado', 'カード|kaado で|de いい|ii です|desu か|ka', '¿Puedo pagar con tarjeta?'),
    P('u4-itadakimasu', 'いただきます|itadakimasu', 'Que aproveche (antes de comer)', 'Se dice antes de empezar a comer, aunque comas solo/a.'),
    P('u4-oishii', 'おいしい|oishii です|desu', 'Está muy rico'),
    P('u4-gochisousama', 'ごちそうさま|gochisousama でした|deshita', 'Gracias por la comida (al terminar)'),
  ],
  lessons: [
    {
      id: 'u4-l1',
      title: 'Pedir algo de beber',
      kind: 'learn',
      phrases: ['u4-irasshaimase', 'u4-koohii', 'u4-ocha', 'u4-mizu'],
      respond: [
        { context: 'Te apetece un café.', npc: L('ごちゅうもん|gochuumon は|wa 。', '¿Qué va a tomar?'), answer: 'u4-koohii', wrong: ['u4-ocha', 'u1-konbanwa'] },
        { context: 'Solo tienes sed.', npc: L('ごちゅうもん|gochuumon は|wa 。', '¿Qué va a tomar?'), answer: 'u4-mizu', wrong: ['u4-irasshaimase', 'u3-sukoshi'] },
      ],
    },
    {
      id: 'u4-l2',
      title: 'Señalar y pedir',
      kind: 'learn',
      phrases: ['u4-kore', 'u4-keeki', 'u4-haidouzo'],
      respond: [
        { context: 'El camarero te enseña el pastel que señalaste. Es ese.', npc: L('これ|kore です|desu か|ka 。', '¿Es este?'), answer: 'u2-haisou', wrong: ['u3-madamada', 'u4-mizu'] },
      ],
    },
    {
      id: 'u4-l3',
      title: 'Pagar',
      kind: 'learn',
      phrases: ['u4-ikura', 'u4-gohyaku', 'u4-kaado'],
      respond: [
        { context: 'Quieres pagar con tarjeta.', npc: L('ありがとう|arigatou ございます|gozaimasu 。 ごひゃく|gohyaku えん|en です|desu 。', 'Gracias. Son 500 yenes.'), answer: 'u4-kaado', wrong: ['u4-irasshaimase', 'u4-keeki'] },
        { context: 'Trabajas en la caja y te preguntan el precio.', npc: 'u4-ikura', answer: 'u4-gohyaku', wrong: ['u4-kaado', 'u4-kore'] },
      ],
    },
    {
      id: 'u4-l4',
      title: 'A la mesa',
      kind: 'learn',
      phrases: ['u4-itadakimasu', 'u4-oishii', 'u4-gochisousama'],
      respond: [
        { npc: L('どう|dou です|desu か|ka 。', '¿Qué tal está?'), answer: 'u4-oishii', wrong: ['u4-itadakimasu', 'u4-ikura'] },
        { context: 'Has terminado de comer y te levantas.', npc: L('ありがとう|arigatou ございました|gozaimashita 。', '¡Muchas gracias!'), answer: 'u4-gochisousama', wrong: ['u4-itadakimasu', 'u4-irasshaimase'] },
      ],
    },
    {
      id: 'u4-c',
      title: 'Un café en Kioto',
      kind: 'conversation',
      conversation: {
        scene: 'Entras en una pequeña cafetería de Kioto con ganas de un café y algo dulce.',
        partner: { name: 'Camarera', avatar: '👩‍🍳', voice: 'f' },
        turns: [
          { npc: L('いらっしゃいませ|irasshaimase 。 ごちゅうもん|gochuumon は|wa 。', '¡Bienvenido/a! ¿Qué va a tomar?') },
          { me: { answer: 'u4-koohii', wrong: ['u4-gochisousama', 'u4-oishii'], hint: 'Quieres un café.' } },
          { npc: L('コーヒー|koohii です|desu ね|ne 。 ほか|hoka に|ni は|wa 。', 'Un café. ¿Algo más?') },
          { me: { answer: 'u4-keeki', wrong: ['u4-itadakimasu', 'u3-madamada'], hint: 'Te apetece algo dulce.' } },
          { npc: L('はい|hai 、 どうぞ|douzo 。', 'Aquí tiene.') },
          { me: { answer: 'u4-itadakimasu', wrong: ['u4-gochisousama', 'u4-irasshaimase'], hint: 'Vas a empezar a comer.' } },
          { npc: L('どう|dou です|desu か|ka 。', '¿Qué tal?') },
          { me: { answer: 'u4-oishii', wrong: ['u4-ikura', 'u2-iie'] } },
          { npc: L('よかった|yokatta 。', '¡Me alegro!') },
          { me: { answer: 'u4-ikura', wrong: ['u4-mizu', 'u2-hajimemashite'], hint: 'Es hora de pagar.' } },
          { npc: L('はっぴゃく|happyaku えん|en です|desu 。', 'Son 800 yenes.') },
          { me: { answer: 'u4-kaado', wrong: ['u4-gohyaku', 'u4-oishii'], hint: 'Quieres pagar con tarjeta.' } },
          { npc: L('はい|hai 、 どうぞ|douzo 。 ありがとう|arigatou ございました|gozaimashita ！', 'Sí, claro. ¡Muchas gracias!') },
          { me: { answer: 'u4-gochisousama', wrong: ['u4-itadakimasu', 'u1-ohayou'] } },
        ],
      },
    },
  ],
  guide: [
    {
      title: 'Pedir: を ください (…, por favor)',
      body: 'Cosa + を ください = «(dame) cosa, por favor». を marca el objeto y se pronuncia «o».',
      examples: [{ jp: 'おちゃを ください。', ro: 'ocha o kudasai.', es: 'Un té, por favor.' }],
    },
    {
      title: 'これ, それ, あれ (esto, eso, aquello)',
      body: 'これ es «esto» (cerca de ti), それ «eso» (cerca del otro) y あれ «aquello» (lejos de los dos).',
    },
    {
      title: 'Precios',
      body: 'ひゃく = 100, せん = 1000. Algunos cambian de sonido: さんびゃく (300), ろっぴゃく (600), はっぴゃく (800). Detrás va えん (yen).',
      examples: [{ jp: 'ごひゃくえんです。', ro: 'gohyaku en desu.', es: 'Son 500 yenes.' }],
    },
    {
      title: 'Antes y después de comer',
      body: 'いただきます (lo recibo con gratitud) al empezar y ごちそうさまでした (gracias por la comida) al terminar. Se dicen siempre, también en casa.',
    },
  ],
};
