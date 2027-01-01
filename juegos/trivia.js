/* Trivia por equipos: una pista, cuatro opciones, puntos según la dificultad. */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var cfg, eq, preguntas, idx, turno, timer, restante, tiempo, respondida;

  function mismaClave(a, b) { return JW.limpia(a) === JW.limpia(b); }

  JW.usarFuentes([{ id: 't-todo', grupo: 'Temas', titulo: 'Todos los temas', items: [].concat.apply([], window.CONTENIDO.trivia.map(function (t) { return t.q; })) }]
    .concat(window.CONTENIDO.trivia.map(function (t) { return { id: t.id, grupo: 'Temas', titulo: t.t, items: t.q }; })));

  function armar(c) {
    var items = JW.fuente(c.fuente).items;
    var n = Math.min(parseInt(c.preguntas, 10), items.length);
    if (items.length < 4) return 'Este tema tiene pocas preguntas.';
    return JW.shuffle(items).slice(0, n).map(function (q) {
      return { p: q.p, r: q.o[0], dif: 1, e: q.e || '', opciones: JW.shuffle(q.o) };
    });
  }

  function arrancar(c) {
    cfg = c;
    eq = c.eq;
    eq.forEach(function (e) { e.pts = 0; e.ok = 0; e.mal = 0; });
    var pr = armar(c);
    if (typeof pr === 'string') return pr;
    preguntas = pr;
    idx = 0; turno = 0;
    tiempo = parseInt(c.tiempo, 10);
    mostrar();
    return true;
  }

  function parar() { if (timer) { clearInterval(timer); timer = null; } }

  function mostrar() {
    parar();
    respondida = false;
    var q = preguntas[idx];
    var sec = JW.seccion('juego');
    sec.textContent = '';
    var mc = h('div'); sec.appendChild(mc);
    JW.marcador(mc, eq, turno);
    var cuadro = h('div', 'cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', 'Responde ' + eq[turno].nombre));
    barra.appendChild(h('div', 'ronda', 'Pregunta ' + (idx + 1) + ' de ' + preguntas.length + ' · vale ' + 10 + ' pts'));
    cuadro.appendChild(barra);
    if (tiempo > 0) {
      var tb = h('div', 'tiempo-barra'); var ti = h('div', 'tiempo-relleno'); ti.id = 'tRel';
      tb.appendChild(ti); cuadro.appendChild(tb);
    }
    cuadro.appendChild(h('p', 'clue', q.p));
    var ops = h('div', 'opciones'); ops.id = 'ops';
    q.opciones.forEach(function (o, i) {
      var b = h('button', 'opcion');
      b.type = 'button';
      b.appendChild(h('span', 'letra-op', 'ABCD'.charAt(i)));
      b.appendChild(h('span', null, o));
      b.dataset.v = o;
      b.addEventListener('click', function () { responder(o); });
      ops.appendChild(b);
    });
    cuadro.appendChild(ops);
    var msg = h('div', 'msg'); msg.id = 'msg'; cuadro.appendChild(msg);
    var bt = h('button', 'btn link', 'Terminar partida'); bt.type = 'button';
    bt.addEventListener('click', terminar);
    cuadro.appendChild(bt);
    sec.appendChild(cuadro);
    JW.ver('juego');
    if (tiempo > 0) {
      restante = tiempo;
      var ini = Date.now();
      timer = setInterval(function () {
        var t = (Date.now() - ini) / 1000;
        var rel = $('tRel'); if (rel) rel.style.width = Math.max(0, 100 - 100 * t / tiempo) + '%';
        if (t >= tiempo) { parar(); responder(null); }
      }, 100);
    }
  }

  function responder(o) {
    if (respondida) return;
    respondida = true;
    parar();
    var q = preguntas[idx], e = eq[turno];
    var ok = o !== null && JW.limpia(o) === JW.limpia(q.r);
    Array.prototype.forEach.call(document.querySelectorAll('.opcion'), function (b) {
      b.disabled = true;
      if (JW.limpia(b.dataset.v) === JW.limpia(q.r)) b.classList.add('ok');
      else if (o !== null && b.dataset.v === o) b.classList.add('mal');
    });
    var m = $('msg');
    if (ok) { e.pts += 10; e.ok++; m.textContent = '¡Correcto! +10 para ' + e.nombre + (q.e ? ' (' + q.e + ')' : ''); m.className = 'msg ok'; }
    else { e.mal++; m.textContent = (o === null ? 'Se acabó el tiempo. ' : 'No era. ') + 'La respuesta: ' + q.r + (q.e ? ' (' + q.e + ')' : ''); m.className = 'msg mal'; }
    var mc = document.querySelector('#juego .marcador'); if (mc) JW.marcador(mc, eq, turno);
    var sig = h('button', 'btn grande principal', idx + 1 >= preguntas.length ? 'Ver resultados' : 'Siguiente pregunta');
    sig.type = 'button'; sig.id = 'btnSig';
    sig.addEventListener('click', function () {
      idx++; turno = (turno + 1) % eq.length;
      if (idx >= preguntas.length) terminar(); else mostrar();
    });
    $('msg').parentNode.insertBefore(sig, $('msg').nextSibling);
    sig.focus();
  }

  function terminar() {
    parar();
    eq.forEach(function (e) { e.det = e.ok + ' aciertos · ' + e.mal + ' fallos'; });
    var g = JW.esEmpate(eq);
    JW.final({
      titulo: g.length > 1 ? 'Empate' : '¡Ganó ' + g[0].nombre + '!',
      sub: 'Trivia · ' + JW.fuente(cfg.fuente).titulo,
      jug: eq,
      onRevancha: function () { arrancar(cfg); }
    });
  }

  JW.iniciar({
    id: 'trivia', titulo: 'Trivia por equipos', sub: 'Cuatro opciones por pregunta: más puntos cuanto más difícil', letra: 'T',
    campos: [
      { tipo: 'fuente', key: 'fuente', label: 'Tema' },
      { tipo: 'seg', key: 'preguntas', label: 'Preguntas', def: 15, num: true, opciones: [[10, '10'], [15, '15'], [20, '20'], [30, '30']] },
      { tipo: 'seg', key: 'tiempo', label: 'Tiempo por pregunta', def: 0, opciones: [[0, 'Sin límite'], [15, '15 s'], [30, '30 s'], [45, '45 s']] },
      { tipo: 'jugadores', key: 'eq', label: 'Equipos', nombre: 'Equipo', min: 2, max: 4, def: 2 }
    ],
    alIniciar: arrancar
  });
})();
