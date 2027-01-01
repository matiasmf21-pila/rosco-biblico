/* ¿Quién soy? — el anfitrión lee las pistas; cuantas menos pistas, más puntos. */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var cfg, jug, turno, ronda, lista, vistas, revelada;

  function arrancar(c) {
    cfg = c; jug = c.jug; jug.forEach(function (j) { j.pts = 0; });
    lista = JW.shuffle(window.DATOS.quien).slice(0, parseInt(c.rondas, 10));
    ronda = 0; turno = 0; mostrar(); return true;
  }
  function mostrar() {
    var q = lista[ronda]; vistas = 1; revelada = false;
    var sec = JW.seccion('juego'); sec.textContent = '';
    var mc = h('div'); sec.appendChild(mc); JW.marcador(mc, jug, turno);
    var cuadro = h('div', 'cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', 'Adivina ' + jug[turno].nombre));
    barra.appendChild(h('div', 'ronda', 'Personaje ' + (ronda + 1) + ' de ' + lista.length));
    cuadro.appendChild(barra);
    var ul = h('ol', 'quien-pistas'); ul.id = 'qPistas'; cuadro.appendChild(ul);
    var pv = h('div', 'quien-vale'); pv.id = 'qVale'; cuadro.appendChild(pv);
    var bs = h('div', 'lineas-btn');
    var b1 = h('button', 'btn', 'Otra pista'); b1.type = 'button'; b1.id = 'bPista';
    b1.addEventListener('click', function () { if (vistas < q.c.length) { vistas++; pintar(); } });
    var b2 = h('button', 'btn', 'Ver respuesta'); b2.type = 'button'; b2.id = 'bVer';
    b2.addEventListener('click', revelar);
    bs.appendChild(b1); bs.appendChild(b2); cuadro.appendChild(bs);
    var res = h('div', 'quien-res'); res.id = 'qRes'; cuadro.appendChild(res);
    var fin = h('button', 'btn link', 'Terminar partida'); fin.type = 'button'; fin.addEventListener('click', terminar);
    cuadro.appendChild(fin);
    sec.appendChild(cuadro); JW.ver('juego'); pintar();
  }
  function pintar() {
    var q = lista[ronda], ul = $('qPistas'); ul.textContent = '';
    for (var i = 0; i < vistas; i++) ul.appendChild(h('li', null, q.c[i]));
    $('qVale').textContent = 'Vale ' + Math.max(1, q.c.length + 1 - vistas) + ' punto' + (q.c.length + 1 - vistas === 1 ? '' : 's');
    $('bPista').disabled = vistas >= q.c.length || revelada;
  }
  function revelar() {
    if (revelada) return; revelada = true;
    var q = lista[ronda], pts = Math.max(1, q.c.length + 1 - vistas);
    var r = $('qRes'); r.textContent = '';
    r.appendChild(h('div', 'quien-resp', q.r));
    r.appendChild(h('p', null, '¿Acertó ' + jug[turno].nombre + '?'));
    var bs = h('div', 'lineas-btn');
    var ok = h('button', 'btn principal', 'Acertó (+' + pts + ')'); ok.type = 'button';
    ok.addEventListener('click', function () { jug[turno].pts += pts; sig(); });
    var no = h('button', 'btn', 'No acertó'); no.type = 'button'; no.addEventListener('click', sig);
    bs.appendChild(ok); bs.appendChild(no); r.appendChild(bs);
    $('bVer').disabled = true; $('bPista').disabled = true;
  }
  function sig() {
    ronda++; turno = (turno + 1) % jug.length;
    if (ronda >= lista.length) terminar(); else mostrar();
  }
  function terminar() {
    var g = JW.esEmpate(jug);
    JW.final({ titulo: g.length > 1 ? 'Empate' : '¡Ganó ' + g[0].nombre + '!', sub: '¿Quién soy?', jug: jug, onRevancha: function () { arrancar(cfg); } });
  }
  JW.iniciar({
    id: 'quien', titulo: '¿Quién soy?', sub: 'Una lee las pistas en voz alta; gana más quien adivina con menos pistas',
    campos: [
      { tipo: 'seg', key: 'rondas', label: 'Personajes', def: 10, opciones: [[6, '6'], [10, '10'], [15, '15'], [23, 'Todos']] },
      { tipo: 'jugadores', key: 'jug', label: 'Jugadores', nombre: 'Jugador', min: 2, max: 6, def: 3 }
    ],
    alIniciar: arrancar
  });
})();
