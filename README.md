# NiponPlay

Aprende japonés conversacional jugando. Lecciones cortas, diálogos reales, rachas diarias y un
cuaderno de sellos. Pensada para Android: se instala como app desde el navegador y funciona sin conexión.

La ruta de aprendizaje es un plano de metro: cada unidad es una **línea** (A, B, C…) y cada lección
una **estación** numerada (A01, A02…). La estética es japonesa: papel washi, tinta, bermellón e
índigo, corrección con ◯ / ✕, sellos *hanko* al terminar y rangos 級 / 段.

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
| `npm run audio` | Genera los audios que falten con VOICEVOX (ver «Voz») |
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

Las frases suenan con **voces japonesas naturales generadas con [VOICEVOX](https://voicevox.hiroshiba.jp/)**
y guardadas como MP3 en `public/audio/` (~500 audios, unos pocos MB):

| Voz | Quién la usa |
|---|---|
| VOICEVOX:冥鳴ひまり | Frases de las lecciones, tus respuestas, personajes femeninos |
| VOICEVOX:玄野武宏 | Personajes masculinos y la narración de las historias |

Las dos permiten uso comercial y no comercial **con el crédito visible**, que está en Perfil → Créditos.

- El botón 🐢 reproduce el audio al 65 % de velocidad **sin cambiar el tono**. En el perfil se ajusta
  la velocidad normal (×0,7 a ×1,2).
- Los audios se guardan en caché al escucharlos. Desde el perfil se pueden **descargar todos** para
  usar la app sin conexión.
- Si faltase algún audio, se usa la voz del sistema como reserva.

### Regenerar los audios

Al añadir o cambiar frases hay que generar sus audios (solo se sintetizan los que faltan):

```bash
docker run --rm -p 50021:50021 voicevox/voicevox_engine:cpu-latest
npm run audio
```

El script compara la lectura del motor con el romaji del contenido y avisa si alguna palabra se
pronuncia de otra forma. `npm run verify` falla si falta algún audio.

### No puedo escuchar ahora

En los ejercicios de escucha hay un botón **«No puedo escuchar ahora»**, y en la cabecera de cada
lección un altavoz que hace lo mismo. Pausa el audio durante 60 minutos y convierte las escuchas
pendientes en ejercicios de lectura con las mismas opciones, así no se pierde progreso. El audio
vuelve solo al acabar la pausa, o antes desde el mismo botón o desde el perfil.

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

### Historias

Al terminar cada línea se desbloquea una **historia** corta (7 en total): se lee y se escucha línea
a línea, con voces distintas para cada personaje.

- **Cada palabra se puede tocar** para oírla y ver su lectura y significado.
- El botón **訳** muestra u oculta la traducción de todas las líneas.
- **Decisiones** (選): eliges qué decir y la historia reacciona; no hay respuesta incorrecta.
- **Preguntas de comprensión** (問): una respuesta correcta; los fallos bajan la precisión.

Están en [src/data/stories.ts](src/data/stories.ts). Cada palabra lleva su significado con la
notación `kana|romaji|significado` (con `_` como espacio): `おにぎり|onigiri|bola_de_arroz`.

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

- **Puntos**: 10 por lección, 15 por conversación, 8 por repaso, +5 si no hay fallos.
- **Rango**: los puntos suben de nivel, y cada nivel es un rango como en las artes marciales:
  de 10級 (*jukkyū*) a 1級 y después 初段 (*shodan*), 二段…
- **Objetivo diario** configurable: 10, 20, 30 o 50 puntos.
- **Racha (連)**: días seguidos con al menos una lección; cada día practicado queda sellado con 済.
  Un **omamori** (amuleto, máx. 3) se gasta solo si un día no practicas. Se gana cada 7 días de racha
  o con el **desafío**: al tocar el omamori de la cabecera, 10 preguntas seguidas sobre frases ya
  aprendidas; si aciertas todas, ganas uno. Si fallas una, no se puede repetir hasta el día siguiente.
- **Cuaderno de sellos**: 17 sellos, desde la primera lección hasta completar todas las líneas.
- **Final de lección**: un billete (乗車券) con puntos, precisión y tiempo, sellado con 合格 o 満点.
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
├── engine/        lógica pura: generador de ejercicios, rachas, puntos, progreso
├── services/      voz, sonidos, guardado, instalación y service worker
├── state/         estado global y rutas (#/leccion/u1-l1…)
├── components/    ejercicios y piezas de interfaz
└── screens/       ruta, lección, repaso, sellos, perfil, guía, bienvenida
```

React + TypeScript + Vite, sin más dependencias en producción.
