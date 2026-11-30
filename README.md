# NiponPlay

Aprende japonés conversacional jugando. Lecciones cortas, diálogos reales, rachas diarias y logros.
Pensada para Android: se instala como app desde el navegador y funciona sin conexión.

```bash
npm install
npm run dev      # http://localhost:5174 (también accesible desde el móvil en la misma red)
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` (incluye el service worker) |
| `npm run preview` | Sirve el build para probarlo |
| `npm run verify` | **Valida el contenido y simula un recorrido completo** |
| `npm run icons` | Regenera los iconos PNG de la app |

---

## Instalar en Android

La app es una PWA: no pasa por Google Play.

1. Abre la web publicada en **Chrome** (tiene que ser HTTPS; GitHub Pages lo es).
2. Toca **Instalar** en el aviso de la app, o en el menú ⋮ → **Instalar aplicación**.
3. Aparece en el cajón de apps con su icono y se abre a pantalla completa.

Tras la primera visita todo queda en caché y funciona sin conexión. Cada vez que se publica una
versión nueva, la app se actualiza sola al abrirla con conexión.

> En la red local (`http://192.168.x.x:5174`) se puede probar, pero Chrome no instala la app ni
> activa el modo sin conexión porque no es HTTPS.

### Despliegue

Cada push a `main` ejecuta `verify` y `build` y publica `dist/` en GitHub Pages
([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). Hay que activar una vez
**Settings → Pages → Source: GitHub Actions**.

## Voz

No hay ficheros de audio: las frases se leen con la síntesis de voz del propio teléfono
(Web Speech API). En Android usa los *Servicios de voz de Google*; si no suena en japonés:

**Ajustes → Sistema → Idiomas → Salida de texto a voz → Servicios de voz de Google ⚙️ →
Instalar datos de voz → Japonés**.

Sin voz japonesa la app funciona igual, solo desaparecen los ejercicios de escucha. Los efectos de
acierto y fallo se sintetizan con Web Audio, y al fallar el móvil vibra.

## Cómo se aprende

7 unidades orientadas a situaciones, cada una con 4 lecciones y una **conversación** final:

| Unidad | Situación |
|---|---|
| あいさつ | Saludar, dar las gracias, despedirse |
| じこしょうかい | Presentarse, profesión, sí / no |
| しゅっしん | País, nacionalidad, idiomas, cumplidos |
| カフェで | Pedir, preguntar el precio, pagar, comer |
| みちを きく | Preguntar el camino, entender indicaciones |
| すきな もの | Gustos, aficiones, invitar |
| じかんと やくそく | La hora, quedar con alguien |

Cada unidad tiene una **guía** con la gramática justa (partículas, negación, invitaciones…).

### Tipos de ejercicio

| Tipo | Qué pide |
|---|---|
| `intro` | Presenta una frase nueva con su lectura, traducción y una nota de uso |
| `pickMeaning` | Elegir el significado de una frase en japonés |
| `pickJapanese` | Elegir cómo se dice algo en japonés |
| `listen` | Elegir lo que se ha oído (solo con voz japonesa) |
| `build` | Ordenar fichas para formar la frase, con fichas de distracción |
| `fill` | Completar el hueco con la partícula correcta |
| `match` | Unir parejas japonés–español |
| `respond` | Alguien te dice algo en una situación concreta: elige qué contestar |
| `conversation` | Diálogo de varios turnos con un personaje |

Los ejercicios se **generan** a partir de las frases de cada lección
([src/engine/lessonBuilder.ts](src/engine/lessonBuilder.ts)); solo los diálogos se escriben a mano.
Un fallo vuelve al final de la lección hasta acertarlo.

### Progreso

- **XP**: 10 por lección, 15 por conversación, 8 por repaso, +5 si no hay fallos. El nivel sube con la XP.
- **Objetivo diario** configurable (10, 20, 30 o 50 XP).
- **Racha**: días seguidos con al menos una lección. Cada 7 días se gana un **protector** (máx. 2)
  que se gasta solo si un día no practicas.
- **Logros**: 17, desde la primera lección hasta completar todas las unidades.
- **Repaso inteligente**: prioriza las frases con más fallos y las menos vistas.

Todo se guarda en el propio dispositivo (`localStorage`). Desde el perfil se puede exportar e
importar una copia en JSON para cambiar de móvil.

## Añadir contenido

Las unidades están en [src/data/units/](src/data/units/). Una frase se escribe en notación compacta,
con fichas separadas por espacios en formato `kana|romaji` y la puntuación suelta:

```ts
P('u2-iie', 'いいえ|iie 、 がくせい|gakusei じゃ|ja ありません|arimasen', 'No, no soy estudiante'),
```

Las fichas son las piezas del ejercicio de ordenar, y las partículas (`は|wa`, `を|o`…) se
convierten automáticamente en huecos. Después de tocar el contenido:

```bash
npm run verify
```

Comprueba ids, traducciones repetidas (que harían ambigua una pregunta), que ningún diálogo use una
frase antes de enseñarla, genera cada lección con 40 semillas para asegurar que todas las preguntas
tienen una única respuesta válida y simula el recorrido completo con rachas y logros.

## Estructura

```
src/
├── data/          contenido: unidades, logros, notación de frases
├── engine/        lógica pura: generador de ejercicios, rachas, XP, progreso
├── services/      voz, sonidos, guardado, instalación y service worker
├── state/         estado global y rutas (#/leccion/u1-l1…)
├── components/    ejercicios y piezas de interfaz
└── screens/       camino, lección, práctica, logros, perfil, guía, bienvenida
```

React + TypeScript + Vite, sin más dependencias en producción.
