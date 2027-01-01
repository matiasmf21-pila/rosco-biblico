/* Ahorcado bíblico: se adivina la palabra letra por letra, por turnos. */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var LETRAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
  var MAXERR = 6;
  var cfg, jug, pool, ronda, total, turno, actual, usadas, errores, fin, acab;

  JW.usarFuentes([{ id: 'a-todo', grupo: 'Temas', titulo: 'Todos los temas', items: [].concat.apply([], window.CONTENIDO.ahor.map(function (t) { return t.w; })).map(function (x) { return { cat: 'x', dif: 1, r: x[0], p: x[1], alt: '' }; }) }]
    .concat(window.CONTENIDO.ahor.map(function (t) {
      return { id: t.id, grupo: 'Temas', titulo: t.t, items: t.w.map(function (x) { return { cat: 'x', dif: 1, r: x[0], p: x[1], alt: '' }; }) };
    })));

  function arrancar(c) {
    cfg = c;
    jug = c.jug;
    jug.forEach(function (j) { j.pts = 0; j.letras = 0; j.palabras = 0; });
    pool = JW.shuffle(JW.palabras(JW.fuente(c.fuente).items, 3, 12));
    total = Math.min(parseInt(c.rondas, 10), pool.length);
    if (pool.length < 4) return 'Este tema tiene pocas palabras.';
    ronda = 0;
    turno = 0;
    siguiente();
    return true;
  }

  function dibujoSVG() {
    var s = 'stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"';
    return '<svg viewBox="0 0 200 240" class="ahor-svg" role="img" aria-label="Dibujo del ahorcado">' +
      '<g ' + s + ' opacity=".55"><path d="M20 226h120M50 226V20h100v34"/></g>' +
      '<g ' + s + ' class="partes">' +
      '<circle data-e="1" cx="150" cy="78" r="24"/>' +
      '<path data-e="2" d="M150 102v62"/>' +
      '<path data-e="3" d="M150 120l-34 28"/>' +
      '<path data-e="4" d="M150 120l34 28"/>' +
      '<path data-e="5" d="M150 164l-28 46"/>' +
      '<path data-e="6" d="M150 164l28 46"/>' +
      '</g></svg>';
  }

  function siguiente() {
    ronda++;
    actual = pool[ronda - 1];
    usadas = {};
    errores = 0;
    fin = false;
    pintar();
    JW.ver('juego');
  }

  function letrasPalabra() { return actual.w.split(''); }
  function completa() { return letrasPalabra().every(function (c) { return usadas[c]; }); }

  function pintar() {
    var sec = JW.seccion('juego');
    sec.textContent = '';
    var mc = h('div'); mc.id = 'marc';
    sec.appendChild(mc);
    JW.marcador(mc, jug, fin ? -1 : turno);

    var cuadro = h('div', 'cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', fin ? (completa() ? '¡Palabra completa!' : 'Se acabaron los intentos') : 'Turno de ' + jug[turno].nombre));
    barra.appendChild(h('div', 'ronda', 'Palabra ' + ronda + ' de ' + total));
    cuadro.appendChild(barra);

    var fila = h('div', 'ahor-fila');
    var dib = h('div', 'ahor-dib');
    dib.innerHTML = dibujoSVG();
    Array.prototype.forEach.call(dib.querySelectorAll('[data-e]'), function (p) { p.style.opacity = (+p.dataset.e <= errores) ? 1 : 0; });
    fila.appendChild(dib);

    var der = h('div', 'ahor-der');
    var tipo = { p: 'Personaje', l: 'Lugar', o: 'Libro, objeto o concepto' }[actual.cat];
    if (tipo) der.appendChild(h('div', 'label', tipo));
    der.appendChild(h('p', 'clue', actual.p));
    var pal = h('div', 'ahor-palabra');
    pal.id = 'palabra';
    var orig = actual.r.toUpperCase().split('');
    letrasPalabra().forEach(function (c, i) {
      var vis = fin || usadas[c];
      var cel = h('span', 'ahor-letra' + (vis && !usadas[c] ? ' perdida' : ''), vis ? orig[i] : '');
      pal.appendChild(cel);
    });
    der.appendChild(pal);
    der.appendChild(h('div', 'ronda', 'Errores: ' + errores + ' de ' + MAXERR));
    fila.appendChild(der);
    cuadro.appendChild(fila);

    var tec = h('div', 'teclado');
    tec.id = 'teclado';
    LETRAS.forEach(function (L) {
      var b = h('button', 'tecla', L);
      b.type = 'button';
      b.dataset.l = L;
      var u = usadas[L];
      if (u) { b.disabled = true; b.classList.add(actual.w.indexOf(L) >= 0 ? 'ok' : 'mal'); }
      if (fin) b.disabled = true;
      b.addEventListener('click', function () { elegir(L); });
      tec.appendChild(b);
    });
    cuadro.appendChild(tec);

    var msg = h('div', 'msg'); msg.id = 'msg';
    cuadro.appendChild(msg);

    if (fin) {
      var bs = h('button', 'btn grande principal', ronda >= total ? 'Ver resultados' : 'Siguiente palabra');
      bs.type = 'button'; bs.id = 'btnSig';
      bs.addEventListener('click', function () {
        if (ronda >= total) terminar(); else siguiente();
      });
      cuadro.appendChild(bs);
    }
    var bt = h('button', 'btn link', 'Terminar partida');
    bt.type = 'button';
    bt.addEventListener('click', terminar);
    cuadro.appendChild(bt);
    sec.appendChild(cuadro);
    if (acab) { acab = null; }
  }

  function elegir(L) {
    if (fin || usadas[L]) return;
    usadas[L] = true;
    var j = jug[turno];
    var n = letrasPalabra().filter(function (c) { return c === L; }).length;
    var msgTxt = '', cls = '';
    if (n > 0) {
      j.pts += n; j.letras += n;
      msgTxt = '¡Sí hay ' + L + '! ' + (n > 1 ? n + ' veces' : '1 vez') + ' (+' + n + ')';
      cls = 'ok';
      if (completa()) {
        j.pts += 3; j.palabras++;
        fin = true;
        msgTxt = j.nombre + ' completó la palabra (+3 de bono)';
      }
    } else {
      errores++;
      msgTxt = 'No hay ' + L;
      cls = 'mal';
      if (errores >= MAXERR) { fin = true; msgTxt = 'Era «' + actual.r + '»'; }
      else turno = (turno + 1) % jug.length;
    }
    pintar();
    var m = $('msg'); m.textContent = msgTxt; m.className = 'msg ' + cls;
    if (fin) { var b = $('btnSig'); if (b) b.focus(); }
  }

  function terminar() {
    jug.forEach(function (j) { j.det = j.letras + ' letras · ' + j.palabras + ' palabras completas'; });
    var g = JW.esEmpate(jug);
    JW.final({
      titulo: jug.length === 1 ? 'Sumaste ' + jug[0].pts + ' puntos' : (g.length > 1 ? 'Empate' : '¡Ganó ' + g[0].nombre + '!'),
      sub: 'Ahorcado · ' + JW.fuente(cfg.fuente).titulo,
      jug: jug,
      onRevancha: function () { var c = cfg; jug.forEach(function (j) { j.pts = 0; }); arrancar(c); }
    });
  }

  document.addEventListener('keydown', function (e) {
    if ($('juego') && !$('juego').hidden && !fin && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var k = e.key.length === 1 ? JW.limpia(e.key) : '';
      if (k && LETRAS.indexOf(k) >= 0) elegir(k);
    }
  });

  JW.iniciar({
    id: 'ahorcado', titulo: 'Ahorcado bíblico', sub: 'Adiviná la palabra antes de que se complete el dibujo', letra: 'H',
    campos: [
      { tipo: 'fuente', key: 'fuente', label: 'Tema' },
      { tipo: 'seg', key: 'rondas', label: 'Palabras por partida', def: 6, num: true, opciones: [[4, '4'], [6, '6'], [8, '8'], [12, '12']] },
      { tipo: 'jugadores', key: 'jug', label: 'Jugadores', nombre: 'Jugador', min: 1, max: 8, def: 2 }
    ],
    alIniciar: arrancar
  });
})();
