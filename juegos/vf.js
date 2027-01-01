/* Verdadero o falso por turnos, con explicación y texto bíblico. */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var cfg, jug, turno, idx, lista, resp;
  function arrancar(c) {
    cfg = c; jug = c.jug; jug.forEach(function (j) { j.pts = 0; j.ok = 0; });
    lista = JW.shuffle(window.DATOS.vf).slice(0, parseInt(c.n, 10)); idx = 0; turno = 0; mostrar(); return true;
  }
  function mostrar() {
    var q = lista[idx]; resp = false;
    var sec = JW.seccion('juego'); sec.textContent = '';
    var mc = h('div'); sec.appendChild(mc); JW.marcador(mc, jug, turno);
    var cuadro = h('div', 'cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', 'Responde ' + jug[turno].nombre));
    barra.appendChild(h('div', 'ronda', 'Afirmación ' + (idx + 1) + ' de ' + lista.length));
    cuadro.appendChild(barra);
    cuadro.appendChild(h('p', 'clue', q.s));
    var ops = h('div', 'opciones');
    [[true, 'Verdadero'], [false, 'Falso']].forEach(function (x) {
      var b = h('button', 'opcion', x[1]); b.type = 'button'; b.dataset.v = x[0];
      b.addEventListener('click', function () { responder(x[0]); }); ops.appendChild(b);
    });
    cuadro.appendChild(ops);
    var m = h('div', 'msg'); m.id = 'msg'; cuadro.appendChild(m);
    var fin = h('button', 'btn link', 'Terminar partida'); fin.type = 'button'; fin.addEventListener('click', terminar);
    cuadro.appendChild(fin);
    sec.appendChild(cuadro); JW.ver('juego');
  }
  function responder(v) {
    if (resp) return; resp = true;
    var q = lista[idx], ok = v === q.v;
    Array.prototype.forEach.call(document.querySelectorAll('.opcion'), function (b) {
      b.disabled = true;
      if ((b.dataset.v === 'true') === q.v) b.classList.add('ok'); else if ((b.dataset.v === 'true') === v) b.classList.add('mal');
    });
    if (ok) { jug[turno].pts += 10; jug[turno].ok++; }
    var m = $('msg'); m.className = 'msg ' + (ok ? 'ok' : 'mal');
    m.textContent = (ok ? '¡Bien! +10. ' : 'No. ') + 'Es ' + (q.v ? 'verdadero' : 'falso') + '. ' + q.e;
    var b = h('button', 'btn grande principal', idx + 1 >= lista.length ? 'Ver resultados' : 'Siguiente'); b.type = 'button';
    b.addEventListener('click', function () { idx++; turno = (turno + 1) % jug.length; if (idx >= lista.length) terminar(); else mostrar(); });
    m.parentNode.insertBefore(b, m.nextSibling);
    var mc = document.querySelector('#juego .marcador'); if (mc) JW.marcador(mc, jug, turno);
  }
  function terminar() {
    var g = JW.esEmpate(jug);
    JW.final({ titulo: g.length > 1 ? 'Empate' : '¡Ganó ' + g[0].nombre + '!', sub: 'Verdadero o falso', jug: jug, onRevancha: function () { arrancar(cfg); } });
  }
  JW.iniciar({
    id: 'vf', titulo: 'Verdadero o falso', sub: 'Afirmaciones con texto bíblico para comprobar',
    campos: [
      { tipo: 'seg', key: 'n', label: 'Afirmaciones', def: 15, opciones: [[10, '10'], [15, '15'], [25, '25'], [50, 'Todas']] },
      { tipo: 'jugadores', key: 'jug', label: 'Jugadores', nombre: 'Jugador', min: 1, max: 6, def: 2 }
    ],
    alIniciar: arrancar
  });
})();
