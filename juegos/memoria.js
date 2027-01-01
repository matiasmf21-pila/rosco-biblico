/* Memoria: une cada personaje/lugar con su pareja. Por turnos. */
(function () {
  'use strict';
  var $ = JW.$, h = JW.h;
  var cfg, jug, turno, cartas, abiertas, bloq, quedan;
  function fuentes() { return window.DATOS.memoria; }
  function arrancar(c) {
    cfg = c; jug = c.jug; jug.forEach(function (j) { j.pts = 0; });
    var set = fuentes().filter(function (s) { return s.id === c.set; })[0];
    var pares = JW.shuffle(set.pares).slice(0, parseInt(c.pares, 10));
    cartas = []; pares.forEach(function (p, i) { cartas.push({ p: i, t: p[0], lado: 'a' }); cartas.push({ p: i, t: p[1], lado: 'b' }); });
    cartas = JW.shuffle(cartas); abiertas = []; bloq = false; turno = 0; quedan = pares.length;
    mostrar(); return true;
  }
  function mostrar() {
    var sec = JW.seccion('juego'); sec.textContent = '';
    var mc = h('div'); sec.appendChild(mc); JW.marcador(mc, jug, turno);
    var cuadro = h('div', 'cuadro');
    var barra = h('div', 'barra');
    barra.appendChild(h('div', 'turno', 'Turno de ' + jug[turno].nombre));
    barra.appendChild(h('div', 'ronda', 'Quedan ' + quedan + ' parejas'));
    cuadro.appendChild(barra);
    var gr = h('div', 'mem-grid'); gr.id = 'memGrid';
    var cols = cartas.length <= 12 ? 4 : 4; gr.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
    cartas.forEach(function (c, i) {
      var b = h('button', 'mem-c' + (c.hecha ? ' hecha' : '')); b.type = 'button'; b.dataset.i = i;
      b.appendChild(h('span', 'mem-dorso', '✦'));
      b.appendChild(h('span', 'mem-frente', c.t));
      if (c.hecha) { b.style.setProperty('--c', c.color); b.disabled = true; }
      b.addEventListener('click', function () { voltear(i); });
      gr.appendChild(b);
    });
    cuadro.appendChild(gr);
    var m = h('div', 'msg'); m.id = 'msg'; m.textContent = 'Da vuelta dos cartas: un personaje y su pareja.'; cuadro.appendChild(m);
    var fin = h('button', 'btn link', 'Terminar partida'); fin.type = 'button'; fin.addEventListener('click', terminar);
    cuadro.appendChild(fin);
    sec.appendChild(cuadro); JW.ver('juego');
    abiertas.forEach(function (i) { btn(i).classList.add('abierta'); });
  }
  function btn(i) { return document.querySelector('.mem-c[data-i="' + i + '"]'); }
  function voltear(i) {
    if (bloq || cartas[i].hecha || abiertas.indexOf(i) >= 0) return;
    abiertas.push(i); btn(i).classList.add('abierta');
    if (abiertas.length < 2) return;
    bloq = true;
    var a = cartas[abiertas[0]], b = cartas[abiertas[1]], ok = a.p === b.p && a.lado !== b.lado;
    setTimeout(function () {
      if (ok) {
        a.hecha = b.hecha = true; a.color = b.color = jug[turno].color; jug[turno].pts++; quedan--;
        abiertas = []; bloq = false;
        if (!quedan) { mostrar(); return setTimeout(terminar, 1200); }
        mostrar(); $('msg').textContent = '¡Pareja para ' + jug[turno].nombre + '! Sigue jugando.'; $('msg').className = 'msg ok';
      } else {
        abiertas = []; bloq = false; turno = (turno + 1) % jug.length; mostrar();
        $('msg').textContent = 'No coinciden.'; $('msg').className = 'msg mal';
      }
    }, 1400);
  }
  function terminar() {
    var g = JW.esEmpate(jug);
    JW.final({ titulo: g.length > 1 ? 'Empate' : '¡Ganó ' + g[0].nombre + '!', sub: 'Memoria', jug: jug, onRevancha: function () { arrancar(cfg); } });
  }
  JW.iniciar({
    id: 'memoria', titulo: 'Memoria', sub: 'Encuentra las parejas: cada acierto es un punto y repites turno',
    campos: [
      { tipo: 'seg', key: 'set', label: 'Tema', def: fuentes()[0].id, opciones: fuentes().map(function (s) { return [s.id, s.t]; }) },
      { tipo: 'seg', key: 'pares', label: 'Parejas', def: 6, opciones: [[4, '4'], [6, '6'], [8, '8']] },
      { tipo: 'jugadores', key: 'jug', label: 'Jugadores', nombre: 'Jugador', min: 1, max: 6, def: 2 }
    ],
    alIniciar: arrancar
  });
})();
