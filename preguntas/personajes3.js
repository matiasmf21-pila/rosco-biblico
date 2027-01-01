/* Ampliación de los roscos de personajes (más preguntas por letra, para jugar 4 o más personas sin repetir).
   Formato: [respuesta, dificultad 1-3, pista, alternativas (opcional)] */
(function () {
  var MAS = {
    'p-josias': [
      ['Derribó', 1, 'Lo que hizo con los altares de los Baales y con el de Betel.'],
      ['Fiel', 2, 'Cualidad por la que se dice que no se desvió ni a derecha ni a izquierda del camino de David.'],
      ['Faraón', 2, 'Gobernante de Egipto con quien chocó en Meguidó.'],
      ['Incienso', 3, 'Lo que algunos quemaban ante Baal y ante los astros, costumbre que él eliminó.'],
      ['Norte', 2, 'Punto cardinal del antiguo reino de Israel, adonde llegó su campaña.'],
      ['Obedeció', 2, 'Lo que hizo con lo que decía el libro de la Ley cuando lo escuchó.'],
      ['Rey', 1, 'Lo que fue desde los ocho años.'],
      ['Tumbas', 3, 'Lugares de donde sacó huesos para quemarlos sobre el altar de Betel.']
    ],
    'p-pablo': [
      ['Berea', 2, 'Ciudad de Macedonia de donde era Sópater, un compañero de viaje.'],
      ['Bar-Jesús', 3, 'Hechicero judío de Pafos, también llamado Elimas.'],
      ['Barco', 2, 'Transporte de Alejandría cargado de grano en el que naufragó camino a Italia.'],
      ['Elimas', 2, 'Hechicero que se opuso a los misioneros en Chipre y quedó ciego por un tiempo.'],
      ['Festo', 3, 'Gobernador que sucedió a Félix y ante quien lo llevaron otra vez.'],
      ['Filemón', 3, 'Cristiano a quien escribió sobre el esclavo Onésimo.'],
      ['Grecia', 2, 'País al que llegó en su tercer viaje tras pasar por Macedonia.'],
      ['Hermes', 3, 'Dios griego con el que la gente de Listra identificó a Pablo, por ser el que más hablaba.'],
      ['Hechos', 2, 'Libro bíblico que narra sus viajes, escrito por Lucas.'],
      ['Hospitalidad', 3, 'Lo que le ofrecieron Áquila y Priscila al llegar a Corinto.'],
      ['Italia', 2, 'País del que había llegado Áquila cuando Claudio expulsó a los judíos de Roma.'],
      ['Idolatría', 2, 'Lo que vio en abundancia en Atenas, ciudad llena de estatuas de dioses.'],
      ['Judas', 3, 'Dueño de la casa de la calle Recta donde se alojó en Damasco.'],
      ['Licaonia', 3, 'Región de Asia Menor donde estaban Listra y Derbe.'],
      ['Magistrados', 3, 'Funcionarios de Filipos que lo azotaron sin juicio y luego se asustaron al saber que era romano.'],
      ['Nazareno', 3, 'Título de Jesús que usó cuando contó que antes se oponía a su nombre.'],
      ['Nombre', 2, 'Lo de Jesús que debía llevar a las naciones, a reyes y a los hijos de Israel.'],
      ['Pisidia', 3, 'Región de Asia Menor cuya Antioquía visitó en el primer viaje.'],
      ['Pafos', 3, 'Ciudad de la costa oeste de Chipre donde enfrentó al hechicero.'],
      ['Reyes', 3, 'Gobernantes ante quienes Jesús dijo que su nombre sería llevado.'],
      ['Voz', 2, 'Lo que oyó en el camino a Damasco diciendo su nombre dos veces.'],
      ['Visión', 2, 'Lo que tuvo de un hombre macedonio que le pedía ayuda.'],
      ['Onésimo', 3, 'Esclavo fugitivo por el que intercedió ante su amo.']
    ],
    'p-pedro': [
      ['Barca', 1, 'Bote de pesca que compartía con sus socios.'],
      ['Bautizados', 2, 'Lo que se hicieron unas tres mil personas tras su discurso en Pentecostés.'],
      ['Discípulos', 2, 'Seguidores de Jesús, entre los que estaba.'],
      ['Doce', 1, 'Cantidad de apóstoles que escogió Jesús.'],
      ['Fe', 3, 'Lo que, según el saludo de su segunda carta, recibieron otros en igualdad de privilegio que él.'],
      ['Fortalecer', 2, 'Lo que Jesús le pidió que hiciera con sus hermanos una vez que volviera.'],
      ['Gálatas', 3, 'Carta de Pablo que cuenta cómo corrigió a Cefas en Antioquía.'],
      ['Hijo del Dios vivo', 2, 'Título que reconoció en Jesús junto con Cristo.', 'Hijo de Dios'],
      ['Hebreo', 3, 'Idioma del que proviene Symeón, una forma de su nombre.'],
      ['Inmundos', 3, 'Calificativo de los animales de la sábana que debía dejar de llamar así.'],
      ['Impuesto', 3, 'Pago al templo que se cubrió con una moneda hallada en un pez.'],
      ['Iscariote', 2, 'Apellido del apóstol que traicionó a Jesús.'],
      ['Jesús', 1, 'Maestro que lo llamó junto al mar y le cambió el nombre.'],
      ['Lavar', 2, 'Acción de Jesús con los pies de los apóstoles que al principio Pedro rechazó.'],
      ['Lloró', 2, 'Lo que hizo amargamente al darse cuenta de su error.'],
      ['Mar de Galilea', 1, 'Lago donde pescaba con sus socios.', 'Mar'],
      ['Nazareno', 2, 'Forma en que una muchacha llamó a Jesús al acusar a Pedro.'],
      ['Noche', 1, 'Momento en que negó a su Maestro.'],
      ['Nombre', 2, 'Lo que Jesús le dio al conocerlo y significa piedra.'],
      ['Obedecer', 3, 'Lo que dijo ante el Sanedrín que debía hacerse a Dios antes que a los hombres.'],
      ['Oración', 2, 'Lo que hacían muchos en casa de María mientras él estaba encarcelado.'],
      ['Resucitó', 2, 'Lo que hizo con Tabita en Jope.'],
      ['Viento', 3, 'Lo que lo asustó cuando caminaba sobre el agua y empezó a hundirse.'],
      ['Viudas', 3, 'Mujeres que le mostraron las prendas que hacía Dorcas mientras lloraban su muerte.'],
      ['Voy a pescar', 2, 'Frase con que propuso volver a su oficio tras la resurrección de Jesús.']
    ],
    'p-david': [
      ['Bondad', 2, 'Lo que mostró a Mefibóset por amor a su amigo Jonatán.'],
      ['Cojo', 3, 'Condición de los pies de Mefibóset desde los cinco años.'],
      ['Danza', 2, 'Lo que hizo con alegría ante el Arca, lo cual Mical criticó.'],
      ['Descendiente', 3, 'Relación de Jesús con él, por eso se lo llama hijo suyo.'],
      ['Duelo', 3, 'Clase de canción que compuso tras la muerte de Saúl y Jonatán.'],
      ['Fortaleza', 3, 'Lo que eran Sión y Jerusalén antes de ser capturadas a los jebuseos.'],
      ['Fe', 3, 'Cualidad por la que Pablo lo incluyó en su lista de testigos.'],
      ['Gilboa', 3, 'Monte donde murieron Saúl y Jonatán.'],
      ['Guiló', 3, 'Ciudad de donde era Ahitofel.'],
      ['Husai', 3, 'Amigo de David que fingió apoyar a Absalón para frustrar el consejo de Ahitofel.'],
      ['Instrumentos', 3, 'Lo que hizo David para alabar a Jehová, además de componer canciones.'],
      ['Ilustración', 2, 'Forma en que Natán lo reprendió.', 'Parábola'],
      ['Lamento', 2, 'Canción que compuso por Saúl y Jonatán.'],
      ['Lo-Debar', 3, 'Ciudad de Galaad donde vivía Mefibóset.'],
      ['Levitas', 3, 'Tribu que transportó el Arca a Jerusalén.'],
      ['Manto', 2, 'Prenda de Saúl de la que David cortó un trozo sin hacerle daño.'],
      ['Nob', 3, 'Ciudad de sacerdotes donde David recibió pan y la espada de Goliat.'],
      ['Necio', 3, 'Calificativo de Nabal, que coincidía con su nombre.'],
      ['Obed-edom', 3, 'Hombre en cuya casa estuvo el Arca tres meses tras la muerte de Uzá.'],
      ['Rabá', 3, 'Capital amonita que sitiaba Joab mientras David se quedaba en Jerusalén.'],
      ['Rebelión', 2, 'Lo que organizó Absalón contra su padre.'],
      ['Rey', 1, 'Lo que fue David sobre todo Israel durante 40 años.'],
      ['Tribu', 3, 'De Judá, a la que pertenecía David.'],
      ['Vejez', 3, 'Etapa en que murió, satisfecho de días, con riquezas y gloria.'],
      ['Valle', 3, 'Lugar de Elá donde se enfrentó a Goliat.']
    ],
    'p-moises': [
      ['Agua', 1, 'Lo que brotó de la roca cuando Moisés la golpeó.'],
      ['Bajó', 2, 'Lo que hizo del monte Sinaí con las dos tablas, sin saber que su rostro emitía rayos.'],
      ['Bet-Peor', 3, 'Lugar frente al cual fue enterrado en el valle de Moab.'],
      ['Brea', 3, 'Sustancia, junto con el alquitrán, con la que cubrió su madre la canasta de papiro.'],
      ['Deuteronomio', 2, 'Libro que contiene los últimos discursos de Moisés.'],
      ['Dios', 3, 'Papel que Jehová dijo que tendría Moisés ante Faraón, con Aarón como su profeta.'],
      ['Eliezer', 3, 'Segundo hijo de Moisés y Ziporá.'],
      ['Elías', 3, 'Profeta que apareció junto a Moisés en la visión de la transfiguración.'],
      ['Fe', 2, 'Cualidad por la que prefirió ser maltratado con el pueblo de Dios en vez de disfrutar del pecado.'],
      ['Fuerza vital', 3, 'Lo que no había huido de él a los 120 años.', 'Fuerza'],
      ['Golpeó', 2, 'Lo que hizo con la vara a la roca de Horeb.'],
      ['Gloria', 3, 'Lo que vieron los ancianos de Israel de Jehová en el monte, según el relato.'],
      ['Gemidos', 3, 'Lo que Dios escuchó de los israelitas en Egipto.'],
      ['Hobab', 3, 'Cuñado de Moisés, hijo de Reuel, al que pidió acompañar a Israel como guía.'],
      ['Intercedió', 3, 'Lo que hizo por el pueblo tras el becerro de oro, pidiendo a Jehová que los perdonara.'],
      ['Ira', 2, 'Lo que sintió al ver al pueblo con el becerro y lo llevó a romper las tablas.'],
      ['Instruido', 3, 'Condición de Moisés respecto a la sabiduría de los egipcios.'],
      ['Levitas', 2, 'Tribu a la que pertenecía Moisés, con servicio en el tabernáculo.'],
      ['Números', 2, 'Libro bíblico que recoge el censo y los años en el desierto.'],
      ['Rostro', 2, 'Parte de Moisés que emitía rayos tras hablar con Dios.'],
      ['Rebelión', 2, 'Lo que encabezó Coré contra Moisés y Aarón.'],
      ['Tres meses', 2, 'Tiempo que su madre lo tuvo escondido.'],
      ['Viento', 3, 'Lo que, según el relato, Jehová usó para secar el mar ante Israel.', 'Viento del este'],
      ['Vejez', 3, 'Etapa de su muerte a los 120 años, con la vista intacta.'],
      ['Valle', 3, 'Lugar de Moab donde lo enterraron.'],
      ['Ziporá', 3, 'Hija de Jetró con la que se casó en Madián.']
    ]
  };
  window.PERSONAJES.forEach(function (a) {
    var m = MAS[a.id];
    if (!m) return;
    var vistos = {};
    a.e.forEach(function (x) { vistos[x[0].toLowerCase()] = 1; });
    m.forEach(function (x) {
      if (vistos[x[0].toLowerCase()]) return;
      a.e.push(x);
      var Lt = x[0].normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
      (a.banco[Lt] = a.banco[Lt] || []).push(['o', x[1], x[0], x[2], x[3] || '']);
    });
  });
})();
