/* Crucigrama cooperativo generado al vuelo con las respuestas de una sola palabra. */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var cfg, W, H, cel, pal, sel, dirSel, inicio;

  JW.usarFuentes(window.CONTENIDO.cruci.map(function (t) {
    return { id: t.id, grupo: 'Temas', titulo: t.t, items: t.w.map(function (x) { return { cat: 'x', dif: 1, r: x[0], p: x[1], alt: '' }; }) };
  }));

  function intentar(items, cant) {
    var lista = JW.shuffle(items).slice(0, cant * 3).sort(function (a, b) { return b.w.length - a.w.length; });
    var G = {}, puestas = [];
    function get(f, c) { return G[f + ',' + c]; }
    function cabe(w, f, c, d) {
      var df = d === 'h' ? 0 : 1, dc = d === 'h' ? 1 : 0, cruces = 0;
      if (get(f - df, c - dc) || get(f + df * w.length, c + dc * w.length)) return -1;
      for (var i = 0; i < w.length; i++) {
        var ff = f + df * i, cc = c + dc * i, x = get(ff, cc);
        if (x) { if (x !== w.charAt(i)) return -1; cruces++; }
        else if (get(ff + dc, cc + df) || get(ff - dc, cc - df)) return -1;
      }
      return cruces;
    }
    function poner(p, f, c, d) {
      var df = d === 'h' ? 0 : 1, dc = d === 'h' ? 1 : 0;
      for (var i = 0; i < p.w.length; i++) G[(f + df * i) + ',' + (c + dc * i)] = p.w.charAt(i);
      puestas.push({ w: p.w, r: p.r, p: p.p, f: f, c: c, d: d });
    }
    poner(lista[0], 0, 0, 'h');
    for (var k = 1; k < lista.length && puestas.length < cant; k++) {
      var p = lista[k], mejor = null;
      puestas.forEach(function (q) {
        for (var i = 0; i < q.w.length; i++) for (var j = 0; j < p.w.length; j++) {
          if (q.w.charAt(i) !== p.w.charAt(j)) continue;
          var d = q.d === 'h' ? 'v' : 'h';
          var f = d === 'v' ? q.f - j : q.f + i, c = d === 'v' ? q.c + i : q.c - j;
          var s = cabe(p.w, f, c, d);
          if (s >= 1 && (!mejor || s > mejor.s || (s === mejor.s && Math.random() < .3))) mejor = { f: f, c: c, d: d, s: s };
        }
      });
      if (mejor) poner(p, mejor.f, mejor.c, mejor.d);
    }
    return puestas;
  }

  function generar(items, cant) {
    var mejor = null;
    for (var i = 0; i < 25; i++) {
      var r = intentar(items, cant);
      var mf = Math.min.apply(null, r.map(function (p) { return p.f; })), mc = Math.min.apply(null, r.map(function (p) { return p.c; }));
      var hh = Math.max.apply(null, r.map(function (p) { return p.f + (p.d === 'v' ? p.w.length : 1); })) - mf;
      var ww = Math.max.apply(null, r.map(function (p) { return p.c + (p.d === 'h' ? p.w.length : 1); })) - mc;
      var punt = r.length * 10 - Math.max(hh, ww);
      if (!mejor || punt > mejor.punt) mejor = { r: r, punt: punt, mf: mf, mc: mc, hh: hh, ww: ww };
    }
    return mejor;
  }

  function arrancar(c) {
    cfg = c;
    var items = JW.palabras(JW.fuente(c.fuente).items, 3, 12);
    var cant = Math.min(parseInt(c.cant, 10), items.length);
    if (items.length < 6) return 'Este tema tiene pocas palabras para armar un crucigrama.';
    var g = generar(items, cant);
    if (g.r.length < Math.min(cant, 6)) return 'No se pudo armar bien. Probá de nuevo.';
    W = g.ww; H = g.hh; cel = {}; pal = g.r; inicio = Date.now();
    pal.forEach(function (p) { p.f -= g.mf; p.c -= g.mc; });
    var orden = pal.slice().sort(function (a, b) { return a.f - b.f || a.c - b.c; });
    var n = 0, num = {};
    orden.forEach(function (p) { var k = p.f + ',' + p.c; if (!num[k]) num[k] = ++n; p.n = num[k]; });
    pal.forEach(function (p) {
      for (var i = 0; i < p.w.length; i++) {
        var f = p.f + (p.d === 'v' ? i : 0), cc = p.c + (p.d === 'h' ? i : 0), k = f + ',' + cc;
        if (!cel[k]) cel[k] = { f: f, c: cc, sol: p.w.charAt(i), v: '', mal: false, rev: false, n: 0 };
        if (i === 0) cel[k].n = p.n;
      }
    });
    sel = null; dirSel = 'h';
    var primero = orden[0]; seleccionar(primero.f, primero.c, primero.d, true);
    mostrar();
    return true;
  }

  function palabraEn(f, c, d) {
    return pal.filter(function (p) {
      if (p.d !== d) return false;
      return d === 'h' ? (p.f === f && c >= p.c && c < p.c + p.w.length) : (p.c === c && f >= p.f && f < p.f + p.w.length);
    })[0];
  }
  function seleccionar(f, c, d, silencioso) {
    if (sel && sel.f === f && sel.c === c && !silencioso) d = d === 'h' ? 'v' : 'h';
    if (!palabraEn(f, c, d)) d = d === 'h' ? 'v' : 'h';
    if (!palabraEn(f, c, d)) return;
    sel = { f: f, c: c }; dirSel = d;
    if (!silencioso) pintar();
  }

  function mostrar() {
    var sec = JW.seccion('juego'); sec.textContent = '';
    var cuadro = h('div', 'cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', 'Crucigrama · ' + JW.fuente(cfg.fuente).titulo));
    barra.appendChild(h('div', 'ronda', pal.length + ' palabras'));
    cuadro.appendChild(barra);
    var fila = h('div', 'cruci-fila');
    var gr = h('div', 'cruci-grid'); gr.id = 'cruci';
    gr.style.gridTemplateColumns = 'repeat(' + W + ', minmax(0, 2.6rem))';
    for (var f = 0; f < H; f++) for (var c = 0; c < W; c++) {
      var d = cel[f + ',' + c];
      var b = h('div', d ? 'cc' : 'cc vacia');
      if (d) {
        b.dataset.k = f + ',' + c;
        if (d.n) b.appendChild(h('span', 'cn', String(d.n)));
        b.appendChild(h('span', 'cl', ''));
        b.addEventListener('click', (function (f, c) { return function () { seleccionar(f, c, dirSel); $('cruciIn').focus(); }; })(f, c));
      }
      gr.appendChild(b);
    }
    fila.appendChild(gr);
    var lado = h('div', 'cruci-pistas');
    ['h', 'v'].forEach(function (d) {
      lado.appendChild(h('h3', null, d === 'h' ? 'Horizontales' : 'Verticales'));
      var ul = h('ul');
      pal.filter(function (p) { return p.d === d; }).sort(function (a, b) { return a.n - b.n; }).forEach(function (p) {
        var li = h('li'); li.dataset.n = p.n; li.dataset.d = d;
        li.textContent = p.n + '. ' + p.p + ' (' + p.w.length + ')';
        li.addEventListener('click', function () { seleccionar(p.f, p.c, d, true); pintar(); $('cruciIn').focus(); });
        ul.appendChild(li);
      });
      lado.appendChild(ul);
    });
    fila.appendChild(lado); cuadro.appendChild(fila);
    var inp = h('input', 'cruci-in'); inp.id = 'cruciIn'; inp.type = 'text'; inp.autocomplete = 'off'; inp.setAttribute('aria-label', 'Escribir letras');
    inp.setAttribute('autocapitalize', 'characters');
    inp.addEventListener('input', function () {
      var t = JW.limpia(inp.value); inp.value = '';
      for (var i = 0; i < t.length; i++) if (/[A-ZÑ]/.test(t.charAt(i))) escribir(t.charAt(i));
    });
    inp.addEventListener('keydown', teclas);
    cuadro.appendChild(inp);
    var m = h('div', 'msg'); m.id = 'msg'; m.textContent = 'Tocá una casilla y escribí. Tocá otra vez la misma para cambiar de dirección.'; cuadro.appendChild(m);
    var bs = h('div', 'lineas-btn');
    [['Revisar', revisar], ['Revelar letra', revelarLetra], ['Revelar palabra', revelarPalabra], ['Terminar', terminar]].forEach(function (x) {
      var b = h('button', 'btn', x[0]); b.type = 'button'; b.addEventListener('click', x[1]); bs.appendChild(b);
    });
    cuadro.appendChild(bs);
    sec.appendChild(cuadro);
    JW.ver('juego');
    pintar(); inp.focus();
  }

  function pintar() {
    var act = sel ? palabraEn(sel.f, sel.c, dirSel) : null;
    Array.prototype.forEach.call(document.querySelectorAll('.cc:not(.vacia)'), function (b) {
      var d = cel[b.dataset.k];
      b.querySelector('.cl').textContent = d.v;
      b.classList.toggle('mal', !!d.mal);
      b.classList.toggle('rev', !!d.rev);
      var en = false;
      if (act) for (var i = 0; i < act.w.length; i++) {
        var f = act.f + (act.d === 'v' ? i : 0), c = act.c + (act.d === 'h' ? i : 0);
        if (f === d.f && c === d.c) en = true;
      }
      b.classList.toggle('pal', en);
      b.classList.toggle('sel', !!sel && sel.f === d.f && sel.c === d.c);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.cruci-pistas li'), function (li) {
      li.classList.toggle('act', !!act && +li.dataset.n === act.n && li.dataset.d === act.d);
    });
  }
  function mover(paso) {
    if (!sel) return;
    var f = sel.f + (dirSel === 'v' ? paso : 0), c = sel.c + (dirSel === 'h' ? paso : 0);
    if (cel[f + ',' + c]) { sel = { f: f, c: c }; }
  }
  function escribir(l) {
    if (!sel) return;
    var d = cel[sel.f + ',' + sel.c];
    if (!d.rev) { d.v = l; d.mal = false; }
    mover(1); pintar(); comprobar();
  }
  function teclas(e) {
    if (e.key === 'Backspace') { e.preventDefault(); var d = cel[sel.f + ',' + sel.c]; if (d.v && !d.rev) { d.v = ''; } else { mover(-1); var d2 = cel[sel.f + ',' + sel.c]; if (!d2.rev) d2.v = ''; } pintar(); }
    else if (e.key === 'ArrowRight') { dirSel = 'h'; mover(1); pintar(); }
    else if (e.key === 'ArrowLeft') { dirSel = 'h'; mover(-1); pintar(); }
    else if (e.key === 'ArrowDown') { dirSel = 'v'; mover(1); pintar(); }
    else if (e.key === 'ArrowUp') { dirSel = 'v'; mover(-1); pintar(); }
    else return;
    e.preventDefault();
  }
  function comprobar() {
    var todo = Object.keys(cel).every(function (k) { return cel[k].v === cel[k].sol; });
    if (todo) setTimeout(terminar, 700);
  }
  function revisar() {
    var mal = 0;
    Object.keys(cel).forEach(function (k) { var d = cel[k]; d.mal = !!d.v && d.v !== d.sol; if (d.mal) mal++; });
    var m = $('msg'); m.textContent = mal ? mal + ' letras no son correctas (en rojo).' : 'Todo lo escrito hasta ahora está bien.'; m.className = 'msg ' + (mal ? 'mal' : 'ok');
    pintar();
  }
  function revelarLetra() {
    if (!sel) return; var d = cel[sel.f + ',' + sel.c]; d.v = d.sol; d.rev = true; d.mal = false; d.usoAyuda = 1; pintar(); comprobar();
  }
  function revelarPalabra() {
    if (!sel) return; var a = palabraEn(sel.f, sel.c, dirSel); if (!a) return;
    for (var i = 0; i < a.w.length; i++) { var d = cel[(a.f + (a.d === 'v' ? i : 0)) + ',' + (a.c + (a.d === 'h' ? i : 0))]; d.v = d.sol; d.rev = true; d.mal = false; }
    pintar(); comprobar();
  }
  function terminar() {
    var tot = Object.keys(cel).length, ok = 0, ay = 0;
    Object.keys(cel).forEach(function (k) { if (cel[k].v === cel[k].sol) ok++; if (cel[k].rev) ay++; });
    var seg = Math.round((Date.now() - inicio) / 1000);
    var sec = JW.seccion('final'); sec.textContent = '';
    var c = h('div', 'cuadro final-cruci');
    c.appendChild(h('h2', 'titulo-final', ok === tot ? '¡Crucigrama completo!' : 'Partida terminada'));
    c.appendChild(h('p', 'sub', ok + ' de ' + tot + ' letras correctas · ' + ay + ' reveladas · ' + Math.floor(seg / 60) + ' min ' + (seg % 60) + ' s'));
    var ul = h('ul', 'cruci-resp');
    pal.forEach(function (p) { ul.appendChild(h('li', null, p.n + (p.d === 'h' ? ' →' : ' ↓') + ' ' + p.r.toUpperCase())); });
    c.appendChild(ul);
    var b1 = h('button', 'btn grande principal', 'Jugar otra vez'); b1.type = 'button';
    b1.addEventListener('click', function () { var r = arrancar(cfg); });
    var b2 = h('button', 'btn', 'Cambiar ajustes'); b2.type = 'button';
    b2.addEventListener('click', function () { JW.ver('inicio'); });
    var bs = h('div', 'lineas-btn'); bs.appendChild(b1); bs.appendChild(b2); c.appendChild(bs);
    sec.appendChild(c); JW.ver('final');
  }

  JW.iniciar({
    id: 'crucigrama', titulo: 'Crucigrama', sub: 'Todos juntos en la misma pantalla: se arma distinto cada vez',
    campos: [
      { tipo: 'fuente', key: 'fuente', label: 'Tema' },
      { tipo: 'seg', key: 'cant', label: 'Palabras', def: 10, opciones: [[6, '6'], [8, '8'], [10, '10'], [12, '12']] }
    ],
    alIniciar: arrancar
  });
})();
