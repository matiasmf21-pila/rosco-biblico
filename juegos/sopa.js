/* Sopa de letras por turnos: cada jugador marca una palabra (toca la primera y la última letra). */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var cfg, jug, turno, grid, N, pals, ini, hechas, celdas;
  var DIRS = {
    1: [[0, 1], [1, 0]],
    2: [[0, 1], [1, 0], [1, 1]],
    3: [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1], [-1, 1]]
  };
  var ABC = 'ABCDEFGHIJLMNOPRSTUV';

  function generar(items, n, dif, cant) {
    for (var intento = 0; intento < 40; intento++) {
      var g = []; for (var i = 0; i < n; i++) { g.push([]); for (var j = 0; j < n; j++) g[i].push(''); }
      var elegidas = JW.shuffle(items).slice(0, cant + 6).sort(function (a, b) { return b.w.length - a.w.length; });
      var puestas = [];
      for (var k = 0; k < elegidas.length && puestas.length < cant; k++) {
        var p = elegidas[k], ok = false;
        for (var t = 0; t < 120 && !ok; t++) {
          var d = DIRS[dif][Math.floor(Math.random() * DIRS[dif].length)];
          var f = Math.floor(Math.random() * n), c = Math.floor(Math.random() * n);
          var f2 = f + d[0] * (p.w.length - 1), c2 = c + d[1] * (p.w.length - 1);
          if (f2 < 0 || f2 >= n || c2 < 0 || c2 >= n) continue;
          var bien = true;
          for (var q = 0; q < p.w.length; q++) {
            var x = g[f + d[0] * q][c + d[1] * q];
            if (x && x !== p.w.charAt(q)) { bien = false; break; }
          }
          if (!bien) continue;
          for (q = 0; q < p.w.length; q++) g[f + d[0] * q][c + d[1] * q] = p.w.charAt(q);
          puestas.push({ w: p.w, r: p.r, p: p.p, f: f, c: c, f2: f2, c2: c2 });
          ok = true;
        }
      }
      if (puestas.length >= Math.min(cant, 5)) {
        for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (!g[i][j]) g[i][j] = ABC.charAt(Math.floor(Math.random() * ABC.length));
        return { g: g, pals: puestas };
      }
    }
    return null;
  }

  function arrancar(c) {
    cfg = c; jug = c.jug;
    jug.forEach(function (j) { j.pts = 0; j.det = ''; });
    var dif = parseInt(c.dif, 10), n = [0, 10, 12, 14][dif];
    var cant = parseInt(c.cant, 10);
    var items = JW.palabras(JW.fuente(c.fuente).items, 4, n - 1);
    if (items.length < 8) return 'Este tema tiene pocas palabras sueltas. Elegí otro.';
    var r = generar(items, n, dif, cant);
    if (!r) return 'No se pudo armar la sopa. Probá de nuevo.';
    grid = r.g; N = n; pals = r.pals; hechas = {}; ini = null; turno = 0;
    mostrar();
    return true;
  }

  function mostrar() {
    var sec = JW.seccion('juego'); sec.textContent = '';
    var mc = h('div'); sec.appendChild(mc); JW.marcador(mc, jug, turno);
    var cuadro = h('div', 'cuadro sopa-cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', 'Turno de ' + jug[turno].nombre));
    var rest = pals.filter(function (p) { return !hechas[p.w]; }).length;
    barra.appendChild(h('div', 'ronda', 'Quedan ' + rest + ' palabras'));
    cuadro.appendChild(barra);
    var fila = h('div', 'sopa-fila');
    var gr = h('div', 'sopa-grid'); gr.id = 'sopaGrid';
    gr.style.gridTemplateColumns = 'repeat(' + N + ', 1fr)';
    celdas = [];
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
      var b = h('button', 'sopa-c', grid[i][j]); b.type = 'button';
      b.dataset.f = i; b.dataset.c = j;
      b.addEventListener('click', function () { tocar(+this.dataset.f, +this.dataset.c); });
      celdas.push(b); gr.appendChild(b);
    }
    fila.appendChild(gr);
    var lado = h('div', 'sopa-lista');
    lado.appendChild(h('h3', null, cfg.pistas === 'pistas' ? 'Pistas' : 'Palabras'));
    var ul = h('ul');
    pals.forEach(function (p) {
      var li = h('li', hechas[p.w] ? 'hecha' : '');
      li.textContent = cfg.pistas === 'pistas' && !hechas[p.w] ? p.p + ' (' + p.w.length + ')' : p.r.toUpperCase();
      ul.appendChild(li);
    });
    lado.appendChild(ul); fila.appendChild(lado);
    cuadro.appendChild(fila);
    var m = h('div', 'msg'); m.id = 'msg'; m.textContent = 'Toca la primera y la última letra de una palabra.'; cuadro.appendChild(m);
    var pas = h('button', 'btn', 'Pasar turno'); pas.type = 'button';
    pas.addEventListener('click', function () { ini = null; turno = (turno + 1) % jug.length; mostrar(); });
    var fin = h('button', 'btn link', 'Terminar partida'); fin.type = 'button';
    fin.addEventListener('click', terminar);
    var bs = h('div', 'lineas-btn'); bs.appendChild(pas); bs.appendChild(fin); cuadro.appendChild(bs);
    sec.appendChild(cuadro);
    JW.ver('juego');
    pals.forEach(function (p) { if (hechas[p.w]) pintar(p, hechas[p.w]); });
  }

  function linea(f, c, f2, c2) {
    var df = Math.sign(f2 - f), dc = Math.sign(c2 - c), L = Math.max(Math.abs(f2 - f), Math.abs(c2 - c));
    if (f2 - f !== 0 && c2 - c !== 0 && Math.abs(f2 - f) !== Math.abs(c2 - c)) return null;
    var out = []; for (var k = 0; k <= L; k++) out.push([f + df * k, c + dc * k]); return out;
  }
  function pintar(p, color) {
    var l = linea(p.f, p.c, p.f2, p.c2);
    l.forEach(function (x) { var b = celdas[x[0] * N + x[1]]; b.classList.add('enc'); b.style.setProperty('--c', color); });
  }

  function tocar(f, c) {
    if (!ini) { ini = [f, c]; celdas[f * N + c].classList.add('sel'); return; }
    var i0 = ini; ini = null;
    var l = linea(i0[0], i0[1], f, c);
    celdas.forEach(function (b) { b.classList.remove('sel'); });
    var m = $('msg'), j = jug[turno];
    if (!l || l.length < 2) { m.textContent = 'Esa selección no es una línea recta. Se pasa el turno.'; m.className = 'msg mal'; return siguiente(); }
    var txt = l.map(function (x) { return grid[x[0]][x[1]]; }).join('');
    var rev = txt.split('').reverse().join('');
    var hit = pals.filter(function (p) { return !hechas[p.w] && (p.w === txt || p.w === rev); })[0];
    if (hit) {
      hechas[hit.w] = j.color; j.pts += hit.w.length;
      pintar(hit, j.color);
      m.textContent = '¡' + hit.r.toUpperCase() + '! +' + hit.w.length + ' para ' + j.nombre; m.className = 'msg ok';
      if (pals.every(function (p) { return hechas[p.w]; })) return setTimeout(terminar, 1200);
    } else { m.textContent = 'Ahí no hay una palabra de la lista.'; m.className = 'msg mal'; }
    siguiente();
  }
  function siguiente() {
    var msg = $('msg').textContent, cls = $('msg').className;
    turno = (turno + 1) % jug.length;
    setTimeout(function () { mostrar(); $('msg').textContent = msg; $('msg').className = cls; }, 900);
  }
  function terminar() {
    var g = JW.esEmpate(jug);
    JW.final({ titulo: g.length > 1 ? 'Empate' : '¡Ganó ' + g[0].nombre + '!', sub: 'Sopa de letras · ' + JW.fuente(cfg.fuente).titulo, jug: jug, onRevancha: function () { arrancar(cfg); } });
  }

  JW.iniciar({
    id: 'sopa', titulo: 'Sopa de letras', sub: 'Por turnos: cada acierto suma tantos puntos como letras tenga la palabra',
    campos: [
      { tipo: 'fuente', key: 'fuente', label: 'Tema' },
      { tipo: 'seg', key: 'dif', label: 'Dificultad', def: 2, opciones: [[1, 'Fácil (10×10)'], [2, 'Media (12×12)'], [3, 'Difícil (14×14, al revés)']] },
      { tipo: 'seg', key: 'cant', label: 'Palabras', def: 8, opciones: [[6, '6'], [8, '8'], [10, '10'], [12, '12']] },
      { tipo: 'seg', key: 'pistas', label: 'La lista muestra', def: 'palabras', opciones: [['palabras', 'Las palabras'], ['pistas', 'Pistas (más difícil)']] },
      { tipo: 'jugadores', key: 'jug', label: 'Jugadores', nombre: 'Jugador', min: 1, max: 6, def: 2 }
    ],
    alIniciar: arrancar
  });
})();
