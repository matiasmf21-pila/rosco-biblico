/* Limpieza de calidad (se carga al final). Quita del rosco las entradas de personajes cuya respuesta es
   una palabra demasiado genérica (varias respuestas posibles) o cuya pista es dudosa. */
(function () {
  var n = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); };
  var GENERICAS = ['nombre','valle','rey','norte','voz','vision','noche','fe','fiel','humilde','valiente','valor','vejez','corazon','favor','bondad','oracion','reino','pueblo','mar','fiesta','tierra','rico','nacion','tienda','vive','levantate','prueba','toro','muerte','hambre','enviado','escuela','lengua','gobierno','gloria','imagen','insomnio','sueno','pared','vientos','trono','vasos','esposas','fama','hermano','bajo','golpeo','lavar','lloro','nego','obedecer','obedecio','resucito','perdono','derribo','fortalecer','pastorea','discipulos','dormidos','impulsivo','moneda','barco','cuatro','tres','dos','corte','dieta','angel','integridad','profeta','orar','nobles','descendiente','ira','furia','escritor','lectura','leyes','registros','revelador','interpretacion','peticion','consejo','libro','sacos','escoger','rebelion','instrumentos','ilustracion','lamento','duelo','fortaleza','pecado','vejez','viaje','promesa','amigo','bendicion','descendencia','hijo','hebreo','inmundos','viento','sombra'];
  // Excepciones: respuestas concretas que conviene conservar aunque figuren arriba (nombres propios o datos únicos).
  var CONSERVAR = {
    'Apóstol Pablo': ['cesta','cesar','galatas','hebreos','romanos','fariseo','apostol'],
    'Apóstol Pedro': ['cefas','roca','galilea','estater','gallo','espada','oreja','malco','sabana','llaves','curtidor','hermosa','herodes','cojo','iscariote','sombra','barca','mar de galilea','zebedeo','lida','marcos','tomas','red','galatas','impuesto','viudas','red'],
    'Rey David': ['honda','piedras','musico','cordera','valientes','danza','pastor','ungido','pacto','cueva','manto'],
    'Moisés': ['vara','roca','zarza','tablas','maná','cañas','canasta','codornices','becerro','serpiente','ley'],
    'Elías': ['retama','cuervos','arroyo','carros de fuego','torbellino','manto','cueva','cielo'],
    'Rey Salomón': ['mula','espada','templo','oro','oro'],
    'Daniel': ['foso','leones','estatua','horno','sátrapas','satrapas','decreto','banquete','exilio'],
    'Ester': ['cetro','madero','corona','mirto','castillo','decreto','banquete','reina'],
    'Abrahán': ['becerro','diezmo','pozo','siervo','sacrificio'],
    'José, hijo de Jacob': ['copa','anillo','tunica','cisterna','ataud','carro','cardel','espigas','estrellas','copero','panadero']
  };
  // Específicas dudosas o confusas
  var PUNTUALES = {
    'Josías': ['nahum','adaya','humilde','norte','valle','campana','reformas'],
    'Apóstol Pedro': ['jordan','juan','hebreo','pablo','jesus','fe','discipulos','doce','dormidos','moneda','impulsivo','mar de galilea'],
    'Rey David': ['israel','tribu','vejez','david','templo','rey','lo-debar'],
    'Moisés': ['dios','israel','egipto','jehova','cuarenta','diez','leví','levi','fuerza vital','gloria','gemidos','instruido'],
    'Daniel': ['cuatro','tres','corte','rey','oro','fe','dieta','angel','orar','nobles','valiente','profeta','integridad'],
    'Elías': ['israel','betel','jericó','jerico','dos opiniones','hijo','mano','fe','doce','toro','prueba','hambre','enviado'],
    'Rey Salomón': ['israel','david','egipto','espada','preguntas','riquezas','vejez','treinta','setecientas','mar'],
    'Abrahán': ['padre','viaje','pozo','promesa','sacrificio','siervo','jordan','genesis','isaias','amigo','bendicion','descendencia'],
    'Ester': ['libro','consejo','favor','exilio','valor','reina','rey','noche','tutor','siervos','dos','imperio'],
    'José, hijo de Jacob': ['egipto','israel','jehova','jacob','sueños','siete','treinta','oro','plata','odio','nombre egipcio','pastores','hebreos','lugar de dios','betel','guardia']
  };
  function fuera(titulo, r) {
    var k = n(r);
    if ((PUNTUALES[titulo] || []).indexOf(k) >= 0) return true;
    if ((CONSERVAR[titulo] || []).map(n).indexOf(k) >= 0) return false;
    return GENERICAS.indexOf(k) >= 0;
  }
  (window.PERSONAJES || []).forEach(function (a) {
    a.e = a.e.filter(function (x) { return !fuera(a.titulo, x[0]); });
    Object.keys(a.banco || {}).forEach(function (L) {
      a.banco[L] = a.banco[L].filter(function (x) { return !fuera(a.titulo, x[2]); });
      if (!a.banco[L].length) delete a.banco[L];
    });
  });
})();
