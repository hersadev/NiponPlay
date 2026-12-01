import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u19: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u19-miteru', 'みて|mite いる|iru だけ|dake です|desu', 'Solo estoy mirando', 'Para que el dependiente sepa que no necesitas ayuda de momento.'),
    P('u19-shatsu', 'この|kono シャツ|shatsu 、 いい|ii ね|ne', '¡Qué bonita esta camisa!'),
    P('u19-iro', 'ほか|hoka の|no いろ|iro は|wa あります|arimasu か|ka', '¿La tienen en otro color?'),
    P('u19-kuro', 'くろ|kuro は|wa あります|arimasu か|ka', '¿La tienen en negro?'),
    P('u19-size', 'エム|emu サイズ|saizu は|wa あります|arimasu か|ka', '¿Hay talla M?'),
    P('u19-ookii', 'ちょっと|chotto おおきい|ookii です|desu', 'Me queda un poco grande'),
    P('u19-chiisai', 'ちょっと|chotto ちいさい|chiisai です|desu', 'Me queda un poco pequeño'),
    P('u19-hitotsuue', 'ひとつ|hitotsu うえ|ue の|no サイズ|saizu を|o ください|kudasai', 'Una talla más, por favor', 'Las tallas japonesas suelen ser más pequeñas que las europeas.'),
    P('u19-shichaku', 'しちゃく|shichaku して|shite も|mo いい|ii です|desu か|ka', '¿Me lo puedo probar?', 'En el probador te quitas los zapatos, y a veces te dan una funda para la cara para no manchar la ropa de maquillaje.'),
    P('u19-pittari', 'ぴったり|pittari です|desu', 'Me queda perfecto'),
    P('u19-kangaemasu', 'ちょっと|chotto かんがえます|kangaemasu', 'Me lo pensaré', 'La forma educada de irte sin comprar.'),
    P('u19-koreni', 'これ|kore に|ni します|shimasu', 'Me quedo con esto'),
    P('u19-menzei', 'めんぜい|menzei で|de おねがいします|onegaishimasu', 'Con tax free, por favor', 'En las tiendas con el cartel «TAX FREE», los turistas recuperan el 10 % de impuesto enseñando el pasaporte.'),
    P('u19-fukuro', 'ふくろ|fukuro は|wa いりません|irimasen', 'No necesito bolsa', 'Desde 2020 las bolsas de plástico se cobran, así que siempre te lo preguntarán.'),
  ],
  respond: {
    'u19-l1': [
      { context: 'Un dependiente se te acerca, pero no buscas nada concreto.', npc: L('なにか|nanika おさがし|osagashi です|desu か|ka 。', '¿Busca algo?'), answer: 'u19-miteru', wrong: ['u19-kuro', 'u19-shatsu'] },
      { context: 'Te gusta la camiseta, pero no el color.', npc: L('こちら|kochira 、 にんき|ninki です|desu よ|yo 。', 'Esta es muy popular.'), answer: 'u19-iro', wrong: ['u19-miteru', 'u19-shatsu'] },
    ],
    'u19-l2': [
      { context: 'Sales del probador. La camiseta te queda grande.', npc: L('いかが|ikaga です|desu か|ka 。', '¿Qué tal le queda?'), answer: 'u19-ookii', wrong: ['u19-chiisai', 'u19-size'] },
      { context: 'Te pruebas unos pantalones y te quedan pequeños.', npc: L('サイズ|saizu は|wa どう|dou です|desu か|ka 。', '¿Qué tal de talla?'), answer: 'u19-chiisai', wrong: ['u19-ookii', 'u19-size'] },
    ],
    'u19-l3': [
      { context: 'Has encontrado unos pantalones y quieres probártelos.', npc: L('どうぞ|douzo 、 ごゆっくり|goyukkuri 。', 'Adelante, tómese su tiempo.'), answer: 'u19-shichaku', wrong: ['u19-pittari', 'u19-kangaemasu'] },
      { context: 'Te queda bien, pero es carísimo y no lo tienes claro.', npc: L('いかが|ikaga です|desu か|ka 。', '¿Qué tal le queda?'), answer: 'u19-kangaemasu', wrong: ['u19-shichaku', 'u19-miteru'] },
    ],
    'u19-l4': [
      { context: 'Te decides por la camiseta negra.', npc: L('どれ|dore に|ni します|shimasu か|ka 。', '¿Con cuál se queda?'), answer: 'u19-koreni', wrong: ['u19-fukuro', 'u19-menzei'] },
      { context: 'Eres turista y llevas el pasaporte.', npc: L('ぜんぶ|zenbu で|de いちまん|ichiman えん|en です|desu 。', 'Son 10 000 yenes en total.'), answer: 'u19-menzei', wrong: ['u19-koreni', 'u19-pittari'] },
    ],
  },
  turns: {
    'u19-c': [
        { npc: L('いらっしゃいませ|irasshaimase ！ なにか|nanika おさがし|osagashi です|desu か|ka 。', '¡Bienvenido/a! ¿Busca algo?') },
        { me: { answer: 'u19-miteru', wrong: ['u19-pittari', 'u19-koreni'], hint: 'De momento solo miras.' } },
        { npc: L('どうぞ|douzo 、 ごゆっくり|goyukkuri 。', 'Adelante, tómese su tiempo.') },
        { me: { answer: 'u19-shichaku', wrong: ['u19-fukuro', 'u19-menzei'], hint: 'Has encontrado una camisa que te gusta.' } },
        { npc: L('はい|hai 、 どうぞ|douzo 。 … いかが|ikaga です|desu か|ka 。', 'Claro, adelante. … ¿Qué tal le queda?') },
        { me: { answer: 'u19-ookii', wrong: ['u19-kuro', 'u19-miteru'], hint: 'Te queda grande.' } },
        { npc: L('じゃあ|jaa 、 エス|esu サイズ|saizu は|wa どう|dou です|desu か|ka 。', 'Entonces, ¿qué tal una S?') },
        { me: { answer: 'u19-pittari', wrong: ['u19-iro', 'u19-hitotsuue'], hint: 'Esta vez te queda bien.' } },
        { npc: L('ありがとう|arigatou ございます|gozaimasu 。 ふくろ|fukuro は|wa ごりよう|goriyou です|desu か|ka 。', 'Gracias. ¿Va a querer bolsa?') },
        { me: { answer: 'u19-fukuro', wrong: ['u19-shatsu', 'u19-kangaemasu'], hint: 'Llevas tu propia bolsa.' } },
    ],
  },
};

export default text;
