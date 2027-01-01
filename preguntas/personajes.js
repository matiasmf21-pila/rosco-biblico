/* Roscos de personajes bíblicos, armados solo con información de la Biblia (TNM) y de publicaciones de los testigos de Jehová.
   Las pistas son paráfrasis propias.
   Formato de cada entrada: [respuesta, dificultad 1-3, pista, alternativas (opcional)]
   La letra del rosco es la inicial de la respuesta. Para sumar un personaje, agregá un objeto a la lista. */
window.PERSONAJES = [
  {
    id: 'p-josias',
    mes: 'Personajes bíblicos',
    semana: 'Rey de Judá',
    titulo: 'Josías',
    e: [
      ['Amón', 1, 'Padre de Josías; reinó solo dos años y lo asesinaron sus propios siervos.'],
      ['Asá', 2, 'Otro rey de Judá, junto con Jehosafat, Ezequías y Josías, que defendió con celo la adoración verdadera.'],
      ['Altar', 1, 'Lo que edificó Jeroboán en Betel y que Josías derribó.'],
      ['Asiria', 3, 'Potencia que iba perdiendo fuerza durante su reinado, mientras Babilonia se imponía.'],
      ['Adaya', 3, 'Abuelo materno de Josías, padre de Jedidá.'],
      ['Betel', 1, 'Ciudad del antiguo reino del norte donde Josías derribó el altar y el lugar alto de Jeroboán.'],
      ['Baal', 2, 'Dios falso cuyos altares derribaron en presencia de Josías.'],
      ['Babilonia', 2, 'Potencia que fue imponiéndose a Asiria durante los 31 años de su reinado.'],
      ['Bozcat', 3, 'Localidad de donde era Adaya, abuelo materno del rey.'],
      ['Calamidad', 2, 'Lo que Huldá anunció que vendría sobre Judá por su infidelidad, aunque no mientras Josías viviera.'],
      ['Corazón', 2, 'Con todo el suyo y con toda su alma prometió Josías seguir a Jehová en el pacto.'],
      ['Cantores', 3, 'Junto con las cantoras, recordaron a Josías en endechas tras su muerte, además de Jeremías.'],
      ['Campaña', 2, 'Lo que emprendió contra la idolatría desde su año 12 hasta el 18, primero en Judá y luego más al norte.'],
      ['David', 1, 'Antepasado cuyos pasos siguió Josías sin desviarse ni a la derecha ni a la izquierda.'],
      ['Desobediencia', 2, 'Lo que notó Josías en el pueblo, durante muchos años, al escuchar lo que decía la Ley.'],
      ['Dieciocho', 2, 'Año de su reinado en que se halló el libro de la Ley y se celebró una gran Pascua.'],
      ['Ezequías', 2, 'Rey fiel de Judá, posible tatarabuelo del profeta Sofonías, cuyo ejemplo Josías imitó.'],
      ['Egipto', 1, 'País del faraón Nekó, con cuyo ejército chocó Josías.'],
      ['Éufrates', 3, 'Río hacia el que marchaba el ejército egipcio cuando Josías salió a su encuentro.'],
      ['Eliaquim', 3, 'Hijo de Josías a quien Nekó hizo rey y le cambió el nombre por Jehoiaquim.'],
      ['Favor', 2, 'Lo que Jehová le mostró a Josías porque se humilló al escuchar la Ley.'],
      ['Fuego', 3, 'Con él nadie debía quemar a sus hijos para Moloc, tras declarar impropio el lugar llamado Tofet.'],
      ['Hilquías', 1, 'Sumo sacerdote que encontró en el templo el libro de la Ley de Jehová.'],
      ['Huldá', 1, 'Profetisa, esposa de Salum, a quien consultaron por orden del rey.'],
      ['Hamutal', 3, 'Una de las esposas de Josías, madre de Jehoacaz.'],
      ['Huesos', 2, 'Lo que quemó Josías sobre los altares para profanarlos, tal como se había anunciado.'],
      ['Humilde', 1, 'Cualidad de Josías por la que Jehová dijo que no vería la calamidad.'],
      ['Imágenes', 2, 'Objetos esculpidos que quitó de Judá junto con los postes sagrados y las estatuas de metal.'],
      ['Idolatría', 1, 'Lo que combatió en dos campañas sucesivas.'],
      ['Israel', 2, 'Nombre del reino del norte, en cuyo antiguo territorio también llegó su campaña.'],
      ['Jedidá', 3, 'Madre de Josías, hija de Adaya.'],
      ['Jeremías', 1, 'Profeta comisionado en el año 13 del reinado, que compuso una endecha por la muerte del rey.'],
      ['Jehoacaz', 2, 'Hijo de Josías, también llamado Salum, que reinó solo tres meses antes de que lo llevaran a Egipto.'],
      ['Jehoiaquim', 2, 'Otro hijo de Josías, a quien Nekó puso como rey cambiándole el nombre.'],
      ['Johanán', 3, 'Primogénito de Josías, el único de sus cuatro hijos citados en la Biblia que no llegó a reinar.'],
      ['Jerusalén', 1, 'Ciudad donde reinó durante 31 años.'],
      ['Jeroboán', 2, 'Rey del norte que había edificado el altar de Betel que Josías destruyó.'],
      ['Ley', 1, 'Escritos dados por medio de Moisés que se hallaron en el templo y que el secretario Safán leyó al rey.'],
      ['Lugares altos', 2, 'Sitios de adoración falsa que quitó de Judá y de las ciudades de Samaria.'],
      ['Levitas', 3, 'Instructores de Israel a quienes Josías pidió poner el Arca en el templo antes de la Pascua.'],
      ['Llanto', 2, 'Reacción de Josías al oír la Ley, junto con rasgarse la ropa.'],
      ['Manasés', 2, 'Abuelo del rey, que hizo mucho mal, pero corrigió su proceder al final de su vida.'],
      ['Meguidó', 1, 'Lugar donde Josías fue herido de muerte al enfrentarse al faraón.'],
      ['Moloc', 3, 'Dios falso para quien algunos quemaban a sus hijos en Tofet antes de que Josías lo impidiera.'],
      ['Moisés', 1, 'Por su mano se había escrito el libro de la Ley que se encontró en el templo.'],
      ['Nekó', 1, 'Faraón de Egipto a quien Josías no hizo caso, aunque sus palabras venían de parte de Dios.'],
      ['Nahúm', 3, 'Profeta que, junto con Sofonías, ejerció en Judá a principios del reinado, según una publicación de los testigos de Jehová.'],
      ['Nombre', 3, 'Lo que una profecía daba del futuro rey unos trescientos años antes de que naciera.'],
      ['Ocho', 1, 'Edad que tenía Josías cuando lo hicieron rey.'],
      ['Ofrendas', 3, 'Lo que los príncipes dieron de manera voluntaria para que el pueblo celebrara la Pascua.'],
      ['Pascua', 1, 'Fiesta que celebró en Jerusalén el día 14 del primer mes, con muchas reses y corderos de sus propios bienes.'],
      ['Pacto', 1, 'Compromiso solemne de seguir a Jehová y cumplir sus mandamientos que hizo el rey ante el pueblo.'],
      ['Postes sagrados', 2, 'Objetos de adoración falsa que hizo pedazos junto con las imágenes esculpidas.'],
      ['Profetisa', 2, 'Título de Huldá.'],
      ['Reformas', 1, 'Cambios religiosos que impulsó en Judá y más allá.'],
      ['Reparación', 2, 'Trabajo que ordenó hacer en el templo en el año 18 y durante el cual se halló la Ley.'],
      ['Rasgó su ropa', 2, 'Señal de angustia que mostró el rey al oír las palabras de la Ley.', 'Rasgó'],
      ['Safán', 2, 'Secretario real que leyó el libro de la Ley al rey.'],
      ['Sedequías', 3, 'Hijo de Josías que tenía unos nueve años cuando murió su padre.'],
      ['Sofonías', 2, 'Profeta de Jehová al principio del reinado, que quizás era tataranieto de Ezequías.'],
      ['Salum', 3, 'Otro nombre de Jehoacaz, y también el esposo de la profetisa Huldá.'],
      ['Sumo sacerdote', 2, 'Cargo que tenía Hilquías.'],
      ['Templo', 1, 'Edificio que hizo reparar y donde se halló el libro de la Ley.'],
      ['Tofet', 3, 'Lugar del valle de los hijos de Hinón que Josías declaró impropio para la adoración.'],
      ['Treinta y uno', 1, 'Cantidad de años que reinó.'],
      ['Valle', 3, 'Donde estaba Tofet: el de los hijos de Hinón.'],
      ['Zebidá', 3, 'Esposa de Josías, madre de Jehoiaquim.']
    ]
  }
];

window.PERSONAJES.forEach(function (a) {
  var b = {};
  a.e.forEach(function (x) {
    var L = x[0].normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
    (b[L] = b[L] || []).push(['o', x[1], x[0], x[2], x[3] || '']);
  });
  a.banco = b;
});
