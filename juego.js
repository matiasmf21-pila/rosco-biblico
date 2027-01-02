/* Rosco Bíblico, modo presencial.
   Cada jugador tiene su propio rosco y su propio reloj, que solo corre en su turno.
   Se responde en voz alta: alguien toca "Ver respuesta" y el grupo marca "Acertó" o "Falló".
   Cada jugador juega su rosco completo; el turno pasa al siguiente cuando termina o se le acaba el tiempo.
   Extras: deshacer la última marca, sonidos opcionales, color por jugador y confeti al final. */
(function () {
  'use strict';

  var BANCO_BIBLICO = window.BANCO || {};
  var ATALAYA = window.ATALAYA || [];
  var PERSONAJES = window.PERSONAJES || [];
  var LETRAS = 'ABCDEFGHIJLMNOPQRSTUVXZ'.split('');
  var BANCO = BANCO_BIBLICO;
  var ORDEN = [];
  var N = 0;
  var articulo = null; // null = rosco bíblico; si no, el artículo de La Atalaya elegido
  /* min: cantidad mínima de preguntas por letra. En los artículos de La Atalaya se pide una por jugador
     para que nadie repita pregunta; si así quedan muy pocas letras, se baja el mínimo. */
  function usarBanco(banco, min) {
    BANCO = banco;
    var m = min || 1;
    do {
      ORDEN = LETRAS.filter(function (l) { return BANCO[l] && BANCO[l].length >= m; });
      m--;
    } while (min && ORDEN.length < 10 && m >= 1);
    N = ORDEN.length;
  }
  usarBanco(BANCO_BIBLICO);
  var K_CFG = 'rosco-config';
  var K_VISTAS = 'rosco-vistas';
  var PALETA = ['#7C8CFF', '#FF7A90', '#3DDC97', '#FFC857', '#4CC9F0', '#C084FC', '#FF9F5A', '#A3E635'];
  var NOMBRES_BASE = ['Jugador 1', 'Jugador 2', 'Jugador 3', 'Jugador 4', 'Jugador 5', 'Jugador 6', 'Jugador 7', 'Jugador 8'];
  var NOTA_MODO = {
    anfitrion: 'Quien sostiene la pantalla lee la pista en voz alta, ve la respuesta correcta y marca si el jugador acertó. Los jugadores no miran la pantalla.',
    compartida: 'Todos ven la pista en la pantalla. La respuesta se muestra solo después de que el jugador responda en voz alta, y el grupo marca si acertó.'
  };

  function $(id) { return document.getElementById(id); }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function leer(k, def) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function fmt(s) { s = Math.max(0, Math.ceil(s)); var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function mezclar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }

  /* ---------- Sonidos (WebAudio, sin archivos) ---------- */
  var audio = null;
  var NOTAS = {
    ok: [[660, 0], [880, 0.09]],
    bad: [[233, 0], [175, 0.13]],
    pasa: [[494, 0]],
    turno: [[523, 0], [784, 0.1]],
    tic: [[988, 0]],
    tiempo: [[330, 0], [247, 0.16], [196, 0.32]],
    fin: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.38]]
  };
  function sonido(tipo) {
    if (!cfg.sonido) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audio = audio || new AC();
      if (audio.state === 'suspended') audio.resume();
      (NOTAS[tipo] || []).forEach(function (n) {
        var o = audio.createOscillator(), gn = audio.createGain(), t = audio.currentTime + n[1];
        o.type = (tipo === 'bad' || tipo === 'tiempo') ? 'triangle' : 'sine';
        o.frequency.value = n[0];
        gn.gain.setValueAtTime(0.0001, t);
        gn.gain.exponentialRampToValueAtTime(tipo === 'tic' ? 0.08 : 0.16, t + 0.02);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
        o.connect(gn); gn.connect(audio.destination);
        o.start(t); o.stop(t + 0.27);
      });
    } catch (e) {}
  }

  /* ---------- Ajustes ---------- */
  var cfg = leer(K_CFG, {});
  cfg.n = cfg.n || 2;
  cfg.time = (cfg.time === 0 || cfg.time) ? cfg.time : 150;
  cfg.dif = cfg.dif || 'mezcla';
  cfg.cat = cfg.cat || { p: true, l: true, o: true };
  cfg.names = cfg.names || [];
  cfg.modo = cfg.modo || 'anfitrion';
  cfg.fuente = cfg.fuente || 'biblico';
  cfg.sonido = (cfg.sonido === 0 || cfg.sonido === 1) ? cfg.sonido : 1;
  function esAnfitrion() { return cfg.modo === 'anfitrion'; }

  function mostrar(id) {
    ['inicio', 'juego', 'final'].forEach(function (p) { $(p).hidden = (p !== id); });
    window.scrollTo(0, 0);
  }

  function pintarAjustes() {
    Array.prototype.forEach.call(document.querySelectorAll('.seg[data-key]'), function (seg) {
      var k = seg.dataset.key;
      Array.prototype.forEach.call(seg.querySelectorAll('button'), function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.v) === String(cfg[k]) ? 'true' : 'false');
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#cats button'), function (b) {
      b.setAttribute('aria-pressed', cfg.cat[b.dataset.cat] ? 'true' : 'false');
    });
    $('notaModo').textContent = NOTA_MODO[cfg.modo] + (cfg.n === 1 ? ' Jugando solo conviene la pantalla compartida.' : '');
    var box = $('nombres');
    box.textContent = '';
    for (var i = 0; i < cfg.n; i++) {
      var inp = el('input');
      inp.type = 'text';
      inp.maxLength = 14;
      inp.placeholder = NOMBRES_BASE[i];
      inp.value = cfg.names[i] || '';
      inp.dataset.i = i;
      inp.style.setProperty('--c', PALETA[i % PALETA.length]);
      inp.setAttribute('aria-label', 'Nombre del jugador ' + (i + 1));
      box.appendChild(inp);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.seg[data-key]'), function (seg) {
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var k = seg.dataset.key;
      cfg[k] = (k === 'dif' || k === 'modo') ? b.dataset.v : parseInt(b.dataset.v, 10);
      guardar(K_CFG, cfg);
      pintarAjustes();
    });
  });
  $('cats').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var c = b.dataset.cat;
    var activos = Object.keys(cfg.cat).filter(function (x) { return cfg.cat[x]; });
    if (cfg.cat[c] && activos.length === 1) return;
    cfg.cat[c] = !cfg.cat[c];
    guardar(K_CFG, cfg);
    pintarAjustes();
  });
  $('nombres').addEventListener('input', function (e) {
    var i = e.target.dataset.i;
    if (i === undefined) return;
    cfg.names[i] = e.target.value;
    guardar(K_CFG, cfg);
  });
  $('btnOlvidar').addEventListener('click', function () {
    guardar(K_VISTAS, []);
    $('avisoOlvidar').textContent = 'Listo: todas las preguntas vuelven a estar disponibles.';
    setTimeout(function () { $('avisoOlvidar').textContent = ''; }, 3500);
  });

  /* ---------- Preguntas ---------- */
  function permitida(e) {
    if (articulo) return true;
    if (!cfg.cat[e[0]]) return false;
    if (cfg.dif === 'facil') return e[1] <= 2;
    if (cfg.dif === 'dificil') return e[1] >= 2;
    return true;
  }
  function idDe(L, e) { return L + ':' + norm(e[2]); }
  function crearPregunta(L, e) {
    return { L: L, modo: norm(e[2]).indexOf(L.toLowerCase()) === 0 ? 's' : 'c', ans: e[2], alt: e[4] || '', clue: e[3] };
  }

  /* Reparte una pregunta distinta por letra a cada jugador.
     Prefiere las que todavía no salieron en partidas anteriores; si se agotan, repite. */
  function repartir(nombres) {
    var vistas = leer(K_VISTAS, []);
    var set = {};
    vistas.forEach(function (v) { set[v] = 1; });
    var jugadores = nombres.map(function (n) {
      return { name: n, qs: [], st: [], cur: 0, time: cfg.time, used: 0, ok: 0, bad: 0, done: false };
    });
    var nuevas = [];
    ORDEN.forEach(function (L) {
      var banco = BANCO[L];
      var tandas = [
        banco.filter(function (e) { return permitida(e) && !set[idDe(L, e)]; }),
        banco.filter(permitida),
        banco
      ];
      var elegidas = [];
      tandas.forEach(function (t) {
        mezclar(t).forEach(function (e) {
          if (elegidas.length < jugadores.length && elegidas.indexOf(e) === -1) elegidas.push(e);
        });
      });
      jugadores.forEach(function (j, i) {
        var e = elegidas[i % elegidas.length];
        j.qs.push(crearPregunta(L, e));
        j.st.push('idle');
        nuevas.push(idDe(L, e));
      });
    });
    guardar(K_VISTAS, vistas.concat(nuevas).slice(-3000));
    return jugadores;
  }

  /* ---------- Rosco ---------- */
  var bubbles = [];
  function construirRing() {
    var ring = $('ring');
    Array.prototype.slice.call(ring.querySelectorAll('.bubble')).forEach(function (b) { ring.removeChild(b); });
    bubbles = [];
    ORDEN.forEach(function (L, i) {
      var ang = (-90 + i * 360 / N) * Math.PI / 180;
      var d = el('div', 'bubble', L);
      d.setAttribute('aria-hidden', 'true');
      d.style.left = (50 + 45 * Math.cos(ang)).toFixed(3) + '%';
      d.style.top = (50 + 45 * Math.sin(ang)).toFixed(3) + '%';
      ring.appendChild(d);
      bubbles.push(d);
    });
  }

  /* ---------- Partida ---------- */
  var g = null;
  var avisoTimer = null, avisoCb = null, lock = null;

  function activo() { return g.jugadores[g.turno]; }

  function siguienteLetra(j, desde) {
    for (var s = 1; s <= N; s++) {
      var k = (desde + s) % N;
      if (j.st[k] === 'idle' || j.st[k] === 'pass') return k;
    }
    return -1;
  }

  /* opts: { boton2: 'texto' (botón para cancelar), jug: índice de jugador (muestra su avatar) } */
  function anunciar(titulo, sub, cb, boton, opts) {
    opts = opts || {};
    clearTimeout(avisoTimer);
    g.aviso = true;
    $('ovTitulo').textContent = titulo;
    $('ovSub').textContent = sub || '';
    var av = $('ovAvatar');
    av.hidden = opts.jug === undefined;
    if (opts.jug !== undefined) {
      av.textContent = inicial(g.jugadores[opts.jug].name);
      av.style.setProperty('--c', PALETA[opts.jug % PALETA.length]);
    }
    var b = $('ovBtn'), b2 = $('ovBtn2');
    b.hidden = !boton;
    b.textContent = boton || 'Continuar';
    b2.hidden = !opts.boton2;
    b2.textContent = opts.boton2 || 'Cancelar';
    avisoCb = cb || null;
    $('overlay').hidden = false;
    if (boton) b.focus(); else avisoTimer = setTimeout(cerrarAviso, 1800);
  }
  function cerrarAviso(cancelar) {
    clearTimeout(avisoTimer);
    $('overlay').hidden = true;
    if (g) { g.aviso = false; g.ultimo = Date.now(); }
    var cb = avisoCb;
    avisoCb = null;
    if (cb && cancelar !== true) cb();
  }
  $('overlay').addEventListener('click', function (e) {
    if ($('ovBtn').hidden) { cerrarAviso(); return; }
    if (e.target.id === 'ovBtn') cerrarAviso();
    else if (e.target.id === 'ovBtn2') cerrarAviso(true);
  });
  function inicial(nombre) {
    var m = /^jugador\s*(\d)$/i.exec((nombre || '').trim());
    if (m) return m[1];
    return (nombre || '?').trim().charAt(0).toUpperCase() || '?';
  }

  function iniciarPartida(nombres) {
    if (g && g.reloj) clearInterval(g.reloj);
    clearTimeout(avisoTimer);
    $('overlay').hidden = true;
    if (articulo) { usarBanco(articulo.banco, nombres.length); construirRing(); }
    g = { nombres: nombres, jugadores: repartir(nombres), turno: 0, revelada: false, aviso: false, activa: true, ultimo: Date.now(), reloj: null, dets: [], hist: [], seg: -1 };
    $('confeti').classList.remove('on');
    mostrar('juego');
    pedirPantallaActiva();
    render();
    var q = g.jugadores[0].qs[0];
    sonido('turno');
    anunciar('Turno de ' + nombres[0], 'Empieza con la ' + q.L, null, 'Comenzar', { jug: 0 });
    g.reloj = setInterval(tic, 200);
  }

  function render() {
    var j = activo();
    var q = j.qs[j.cur];

    var m = $('marcador');
    m.textContent = '';
    g.dets = [];
    g.jugadores.forEach(function (p, i) {
      var d = el('div', 'jug' + (i === g.turno ? ' act' : '') + (p.done ? ' fin' : ''));
      d.style.setProperty('--c', PALETA[i % PALETA.length]);
      d.appendChild(el('span', 'av', inicial(p.name)));
      d.appendChild(el('span', 'nom', p.name));
      d.appendChild(el('span', 'num', p.ok));
      var det = el('span', 'det');
      d.appendChild(det);
      m.appendChild(d);
      g.dets.push(det);
    });

    $('juego').style.setProperty('--pc', PALETA[g.turno % PALETA.length]);
    $('btnDeshacer').disabled = !g.hist.length;
    for (var i = 0; i < N; i++) bubbles[i].className = 'bubble ' + j.st[i] + (i === j.cur ? ' cur' : '');
    $('bigLetter').textContent = q.L;
    $('nOk').textContent = j.ok;
    $('nBad').textContent = j.bad;

    $('turnoDe').textContent = 'Turno de ' + j.name;
    $('tipo').textContent = (q.modo === 'c' ? 'Contiene la ' : 'Empieza con ') + q.L;
    $('pista').textContent = q.clue;
    var anf = esAnfitrion();
    var verResp = anf || g.revelada;
    $('revela').hidden = !verResp;
    $('lbResp').textContent = anf ? 'Respuesta (solo para quien tiene la pantalla)' : 'Respuesta';
    $('respuesta').textContent = q.ans;
    $('tambien').textContent = q.alt ? 'También vale: ' + q.alt : '';
    $('acc1').hidden = anf || g.revelada;
    $('acc2').hidden = !verResp;
    $('btnPasa2').hidden = !anf;
    $('atajos').textContent = anf ? 'A: acertó · F: falló · P: pasapalabra · Z: deshacer' : (g.revelada ? 'A: acertó · F: falló · Z: deshacer' : 'Espacio: ver respuesta · P: pasapalabra · Z: deshacer');
    pintarReloj();
  }

  function pintarReloj() {
    g.jugadores.forEach(function (p, i) {
      var t = p.done ? 'terminó' : (cfg.time > 0 ? fmt(p.time) : fmt(p.used));
      g.dets[i].textContent = p.bad + (p.bad === 1 ? ' fallo' : ' fallos') + ' · ' + t;
    });
    var j = activo();
    var c = $('clock');
    c.textContent = cfg.time > 0 ? fmt(j.time) : fmt(j.used);
    c.classList.toggle('warn', cfg.time > 0 && j.time <= 15);
    var anillo = $('ring');
    anillo.style.setProperty('--t', cfg.time > 0 ? Math.max(0, Math.min(1, j.time / cfg.time)).toFixed(4) : '0');
    anillo.classList.toggle('warn', cfg.time > 0 && j.time <= 15);
  }

  function tic() {
    if (!g || !g.activa) return;
    var ahora = Date.now();
    if (g.aviso) { g.ultimo = ahora; return; }
    var dt = (ahora - g.ultimo) / 1000;
    g.ultimo = ahora;
    var j = activo();
    if (!g.revelada) {
      j.used += dt;
      if (cfg.time > 0) {
        j.time -= dt;
        if (j.time <= 0) {
          j.time = 0;
          j.done = true;
          sonido('tiempo');
          cambiarTurno('tiempo');
          return;
        }
      }
    }
    if (cfg.time > 0 && !g.revelada) {
      var rest = Math.ceil(j.time);
      if (rest <= 5 && rest !== g.seg) { g.seg = rest; sonido('tic'); }
    }
    pintarReloj();
  }

  function ver() {
    if (!g || !g.activa || g.aviso || g.revelada) return;
    g.revelada = true;
    render();
  }

  function guardarHistoria() {
    var j = activo();
    g.hist.push({ idx: g.turno, st: j.st.slice(), cur: j.cur, ok: j.ok, bad: j.bad, done: j.done });
    if (g.hist.length > 60) g.hist.shift();
  }
  function deshacer() {
    if (!g || !g.activa || g.aviso || !g.hist.length) return;
    var h = g.hist.pop();
    var j = g.jugadores[h.idx];
    j.st = h.st; j.cur = h.cur; j.ok = h.ok; j.bad = h.bad; j.done = h.done;
    g.turno = h.idx;
    g.revelada = false;
    sonido('pasa');
    render();
  }

  function veredicto(acerto) {
    if (!g || !g.activa || g.aviso || !(g.revelada || esAnfitrion())) return;
    var j = activo();
    var letra = j.qs[j.cur].L;
    guardarHistoria();
    sonido(acerto ? 'ok' : 'bad');
    j.st[j.cur] = acerto ? 'ok' : 'bad';
    if (acerto) j.ok++; else j.bad++;
    g.revelada = false;
    var k = siguienteLetra(j, j.cur);
    if (k === -1) j.done = true; else j.cur = k;
    if (j.done) cambiarTurno('termino', letra); else render();
  }

  function pasar() {
    if (!g || !g.activa || g.aviso || g.revelada) return;
    var j = activo();
    guardarHistoria();
    sonido('pasa');
    j.st[j.cur] = 'pass';
    j.cur = siguienteLetra(j, j.cur);
    render();
  }

  function cambiarTurno(motivo, letra) {
    var anterior = activo();
    g.revelada = false;
    var sig = -1;
    for (var s = 1; s <= g.jugadores.length; s++) {
      var k = (g.turno + s) % g.jugadores.length;
      if (!g.jugadores[k].done) { sig = k; break; }
    }
    if (sig === -1) { render(); terminarPartida(); return; }
    if (sig === g.turno) { render(); return; }
    g.turno = sig;
    render();
    var msg = {
      fallo: 'Falló la ' + letra + ': pasa el turno',
      pasa: anterior.name + ' dijo pasapalabra',
      termino: anterior.name + ' completó su rosco',
      tiempo: anterior.name + ' se quedó sin tiempo'
    }[motivo];
    sonido('turno');
    anunciar('Turno de ' + g.jugadores[sig].name, msg + ' · Empieza con la ' + g.jugadores[sig].qs[g.jugadores[sig].cur].L, null, 'Comenzar', { jug: sig });
  }

  function pausar() {
    if (!g || !g.activa || g.aviso) return;
    anunciar('Pausa', 'El reloj está detenido', null, 'Reanudar');
  }

  /* ---------- Resultados ---------- */
  function terminarPartida() {
    if (!g || !g.activa) return;
    g.activa = false;
    clearInterval(g.reloj);
    clearTimeout(avisoTimer);
    $('overlay').hidden = true;
    g.aviso = false;
    liberarPantalla();

    var orden = g.jugadores.slice().sort(function (a, b) { return (b.ok - a.ok) || (a.bad - b.bad) || (a.used - b.used); });
    var a = orden[0], b = orden[1];
    var empate = b && a.ok === b.ok && a.bad === b.bad && Math.abs(a.used - b.used) < 1;
    var solo = g.jugadores.length === 1;
    $('tituloFinal').textContent = solo ? 'Tu resultado, ' + a.name : (empate ? 'Empate' : '¡Ganó ' + a.name + '!');
    $('subFinal').textContent = a.ok + ' de ' + N + ' aciertos';

    var podio = $('podio');
    podio.textContent = '';
    orden.forEach(function (p, i) {
      var li = el('li', i === 0 && !empate && !solo ? 'primero' : '');
      li.style.setProperty('--c', PALETA[g.jugadores.indexOf(p) % PALETA.length]);
      li.appendChild(el('span', 'pos', (i + 1) + 'º'));
      li.appendChild(el('span', 'quien', p.name));
      var pt = el('span', 'puntaje', String(p.ok));
      pt.appendChild(el('small', '', ' / ' + N));
      li.appendChild(pt);
      var minis = el('div', 'minis');
      p.qs.forEach(function (q, k) { minis.appendChild(el('span', 'mini ' + p.st[k], q.L)); });
      li.appendChild(minis);
      var sinResp = p.st.filter(function (s) { return s === 'idle' || s === 'pass'; }).length;
      li.appendChild(el('div', 'stats', p.bad + ' fallos · ' + sinResp + ' sin responder · tiempo usado ' + fmt(p.used)));
      podio.appendChild(li);
    });

    var rep = $('repaso');
    rep.textContent = '';
    var visto = {}, lista = [];
    g.jugadores.forEach(function (p) {
      p.qs.forEach(function (q, k) {
        if (p.st[k] === 'ok') return;
        var id = q.L + q.ans;
        if (visto[id]) return;
        visto[id] = 1;
        lista.push(q);
      });
    });
    lista.slice(0, 40).forEach(function (q) {
      var li = el('li');
      li.appendChild(el('span', 'l', q.L));
      var t = el('span', '', q.ans);
      t.appendChild(el('small', '', q.clue));
      li.appendChild(t);
      rep.appendChild(li);
    });
    if (lista.length > 40) rep.appendChild(el('li', '', '… y ' + (lista.length - 40) + ' más'));
    $('repasoBox').hidden = !rep.children.length;
    mostrar('final');
    sonido('fin');
    if (!empate) confeti();
  }

  /* ---------- Confeti ---------- */
  function confeti() {
    var cv = $('confeti');
    if (!cv.getContext || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var ctx = cv.getContext('2d');
    var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight;
    cv.classList.add('on');
    var ps = [];
    for (var i = 0; i < 130; i++) {
      ps.push({ x: Math.random() * W, y: -20 - Math.random() * H * 0.6, w: 6 + Math.random() * 6, h: 10 + Math.random() * 8,
        vx: -1.5 + Math.random() * 3, vy: 2 + Math.random() * 3.5, r: Math.random() * 6, vr: -0.2 + Math.random() * 0.4,
        c: PALETA[i % PALETA.length] });
    }
    var fin = Date.now() + 4200;
    (function cuadro() {
      ctx.clearRect(0, 0, W, H);
      var vivo = false;
      ps.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        if (p.y < H + 30) vivo = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (vivo && Date.now() < fin) requestAnimationFrame(cuadro);
      else { ctx.clearRect(0, 0, W, H); cv.classList.remove('on'); }
    })();
  }

  /* ---------- Pantalla ---------- */
  function pedirPantallaActiva() {
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { lock = l; }).catch(function () {}); } catch (e) {}
  }
  function liberarPantalla() {
    try { if (lock) { lock.release(); lock = null; } } catch (e) {}
  }

  /* ---------- Conexiones ---------- */
  $('btnEmpezar').addEventListener('click', function () {
    if (!N) {
      $('avisoOlvidar').textContent = 'No se cargaron las preguntas: falta subir la carpeta "preguntas" junto a index.html.';
      return;
    }
    var nombres = [];
    for (var i = 0; i < cfg.n; i++) nombres.push(((cfg.names[i] || '').trim()) || NOMBRES_BASE[i]);
    iniciarPartida(nombres);
  });
  $('btnVer').addEventListener('click', ver);
  $('btnPasa').addEventListener('click', pasar);
  $('btnPasa2').addEventListener('click', pasar);
  $('btnOk').addEventListener('click', function () { veredicto(true); });
  $('btnMal').addEventListener('click', function () { veredicto(false); });
  $('btnPausa').addEventListener('click', pausar);
  $('btnTerminar').addEventListener('click', function () {
    if (!g || !g.activa || g.aviso) return;
    anunciar('¿Terminar la partida?', 'Se cuentan los puntos que hay hasta ahora', terminarPartida, 'Sí, terminar', { boton2: 'Seguir jugando' });
  });
  $('btnDeshacer').addEventListener('click', deshacer);
  $('btnPantalla').addEventListener('click', function () {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    } catch (e) {}
  });
  $('btnRevancha').addEventListener('click', function () { iniciarPartida(g.nombres); });
  $('btnNueva').addEventListener('click', function () { mostrar('inicio'); });

  document.addEventListener('keydown', function (e) {
    if (!g || !g.activa || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    var k = e.key.toLowerCase();
    if (g.aviso) { if ((k === 'enter' || k === ' ') && !$('ovBtn').hidden) { e.preventDefault(); cerrarAviso(); } return; }
    if (k === 'escape') { pausar(); return; }
    if (k === 'z' || k === 'backspace') { e.preventDefault(); deshacer(); return; }
    if (esAnfitrion()) {
      if (k === 'a' || k === '1') veredicto(true);
      else if (k === 'f' || k === '2') veredicto(false);
      else if (k === 'p') pasar();
    } else if (!g.revelada) {
      if (k === ' ' || k === 'enter') { e.preventDefault(); ver(); }
      else if (k === 'p') pasar();
    } else {
      if (k === 'a' || k === '1') veredicto(true);
      else if (k === 'f' || k === '2') veredicto(false);
    }
  });

  /* ---------- Qué jugar: rosco bíblico o un artículo de La Atalaya ---------- */
  function tipoDe(a) { return a && a.id.indexOf('p-') === 0 ? 'personaje' : 'atalaya'; }
  function listaDe(tipo) { return tipo === 'personaje' ? PERSONAJES : ATALAYA; }
  function buscarArticulo(id) {
    var todos = ATALAYA.concat(PERSONAJES);
    for (var i = 0; i < todos.length; i++) if (todos[i].id === id) return todos[i];
    return null;
  }
  function cambiarFuente(id) {
    var a = id === 'biblico' ? null : buscarArticulo(id);
    cfg.fuente = a ? a.id : 'biblico';
    articulo = a;
    usarBanco(a ? a.banco : BANCO_BIBLICO);
    guardar(K_CFG, cfg);
    construirRing();
    pintarFuente();
  }
  var tipoAbierto = '';
  function armarLista(tipo) {
    var cont = $('listaAtalaya');
    cont.textContent = '';
    var mes = '';
    listaDe(tipo).forEach(function (a) {
      if (a.mes !== mes) { mes = a.mes; cont.appendChild(el('div', 'mes-at', mes)); }
      var b = el('button', 'art-at');
      b.type = 'button';
      b.dataset.id = a.id;
      b.appendChild(el('span', 'sem-at', a.semana));
      b.appendChild(el('span', 'tit-at', a.titulo));
      cont.appendChild(b);
    });
    tipoAbierto = tipo;
  }
  function pintarFuente() {
    var tipo = articulo ? tipoDe(articulo) : (tipoAbierto || '');
    Array.prototype.forEach.call(document.querySelectorAll('#fuente button'), function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.v === (tipo || 'biblico')));
    });
    if (tipo && tipoAbierto !== tipo) armarLista(tipo);
    $('listaAtalaya').hidden = !tipo;
    Array.prototype.forEach.call(document.querySelectorAll('#listaAtalaya button[data-id]'), function (b) {
      b.setAttribute('aria-pressed', String(!!articulo && b.dataset.id === articulo.id));
    });
    var esAt = !!articulo;
    Array.prototype.forEach.call(document.querySelectorAll('.solo-biblico'), function (f) { f.hidden = esAt; });
    $('titulo').textContent = !esAt ? 'Rosco Bíblico' : (tipo === 'personaje' ? 'Rosco · ' + articulo.titulo : 'Rosco de La Atalaya');
    var n = 0;
    ORDEN.forEach(function (L) { n += BANCO[L].length; });
    if (esAt) {
      var cab = tipo === 'personaje' ? articulo.semana : articulo.semana + ' · «' + articulo.titulo + '»';
      $('infoBanco').textContent = cab + ' · hasta ' + N + ' letras · ' + n + ' preguntas';
    } else {
      $('infoBanco').textContent = n + ' preguntas · ' + N + ' letras · para jugar en familia o con amigos';
    }
  }
  $('fuente').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var v = b.dataset.v;
    if (v === 'biblico') { tipoAbierto = ''; cambiarFuente('biblico'); return; }
    var lista = listaDe(v);
    if (!lista.length) return;
    if (articulo && tipoDe(articulo) === v) { pintarFuente(); return; }
    armarLista(v);
    cambiarFuente(lista[0].id);
  });
  $('listaAtalaya').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (b) cambiarFuente(b.dataset.id);
  });

  /* ---------- Inicio ---------- */
  var elegido = cfg.fuente !== 'biblico' ? buscarArticulo(cfg.fuente) : null;
  articulo = elegido;
  usarBanco(elegido ? elegido.banco : BANCO_BIBLICO);
  construirRing();
  pintarAjustes();
  pintarFuente();
})();
