/**
 * Mensajes de ánimo personalizados con el nombre del usuario.
 *
 * En las plantillas, `{n}` es el vocativo: se convierte en «, Nombre» o desaparece si no
 * hay nombre, así que va siempre justo antes de un signo de puntuación
 * («¡Bien hecho{n}!» → «¡Bien hecho, Ana!» / «¡Bien hecho!»).
 */
import type { Rng } from './random';

export interface Cheer {
  /** Expresión japonesa que acompaña al mensaje (opcional). */
  jp?: string;
  ro?: string;
  es: string;
}

export type CheerEvent = 'learn' | 'kana' | 'conversation' | 'practice' | 'story' | 'curiosity' | 'exam';

/** Largo máximo del nombre: cabe en los títulos sin romper la maqueta. */
export const NAME_MAX = 20;

/** Nombre limpio: sin espacios sobrantes y con un largo razonable. */
export const cleanName = (raw: string) => raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX).trim();

/** Rellena el vocativo de una plantilla. */
export const personalize = (template: string, name: string) => template.replaceAll('{n}', name ? `, ${name}` : '');

const POOLS: Record<CheerEvent, Cheer[]> = {
  learn: [
    { jp: 'よくできました', ro: 'yoku dekimashita', es: '¡Bien hecho{n}! Una estación más en tu viaje.' },
    { jp: 'いいね', ro: 'ii ne', es: '¡Así se hace{n}! Cada frase nueva te acerca a conversar de verdad.' },
    { jp: 'その調子', ro: 'sono choushi', es: '¡Sigue así{n}! Ya le vas cogiendo el ritmo.' },
    { jp: '一歩ずつ', ro: 'ippo zutsu', es: 'Paso a paso{n}. Hoy sabes más japonés que ayer.' },
    { es: 'Poco a poco{n}, el japonés va sonando cada vez más tuyo.' },
  ],
  kana: [
    { jp: '読める！', ro: 'yomeru!', es: '¡Ya puedes leer un poco más{n}!' },
    { jp: 'いいね', ro: 'ii ne', es: '¡Caracteres nuevos en el bolsillo{n}!' },
    { es: 'Con cada carácter que aprendes{n}, el japonés escrito es un poco menos misterioso.' },
    { jp: 'その調子', ro: 'sono choushi', es: '¡Sigue así{n}! Pronto leerás sin ayuda del romaji.' },
  ],
  conversation: [
    { jp: '話せたね', ro: 'hanaseta ne', es: '¡Has mantenido una conversación en japonés{n}!' },
    { jp: '上手', ro: 'jouzu', es: '¡Qué bien te defiendes{n}! Esa charla la has llevado tú.' },
    { jp: 'すごい', ro: 'sugoi', es: 'Ya no solo repites frases{n}: conversas.' },
    { es: 'Así se prepara quien va a hablar con gente de verdad{n}. ¡Muy bien!' },
  ],
  practice: [
    { jp: '継続は力なり', ro: 'keizoku wa chikara nari', es: 'La constancia es poder{n}. Esas frases ya no se te escapan.' },
    { jp: 'お疲れさま', ro: 'otsukaresama', es: '¡Buen trabajo{n}! Lo que repasas hoy, lo recuerdas mañana.' },
    { es: '¡Repaso hecho{n}! La memoria se entrena como un músculo.' },
  ],
  curiosity: [
    { jp: 'なるほど', ro: 'naruhodo', es: 'Ahora ya lo sabes{n}: una curiosidad más y unas palabras nuevas.' },
    { jp: 'へえ', ro: 'hee', es: '¡Japón ya te sorprende un poco menos{n}!' },
    { es: 'Cultura y vocabulario en el mismo viaje{n}. ¡Muy bien!' },
  ],
  exam: [
    { jp: '合格', ro: 'goukaku', es: '¡Aprobado{n}! Esa línea ya la llevabas en el bolsillo.' },
    { jp: 'さすが', ro: 'sasuga', es: '¡Se nota que ya sabías{n}! Sigues el viaje unas estaciones más adelante.' },
    { es: 'Línea saltada{n}. Sus frases entran en tu repaso para que no se olviden.' },
  ],
  story: [
    { jp: '読めた！', ro: 'yometa!', es: '¡Has leído una historia entera en japonés{n}!' },
    { jp: '面白かった？', ro: 'omoshirokatta?', es: '¿Te ha gustado{n}? Leer historias es la mejor forma de fijar lo aprendido.' },
    { es: 'Otra historia para tu colección{n}. Cada lectura te hace más rápido.' },
  ],
};

/** Sin un fallo (no se usa en las historias, que tienen sus propios mensajes). */
const PERFECT: Cheer[] = [
  { jp: '完璧', ro: 'kanpeki', es: 'Perfecto{n}. Ni un solo fallo.' },
  { jp: 'すごい', ro: 'sugoi', es: '¡Increíble{n}! Lo tienes dominado.' },
  { jp: '天才', ro: 'tensai', es: '¡Impecable{n}! Así da gusto.' },
];

/** Superada, pero con bastantes fallos: se anima a seguir sin quitarle mérito. */
const TOUGH: Cheer[] = [
  { jp: '頑張ったね', ro: 'ganbatta ne', es: '¡Te lo has currado{n}! Los fallos de hoy son los aciertos de mañana.' },
  { jp: '七転び八起き', ro: 'nana korobi ya oki', es: 'Cae siete veces, levántate ocho. ¡Superada{n}!' },
  { es: 'Equivocarse es parte de aprender{n}. Lo importante es que has llegado al final.' },
];

/** Precisión por debajo de la cual se usan los mensajes de «te lo has currado». */
const TOUGH_BELOW = 0.7;

/** Mensaje de ánimo al terminar una sesión. */
export function sessionCheer(event: CheerEvent, accuracy: number, name: string, rng: Rng = Math.random): Cheer {
  const pool = event !== 'story' && accuracy >= 1 ? PERFECT : event !== 'story' && accuracy < TOUGH_BELOW ? TOUGH : POOLS[event];
  const c = pool[Math.floor(rng() * pool.length)];
  return { ...c, es: personalize(c.es, name) };
}

/** Subtítulo de la pantalla de racha. */
export function streakCheer(days: number, name: string): string {
  if (days === 1) return personalize('Vuelve mañana para empezar tu racha{n}.', name);
  if (days % 100 === 0) return personalize(`¡${days} días{n}! Eso ya no es una racha: es un estilo de vida.`, name);
  if (days === 30) return personalize('¡Un mes entero sin fallar{n}! La constancia es tu superpoder.', name);
  if (days % 7 === 0) return personalize(`¡${days / 7 === 1 ? 'Una semana entera' : `${days / 7} semanas seguidas`}{n}! Cada día suma.`, name);
  return personalize('Cada día que practicas suma un sello más{n}.', name);
}

/** Saludo de la pantalla principal según la hora. */
export function greeting(name: string, now = new Date()): { jp: string; ro: string; es: string } {
  const h = now.getHours();
  const base =
    h >= 5 && h < 12
      ? { jp: 'おはよう', ro: 'ohayou', es: 'Buenos días' }
      : h >= 12 && h < 20
        ? { jp: 'こんにちは', ro: 'konnichiwa', es: 'Buenas tardes' }
        : { jp: 'こんばんは', ro: 'konbanwa', es: 'Buenas noches' };
  return { ...base, es: personalize(`${base.es}{n}`, name) };
}
