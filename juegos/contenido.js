/* Contenido propio de cada juego (no se comparte con el rosco). Escrito a mano, en paráfrasis, con cita.
   trivia: { p: pregunta, o: [correcta, mala, mala, mala], e: explicación }
   cruci / sopa / ahor: [palabra, pista]  (en sopa la pista es opcional) */
window.CONTENIDO = {
  trivia: [
    { id: 't-gen', t: 'Génesis y los patriarcas', q: [
      { p: '¿Cuántos años vivió Matusalén, el hombre más longevo de la Biblia?', o: ['969', '930', '950', '777'], e: 'Génesis 5:27.' },
      { p: '¿Cuál de los hijos de Noé fue padre de Canaán?', o: ['Cam', 'Sem', 'Jafet', 'Lamec'], e: 'Génesis 9:18.' },
      { p: '¿Cómo se llamaba el padre de Abrahán?', o: ['Taré', 'Nacor', 'Harán', 'Lot'], e: 'Génesis 11:26.' },
      { p: '¿Cómo se llamaba la sierva egipcia de Sara?', o: ['Agar', 'Bilhá', 'Zilpá', 'Ceturá'], e: 'Génesis 16:1.' },
      { p: '¿Cuántos años tenía Jacob cuando se presentó ante el faraón?', o: ['130', '120', '147', '110'], e: 'Génesis 47:9.' },
      { p: '¿Cómo llamó Jacob al lugar donde luchó con un ángel?', o: ['Peniel', 'Betel', 'Mahanaim', 'Sucot'], e: 'Génesis 32:30.' },
      { p: '¿Qué nombre le puso Raquel a su segundo hijo antes de que Jacob lo llamara Benjamín?', o: ['Ben-oní', 'Ben-ammí', 'Bela', 'Ben-hadad'], e: 'Génesis 35:18. Significa “hijo de mi duelo”.' },
      { p: '¿Cuántos años vivió José?', o: ['110', '120', '100', '147'], e: 'Génesis 50:26.' },
      { p: '¿Qué estaba haciendo Isaac cuando Rebeca llegó por primera vez?', o: ['Meditando en el campo', 'Cavando un pozo', 'Ofreciendo un sacrificio', 'Cuidando el rebaño'], e: 'Génesis 24:63.' },
      { p: '¿Qué comió Esaú cuando vendió su primogenitura?', o: ['Un guiso de lentejas', 'Pan sin levadura', 'Carne de caza', 'Un guiso de cebada'], e: 'Génesis 25:34.' },
      { p: '¿Cómo se llamaba el hermano de Abrahán que murió en Ur antes que su padre Taré?', o: ['Harán', 'Nacor', 'Lot', 'Taré'], e: 'Génesis 11:28. Harán fue el padre de Lot.' }
    ] },
    { id: 't-exo', t: 'Éxodo y el desierto', q: [
      { p: '¿Cómo se llamaban las parteras hebreas que no obedecieron al faraón?', o: ['Sifrá y Púa', 'Míriam y Jokébed', 'Ada y Zilá', 'Ziporá y Sifrá'], e: 'Éxodo 1:15-17.' },
      { p: '¿Cuántos años tenía Aarón cuando habló con el faraón?', o: ['83', '80', '85', '120'], e: 'Éxodo 7:7.' },
      { p: '¿Qué plaga vino justo antes de la de la oscuridad?', o: ['Langostas', 'Granizo', 'Úlceras', 'Ranas'], e: 'Éxodo 10:12-15, 21-22.' },
      { p: '¿Cuántos días duró la oscuridad densa sobre Egipto?', o: ['Tres', 'Siete', 'Una semana', 'Cuarenta'], e: 'Éxodo 10:22.' },
      { p: '¿Quiénes sostuvieron los brazos de Moisés durante la batalla contra Amalec?', o: ['Aarón y Hur', 'Josué y Caleb', 'Aarón y Josué', 'Hur y Eleazar'], e: 'Éxodo 17:12.' },
      { p: '¿Cuántos espías envió Moisés a Canaán?', o: ['Doce', 'Diez', 'Siete', 'Setenta'], e: 'Números 13:1-16.' },
      { p: '¿De qué tribu era Josué?', o: ['Efraín', 'Judá', 'Manasés', 'Benjamín'], e: 'Números 13:8.' },
      { p: '¿Cómo se llamaban los dos hijos de Aarón que murieron por ofrecer fuego no autorizado?', o: ['Nadab y Abihú', 'Eleazar e Itamar', 'Hofní y Finees', 'Gersón y Merari'], e: 'Levítico 10:1-2.' },
      { p: '¿Qué monte se menciona como el lugar desde donde Moisés vio la Tierra Prometida antes de morir?', o: ['Nebo', 'Sinaí', 'Hor', 'Carmelo'], e: 'Deuteronomio 34:1.' },
      { p: '¿Qué ocurrió con la vara de Aarón entre las varas de las tribus?', o: ['Floreció y dio almendras', 'Se convirtió en serpiente', 'Se partió por la mitad', 'Echó raíces'], e: 'Números 17:8.' }
    ] },
    { id: 't-rey', t: 'Jueces y reyes', q: [
      { p: '¿Qué jueza de Israel era también profetisa?', o: ['Débora', 'Jael', 'Ana', 'Mical'], e: 'Jueces 4:4.' },
      { p: '¿Quién mató a Sísara, jefe del ejército de Jabín?', o: ['Jael', 'Débora', 'Rahab', 'Abigail'], e: 'Jueces 4:21.' },
      { p: '¿Cómo se llamaba el padre de Sansón?', o: ['Manoa', 'Joás', 'Elcaná', 'Abinóam'], e: 'Jueces 13:2.' },
      { p: '¿Cuántas piedras escogió David del arroyo para enfrentar a Goliat?', o: ['Cinco', 'Tres', 'Siete', 'Doce'], e: '1 Samuel 17:40.' },
      { p: '¿Cómo se llamaba el jefe del ejército de Saúl?', o: ['Abner', 'Joab', 'Amasá', 'Benaya'], e: '1 Samuel 14:50.' },
      { p: '¿Cómo se llamaba el padre del rey Saúl?', o: ['Quis', 'Ner', 'Abiel', 'Jesé'], e: '1 Samuel 9:1-2.' },
      { p: '¿Cuántos años reinó Manasés en Jerusalén, el reinado más largo de un rey de Judá?', o: ['55', '29', '31', '52'], e: '2 Reyes 21:1.' },
      { p: '¿Qué rey de Judá quedó leproso tras intentar ofrecer incienso en el templo?', o: ['Uzías', 'Acaz', 'Joás', 'Jotán'], e: '2 Crónicas 26:16-21.' },
      { p: '¿Cuánto tiempo reinó David en Hebrón antes de reinar en Jerusalén?', o: ['Siete años y medio', 'Tres años', 'Diez años', 'Treinta y tres años'], e: '2 Samuel 5:5.' },
      { p: '¿Qué rey de Judá empezó a reinar a los siete años?', o: ['Joás', 'Josías', 'Manasés', 'Ezequías'], e: '2 Reyes 11:21. Josías tenía ocho y Manasés doce.' }
    ] },
    { id: 't-pro', t: 'Profetas y exilio', q: [
      { p: '¿Qué profeta era pastor y cultivador de higos silvestres?', o: ['Amós', 'Oseas', 'Joel', 'Miqueas'], e: 'Amós 7:14.' },
      { p: '¿Qué profeta recibió la orden de casarse con Gómer?', o: ['Oseas', 'Amós', 'Jeremías', 'Habacuc'], e: 'Oseas 1:2-3.' },
      { p: '¿Qué profeta vio el valle lleno de huesos secos?', o: ['Ezequiel', 'Isaías', 'Jeremías', 'Daniel'], e: 'Ezequiel 37:1-10.' },
      { p: '¿Qué profeta anunció la destrucción de Nínive?', o: ['Nahúm', 'Habacuc', 'Sofonías', 'Malaquías'], e: 'Nahúm 1:1.' },
      { p: '¿En qué ciudad profetizó Miqueas que nacería el gobernante de Israel?', o: ['Belén', 'Nazaret', 'Jerusalén', 'Hebrón'], e: 'Miqueas 5:2.' },
      { p: '¿Cuántos años iba a durar la desolación de Jerusalén según Jeremías?', o: ['70', '40', '50', '100'], e: 'Jeremías 25:11.' },
      { p: '¿Quién fue el gobernador que encabezó el regreso de los judíos desde Babilonia?', o: ['Zorobabel', 'Nehemías', 'Esdras', 'Josué'], e: 'Esdras 2:2; Hageo 1:1.' },
      { p: '¿Quién era el secretario que escribió las palabras de Jeremías en un rollo?', o: ['Baruc', 'Safán', 'Ebed-mélec', 'Hilquías'], e: 'Jeremías 36:4.' },
      { p: '¿Qué profeta escribió: “el justo por su fidelidad vivirá”?', o: ['Habacuc', 'Joel', 'Zacarías', 'Malaquías'], e: 'Habacuc 2:4.' }
    ] },
    { id: 't-jes', t: 'Vida de Jesús', q: [
      { p: '¿Cuántos años tenía la hija de Jairo?', o: ['Doce', 'Siete', 'Diez', 'Catorce'], e: 'Lucas 8:42.' },
      { p: '¿Cómo se llamaba el mendigo ciego de Jericó?', o: ['Bartimeo', 'Timeo', 'Barrabás', 'Bartolomé'], e: 'Marcos 10:46.' },
      { p: '¿Quién ofreció su tumba nueva para enterrar a Jesús?', o: ['José de Arimatea', 'Nicodemo', 'Lázaro', 'Simón de Cirene'], e: 'Mateo 27:57-60.' },
      { p: '¿Con qué otro nombre era conocido el recaudador Mateo?', o: ['Leví', 'Natanael', 'Tadeo', 'Bartolomé'], e: 'Marcos 2:14.' },
      { p: '¿Quién preguntó: “¿Puede salir algo bueno de Nazaret?”', o: ['Natanael', 'Felipe', 'Tomás', 'Andrés'], e: 'Juan 1:46.' },
      { p: 'De los diez leprosos que Jesús sanó, ¿cuántos volvieron a darle las gracias?', o: ['Uno', 'Dos', 'Nueve', 'Ninguno'], e: 'Lucas 17:12-18.' },
      { p: '¿En qué ciudad resucitó Jesús al hijo de una viuda?', o: ['Naín', 'Caná', 'Betania', 'Capernaúm'], e: 'Lucas 7:11-15.' },
      { p: '¿En qué estanque mandó Jesús lavarse al ciego de nacimiento?', o: ['Siloé', 'Betesda', 'Guihón', 'Enrogel'], e: 'Juan 9:7.' },
      { p: 'En la parábola de las diez vírgenes, ¿cuántas eran prudentes?', o: ['Cinco', 'Tres', 'Siete', 'Diez'], e: 'Mateo 25:2.' },
      { p: '¿Durante cuántos días se apareció Jesús a sus discípulos después de resucitar, antes de ascender?', o: ['Cuarenta', 'Diez', 'Cincuenta', 'Tres'], e: 'Hechos 1:3.' }
    ] },
    { id: 't-hec', t: 'Hechos y cartas', q: [
      { p: '¿Quién fue escogido a suertes para reemplazar a Judas Iscariote?', o: ['Matías', 'Silas', 'Bernabé', 'Timoteo'], e: 'Hechos 1:26.' },
      { p: '¿Quién se quedó dormido en una ventana mientras Pablo hablaba largo rato en Troas?', o: ['Eutico', 'Eneas', 'Tabita', 'Lázaro'], e: 'Hechos 20:9.' },
      { p: '¿Quiénes le explicaron con más exactitud el camino de Dios a Apolos?', o: ['Priscila y Áquila', 'Pablo y Silas', 'Bernabé y Marcos', 'Lucas y Timoteo'], e: 'Hechos 18:24-26.' },
      { p: '¿De qué carta es el pasaje que describe el amor como paciente y bondadoso?', o: ['1 Corintios', 'Romanos', 'Gálatas', 'Efesios'], e: '1 Corintios 13:4.' },
      { p: '¿A quién escribió Pablo sobre el esclavo fugitivo Onésimo?', o: ['Filemón', 'Tito', 'Timoteo', 'Epafrodito'], e: 'Filemón 10.' },
      { p: '¿Cuántos libros componen las Escrituras Griegas Cristianas?', o: ['27', '25', '29', '39'], e: 'Mateo a Revelación.' },
      { p: '¿Quién fue el primer no judío incircunciso que se bautizó como cristiano?', o: ['Cornelio', 'Tito', 'Sergio Paulo', 'Eunuco etíope'], e: 'Hechos 10:44-48.' },
      { p: '¿Cómo se llamaba el platero de Éfeso que provocó un alboroto contra Pablo?', o: ['Demetrio', 'Alejandro', 'Gayo', 'Aristarco'], e: 'Hechos 19:24-28.' },
      { p: '¿En qué ciudad hubo un terremoto que abrió las puertas de la cárcel donde estaban Pablo y Silas?', o: ['Filipos', 'Corinto', 'Éfeso', 'Tesalónica'], e: 'Hechos 16:25-26.' }
    ] },
    { id: 't-sab', t: 'Salmos, Job y sabiduría', q: [
      { p: '¿Cómo se llamaban los tres compañeros que fueron a “consolar” a Job?', o: ['Elifaz, Bildad y Zofar', 'Elifaz, Bildad y Elihú', 'Elihú, Zofar y Jabín', 'Bildad, Baruc y Zofar'], e: 'Job 2:11. Elihú habló después.' },
      { p: '¿Cuántos capítulos tiene el libro de Salmos?', o: ['150', '100', '119', '66'], e: 'Salmos 1 a 150.' },
      { p: '¿A quién se atribuye el Salmo 90?', o: ['Moisés', 'David', 'Salomón', 'Asaf'], e: 'Salmo 90, encabezamiento.' },
      { p: '¿Qué rey recibió las palabras que su madre le enseñó, en Proverbios 31?', o: ['Lemuel', 'Agur', 'Hemán', 'Itiel'], e: 'Proverbios 31:1.' },
      { p: '¿Cuál es el capítulo más corto de la Biblia?', o: ['Salmo 117', 'Salmo 23', 'Salmo 100', 'Salmo 134'], e: 'Tiene solo dos versículos.' },
      { p: '¿Cuál es el libro de la Biblia con más capítulos?', o: ['Salmos', 'Isaías', 'Jeremías', 'Génesis'], e: '150 capítulos.' },
      { p: '¿Cuál de estos libros tiene un solo capítulo?', o: ['Abdías', 'Joel', 'Nahúm', 'Malaquías'], e: 'Abdías tiene 21 versículos en un capítulo.' },
      { p: '¿Quién era la protagonista femenina del libro de Cantares, según sus palabras?', o: ['La sulamita', 'La sunamita', 'La moabita', 'La sidonia'], e: 'Cantares 6:13.' }
    ] },
    { id: 't-rev', t: 'Revelación', q: [
      { p: '¿A cuál congregación se dirige primero Jesús en las cartas de Revelación?', o: ['Éfeso', 'Esmirna', 'Pérgamo', 'Tiatira'], e: 'Revelación 2:1.' },
      { p: '¿En qué isla estaba Juan cuando recibió la visión?', o: ['Patmos', 'Chipre', 'Creta', 'Malta'], e: 'Revelación 1:9.' },
      { p: '¿Cuántos son los sellados de las tribus de Israel en la visión?', o: ['144.000', '12.000', '72.000', '1.440'], e: 'Revelación 7:4.' },
      { p: '¿En qué lugar, según Revelación, se reúnen los reyes de toda la tierra para la guerra del gran día de Dios?', o: ['Har-Magedón', 'Armagedón de Meguidó', 'Valle de Josafat', 'Monte Sion'], e: 'Revelación 16:16.' }
    ] }
  ],

  cruci: [
    { id: 'c-pat', t: 'Patriarcas y sus familias', w: [
      ['Abrahán', 'Se le llama amigo de Jehová y padre de muchas naciones.'],
      ['Sara', 'Rio al oír que tendría un hijo siendo anciana.'],
      ['Isaac', 'Su nombre significa “risa”; estuvo a punto de ser ofrecido en sacrificio.'],
      ['Rebeca', 'Dio de beber a los camellos de un siervo en un pozo de Harán.'],
      ['Jacob', 'Recibió el nombre Israel después de luchar con un ángel.'],
      ['Labán', 'Suegro y tío de Jacob; lo engañó con el casamiento.'],
      ['Raquel', 'Murió al dar a luz a Benjamín, cerca de Efrata.'],
      ['Esaú', 'Mellizo de Jacob, vendió su primogenitura por un guiso.'],
      ['Judá', 'Hijo de Jacob de cuya tribu vendría el gobernante prometido.'],
      ['Benjamín', 'Menor de los hijos de Jacob; el único que nació en Canaán.'],
      ['Potifar', 'Oficial egipcio que compró a José como esclavo.'],
      ['Gosén', 'Región de Egipto donde se estableció la familia de Jacob.']
    ] },
    { id: 'c-lug', t: 'Ciudades y regiones', w: [
      ['Jericó', 'Ciudad cuyas murallas cayeron después de marchar a su alrededor.'],
      ['Belén', 'Aldea de Judá donde nació David y, siglos después, Jesús.'],
      ['Nazaret', 'Pueblo de Galilea donde Jesús se crió.'],
      ['Capernaúm', 'Ciudad junto al mar de Galilea que Jesús usó como base.'],
      ['Jerusalén', 'Ciudad capital donde estaba el templo.'],
      ['Betania', 'Aldea del monte de los Olivos donde vivían Marta, María y Lázaro.'],
      ['Damasco', 'Ciudad a la que iba Saulo cuando lo cegó una luz.'],
      ['Nínive', 'Capital asiria a la que fue enviado Jonás.'],
      ['Babilonia', 'Ciudad que deportó a los judíos en el 607 a. E.C. y cuyo rey soñó una estatua.'],
      ['Éfeso', 'Ciudad del templo de Artemisa donde Pablo predicó tres años.'],
      ['Antioquía', 'Ciudad de Siria donde los discípulos fueron llamados cristianos.'],
      ['Galilea', 'Región del norte donde Jesús hizo la mayor parte de su ministerio.']
    ] },
    { id: 'c-lib', t: 'Libros de la Biblia', w: [
      ['Génesis', 'Libro que comienza con la creación y termina con la muerte de José.'],
      ['Éxodo', 'Libro de la salida de Egipto y la entrega de la Ley.'],
      ['Salmos', 'Colección de 150 cantos, muchos de David.'],
      ['Proverbios', 'Libro de dichos sabios atribuidos en gran parte a Salomón.'],
      ['Isaías', 'Profeta cuyo libro tiene 66 capítulos.'],
      ['Daniel', 'Libro sobre un joven hebreo en la corte de Babilonia.'],
      ['Hechos', 'Libro escrito por Lucas sobre los comienzos de la congregación cristiana.'],
      ['Romanos', 'Carta de Pablo a los cristianos de la capital del imperio.'],
      ['Hebreos', 'Carta que explica cómo la Ley era sombra de las cosas buenas por venir.'],
      ['Santiago', 'Carta de un medio hermano de Jesús, sobre fe y obras.'],
      ['Eclesiastés', 'Libro del “congregador” que reflexiona sobre la vanidad de la vida.'],
      ['Revelación', 'Último libro de la Biblia.']
    ] },
    { id: 'c-tab', t: 'El tabernáculo y el culto', w: [
      ['Arca', 'Cofre de madera de acacia recubierto de oro que estaba en el Lugar Santísimo.'],
      ['Tabernáculo', 'Tienda sagrada que acompañó a Israel en el desierto.'],
      ['Candelabro', 'Pieza de oro con siete lámparas dentro del Lugar Santo.'],
      ['Altar', 'Lugar donde se quemaban los sacrificios, frente a la entrada.'],
      ['Querubín', 'Figura alada de oro sobre la tapa del Arca.'],
      ['Velo', 'Cortina que separaba el Lugar Santo del Lugar Santísimo.'],
      ['Incienso', 'Perfume que se quemaba en un altar pequeño ante el velo.'],
      ['Efod', 'Prenda sacerdotal que se usaba con el pectoral.'],
      ['Pectoral', 'Pieza con doce piedras, una por tribu, sobre el pecho del sumo sacerdote.'],
      ['Maná', 'Alimento que un recipiente guardado en el Arca recordaba.'],
      ['Levitas', 'Tribu encargada del servicio del tabernáculo.'],
      ['Expiación', 'Día anual en que el sumo sacerdote entraba al Lugar Santísimo.']
    ] },
    { id: 'c-jes', t: 'Enseñanzas de Jesús', w: [
      ['Parábola', 'Relato corto con el que Jesús ilustraba una enseñanza.'],
      ['Sembrador', 'Protagonista de la ilustración de los cuatro tipos de terreno.'],
      ['Samaritano', 'Quien ayudó al hombre herido en el camino de Jerusalén a Jericó.'],
      ['Bautismo', 'Acto que Jesús recibió de Juan en el Jordán.'],
      ['Getsemaní', 'Jardín donde oró la noche de su arresto.'],
      ['Gólgota', 'Lugar de su ejecución, “Lugar del Cráneo”.'],
      ['Resurrección', 'Hecho que Jesús anunció a sus discípulos que ocurriría al tercer día.'],
      ['Pascua', 'Celebración en cuya noche instituyó la Cena del Señor.'],
      ['Discípulo', 'Seguidor y aprendiz de Jesús.'],
      ['Milagro', 'Obra poderosa, como sanar o calmar una tormenta.'],
      ['Sermón', 'Discurso del monte que incluye las bienaventuranzas.'],
      ['Mostaza', 'Semilla muy pequeña que usó para hablar de la fe.']
    ] },
    { id: 'c-muj', t: 'Mujeres de la Biblia', w: [
      ['Ester', 'Reina que arriesgó su vida para salvar a su pueblo en Persia.'],
      ['Rut', 'Moabita que prefirió quedarse con su suegra y el Dios de ella.'],
      ['Noemí', 'Suegra de Rut; volvió a Belén sin su esposo ni sus hijos.'],
      ['Débora', 'Jueza y profetisa que acompañó a Barac en la batalla.'],
      ['Jael', 'Esposa de Héber que derrotó a Sísara con una estaca de tienda.'],
      ['Rahab', 'Prostituta de Jericó que escondió a los espías.'],
      ['Ana', 'Madre de Samuel, que oró con amargura en Siló.'],
      ['Abigail', 'Mujer sabia, esposa de Nabal y más tarde de David.'],
      ['Lidia', 'Vendedora de púrpura de Filipos que abrió su casa a Pablo.'],
      ['Dorcas', 'Discípula de Jope, conocida por confeccionar túnicas para los necesitados.'],
      ['Priscila', 'Esposa de Áquila, colaboradora de Pablo en Corinto y Éfeso.'],
      ['Marta', 'Hermana de Lázaro, que se afanaba en atender a Jesús.']
    ] },
    { id: 'c-rey', t: 'Reyes de Israel y Judá', w: [
      ['Saúl', 'Primer rey de Israel, de la tribu de Benjamín.'],
      ['David', 'Rey que trasladó el Arca a Jerusalén.'],
      ['Salomón', 'Rey que construyó el templo.'],
      ['Ezequías', 'Rey de Judá que vio caer el ejército asirio ante Jerusalén.'],
      ['Josías', 'Rey que halló el libro de la Ley en el templo.'],
      ['Acab', 'Rey de Israel, casado con Jezabel.'],
      ['Manasés', 'Rey de Judá que más años reinó.'],
      ['Uzías', 'Rey de Judá que quedó leproso por su orgullo.'],
      ['Jehú', 'Rey ungido para acabar con la casa de Acab.'],
      ['Omrí', 'Padre de Acab, fundó la ciudad de Samaria.'],
      ['Jeroboán', 'Primer rey del reino de diez tribus.'],
      ['Sedequías', 'Último rey de Judá antes de la destrucción de Jerusalén.']
    ] },
    { id: 'c-apo', t: 'Los doce apóstoles y su círculo', w: [
      ['Pedro', 'Pescador al que Jesús llamó Cefas.'],
      ['Andrés', 'Hermano de Pedro; antes seguía a Juan el Bautista.'],
      ['Santiago', 'Hermano de Juan; fue el primer apóstol ejecutado.'],
      ['Juan', 'Apóstol que recibió la visión de Revelación.'],
      ['Felipe', 'Apóstol de Betsaida que llevó a Natanael ante Jesús.'],
      ['Bartolomé', 'Otro nombre del apóstol Natanael, según muchos.'],
      ['Tomás', 'Apóstol que dudó hasta ver las marcas de los clavos.'],
      ['Mateo', 'Recaudador de impuestos que se hizo apóstol.'],
      ['Tadeo', 'Apóstol también llamado Judas, hijo de Santiago.'],
      ['Simón', 'Apóstol apodado el Cananeo o el Zelote.'],
      ['Matías', 'Reemplazó a Judas tras la ascensión.'],
      ['Bernabé', 'Levita de Chipre llamado “hijo de consuelo”.']
    ] }
  ],

  sopa: [
    { id: 's-apo', t: 'Los doce apóstoles', w: ['Pedro', 'Andrés', 'Santiago', 'Juan', 'Felipe', 'Bartolomé', 'Tomás', 'Mateo', 'Tadeo', 'Simón', 'Judas'] },
    { id: 's-tri', t: 'Tribus de Israel', w: ['Rubén', 'Simeón', 'Leví', 'Judá', 'Dan', 'Neftalí', 'Gad', 'Aser', 'Isacar', 'Zabulón', 'José', 'Benjamín'] },
    { id: 's-plg', t: 'Algunas plagas de Egipto', w: ['Sangre', 'Ranas', 'Peste', 'Úlceras', 'Granizo', 'Langostas', 'Primogénitos'] },
    { id: 's-pro', t: 'Profetas menores', w: ['Oseas', 'Joel', 'Amós', 'Abdías', 'Jonás', 'Miqueas', 'Nahúm', 'Habacuc', 'Sofonías', 'Hageo', 'Zacarías', 'Malaquías'] },
    { id: 's-mon', t: 'Montes de la Biblia', w: ['Sinaí', 'Horeb', 'Nebo', 'Carmelo', 'Sion', 'Moria', 'Ararat', 'Hermón', 'Tabor', 'Gilboa', 'Olivos', 'Ebal'] },
    { id: 's-rio', t: 'Ríos', w: ['Jordán', 'Nilo', 'Éufrates', 'Tigris', 'Arnón', 'Jaboc', 'Quisón', 'Abana', 'Farfar', 'Ulai', 'Quebar'] },
    { id: 's-pab', t: 'Ciudades de los viajes de Pablo', w: ['Antioquía', 'Iconio', 'Listra', 'Derbe', 'Filipos', 'Tesalónica', 'Berea', 'Atenas', 'Corinto', 'Éfeso', 'Troas', 'Mileto', 'Roma', 'Tarso', 'Pafos'] },
    { id: 's-fie', t: 'Reyes fieles de Judá', w: ['Asá', 'Jehosafat', 'Ezequías', 'Josías', 'Jotán', 'Uzías', 'Joás', 'Amasías'] },
    { id: 's-cua', t: 'Cualidades cristianas', w: ['Amor', 'Gozo', 'Paz', 'Paciencia', 'Bondad', 'Fe', 'Lealtad', 'Humildad', 'Perdón', 'Valor', 'Esperanza'] },
    { id: 's-mov', t: 'Hombres de fe (Hebreos 11)', w: ['Abel', 'Enoc', 'Noé', 'Abrahán', 'Sara', 'Isaac', 'Jacob', 'José', 'Moisés', 'Rahab', 'Gedeón', 'Barac', 'Sansón', 'Jefté', 'David', 'Samuel'] }
  ],

  ahor: [
    { id: 'a-nom', t: 'Nombres y significados', w: [
      ['Isaac', 'Su nombre significa “risa”.'],
      ['Jesús', 'Nombre que significa “Jehová es salvación”.'],
      ['Emanuel', 'Nombre que significa “Dios con nosotros”.'],
      ['Daniel', 'Nombre que significa “mi juez es Dios”.'],
      ['Belén', 'Ciudad cuyo nombre significa “casa de pan”.'],
      ['Adán', 'Nombre relacionado con “tierra rojiza”.'],
      ['Eva', 'Nombre vinculado con “vida”, primera mujer.'],
      ['Pedro', 'Nombre griego que significa “piedra”.'],
      ['Jonatán', 'Nombre que significa “Jehová ha dado”.'],
      ['Ester', 'Su nombre hebreo Hadassá significa “mirto”.'],
      ['Noé', 'Nombre que se asocia con “descanso” o “consuelo”.'],
      ['Abrahán', 'Nombre que significa “padre de una multitud”.']
    ] },
    { id: 'a-ofi', t: 'Oficios y cargos', w: [
      ['Pastor', 'Cuidaba ovejas; David lo fue antes de ser rey.'],
      ['Pescador', 'Oficio de Pedro, Andrés, Santiago y Juan.'],
      ['Recaudador', 'Cobraba impuestos para Roma; Zaqueo y Mateo lo fueron.'],
      ['Centurión', 'Oficial romano al mando de cien soldados.'],
      ['Escriba', 'Copiaba y enseñaba la Ley; Esdras era un experto.'],
      ['Fariseo', 'Miembro de una secta judía muy estricta; Pablo lo había sido.'],
      ['Sacerdote', 'Servía en el templo y ofrecía sacrificios.'],
      ['Levita', 'Miembro de una tribu que asistía en el servicio del santuario.'],
      ['Profeta', 'Portavoz de Jehová, como Isaías o Jeremías.'],
      ['Mayordomo', 'Administrador de la casa o bienes de otra persona.'],
      ['Alfarero', 'Quien da forma a la arcilla; ilustración usada por Jeremías.'],
      ['Carpintero', 'Oficio que ejerció Jesús.']
    ] },
    { id: 'a-ani', t: 'Animales de la Biblia', w: [
      ['Burra', 'Animal que habló con Balaam.'],
      ['Cuervo', 'Ave que alimentó a Elías junto al torrente.'],
      ['Paloma', 'Ave que regresó al arca con una hoja de olivo.'],
      ['Serpiente', 'Animal que usó el Diablo en el Edén.'],
      ['León', 'Animal que Sansón mató con las manos y que no dañó a Daniel.'],
      ['Cordero', 'Animal de la Pascua.'],
      ['Langosta', 'Insecto que fue plaga en Egipto y alimento de Juan el Bautista.'],
      ['Gallo', 'Ave cuyo canto recordó a Pedro su negación.'],
      ['Camello', 'Animal de carga que llevó a Rebeca hasta Isaac.'],
      ['Ballena', 'Nombre popular del gran pez que se tragó a Jonás.'],
      ['Águila', 'Ave que simboliza renovación de fuerzas en Isaías 40.'],
      ['Zorra', 'Animal con cuyas colas ató Sansón antorchas.']
    ] },
    { id: 'a-pla', t: 'Plantas y alimentos', w: [
      ['Mostaza', 'Semilla muy pequeña que Jesús usó en una ilustración.'],
      ['Trigo', 'Cereal de las parábolas de la cizaña y del sembrador.'],
      ['Olivo', 'Árbol cuyo aceite se usaba para las lámparas.'],
      ['Higuera', 'Árbol bajo el que estaba Natanael antes de conocer a Jesús.'],
      ['Cedro', 'Árbol del Líbano cuya madera se usó en el templo.'],
      ['Lentejas', 'Guiso por el que Esaú vendió su primogenitura.'],
      ['Miel', 'Lo que se decía que fluía en la tierra prometida junto con leche.'],
      ['Vid', 'Planta de la que Jesús dijo: “Yo soy la verdadera”.'],
      ['Hisopo', 'Planta usada para rociar sangre en la Pascua.'],
      ['Cebada', 'Cereal de los cinco panes con que Jesús alimentó a la multitud.'],
      ['Sicómoro', 'Árbol al que subió Zaqueo para ver a Jesús.'],
      ['Acacia', 'Madera del arca del pacto y del tabernáculo.']
    ] }
  ]
};
