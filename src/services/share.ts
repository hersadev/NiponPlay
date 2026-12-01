/**
 * Imagen para compartir el billete de fin de lección o la racha, dibujada en un canvas con
 * la estética de la app (siempre en claro: papel washi, tinta y bermellón).
 *
 * La imagen se prepara antes de tocar «Compartir»: Safari solo deja abrir el menú de
 * compartir justo después del toque, sin esperas de por medio.
 */

export type ShareCard =
  | {
      kind: 'ticket';
      /** «Lección completada», «Conversación superada»… */
      label: string;
      title: string;
      xp: number;
      accuracy: number;
      time: string;
      perfect: boolean;
      /** Rango nuevo conseguido en esta sesión, si lo hay (p. ej. «9級 (kyuukyuu)»). */
      rank?: string;
    }
  | { kind: 'streak'; days: number };

export interface PreparedShare {
  file: File;
  text: string;
}

const W = 1080;
const H = 1350;
const PAPER = '#f5f0e6';
const CARD = '#fffcf5';
const INK = '#1d2125';
const MUTED = '#6f6a60';
const LINE = '#e2d9c6';
const LINE_STRONG = '#cbbfa5';
const SHU = '#c8392b';
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Hiragino Sans', 'Noto Sans JP', sans-serif";
const SERIF = "'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', 'Noto Serif CJK JP', 'Source Han Serif JP', serif";

/** La dirección de la app tal como se está usando (sin la ruta interna #/…). */
export const appUrl = () => location.origin + location.pathname;

const font = (weight: number, size: number, family = SANS) => `${weight} ${size}px ${family}`;

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Parte el texto en líneas que quepan en `max` píxeles (como mucho `lines`, con «…»). */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number, lines: number): string[] {
  const words = text.split(' ');
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    const tryLine = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(tryLine).width <= max || !cur) cur = tryLine;
    else {
      out.push(cur);
      cur = w;
    }
  }
  if (cur) out.push(cur);
  if (out.length <= lines) return out;
  const kept = out.slice(0, lines);
  let lastLine = kept[lines - 1];
  while (lastLine && ctx.measureText(`${lastLine}…`).width > max) lastLine = lastLine.slice(0, -1);
  kept[lines - 1] = `${lastLine.trimEnd()}…`;
  return kept;
}

/** Sello hanko: doble círculo inclinado con el texto en vertical, como el de la app. */
function hanko(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, text: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-12 * Math.PI) / 180);
  ctx.globalAlpha = 0.92;
  ctx.strokeStyle = SHU;
  ctx.lineWidth = r * 0.07;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = r * 0.04;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = SHU;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = [...text];
  const size = chars.length > 1 ? r * 0.72 : r;
  ctx.font = font(800, size, SERIF);
  chars.forEach((ch, n) => ctx.fillText(ch, 0, (n - (chars.length - 1) / 2) * size * 1.02));
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Cabecera con el logo y el pie con la invitación y la dirección. */
async function frame(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  // Un marco fino, como el borde de una tarjeta impresa.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 3;
  roundRect(ctx, 36, 36, W - 72, H - 72, 30);
  ctx.stroke();

  const logo = await loadImage('icons/icon-192.png');
  const brandY = 150;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = font(800, 54);
  const brand = 'NiponPlay';
  const bw = ctx.measureText(brand).width;
  const total = (logo ? 84 + 22 : 0) + bw;
  let x = (W - total) / 2;
  if (logo) {
    ctx.drawImage(logo, x, brandY - 42, 84, 84);
    x += 84 + 22;
  }
  ctx.fillStyle = INK;
  ctx.fillText(brand, x, brandY);

  ctx.textAlign = 'center';
  ctx.fillStyle = SHU;
  ctx.font = font(700, 40, SERIF);
  ctx.fillText('にほんごで はなそう！', W / 2, H - 200);
  ctx.fillStyle = INK;
  ctx.font = font(700, 36);
  ctx.fillText('Aprende japonés jugando, gratis', W / 2, H - 140);
  ctx.fillStyle = MUTED;
  ctx.font = font(500, 30);
  ctx.fillText(appUrl().replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, H - 92);
}

function drawTicket(ctx: CanvasRenderingContext2D, c: Extract<ShareCard, { kind: 'ticket' }>) {
  const x = 110;
  const y = 270;
  const w = W - 220;
  const h = 700;
  const tearY = y + 400;

  ctx.fillStyle = CARD;
  roundRect(ctx, x, y, w, h, 34);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 3;
  ctx.stroke();

  const pad = 64;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const today = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  ctx.fillStyle = MUTED;
  ctx.font = font(600, 30, SERIF);
  ctx.fillText(`乗車券 · ${today}`, x + pad, y + 92);
  ctx.fillStyle = SHU;
  ctx.font = font(800, 34);
  ctx.fillText(c.label, x + pad, y + 160);
  ctx.fillStyle = INK;
  // El sello ocupa la esquina derecha: el título deja su sitio. Caben dos líneas grandes
  // antes del corte; si no basta, tres más pequeñas.
  const titleMax = w - pad - 280;
  ctx.font = font(800, 66);
  let lines = wrap(ctx, c.title, titleMax, 3);
  let lineH = 78;
  let firstY = y + 245;
  if (lines.length > 2) {
    ctx.font = font(800, 50);
    lines = wrap(ctx, c.title, titleMax, 3);
    lineH = 60;
    firstY = y + 232;
  }
  lines.forEach((line, n) => ctx.fillText(line, x + pad, firstY + n * lineH));

  hanko(ctx, x + w - 150, y + 150, 100, c.perfect ? '満点' : '合格');

  // Línea de corte, con las muescas de un billete troquelado.
  ctx.save();
  ctx.setLineDash([16, 14]);
  ctx.strokeStyle = LINE_STRONG;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 40, tearY);
  ctx.lineTo(x + w - 40, tearY);
  ctx.stroke();
  ctx.restore();
  for (const nx of [x, x + w]) {
    ctx.fillStyle = PAPER;
    ctx.beginPath();
    ctx.arc(nx, tearY, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(nx, tearY, 26, nx === x ? -Math.PI / 2 : Math.PI / 2, nx === x ? Math.PI / 2 : (3 * Math.PI) / 2);
    ctx.stroke();
  }

  const cols: [string, string][] = [
    ['PUNTOS', `+${c.xp}`],
    ['PRECISIÓN', `${Math.round(c.accuracy * 100)}%`],
    ['TIEMPO', c.time],
  ];
  ctx.textAlign = 'center';
  cols.forEach(([label, value], n) => {
    const cx = x + (w / 3) * (n + 0.5);
    ctx.fillStyle = MUTED;
    ctx.font = font(700, 28);
    ctx.fillText(label, cx, tearY + 100);
    ctx.fillStyle = INK;
    ctx.font = font(800, 72);
    ctx.fillText(value, cx, tearY + 190);
  });

  if (c.rank) {
    ctx.fillStyle = INK;
    ctx.font = font(700, 36);
    ctx.fillText(`Nuevo rango: ${c.rank}`, W / 2, y + h + 90);
  } else if (c.perfect) {
    ctx.fillStyle = MUTED;
    ctx.font = font(600, 34);
    ctx.fillText('満点 (manten): sin un solo fallo', W / 2, y + h + 90);
  }
}

function drawStreak(ctx: CanvasRenderingContext2D, days: number) {
  const cy = 640;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = SHU;
  ctx.font = font(800, 64, SERIF);
  ctx.fillText('連続', W / 2, 360);

  ctx.font = font(900, 300);
  const num = String(days);
  const nw = ctx.measureText(num).width;
  ctx.fillStyle = INK;
  ctx.fillText(num, W / 2 - 40, cy + 110);
  ctx.fillStyle = SHU;
  ctx.font = font(800, 110, SERIF);
  ctx.textAlign = 'left';
  ctx.fillText('日', W / 2 - 40 + nw / 2 + 16, cy + 110);

  ctx.textAlign = 'center';
  ctx.fillStyle = INK;
  ctx.font = font(800, 58);
  ctx.fillText(`${days} días seguidos`, W / 2, cy + 260);
  ctx.fillStyle = MUTED;
  ctx.font = font(600, 38);
  ctx.fillText('aprendiendo japonés', W / 2, cy + 320);

  hanko(ctx, W - 230, 360, 90, '済');
}

function shareText(c: ShareCard, url: string): string {
  if (c.kind === 'streak') return `Llevo ${c.days} días seguidos aprendiendo japonés con NiponPlay. ¿Te apuntas? ${url}`;
  const pct = Math.round(c.accuracy * 100);
  const how = c.perfect ? 'sin un solo fallo' : `con un ${pct} % de precisión`;
  return `«${c.title}»: ${c.label.toLowerCase()} en NiponPlay, ${how}. Aprende japonés jugando, gratis: ${url}`;
}

/** Dibuja la imagen y prepara el texto. Devuelve null si el navegador no puede dibujarla. */
export async function prepareShare(card: ShareCard): Promise<PreparedShare | null> {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    // Las fuentes del sistema ya están; esto solo espera a las que la página aún esté cargando.
    await document.fonts?.ready;
    await frame(ctx);
    if (card.kind === 'ticket') drawTicket(ctx, card);
    else drawStreak(ctx, card.days);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'));
    if (!blob) return null;
    const name = card.kind === 'streak' ? `niponplay-racha-${card.days}.png` : 'niponplay-billete.png';
    return { file: new File([blob], name, { type: 'image/png' }), text: shareText(card, appUrl()) };
  } catch {
    return null;
  }
}

/**
 * Abre el menú de compartir del móvil con la imagen y el texto. Donde no se pueden
 * compartir archivos (casi todos los navegadores de ordenador), descarga la imagen y
 * copia el texto con el enlace.
 */
export async function sharePrepared(p: PreparedShare): Promise<'shared' | 'cancelled' | 'downloaded'> {
  const withFile: ShareData = { files: [p.file], text: p.text };
  try {
    if (navigator.canShare?.(withFile)) {
      await navigator.share(withFile);
      return 'shared';
    }
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ text: p.text });
      return 'shared';
    }
  } catch (e) {
    if ((e as Error).name === 'AbortError') return 'cancelled';
    // Cualquier otro fallo: se descarga, como en el ordenador.
  }
  const url = URL.createObjectURL(p.file);
  const a = document.createElement('a');
  a.href = url;
  a.download = p.file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  try {
    await navigator.clipboard?.writeText(p.text);
  } catch {
    /* sin permiso para el portapapeles: queda la imagen */
  }
  return 'downloaded';
}
