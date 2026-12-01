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
| `npm run og` | Regenera la imagen que se ve al compartir el enlace (`public/og-image.png`, necesita Chrome) |

---

## Instalar en Android

La app es una PWA: no pasa por Google Play.

1. Abre la web publicada en **Chrome** (tiene que ser HTTPS; GitHub Pages lo es).
2. Toca **Instalar** en el aviso de la app, o en el menú ⋮ → **Instalar aplicación**.
3. Aparece en el cajón de apps con su icono y se abre a pantalla completa.

### Instalar en iPhone o iPad

En iOS no hay aviso de instalación: en la pantalla principal se explica cómo hacerlo.

1. Abre la web en **Safari** (desde el navegador de Instagram, TikTok… no se puede: la app avisa).
2. Toca **Compartir** y elige **«Añadir a pantalla de inicio»**.

Conviene instalarla: Safari **borra los datos de las webs que no se abren en 7 días**, y con ellos el
progreso. Instalada no los borra. Mientras no lo esté, el aviso de copia de seguridad sale a los 3 días
en vez de a los 10, y el perfil lo recuerda.

Tras la primera visita todo queda en caché y funciona sin conexión. Cada vez que se publica una
versión nueva, la app se actualiza sola al abrirla con conexión.

**Modo oscuro**: en Perfil → Ajustes → Tema se elige **Auto** (sigue el modo del móvil o del
ordenador, también si cambia con la app abierta), **Claro** u **Oscuro**. El tema se aplica antes de
pintar la página, así que no hay destello claro al abrir, y la barra de estado del móvil cambia de
color con él.

> En la red local (`http://192.168.x.x:5174`) se puede probar, pero Chrome no instala la app ni
> activa el modo sin conexión porque no es HTTPS.

### Despliegue

Cada push a `main` ejecuta `verify` y `build` y publica `dist/` en GitHub Pages
([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). Hay que activar una vez
**Settings → Pages → Source: GitHub Actions**.

## Voz

Por defecto las frases se leen con la **voz japonesa del propio móvil** (Web Speech API; en Android,
los *Servicios de voz de Google*). Si no suena en japonés:

**Ajustes → Sistema → Idiomas → Salida de texto a voz → Servicios de voz de Google ⚙️ →
Instalar datos de voz → Japonés**.

- El botón 🐢 lee la frase más despacio y en el perfil se ajusta la velocidad normal.
- Sin voz japonesa la app funciona igual, pero sin los ejercicios de escucha.

### Voces grabadas (opcional)

En **Perfil → Ajustes → Voces grabadas** se puede cambiar a voces generadas con
[VOICEVOX](https://voicevox.hiroshiba.jp/) y guardadas como MP3 en `public/audio/` (~800 audios,
unos 8 MB). Con ellas el 🐢 baja la velocidad al 65 % sin cambiar el tono, y desde el perfil se
pueden descargar todas para usar la app sin conexión.

| Voz | Quién la usa |
|---|---|
| VOICEVOX:冥鳴ひまり | Frases de las lecciones, tus respuestas, personajes femeninos |
| VOICEVOX:玄野武宏 | Personajes masculinos y la narración de las historias |

Ambas permiten uso comercial y no comercial **con el crédito visible**, que está en Perfil → Créditos.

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
y dictados pendientes en ejercicios de lectura con las mismas opciones, así no se pierde progreso. El audio
vuelve solo al acabar la pausa, o antes desde el mismo botón o desde el perfil.

## Cómo se aprende

11 unidades orientadas a situaciones, cada una con 4 lecciones y una **conversación** final:

| Unidad | Situación |
|---|---|
| あいさつ | Saludar, dar las gracias, despedirse |
| じこしょうかい | Presentarse, profesión, sí / no |
| しゅっしん | País, nacionalidad, idiomas, cumplidos |
| カフェで | Pedir, preguntar el precio, pagar, comer |
| みちを きく | Preguntar el camino, entender indicaciones |
| すきな もの | Gustos, aficiones, invitar |
| じかんと やくそく | La hora, quedar con alguien |
| オタクの せかい | Manga, anime, compras en Akihabara, fotos a cosplayers |
| ホテルで | Check-in, horarios, pedir cosas, avisar de problemas |
| あやまる | Disculparse según la situación y responder a una disculpa |
| けしき | Describir paisajes, estaciones y el tiempo |

Cada unidad tiene una **guía** con la gramática justa (partículas, negación, invitaciones…).

### La bienvenida: primero se prueba

Lo primero que ve alguien nuevo es la portada con **«Probar mi primera lección»**: la lección A01 de
verdad (unos 2 minutos, sin vidas), antes de rellenar nada. Cuenta como hecha y termina con su
billete. Después solo se pregunta el nombre, el ritmo diario y se comprueba la voz, y se empieza con
romaji, como quien no sabe nada. Quien ya sabe algo toca **«Ya sé algo de japonés»** y elige su nivel.

### Primeros pasos (para quien empieza de cero)

Por el camino de «Ya sé algo de japonés» se pregunta **cuánto japonés sabes** y se ajusta la forma de mostrarlo:

| Respuesta | Romaji | Kanji |
|---|---|---|
| Nada, empiezo de cero | Sí | No (y se enseñan los tres sistemas de escritura) |
| Leo hiragana y katakana | No | No |
| También algo de kanji | No | Sí, con furigana |

La pantalla **Primeros pasos** (`#/basicos`) explica hiragana, katakana, kanji y romaji con una
frase que se puede desmontar pieza a pieza, **qué sistema se usa en cada situación**, lo que más
despista de la pronunciación, cuándo hablar de forma educada o de confianza, el camino recomendado
(con los ajustes de romaji y kanji a mano) y qué significan los kanji decorativos de la app. Se
ofrece en la ruta a quien empieza de cero con un aviso que, en el móvil, flota sobre la barra inferior
y acompaña al scroll hasta que se elige «Primeros pasos» o «Ya lo sé». Siempre se puede abrir desde
**Perfil → Ajustes → Primeros pasos**, y también desde las líneas de kana y cada guía.
Su contenido está en [src/data/basics.ts](src/data/basics.ts) y `npm run verify` comprueba que cada
ejemplo está escrito en el sistema que dice.

Mientras no se termine la línea ア, al presentar una frase con palabras en katakana se explica por qué
lo están (salvo si la nota de la frase ya lo dice).

### Hiragana y katakana

Encima de la ruta hay dos líneas opcionales para aprender a leer: **あ (hiragana, 12 estaciones)** y
**ア (katakana, 8 estaciones)**. No bloquean la ruta principal y se pueden hacer en cualquier orden.
Cada estación presenta unos caracteres, los practica (leerlos, buscarlos, oírlos, unir parejas),
repasa los anteriores que más se han fallado y termina con palabras que solo usan lo aprendido.
El botón **Tabla** muestra todos los caracteres de la línea; los aprendidos, en color.

Están en [src/data/kana.ts](src/data/kana.ts). La escucha de kana sueltos usa siempre la voz del móvil.

### Kanji

En **Perfil → Ajustes → Mostrar kanji**, las palabras que suelen escribirse con kanji aparecen así
(がくせい → 学生), con su lectura encima (**furigana**, que también se puede quitar). Es solo una forma
de mostrar el texto: los ejercicios, los audios y la corrección siguen funcionando con el kana.

La escritura de cada palabra está en [src/data/kanji.ts](src/data/kanji.ts), con la lectura de cada
kanji entre llaves: `食{た}べます`, `お茶{ちゃ}`. Si una palabra se escribe distinto según su
significado, la clave `kana#significado` tiene prioridad (`'ゆき#Yuki': ''` deja el nombre en kana).

### Historias

Al terminar cada línea se desbloquea una **historia** corta (11 en total): se lee y se escucha línea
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
| `dictation` | Dictado: oír la frase sin traducción y ordenar las fichas (solo con voz japonesa) |
| `trueFalse` | ¿Verdadero o falso?: decidir si una traducción corresponde a la frase |
| `word` | Completar la palabra que falta (no una partícula), eligiendo entre tres |
| `match` | Unir parejas japonés–español |
| `respond` | Alguien te dice algo en una situación concreta: elige qué contestar |
| `conversation` | Diálogo de varios turnos con un personaje |
| `write` | Escribir la frase con el teclado japonés o en romaji (se convierte solo a kana) |
| `speak` | Decir la frase en voz alta (reconocimiento de voz; necesita conexión) |
| `kanaIntro`, `kana` | Presentar caracteres y practicarlos: leer, buscar, escuchar y leer palabras |

Al **escribir**, vale cualquier forma de cada palabra: kana, katakana, los kanji del curso, los
números en cifras (3時) o tal como suena (こんにちわ). Para separar ん de una vocal en romaji, usa un
espacio o un apóstrofo: `shashin o`, `kon'ya`. Al **hablar** se acepta si alguna de las
transcripciones coincide o se parece mucho; tras dos intentos se puede seguir sin decirlo, y
**«No puedo hablar ahora»** cambia los ejercicios de hablar por otros durante 60 minutos.
Ninguno de los dos aparece en el desafío del omamori, para que un error del teclado o del
micrófono no haga perderlo. Ambos se pueden desactivar en el perfil.

Los ejercicios se **generan** a partir de las frases de cada lección
([src/engine/lessonBuilder.ts](src/engine/lessonBuilder.ts)); solo los diálogos se escriben a mano.
Un fallo vuelve al final de la lección hasta acertarlo.

Cada lección (también las de kana) empieza con **4 vidas** (♥ en la cabecera). Cada ejercicio
fallado resta una; en parejas y conversaciones, una sola por ejercicio aunque haya varios errores.
Al perder la cuarta, la lección se corta y hay que **empezarla desde el principio**, con
ejercicios nuevos. El repaso y el desafío del omamori no tienen vidas.

### Progreso

- **Puntos**: 10 por lección, 15 por conversación, 8 por repaso, +5 si no hay fallos.
- **Rango**: los puntos suben de nivel, y cada nivel es un rango como en las artes marciales:
  de 10級 (*jukkyū*) a 1級 y después 初段 (*shodan*), 二段…
- **Objetivo diario** configurable: 10, 20, 30 o 50 puntos.
- **Racha (連)**: días seguidos con al menos una lección; cada día practicado queda sellado con 済.
  Un **omamori** (amuleto, máx. 3) se gasta solo si un día no practicas. **Se desbloquean al completar
  las líneas A y B**. Desde entonces:
  - Se gana uno **cada 18 días** de racha.
  - Con el **desafío** (tocando el omamori de la cabecera): 10 preguntas seguidas sobre frases ya
    aprendidas; si aciertas todas, ganas uno. Solo se puede hacer **cuando no te queda ningún omamori**,
    como mucho se gana **uno cada 4 días**, y si fallas no se puede repetir hasta el día siguiente.
- **Cuaderno de sellos**: 22 sellos, desde la primera lección hasta completar todas las líneas.
- **Final de lección**: un billete (乗車券) con puntos, precisión y tiempo, sellado con 合格 o 満点.
  **Compartir billete** genera una imagen del billete y abre el menú de compartir del móvil con el
  enlace a la app; desde los 3 días de racha también se puede compartir la racha. En el ordenador
  descarga la imagen y copia el texto. Las imágenes se dibujan en [src/services/share.ts](src/services/share.ts).
- **Repaso inteligente**: prioriza las frases con más fallos y las menos vistas.

Todo se guarda en el propio dispositivo (`localStorage`). Tras la primera lección se pide al navegador
almacenamiento persistente, para que no lo borre si le falta espacio (se pide entonces y no en la
primera visita porque Firefox lo pregunta con un aviso). Desde el perfil se puede exportar e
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
tienen una única respuesta válida y simula el recorrido completo con rachas y logros. También
comprueba que cada kanji se lee como su kana, que las palabras de las lecciones de kana solo usan
caracteres ya aprendidos y que la corrección de lo escrito y lo hablado acepta y rechaza lo que debe.

## Estructura

```
src/
├── data/          contenido: unidades, logros, notación de frases
├── engine/        lógica pura: generador de ejercicios, kana, romaji, corrección, rachas, puntos
├── services/      voz, reconocimiento de voz, sonidos, guardado, instalación y service worker
├── state/         estado global y rutas (#/leccion/u1-l1…)
├── components/    ejercicios y piezas de interfaz
└── screens/       ruta, lección, repaso, sellos, perfil, guía, bienvenida
```

React + TypeScript + Vite, sin más dependencias en producción.
