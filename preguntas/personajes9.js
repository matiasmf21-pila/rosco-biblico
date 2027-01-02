/* Personajes (tanda 2): Rut y Noemí, y María y José (padres de Jesús).
   Datos de la Biblia (TNM) y de publicaciones de JW en wol.jw.org (Perspicacia, libros bíblicos, artículos de La Atalaya y Despertad);
   pistas en paráfrasis propia.
   Formato: [respuesta, dificultad 1-3, pista, alternativas (opcional)] */
(function () {
  var L = [
    { id: 'p-rut-noemi', mes: 'Personajes bíblicos', semana: 'Lealtad entre suegra y nuera', titulo: 'Rut y Noemí', e: [
      ['Amor leal', 2, 'Cualidad que Boaz elogió en Rut por no buscar jóvenes ricos y quedarse con su suegra.'],
      ['Belén', 1, 'Ciudad de Judá adonde regresaron al empezar la siega de la cebada.'],
      ['Boaz', 1, 'Pariente de Elimélec, hombre de edad y de buena posición, que se casó con Rut.', 'Booz'],
      ['Cebada', 1, 'Cereal cuya siega marcó la llegada de ambas a Belén.'],
      ['Diez años', 3, 'Tiempo aproximado que vivió la familia en Moab antes de morir los dos hijos.'],
      ['Elimélec', 2, 'Esposo de Noemí, que murió en Moab.'],
      ['Efrata', 3, 'Otro nombre de la región de Belén, de donde era la familia.'],
      ['Espigar', 1, 'Recoger lo que dejaban los segadores, derecho de los pobres según la Ley.', 'Rebuscar'],
      ['Era', 2, 'Lugar donde Boaz aventaba cebada de noche y donde Rut se acostó a sus pies.'],
      ['Goel', 3, 'Palabra hebrea para el pariente que rescata la propiedad y se casa con la viuda.', 'Pariente redentor'],
      ['Hambre', 1, 'Motivo por el que la familia de Elimélec se fue de Judá.'],
      ['Isaí', 3, 'Nieto de Rut y Boaz, padre de David.', 'Jesé'],
      ['Jordán', 3, 'Río que cruzaron al regresar desde Moab.'],
      ['Jesús', 2, 'Descendiente lejano de Rut, según el linaje de Mateo.'],
      ['Kilión', 3, 'Hijo de Noemí, esposo de Orpá.', 'Quilión'],
      ['Mahlón', 3, 'Hijo de Noemí, esposo de Rut.'],
      ['Mara', 2, 'Nombre que pidió Noemí que le pusieran, por la amargura de su vida.'],
      ['Moab', 1, 'Tierra al este del mar Muerto, de donde era Rut.'],
      ['Manto', 3, 'Prenda que Boaz extendió sobre Rut como muestra de protección.'],
      ['Niñera', 3, 'Papel de Noemí con el niño Obed, según el relato.', 'Nodriza'],
      ['Noemí', 1, 'Viuda que regresó de Moab diciendo que Jehová la había hecho volver con las manos vacías.'],
      ['Obed', 2, 'Hijo de Rut y Boaz, abuelo de David.'],
      ['Orpá', 2, 'Nuera que, al principio, también quiso ir con Noemí, pero regresó con los suyos.'],
      ['Pan', 3, 'Alimento que Boaz le ofreció en la comida, mojado en vinagre.'],
      ['Puerta', 2, 'Lugar de la ciudad donde Boaz reunió a diez ancianos para tratar el asunto.'],
      ['Rahab', 2, 'Madre de Boaz, la de Jericó, según el linaje de Jesús.'],
      ['Rut', 1, 'Moabita que dijo: Tu pueblo será mi pueblo, y tu Dios, mi Dios.'],
      ['Redentor', 3, 'Título que Noemí dio a Boaz al darse cuenta de que era pariente cercano.'],
      ['Sandalia', 3, 'Objeto que el pariente más cercano entregó para confirmar que renunciaba al derecho.'],
      ['Seis medidas', 3, 'Cantidad de cebada que Boaz le echó en el manto al despedirla.', 'Seis'],
      ['Siega', 2, 'Temporada de la cosecha durante la cual Rut trabajó en el campo.'],
      ['Tarde', 3, 'Momento del día en que Rut golpeó lo espigado y obtuvo cerca de un efá.'],
      ['Vinagre', 3, 'Líquido en el que Rut mojó su pan a la hora de la comida.'],
      ['Viuda', 2, 'Condición de Noemí, de Orpá y de Rut.'],
      ['Quemós', 3, 'Dios principal de los moabitas, al que Rut dejó de servir.']
    ] },
    { id: 'p-maria-jose', mes: 'Personajes bíblicos', semana: 'Los padres de Jesús', titulo: 'María y José', e: [
      ['Alojamiento', 3, 'Lugar donde no hubo espacio para ellos al llegar a Belén.', 'Posada'],
      ['Arquelao', 3, 'Hijo de Herodes que reinaba en Judea, lo que hizo dudar a José de regresar allí.'],
      ['Augusto', 2, 'Emperador que ordenó un empadronamiento de todo el imperio.'],
      ['Belén', 1, 'Ciudad de David, donde nació Jesús.'],
      ['Carpintero', 1, 'Oficio de José, que enseñó a Jesús.'],
      ['Circuncisión', 3, 'Rito que se practicó a Jesús a los ocho días, y en el que se le puso su nombre.'],
      ['Caná', 2, 'Pueblo donde María avisó a su hijo que se había acabado el vino.'],
      ['David', 2, 'Rey del que descendían tanto José como María.'],
      ['Egipto', 1, 'País adonde huyeron tras recibir un aviso en sueños.'],
      ['Elisabet', 2, 'Parienta de María, de edad avanzada, a quien visitó en la serranía de Judea.'],
      ['Espada', 3, 'Según Simeón, lo que atravesaría el alma de María.'],
      ['Esclava', 3, 'Palabra con la que María se describió ante Gabriel: La de Jehová.'],
      ['Gabriel', 1, 'Ángel que le anunció a María que tendría un hijo por espíritu santo.'],
      ['Helí', 3, 'Padre de María, según la genealogía de Lucas, llamado también suegro de José.'],
      ['Herodes', 1, 'Rey que quiso matar al niño y mandó asesinar a los pequeños de Belén.'],
      ['Jacob', 3, 'Según Mateo, padre de José.'],
      ['Jerusalén', 2, 'Ciudad del templo a la que viajaban cada año para la Pascua.'],
      ['Jesús', 1, 'Nombre que el ángel ordenó poner al niño, y que significa Jehová es salvación.'],
      ['Juan', 3, 'Apóstol al que Jesús encomendó el cuidado de su madre desde el madero.'],
      ['Judea', 3, 'Región montañosa donde vivían Zacarías y Elisabet.'],
      ['Judas', 3, 'Uno de los cuatro hijos varones que tuvieron José y María después de Jesús.'],
      ['Nazaret', 1, 'Ciudad de Galilea donde vivía la pareja y se crió Jesús.'],
      ['Natán', 3, 'Hijo de David por cuyo linaje descendía María, según Lucas.'],
      ['Pañales', 3, 'Tiras de tela con que envolvió al niño recién nacido.'],
      ['Pesebre', 1, 'Lugar donde acostó al bebé.'],
      ['Pastores', 1, 'Primeras personas que fueron a ver al niño, tras oír a los ángeles.'],
      ['Purificación', 3, 'Rito que cumplió María cuarenta días después del parto.'],
      ['Quirinio', 3, 'Gobernador de Siria bajo cuyo mandato se hizo el empadronamiento.'],
      ['Santiago', 2, 'Hijo de José y María que escribió una carta bíblica.'],
      ['Salomón', 3, 'Hijo de David por cuyo linaje descendía José, según Mateo.'],
      ['Simeón', 2, 'Anciano del templo que tomó en brazos al niño y alabó a Dios.'],
      ['Sueño', 3, 'Medio por el cual Jehová avisó a José de que huyera a Egipto.'],
      ['Seis', 3, 'Número mínimo de hijos que tuvo José además de Jesús, contando hijas.'],
      ['Tórtolas', 3, 'Ofrenda de los pobres, que presentaron en el templo.'],
      ['Templo', 2, 'Lugar donde encontraron a Jesús a los doce años, escuchando a los maestros.'],
      ['Tres días', 2, 'Tiempo que tardaron en encontrar a Jesús en Jerusalén.'],
      ['Ana', 3, 'Profetisa anciana, viuda, que servía día y noche en el templo y habló del niño.'],
      ['Astrólogos', 3, 'Visitantes que le llevaron regalos y fueron advertidos en sueños de no volver con Herodes.'],
      ['Emanuel', 3, 'Nombre profético del niño, que significa Dios con nosotros.', 'Emmanuel'],
      ['Virgen', 2, 'Condición de María cuando concibió por espíritu santo.'],
      ['Yerno', 3, 'Relación que tenía José con Helí.']
    ] }
  ];
  L.forEach(function (a) {
    var seen = {};
    a.e = a.e.filter(function (x) { var k = x[0].toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; });
    var b = {};
    a.e.forEach(function (x) {
      var Lt = x[0].normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
      (b[Lt] = b[Lt] || []).push(['o', x[1], x[0], x[2], x[3] || '']);
    });
    a.banco = b;
    window.PERSONAJES.push(a);
  });
})();
