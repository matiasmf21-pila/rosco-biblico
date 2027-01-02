# Rosco Bíblico (modo presencial)

Juego de rosco para jugar en una sola pantalla con amigos o familia, de 1 a 8 jugadores (también se puede jugar solo; en ese caso conviene la pantalla compartida).
No hay que escribir respuestas: el jugador responde en voz alta y quien maneja la pantalla marca **Acertó**, **Falló** o **Pasapalabra**.

Hay dos formas de jugar (se elige al empezar):

- **Con anfitrión (recomendada):** una persona sostiene la pantalla, lee la pista en voz alta y ve la respuesta correcta al instante. Los jugadores no miran la pantalla. El reloj del jugador corre hasta que el anfitrión marca.
- **Pantalla compartida:** todos ven la pista, por ejemplo en una tele. La respuesta aparece cuando alguien toca **Ver respuesta**, y el reloj se detiene mientras tanto.

- Cada jugador tiene su color, hay sonidos opcionales (acierto, fallo, cuenta regresiva), botón **Deshacer** por si se marca mal y confeti para el ganador.
- 635 preguntas (personajes, lugares, libros y otros temas), 23 letras, 3 niveles de dificultad.
- Cada jugador tiene su propio rosco y su propio reloj. Juega su rosco completo de corrido (las letras pasadas vuelven en la segunda vuelta) y el turno pasa al siguiente cuando termina o se le acaba el tiempo.
- Antes de cada turno aparece un botón **Comenzar**, para que el jugador esté listo antes de que corra el reloj.
- Las preguntas que ya salieron se evitan en las partidas siguientes, hasta agotarse.
- No usa servidores ni base de datos: es un sitio estático. Nada se envía a ningún lado.

## Probarlo en tu computadora

Abrí `index.html` con doble clic. Funciona sin instalar nada (las tipografías se descargan solas si hay internet; si no, usa unas parecidas).

## Instalarlo en Vercel con un subdominio

1. **Subí la carpeta a GitHub.** Creá un repositorio nuevo (por ejemplo `rosco-biblico`) y subí todo el contenido de esta carpeta tal cual.
2. **Importalo en Vercel.** En vercel.com: *Add New → Project → Import* y elegí el repositorio. En *Framework Preset* dejá **Other**. No hace falta comando de build ni carpeta de salida (dejá los campos vacíos). *Deploy*.
3. **Agregá el subdominio.** En el proyecto: *Settings → Domains → Add* y escribí, por ejemplo, `rosco.tudominio.com`.
4. **Creá el registro DNS.** Donde administrás el DNS de tu dominio (en cPanel: *Zone Editor*), agregá un registro **CNAME**:
   - Nombre: `rosco`
   - Destino: `cname.vercel-dns.com` (Vercel te muestra el valor exacto en la pantalla del dominio; usá el que te indique).
5. Esperá unos minutos hasta que Vercel marque el dominio como válido. El certificado HTTPS se crea solo.

Cada vez que cambies un archivo y lo subas a GitHub, Vercel actualiza el sitio automáticamente.

### Alternativa más simple: directo en tu cPanel

Como es un sitio estático, también podés crear el subdominio en cPanel (*Dominios → Crear subdominio*) y subir el contenido de esta carpeta a su directorio con el Administrador de archivos. Queda funcionando igual.

## Cómo se juega

| Acción | Botón | Atajo |
| --- | --- | --- |
| Ver la respuesta (solo pantalla compartida) | Ver respuesta | Espacio |
| Pasar la letra | Pasapalabra | P |
| Marcar acierto | Acertó | A |
| Marcar fallo | Falló | F |
| Deshacer la última marca | Deshacer | Z |
| Pausa | Pausa | Esc |

Consejo para la tele: usá **Pantalla completa** y conectá la notebook o la tablet por HDMI o con la función de transmitir pantalla.

## Agregar o corregir preguntas

Las preguntas están en la carpeta `preguntas/`. Cada fila tiene este formato:

```js
['p', 2, 'Moisés', 'Salvado de las aguas del Nilo siendo bebé, guió a Israel fuera de Egipto.', 'Respuestas alternativas (opcional)'],
```

- Primer valor: tipo (`'p'` personaje, `'l'` lugar, `'o'` libro u otro tema).
- Segundo valor: dificultad (1 fácil, 2 media, 3 difícil).
- Tercer valor: la respuesta. Debe contener la letra de su sección.
- Cuarto valor: la pista. No debe nombrar la respuesta.
- Quinto valor (opcional): otras formas válidas, solo para mostrarlas en pantalla.

Para agregar tus propias preguntas sin tocar las demás, copiá una fila dentro de `preguntas/extras.js`, en la letra que corresponda.

Cuando la respuesta no empieza con la letra (como en la X), el juego muestra automáticamente "Contiene la X".

## Base: Traducción del Nuevo Mundo

Los nombres y términos siguen la Traducción del Nuevo Mundo (edición de estudio en wol.jw.org): Abrahán, Boaz, Pérez, Jesé, Ageo, Elí, Hofní, Peniná, Elcaná, Jokébed, Hamán, "madero de tormento", "congregación", "espíritu santo", Har–Magedón, etc. Las pistas son paráfrasis propias, no texto de la Biblia; cuando citan un pasaje usan las expresiones de la TNM (p. ej. "Hijo de Consuelo", "pescadores de hombres", el libro de Revelación, "la Palabra", Santiago hijo de Zebedeo, el Alfa y la Omega como título de Jehová).

Se comprobó en wol.jw.org (búsquedas en la edición de estudio, en español) la escritura de estos nombres, y las respuestas ya usan esa forma; la grafía anterior queda como alternativa visible: Queturá, Kedorlaomer, Nemrod, Gómer, Mefibóset, Is-Bóset, Bat-Seba, Guehazí, Rehoboam, Hilquías, Huldá, Quis, Simeí, Barzilái, Abigaíl, Nekó, Bezalel, Tíquico, Áquila, Capernaúm, Beer-Seba, Mamré, Macpelá, Guihón, Zóar, Nahúm, Pasjur, Uzá, Kemós, Akís, Finehás, Hofní, Cleopas y Jokébed. También se confirmaron Betzata, Siloam, Jetró, Hamán, Jeroboán, Ehúd, Sadrac, Mesac, Abednego y los de Génesis 5, Éxodo 6, Jueces 4, 1 Samuel 1, 1 Reyes 16, Ester 1, Juan 19, Romanos 16, Ageo 1 y Josué 8.

Además se comprobó: Santiago hijo de Zebedeo (Mateo 4:21), Revelación (Rev. 1:8), la Palabra (Juan 1:1), "Hijo de Consuelo" (Hechos 4:36) y "resplandeciente, hijo del amanecer" (Isaías 14:12).

Además se comprobó: Hebreos 11:1 (fe), Hechos 17:23 (Dios Desconocido), Filipenses 4:4, Habacuc 2:4 (el justo vivirá por su fidelidad), Revelación 2:13 y 3:1 (Pérgamo, Sardis), Emmanuel (Mateo 1:23), Riquezas (Mateo 6:24, la TNM no usa "Mamón") y El Cantar de los Cantares.

También se comprobaron Tértulo, Uzías, Moria (tierra de Moria), Raamsés (Éx 1:11), Bet-Semes, Guerizim, Nehustán, Urim y Tumim, Asá, Berenice, Janes y Jambres, Tubal-caín, Elisabet, Gadara (la TNM dice "región de los gadarenos") y Aleluya ("alaben a Jah").

**Sin comprobar todavía** (conviene que los revises vos): Hosanna y las pistas históricas o con cifras (fechas, edades, cantidades). Si alguna no coincide, se corrige en `preguntas/` (o en `preguntas/tnm.js`).

## Roscos de La Atalaya

En la pantalla de inicio, "Qué querés jugar" permite elegir entre el rosco bíblico y un artículo de estudio de La Atalaya, organizados por mes y semana. Cada artículo tiene su propio rosco con las letras que salen de sus puntos clave (personajes, lugares, libros y conceptos), y las pistas siguen las preguntas de estudio del artículo. Están cargados el de la semana del 28 de diciembre al 3 de enero y los de enero de 2027 (4-10, 11-17, 18-24 y 25-31).

Para sumar otro artículo, agregá un objeto a la lista de `preguntas/atalaya.js` con `id`, `mes`, `semana`, `titulo` y las entradas `[respuesta, dificultad, pista, alternativas]`. La letra del rosco es la inicial de la respuesta. Las pistas son paráfrasis propias, no texto de la revista. Cada artículo tiene de 50 a 60 preguntas (personajes, lugares, libros y los puntos clave de cada párrafo). Para que dos jugadores no reciban la misma pregunta, el rosco usa solo las letras que tienen al menos una pregunta por jugador; con muchos jugadores puede quedar con menos letras.

## Si más adelante querés ranking o historial entre dispositivos

Este modo no lo necesita, pero se puede sumar Firebase (Firestore) para guardar puntajes y nombres. Hoy no está incluido para mantener el juego simple y sin dependencias.

## Roscos de personajes

En "Qué querés jugar" la opción **Personaje** arma un rosco con preguntas solo sobre esa persona bíblica. Los datos están en `preguntas/personajes.js` (mismo formato que La Atalaya; para sumar otro personaje se agrega un objeto con `id` que empiece con `p-`).

- **Josías** (67 preguntas, 19 letras): armado con datos de la Biblia (2 Reyes 22-23, 2 Crónicas 34-35) y de publicaciones de JW en wol.jw.org (Perspicacia y otros artículos). Las pistas son paráfrasis propias.
- Sin verificar: los datos se leyeron a través de resúmenes automáticos de las páginas, no del texto completo; conviene repasar las pistas antes de jugar. Las fechas (659-629 a. E.C.) salen de Perspicacia.

### Más personajes (`preguntas/personajes2.js`)

- **Apóstol Pablo** (60 preguntas), **Apóstol Pedro** (59), **Rey David** (55) y **Moisés** (55), con 18–20 letras cada uno.
- Armados con el relato bíblico (TNM) y datos de wol.jw.org (Perspicacia, artículos de La Atalaya, Biblia de estudio). Pistas en paráfrasis propia.
- Verificado en wol.jw.org: datos de familia y oficio, viajes, negaciones de Pedro, reinado de David (40 años: 7 y medio en Hebrón y 33 en Jerusalén), muerte de Moisés en el monte Nebo, etc.
- Ampliación (`preguntas/personajes3.js`): ahora cada personaje tiene 75–84 preguntas y 16–19 letras con 4 o más preguntas, suficiente para 4 jugadores sin repetir. Para 5 o más jugadores puede haber repetidas en algunas letras.
- Grafías verificadas en wol.jw.org: Ziporá, Guersom, Eliezer, Reuel/Jetró, Mefibóset, Zibá, Eutico, Derbe, Sergio Paulo, Elimas, Bar-Jesús, Rode, Tabita/Dorcas, Hobab.
- Sin verificar con búsqueda puntual (salen del relato bíblico): Lida, Lo-Debar, Obed-edom, Husai, Guiló, Rabá, Bet-Peor y otros detalles menores. Conviene repasarlos.

### Tanda nueva de personajes (`preguntas/personajes4.js` y `personajes5.js`)

- **José (hijo de Jacob)**, **Daniel**, **Ester**, **Elías**, **Rey Salomón** y **Abrahán** (67–77 preguntas cada uno). Cada personaje tiene 11–17 letras con 4 o más preguntas: alcanza para 4 jugadores sin repetir en la mayoría de los casos, no siempre (Abrahán es el más justo).
- Verificado en wol.jw.org (por resúmenes automáticos de búsqueda): nombres y significados (Zafenat-panéah, Hadassá, Asenat, Manasés), cronología general, relaciones familiares, el templo de Salomón, Macpelá y la compra del campo, Purim, la estatua de Dura, etc.
- **Sin verificar puntualmente** (salen del relato bíblico o de mi conocimiento): varias pistas de la ampliación (`personajes5.js`), como Dotán, Bigtán y Teres, Jaquín y Boaz, Melquisedec, Guerar, Aspenaz, Meguilá. Repasalas antes de jugar.

## Menú de juegos

`index.html` es ahora el menú; el rosco pasó a `rosco.html`. Todos los juegos se pueden jugar en una sola pantalla y comparten el mismo selector de tema (todo el banco, por categoría, un personaje o un artículo de La Atalaya).

| Juego | Archivo | Datos |
|---|---|---|
| Rosco | `rosco.html` | banco + personajes + Atalaya |
| Trivia por equipos (2-4 equipos) | `trivia.html` | `juegos/contenido.js` → `trivia` (71 preguntas en 8 temas, con las 4 opciones escritas a mano y la cita) |
| Crucigrama | `crucigrama.html` | `contenido.js` → `cruci` (8 temas de 12 palabras con pista propia), se arma distinto cada vez |
| Sopa de letras | `sopa.html` | `contenido.js` → `sopa` (10 listas temáticas: apóstoles, tribus, montes, ríos…) |
| Ahorcado | `ahorcado.html` | `contenido.js` → `ahor` (nombres y significados, oficios, animales, plantas) |
| ¿Quién soy? | `quien.html` | `juegos/datos.js` → `quien` (33 personajes, 5 pistas) |
| Verdadero o falso | `vf.html` | `juegos/datos.js` → `vf` (94 afirmaciones con cita) |
| Memoria | `memoria.html` | `juegos/datos.js` → `memoria` (10 temas de 8 parejas) |

Notas:
- Los juegos del banco usan las mismas pistas que el rosco. La trivia y el crucigrama dependen de que cada pista sea clara por sí sola; si alguna pista de una respuesta ambigua confunde, se corrige en `preguntas/`.
- Los contenidos de `juegos/datos.js` están escritos a mano, en paráfrasis y con cita. **No se verificaron uno por uno en wol.jw.org**: repasá las pistas y las explicaciones antes de jugar.
- Las cifras y citas de Verdadero o falso (edades, cantidades, versículos) conviene revisarlas en la TNM.

## Revisión de calidad (enero 2027)

- Cada juego tiene ahora **contenido propio** y ya no reutiliza las preguntas del rosco (antes trivia, crucigrama, sopa y ahorcado leían el mismo banco, y las preguntas se repetían entre juegos).
- Se quitaron del rosco de personajes las respuestas de relleno (“Nombre”, “Valle”, “Rey”, “Voz”, “Fe”, “Lavar”…), que aceptaban varias respuestas. Está en `preguntas/limpieza.js` (se carga al final) y se pueden ajustar las listas ahí. Se sumaron entradas concretas en `preguntas/personajes6.js`.
- Consecuencia: algunos personajes tienen ahora menos letras con 4 o más preguntas; el rosco usa solo las letras que alcanzan para el número de jugadores.
- **Sin verificar en wol.jw.org:** todo `juegos/contenido.js` y `juegos/datos.js` se escribió desde el texto bíblico y conocimiento general, con la cita al lado para que se pueda cotejar. Conviene repasar las cifras, las grafías y las opciones incorrectas de la trivia.

## Personajes nuevos (enero 2027): Jesucristo, Los doce apóstoles, Ezequiel
- `preguntas/personajes7.js` (se carga antes de `limpieza.js`): Jesucristo (96 preguntas), Los doce apóstoles (56) y Ezequiel (62). Pistas en paráfrasis propia, respuestas concretas (nombres, lugares, objetos, cifras), sin palabras de relleno.
- Base: Biblia (TNM) y publicaciones de JW en wol.jw.org (Perspicacia, notas de estudio, libros bíblicos). Lo investigado vino de resúmenes de búsqueda en wol.jw.org, no de la lectura completa de cada página: **conviene revisar las pistas**.
- Corregida la grafía "Kebar" (antes "Quebar") en el banco, la sopa de letras y ¿Quién soy?.

## Roscos del libro "Seamos valientes al andar con Dios" (enero 2027)
- `preguntas/valientes.js`: tres roscos, uno por sección del libro (116, 109 y 91 preguntas, de la A a la Z salvo K, W, X, Y).
- Del libro se comprobó en wol.jw.org el índice (54 capítulos y personajes) y, por búsqueda, el contenido de los capítulos 1 a 10. El resto de las preguntas se basa en los relatos bíblicos (TNM) de cada capítulo: conviene revisar las pistas.

## Personajes del libro "Seamos valientes" (tanda 1)
- `preguntas/personajes8.js`: Noé, Jacob, Sansón, Gedeón y Samuel. Son roscos más cortos (28-40 preguntas): cubren bien 2-3 jugadores; con más, el rosco descarta letras. Para 4+ jugadores rinden más los roscos por sección (`valientes.js`).
- Basado en los relatos bíblicos (TNM); no se verificó cada dato en wol.jw.org, así que conviene revisar las pistas.
- `preguntas/personajes9.js`: Rut y Noemí, y María y José. Investigado en wol.jw.org (Perspicacia, Rut, artículos de La Atalaya sobre María y José); también conviene revisar las pistas. Se corrigió la grafía a Boaz y Orpá, como en la TNM.

## Personajes (tanda 3) — `preguntas/personajes10.js`
Roscos agrupados: Débora, Barac y Jael; Rahab, Caleb y Josué; Ezequías y Manasés; Jonatán, Abigaíl y Natán (32-35 preguntas c/u, aptos para 2-3 jugadores). Investigados con búsquedas en wol.jw.org (Perspicacia, libros bíblicos, artículos) y la Biblia TNM; pistas en paráfrasis propia.
