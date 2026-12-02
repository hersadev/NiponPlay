import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u8: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u8-manga', 'まんが|manga を|o よみます|yomimasu か|ka', '¿Lees manga?'),
    P('u8-mainichi', 'はい|hai 、 まいにち|mainichi よみます|yomimasu', 'Sí, leo todos los días'),
    P('u8-nihongode', 'にほんご|nihongo で|de アニメ|anime を|o みます|mimasu', 'Veo anime en japonés', 'で también indica el medio: にほんごで = «en japonés».'),
    P('u8-kyara', 'すきな|sukina キャラ|kyara は|wa だれ|dare です|desu か|ka', '¿Cuál es tu personaje favorito?', 'キャラ (kyara) viene del inglés «character».'),
    P('u8-oshi', 'この|kono キャラ|kyara が|ga おし|oshi です|desu', 'Este personaje es mi favorito', 'おし (推し) es tu personaje, ídolo o grupo favorito: el que «apoyas».'),
    P('u8-osusume', 'おすすめ|osusume の|no アニメ|anime は|wa なん|nan です|desu か|ka', '¿Qué anime me recomiendas?'),
    P('u8-kono', 'この|kono アニメ|anime が|ga おすすめ|osusume です|desu', 'Te recomiendo este anime'),
    P('u8-figyua', 'この|kono フィギュア|figyua は|wa いくら|ikura です|desu か|ka', '¿Cuánto cuesta esta figura?'),
    P('u8-genteiban', 'げんていばん|genteiban は|wa あります|arimasu か|ka', '¿Tenéis la edición limitada?', 'げんていばん = edición limitada. En Akihabara vuela.'),
    P('u8-urikire', 'もう|mou うりきれ|urikire です|desu', 'Ya se ha agotado'),
    P('u8-kosupure', 'コスプレ|kosupure 、 すごい|sugoi です|desu ね|ne', '¡Qué cosplay tan increíble!'),
    P('u8-shashin', 'しゃしん|shashin を|o とっても|tottemo いい|ii です|desu か|ka', '¿Puedo hacerte una foto?', 'Pide siempre permiso antes de fotografiar a un cosplayer.'),
    P('u8-iidesuyo', 'はい|hai 、 いい|ii です|desu よ|yo', 'Sí, claro'),
    P('u8-chotto', 'すみません|sumimasen 、 しゃしん|shashin は|wa ちょっと|chotto …', 'Perdona, las fotos mejor no', 'Dejar la frase a medias con ちょっと… es la forma educada de decir que no.'),
  ],
  respond: {
    'u8-l1': [
      { npc: 'u8-manga', answer: 'u8-mainichi', wrong: ['u8-nihongode', 'u7-sanji'] },
      {
        context: 'Prefieres el audio original.',
        npc: L('アニメ|anime は|wa えいご|eigo で|de みます|mimasu か|ka 。', '¿Ves el anime en inglés?'),
        answer: 'u8-nihongode',
        wrong: ['u8-mainichi', 'u6-sakkaa'],
      },
    ],
    'u8-l2': [
      { context: 'Le enseñas el llavero de tu personaje favorito.', npc: 'u8-kyara', answer: 'u8-oshi', wrong: ['u8-kono', 'u6-nattou'] },
      { npc: 'u8-osusume', answer: 'u8-kono', wrong: ['u8-manga', 'u5-asoko'] },
    ],
    'u8-l3': [
      { context: 'Quieres comprar una figura del escaparate.', npc: 'u4-irasshaimase', answer: 'u8-figyua', wrong: ['u8-urikire', 'u7-daijoubu'] },
      { context: 'Vendiste la última ayer.', npc: 'u8-genteiban', answer: 'u8-urikire', wrong: ['u8-figyua', 'u4-haidouzo'] },
    ],
    'u8-l4': [
      { context: 'Te apetece salir en la foto.', npc: 'u8-shashin', answer: 'u8-iidesuyo', wrong: ['u8-chotto', 'u8-urikire'] },
      { context: 'Hoy prefieres que no te hagan fotos.', npc: 'u8-shashin', answer: 'u8-chotto', wrong: ['u8-iidesuyo', 'u8-mainichi'] },
    ],
  },
  turns: {
    'u8-c': [
        { npc: L('こんにちは|konnichiwa ！', '¡Hola!') },
        { me: { answer: 'u8-kosupure', wrong: ['u8-urikire', 'u4-itadakimasu'], hint: 'Su disfraz te ha dejado sin palabras.' } },
        { npc: L('ありがとう|arigatou ございます|gozaimasu ！ アニメ|anime 、 すき|suki です|desu か|ka 。', '¡Gracias! ¿Te gusta el anime?') },
        { me: { answer: 'u6-anime', wrong: ['u8-chotto', 'u7-sanji'] } },
        { npc: 'u8-kyara' },
        { me: { answer: 'u8-oshi', wrong: ['u8-genteiban', 'u5-migi'], hint: 'Le enseñas el llavero de tu personaje favorito.' } },
        { npc: L('わあ|waa 、 わたし|watashi も|mo この|kono キャラ|kyara が|ga だいすき|daisuki です|desu ！', '¡Hala, a mí también me encanta ese personaje!') },
        { me: { answer: 'u8-shashin', wrong: ['u8-figyua', 'u8-mainichi'], hint: 'Quieres un recuerdo de este momento.' } },
        { npc: L('はい|hai 、 いい|ii です|desu よ|yo 。 ポーズ|poozu ！', '¡Claro! ¡Posando!') },
        { me: { answer: 'u1-arigatou', wrong: ['u4-gochisousama', 'u21-wakarimasen'] } },
    ],
  },
};

export default text;
