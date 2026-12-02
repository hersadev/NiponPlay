# NiponPlay

Aprende japonés conversacional jugando. Lecciones cortas, diálogos reales, historias ilustradas,
rachas diarias y un cuaderno de sellos. Pensada para Android: se instala como app desde el navegador
y funciona sin conexión.

**28 líneas · 139 estaciones · 390 frases · 11 historias · 17 curiosidades**, más dos líneas para
aprender a leer kana y otras dos con los kanji del JLPT N5 y N4.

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

### Portada de presentación

La web abre con una **portada** (qué es, capturas, «Empieza gratis», preguntas frecuentes) escrita
en HTML estático dentro de [index.html](index.html), para que los buscadores la lean: con las rutas
`#/` de la app no verían ningún contenido. Un guion en el `<head>` decide antes de pintar qué se
enseña: la portada a quien llega por primera vez, y la app directamente a quien ya tiene progreso, la
tiene instalada o abre un enlace a una pantalla (`#/historia/s1`). Tras tocar «Empieza gratis» ya no
vuelve a salir.

Las cifras y la lista de líneas de la portada las comprueba `npm run verify`. Las capturas están en
`public/landing/`. Para que Google la encuentre antes, conviene dar de alta la web en
[Search Console](https://search.google.com/search-console) y enviar `sitemap.xml`.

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
[VOICEVOX](https://voicevox.hiroshiba.jp/) y guardadas como MP3 en `public/audio/` (~1300 audios,
unos 13 MB). El índice de audios solo se descarga si se activan. Con ellas el 🐢 baja la velocidad al 65 % sin cambiar el tono, y desde el perfil se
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

La ruta tiene **28 líneas** orientadas a situaciones. Cada una tiene 4 lecciones y una
**conversación** final (la D, más corta, tiene 3), y una **guía** con la gramática justa (partículas, negación, invitaciones…)
y los puntos del JLPT N5 que trabaja.

| Línea | | Situación |
|---|---|---|
| A | あいさつ | Saludar, dar las gracias, despedirse |
| B | じこしょうかい | Presentarse, profesión, sí / no |
| C | しゅっしん | País, nacionalidad, idiomas, cumplidos |
| D | わからない とき | Pedir que te repitan, más despacio o por escrito, y preguntar qué significa algo |
| E | かぞく | Hablar de tu familia (はは, ちち) y preguntar por la de otros (おかあさん, おとうさん), hermanos, edades |
| F | カフェで | Pedir, preguntar el precio, pagar, comer |
| G | みちを きく | Preguntar el camino, entender indicaciones, pedir ayuda si te pierdes |
| H | すきな もの | Gustos, aficiones, invitar |
| I | じかんと やくそく | La hora, quedar con alguien |
| J | ことわりかた | Decir que no con tacto: ちょっと…, また こんど, にがてで, y reconocer un «no» indirecto |
| K | オタクの せかい | Manga, anime, compras en Akihabara, fotos a cosplayers |
| L | ホテルで | Check-in, horarios, pedir cosas, avisar de problemas |
| M | あやまる | Disculparse según la situación y responder a una disculpa |
| N | けしき | Describir paisajes, estaciones y el tiempo |
| O | くらべる | Adjetivos en negativo y en pasado (たかくない, おいしかった, きれいでした) y comparar: より, どちらが, の ほうが, いちばん |
| P | タメぐち | El japonés informal de los amigos, los mensajes y las series |
| Q | ふつうけい | Verbos en forma simple: diccionario, negativa en ない, pasado en た |
| R | どうして・いつ | Dar motivos con から y ordenar en el tiempo: とき, まえに, あとで |
| S | だいがくと バイト | Universidad, exámenes y un trabajo a tiempo parcial |
| T | れんらくさき | Pasar el LINE, contestar mensajes, quedar por chat |
| U | いざかや | Una noche en la taberna: pedir, brindar, pagar entre amigos |
| V | でんしゃと ちかてつ | Billetes, tarjetas IC, transbordos y taxis |
| W | くすりやと びょういん | Farmacia y médico: explicar qué te pasa y pedir ayuda |
| X | こまった とき | Objetos perdidos y 交番, trenes con retraso o cancelados, y qué hacer en un terremoto |
| Y | ふくを かう | Comprar ropa: tallas, colores, probador y tax free |
| Z | レジで | Entender lo que te preguntan al pagar en el konbini: bolsa, calentar, palillos, puntos, cambio |
| AA | レストランで | Comer fuera: máquina de tickets, ramen a tu gusto, alergias y dieta |
| AB | にほんで くらす | Vivir en Japón con una Working Holiday: 区役所, tarjeta de residencia, SIM, banco, piso y basura |

Tras la Z, las letras siguen como las columnas de una hoja de cálculo: AA, AB… La guía de la G
explica **cómo se forma la て** a partir de la forma en ます (las sílabas い/ち/り → って,
み/び/に → んで, き → いて…, los verbos en る y los dos irregulares), porque desde ahí la usan
casi todas las líneas.

### Saltar líneas con un examen

Las estaciones se desbloquean de una en una, pero quien ya sabe algo no tiene que hacerlas todas.
En la línea de la próxima estación hay un **examen**: 12 preguntas sobre sus frases, repartidas
entre sus lecciones. Si no fallas más de 2, la línea queda hecha (sus estaciones salen como
«Saltada»), se celebra como completada y sus frases entran en el repaso repartidas en los días
siguientes; lo fallado vuelve al día siguiente. Se pueden saltar varias líneas seguidas, y las
lecciones saltadas se pueden hacer cuando se quiera.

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

Al terminar las dos, la celebración propone **quitar el romaji** con un botón, y deja volver a
activarlo en el mismo sitio (o en Perfil → Ajustes). Si solo se ha terminado una, avisa de que se
propondrá al acabar la otra.

Están en [src/data/kana.ts](src/data/kana.ts). La escucha de kana sueltos usa siempre la voz del móvil.

### Kanji

Debajo de las de kana hay dos líneas de kanji: **字 (los 95 kanji del N5, 12 estaciones)** y
**漢 (los 167 del N4, 17 estaciones, que se abre al terminar la del N5)**. Cada estación presenta
unos kanji con su significado, sus lecturas y una palabra de ejemplo, y los practica (significado,
buscar el kanji, leer palabras). El esqueleto de cada estación (sus kanji y sus palabras) está en
[src/data/kanjiLine.ts](src/data/kanjiLine.ts) y el resto, en [src/data/kanjiText.ts](src/data/kanjiText.ts).

En **Perfil → Ajustes → Mostrar kanji**, las palabras que suelen escribirse con kanji aparecen así
(がくせい → 学生), con su lectura encima (**furigana**, que también se puede quitar). Es solo una forma
de mostrar el texto: los ejercicios, los audios y la corrección siguen funcionando con el kana.

La escritura de cada palabra está en [src/data/kanjiDict.ts](src/data/kanjiDict.ts), con la lectura de cada
kanji entre llaves: `食{た}べます`, `お茶{ちゃ}`. Si una palabra se escribe distinto según su
significado, la clave `kana#significado` tiene prioridad (`'ゆき#Yuki': ''` deja el nombre en kana).

### Historias

Al terminar cada una de las líneas A a N (salvo la D, la E y la J) se desbloquea una **historia** corta (11 en total), con su
portada ilustrada: se lee y se escucha línea a línea, con voces distintas para cada personaje.

- **Cada palabra se puede tocar** para oírla y ver su lectura y significado.
- El botón **訳** muestra u oculta la traducción de todas las líneas.
- **Decisiones** (選): eliges qué decir y la historia reacciona; no hay respuesta incorrecta.
- **Preguntas de comprensión** (問): una respuesta correcta; los fallos bajan la precisión.

La lista está en [src/data/stories.ts](src/data/stories.ts) y el texto de cada una en
`src/data/stories/<id>.ts`, que se descarga al abrirla. Cada palabra lleva su significado con la
notación `kana|romaji|significado` (con `_` como espacio): `おにぎり|onigiri|bola_de_arroz`.

Las portadas son SVG de tinta y bermellón en [src/assets/covers/](src/assets/covers/), una por
historia (240×100, con su propio fondo de papel, así que se ven igual en el tema oscuro). Mientras la
historia está bloqueada, la portada sale en gris y difuminada.

### Curiosidades

En la pestaña **Historias → Curiosidades** hay 17 textos cortos sobre costumbres de Japón (sorber
los fideos, el genkan, el número que se evita, la basura, el Año Nuevo…), cada uno con cuatro palabras para practicar que
después entran en el repaso. Están en [src/data/curiosities.ts](src/data/curiosities.ts).

### Lo del día

La portada cambia cada día: una **fiesta** si toca (Año Nuevo, 節分, 七夕, お盆, Nochevieja…), un
**tema de temporada** del mes (花見 en primavera, 梅雨 en junio, 忘年会 en diciembre…) o una **frase
del día** (expresiones como お疲れさまです y refranes como 七転び八起き), con su lectura, su audio y
una nota de contexto. Avisa también de la próxima gran fiesta («Dentro de 30 días: 大晦日»).

El contenido está en [src/data/daily.ts](src/data/daily.ts) y qué sale cada día, en
[src/engine/daily.ts](src/engine/daily.ts). `npm run verify` comprueba que cada día del año tiene
algo, que cada mes tiene contenido de temporada y que el romaji coincide con la lectura.

### Kit de viaje

Para usar en Japón, no solo para estudiar antes: frases por situación (cuando no entiendes,
alergias y dieta, salud y emergencias, transporte, comer y comprar, hotel) para **enseñarle el
móvil** a quien te atiende. Se abre desde la portada, desde **Repaso** o manteniendo pulsado el
icono de la app instalada (acceso directo «Kit de viaje»).

- Al tocar una frase sale **a pantalla completa**, en letra grande y escrita con kanji, como la
  leería un japonés. Debajo, para ti: la lectura con romaji, la traducción y el audio (normal y
  despacio).
- **↻ Girar** da la vuelta solo al japonés, para que lo lea quien está al otro lado del mostrador.
- La pantalla no se apaga mientras enseñas una frase (si el navegador lo permite).
- Con la ★ se fijan frases en **Mis frases**, que sale la primera: tu alergia, tu dieta…
- Funciona sin conexión. Los audios del kit se pueden guardar aparte con un botón, sin descargar
  los de todo el curso; si no están guardados, se usa la voz japonesa del móvil.

Las tarjetas están en [src/data/kit.ts](src/data/kit.ts): frases del curso (por su id) o propias.
`npm run verify` comprueba que no se repitan, que tengan audio y su escritura con kanji.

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
| `kanjiIntro`, `kanji` | Presentar kanji y practicarlos: significado, buscar el kanji y leer palabras |

Al **escribir**, vale cualquier forma de cada palabra: kana, katakana, los kanji del curso, los
números en cifras (3時) o tal como suena (こんにちわ). Para separar ん de una vocal en romaji, usa un
espacio o un apóstrofo: `shashin o`, `kon'ya`. Al **hablar** se acepta si alguna de las
transcripciones coincide o se parece mucho; tras dos intentos se puede seguir sin decirlo, y
**«No puedo hablar ahora»** cambia los ejercicios de hablar por otros durante 60 minutos.
Ninguno de los dos aparece en el desafío del omamori ni en el examen de línea, para que un error
del teclado o del micrófono no haga perderlos. Ambos se pueden desactivar en el perfil.

Para que no todo sea reconocer, cada lección pide **producir**: con el teclado activado salen
**dos frases para escribir** (una nueva y otra nueva o ya aprendida, que hay que sacar de memoria;
con dos, sobra el verdadero o falso) y, con el micrófono, una para decir en voz alta. Al repasar
frases anteriores, el ejercicio de ordenar trae más fichas de distracción.

Los ejercicios se **generan** a partir de las frases de cada lección
([src/engine/lessonBuilder.ts](src/engine/lessonBuilder.ts)); solo los diálogos se escriben a mano.
Un fallo vuelve al final de la lección hasta acertarlo.

Cada lección (también las de kana) empieza con **4 vidas** (♥ en la cabecera). Cada ejercicio
fallado resta una; en parejas y conversaciones, una sola por ejercicio aunque haya varios errores.
Al perder la cuarta, la lección se corta y hay que **empezarla desde el principio**, con
ejercicios nuevos. El repaso, el desafío del omamori y el examen de línea no tienen vidas.

### Progreso

- **Puntos**: 10 por lección, 15 por conversación, 12 por historia, 8 por repaso o curiosidad y 20
  por examen de línea aprobado; +5 si no hay fallos. Repetir una lección o historia más de dos veces
  da la mitad.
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
- **Cuaderno de sellos**: 26 sellos, desde la primera lección hasta completar todas las líneas.
- **Final de lección**: un billete (乗車券) con puntos, precisión y tiempo, sellado con 合格 o 満点.
  **Compartir billete** genera una imagen del billete y abre el menú de compartir del móvil con el
  enlace a la app; desde los 3 días de racha también se puede compartir la racha. En el ordenador
  descarga la imagen y copia el texto. Las imágenes se dibujan en [src/services/share.ts](src/services/share.ts).
- **Repaso espaciado**: cada frase, kana, kanji o palabra aprendida vuelve cuando toca (1, 2, 4, 7,
  15, 30 y 60 días si se acierta; al día siguiente si se falla), lo más atrasado primero. Si no hay
  nada pendiente, el repaso extra prioriza lo que más se falla.

Todo se guarda en el propio dispositivo (`localStorage`). Tras la primera lección se pide al navegador
almacenamiento persistente, para que no lo borre si le falta espacio (se pide entonces y no en la
primera visita porque Firefox lo pregunta con un aviso). Desde el perfil se puede exportar e
importar una copia en JSON para cambiar de móvil. En el móvil, «Exportar copia» abre el menú de
compartir (Drive, correo, Archivos…); como Chrome no comparte archivos `.json`, la copia va como
`.txt` con el mismo contenido, e «Importar copia» admite los dos.

## Añadir contenido

Cada línea está en dos ficheros de [src/data/units/](src/data/units/):

- `uN.ts`: el **esqueleto**, lo que se ve en la ruta (título, color, puntos del N5, lecciones con
  los ids de sus frases, escena y personaje de la conversación).
- `uN.text.ts`: el **texto**: las frases, las situaciones de diálogo de cada lección y los turnos de
  la conversación.

Su guía de gramática está en [src/data/guides/](src/data/guides/). Cada palabra nueva necesita su significado en
[src/data/glossary.ts](src/data/glossary.ts) (lo que se ve en Repaso → Vocabulario) y, si se suele
escribir con kanji, su escritura en [src/data/kanjiDict.ts](src/data/kanjiDict.ts). Una frase se escribe en notación
compacta, con fichas separadas por espacios en formato `kana|romaji` y la puntuación suelta:

```ts
P('u2-iie', 'いいえ|iie 、 がくせい|gakusei じゃ|ja ありません|arimasen', 'No, no soy estudiante'),
```

Las fichas son las piezas del ejercicio de ordenar, y las partículas (`は|wa`, `を|o`…) se
convierten automáticamente en huecos. Después de tocar el contenido:

```bash
npm run verify
```

Comprueba ids, traducciones repetidas (que harían ambigua una pregunta), que ningún diálogo use una
frase antes de enseñarla y que el texto de cada línea encaja con su esqueleto. Genera cada lección
y cada examen con 40 semillas para asegurar que todas las preguntas tienen una única respuesta
válida y simula el recorrido completo con rachas, logros y líneas saltadas. También comprueba que
cada kanji se lee como su kana, que las palabras de las lecciones de kana solo usan caracteres ya
aprendidos, que cada historia tiene portada y que la corrección de lo escrito y lo hablado acepta y
rechaza lo que debe.

## Estructura

```
src/
├── data/          contenido: líneas (esqueleto y texto), guías, historias, kana, kanji, curiosidades, lo del día, logros
├── engine/        lógica pura: generador de ejercicios, kana, romaji, corrección, repaso, rachas, puntos
├── services/      voz, reconocimiento de voz, sonidos, guardado, compartir, instalación y service worker
├── state/         estado global y rutas (#/leccion/u1-l1…)
├── components/    ejercicios y piezas de interfaz
├── assets/covers/ portadas de las historias (SVG)
└── screens/       ruta, lección, repaso, historias, sellos, perfil, guía, examen, bienvenida
```

### Carga por partes

Para que la primera carga sea rápida en un móvil modesto, el JS de arranque lleva solo lo necesario
para pintar la ruta. Lo demás se descarga aparte cuando hace falta:

- El **texto de las líneas** (`uN.text.ts`), el de las **estaciones de kanji**
  ([kanjiText.ts](src/data/kanjiText.ts): significados, lecturas, palabras y notas) y la **tabla de
  escritura con kanji** ([kanjiDict.ts](src/data/kanjiDict.ts)) se precargan en segundo plano nada
  más abrir la app, y cualquier lección espera a tenerlos. El texto de las líneas se carga entero
  porque una lección usa frases de otras líneas como opciones incorrectas y el repaso las mezcla.
- Cada **historia** al abrirla, cada **guía** al abrir la guía de su línea.
- Pantallas que no son la ruta ni una lección (bienvenida, primeros pasos, perfil, vocabulario,
  examen, desafío), lo del día, el dibujo de las imágenes para compartir y el índice de las voces
  grabadas.

El service worker guarda todos esos trozos tras la primera visita, así que sin conexión funciona
igual. Si alguno no llega (sin conexión antes de tenerlo guardado), se muestra un aviso en su
sitio en lugar de romper la app.

React + TypeScript + Vite, sin más dependencias en producción.
