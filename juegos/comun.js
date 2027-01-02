/* Utilidades compartidas por todos los juegos (ajustes, jugadores, marcador y pantalla final). */
(function () {
  'use strict';
  var JW = window.JW = {};
  JW.COL = ['#8E9BFF', '#FFC857', '#3DDC97', '#FF8FA3', '#5CC8FF', '#C792FF', '#FF9E5E', '#9BE564'];
  var $ = JW.$ = function (id) { return document.getElementById(id); };
  JW.h = function (tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };
  JW.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  JW.limpia = function (s) {
    return String(s).replace(/[ñÑ]/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'Ñ').toUpperCase();
  };
  JW.guardar = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  JW.leer = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };

  /* ---------- Fuentes de palabras y pistas (banco bíblico, personajes, La Atalaya) ---------- */
  /* Un juego puede fijar sus propias fuentes con JW.usarFuentes([...]) antes de JW.iniciar. */
  JW.usarFuentes = function (lista) { JW._f = lista; };
  JW.fuentes = function () {
    if (JW._f) return JW._f;
    var out = [], B = window.BANCO || {}, todo = [];
    Object.keys(B).forEach(function (L) {
      B[L].forEach(function (e) { todo.push({ cat: e[0], dif: e[1], r: e[2], p: e[3], alt: e[4] || '' }); });
    });
    out.push({ id: 'b-todo', grupo: 'Banco bíblico', titulo: 'Todo el banco', items: todo });
    [['p', 'Solo personajes'], ['l', 'Solo lugares'], ['o', 'Libros, objetos y conceptos']].forEach(function (c) {
      out.push({ id: 'b-' + c[0], grupo: 'Banco bíblico', titulo: c[1], items: todo.filter(function (x) { return x.cat === c[0]; }) });
    });
    function conv(e) { return { cat: 'x', dif: e[1], r: e[0], p: e[2], alt: e[3] || '' }; }
    (window.PERSONAJES || []).forEach(function (a) {
      out.push({ id: a.id, grupo: 'Personajes bíblicos', titulo: a.titulo, items: a.e.map(conv) });
    });
    (window.ATALAYA || []).forEach(function (a) {
      out.push({ id: a.id, grupo: 'La Atalaya', titulo: a.semana + ' · ' + a.titulo, items: a.e.map(conv) });
    });
    JW._f = out;
    return out;
  };
  JW.fuente = function (id) {
    var f = JW.fuentes();
    for (var i = 0; i < f.length; i++) if (f[i].id === id) return f[i];
    return f[0];
  };
  /* Palabras de una sola palabra (sin espacios) entre min y max letras, sin que la pista las contenga. */
  JW.palabras = function (items, min, max) {
    var vistos = {}, out = [];
    items.forEach(function (x) {
      if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(x.r)) return;
      var w = JW.limpia(x.r);
      if (w.length < min || w.length > max || vistos[w]) return;
      if (JW.limpia(x.p).indexOf(w) >= 0) return;
      vistos[w] = 1;
      out.push({ w: w, r: x.r, p: x.p, dif: x.dif, cat: x.cat });
    });
    return out;
  };

  /* ---------- Pantallas ---------- */
  JW.seccion = function (id) {
    var s = $(id);
    if (!s) {
      s = JW.h('section', 'pantalla');
      s.id = id;
      s.hidden = true;
      $('app').appendChild(s);
    }
    return s;
  };
  JW.ver = function (id) {
    Array.prototype.forEach.call(document.querySelectorAll('#app > section'), function (s) { s.hidden = s.id !== id; });
    window.scrollTo(0, 0);
  };
  JW.cabecera = function (titulo, sub, letra) {
    var hd = JW.h('header', 'cabecera');
    var m = JW.h('div', 'marca');
    m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<svg viewBox="0 0 64 64" width="56" height="56"><defs><linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8E9BFF"/><stop offset="1" stop-color="#FFC857"/></linearGradient></defs><circle cx="32" cy="32" r="26" fill="none" stroke="url(#gm)" stroke-width="3" stroke-dasharray="2 7.2" stroke-linecap="round"/><text x="32" y="41" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="26" fill="url(#gm)">' + (letra || 'A') + '</text></svg>';
    hd.appendChild(m);
    hd.appendChild(JW.h('h1', null, titulo));
    if (sub) hd.appendChild(JW.h('p', 'sub', sub));
    return hd;
  };

  /* Ajustes de inicio: cfg = {id, titulo, sub, letra, campos:[...], boton, alIniciar(vals)} */
  JW.iniciar = function (cfg) {
    var app = $('app');
    app.textContent = '';
    var volver = JW.h('a', 'volver', '← Todos los juegos');
    volver.href = 'index.html';
    app.appendChild(volver);
    var key = 'jw-cfg-' + cfg.id;
    var vals = JW.leer(key, {});
    var sec = JW.h('section', 'pantalla');
    sec.id = 'inicio';
    sec.appendChild(JW.cabecera(cfg.titulo, cfg.sub, cfg.letra));

    cfg.campos.forEach(function (c) {
      var f = JW.h('div', 'ficha');
      f.appendChild(JW.h('div', 'label', c.label));
      if (c.tipo === 'fuente') {
        var sel = JW.h('select', 'sel');
        sel.id = 'sel-' + c.key;
        var grupos = {};
        JW.fuentes().forEach(function (fu) {
          if (c.solo && c.solo.indexOf(fu.grupo) < 0) return;
          if (!grupos[fu.grupo]) { grupos[fu.grupo] = JW.h('optgroup'); grupos[fu.grupo].label = fu.grupo; sel.appendChild(grupos[fu.grupo]); }
          var o = JW.h('option', null, fu.titulo + ' (' + fu.items.length + ')');
          o.value = fu.id;
          grupos[fu.grupo].appendChild(o);
        });
        if (vals[c.key] && sel.querySelector('option[value="' + vals[c.key] + '"]')) sel.value = vals[c.key];
        vals[c.key] = sel.value;
        sel.addEventListener('change', function () { vals[c.key] = sel.value; });
        f.appendChild(sel);
      } else if (c.tipo === 'seg') {
        var seg = JW.h('div', 'seg');
        if (vals[c.key] == null || !c.opciones.some(function (o) { return String(o[0]) === String(vals[c.key]); })) vals[c.key] = String(c.def);
        var chips = [];
        c.opciones.forEach(function (o) {
          var b = JW.h('button', 'chip' + (c.num ? ' num' : ''), o[1]);
          b.type = 'button';
          b.dataset.v = o[0];
          b.addEventListener('click', function () {
            vals[c.key] = String(o[0]);
            chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === String(o[0]))); });
            if (c.alCambiar) c.alCambiar(vals[c.key]);
          });
          chips.push(b);
          seg.appendChild(b);
        });
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === String(vals[c.key]))); });
        f.appendChild(seg);
        if (c.nota) f.appendChild(JW.h('p', 'nota', c.nota));
      } else if (c.tipo === 'jugadores') {
        var seg2 = JW.h('div', 'seg'), nom = JW.h('div', 'nombres'), chips2 = [];
        var kn = c.key + 'N', kN = c.key + 'Nombres';
        var n0 = parseInt(vals[kn], 10);
        if (!(n0 >= c.min && n0 <= c.max)) n0 = c.def;
        vals[kn] = n0;
        vals[kN] = vals[kN] || [];
        var pintaNombres = function () {
          nom.textContent = '';
          for (var i = 0; i < vals[kn]; i++) {
            (function (i) {
              var inp = JW.h('input');
              inp.type = 'text'; inp.maxLength = 18;
              inp.placeholder = c.nombre + ' ' + (i + 1);
              inp.value = vals[kN][i] || '';
              inp.setAttribute('aria-label', c.nombre + ' ' + (i + 1));
              inp.addEventListener('input', function () { vals[kN][i] = inp.value; });
              nom.appendChild(inp);
            })(i);
          }
        };
        for (var n = c.min; n <= c.max; n++) {
          (function (n) {
            var b = JW.h('button', 'chip num', String(n));
            b.type = 'button';
            b.dataset.v = n;
            b.addEventListener('click', function () {
              vals[kn] = n;
              chips2.forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === n)); });
              pintaNombres();
            });
            chips2.push(b);
            seg2.appendChild(b);
          })(n);
        }
        chips2.forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === vals[kn])); });
        f.appendChild(seg2);
        f.appendChild(nom);
        pintaNombres();
      }
      sec.appendChild(f);
    });

    var acc = JW.h('div', 'acciones-inicio');
    var go = JW.h('button', 'btn grande principal', cfg.boton || 'Empezar');
    go.type = 'button';
    go.id = 'btnEmpezar';
    var aviso = JW.h('p', 'aviso');
    aviso.id = 'aviso';
    acc.appendChild(go);
    acc.appendChild(aviso);
    sec.appendChild(acc);
    app.appendChild(sec);

    go.addEventListener('click', function () {
      JW.guardar(key, vals);
      var out = {};
      Object.keys(vals).forEach(function (k) { out[k] = vals[k]; });
      cfg.campos.forEach(function (c) {
        if (c.tipo !== 'jugadores') return;
        var n = vals[c.key + 'N'], arr = [];
        for (var i = 0; i < n; i++) {
          var nm = ((vals[c.key + 'Nombres'] || [])[i] || '').trim() || (c.nombre + ' ' + (i + 1));
          arr.push({ i: i, nombre: nm, color: JW.COL[i % JW.COL.length], pts: 0 });
        }
        out[c.key] = arr;
      });
      var err = cfg.alIniciar(out);
      if (typeof err === 'string') aviso.textContent = err;
      else aviso.textContent = '';
    });
    JW.ver('inicio');
    JW.ajustesActuales = cfg;
  };
  JW.nuevaPartida = function () { JW.iniciar(JW.ajustesActuales); };

  /* ---------- Marcador y final ---------- */
  JW.marcador = function (cont, jug, act) {
    cont.textContent = '';
    cont.className = 'marcador';
    jug.forEach(function (j, k) {
      var d = JW.h('div', 'jug' + (k === act ? ' act' : ''));
      d.style.setProperty('--c', j.color);
      var av = JW.h('div', 'av', j.nombre.charAt(0).toUpperCase());
      var nom = JW.h('div', 'nom', j.nombre);
      var num = JW.h('div', 'num', String(j.pts));
      d.appendChild(av); d.appendChild(nom); d.appendChild(num);
      if (j.det) d.appendChild(JW.h('div', 'det', j.det));
      cont.appendChild(d);
    });
  };
  JW.final = function (cfg) {
    var sec = JW.seccion('final');
    sec.textContent = '';
    var hd = JW.h('header', 'cabecera');
    hd.appendChild(JW.h('h2', 'titulo-final', cfg.titulo));
    if (cfg.sub) hd.appendChild(JW.h('p', 'sub', cfg.sub));
    sec.appendChild(hd);
    var ol = JW.h('ol', 'podio');
    var orden = cfg.jug.slice().sort(function (a, b) { return b.pts - a.pts; });
    var max = orden.length ? orden[0].pts : 0, pos = 0, prev = null;
    orden.forEach(function (j, k) {
      if (j.pts !== prev) { pos = k + 1; prev = j.pts; }
      var li = JW.h('li', j.pts === max ? 'primero' : '');
      li.style.setProperty('--c', j.color);
      li.appendChild(JW.h('span', 'pos', String(pos)));
      li.appendChild(JW.h('span', 'quien', j.nombre));
      var p = JW.h('span', 'puntaje', String(j.pts));
      p.appendChild(JW.h('small', null, ' pts'));
      li.appendChild(p);
      if (j.det) li.appendChild(JW.h('span', 'stats', j.det));
      ol.appendChild(li);
    });
    sec.appendChild(ol);
    if (cfg.extra) sec.appendChild(cfg.extra);
    var acc = JW.h('div', 'acciones-inicio');
    var b1 = JW.h('button', 'btn grande principal', 'Jugar otra vez');
    b1.type = 'button';
    b1.addEventListener('click', cfg.onRevancha);
    var b2 = JW.h('button', 'btn alt grande', 'Cambiar ajustes');
    b2.type = 'button';
    b2.addEventListener('click', JW.nuevaPartida);
    acc.appendChild(b1); acc.appendChild(b2);
    sec.appendChild(acc);
    JW.ver('final');
  };
  /* Título de la pantalla final: con un solo jugador no hay ganador, solo puntaje. */
  JW.tituloFinal = function (jug, empates) {
    if (jug.length === 1) return 'Sumaste ' + jug[0].pts + ' punto' + (jug[0].pts === 1 ? '' : 's');
    return empates.length > 1 ? 'Empate' : '¡Ganó ' + empates[0].nombre + '!';
  };
  JW.esEmpate = function (jug) {
    var max = Math.max.apply(null, jug.map(function (j) { return j.pts; }));
    return jug.filter(function (j) { return j.pts === max; });
  };
})();
