/* Tres piezas de movimiento, siempre al servicio de la explicación:
   1) Animar.escena: el ejemplo grande y jugable que abre cada tema.
   2) Animar.historia: un gráfico fijo que cambia mientras se leen los pasos.
   3) Soluciones por pasos: cada ejercicio resuelto se descubre a tu ritmo. */
(function () {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const f = v => Graf.fmt(v);

  // Lleva un objeto de números de su valor actual al nuevo y llama a pinta en cada cuadro
  function mover(actual, pinta, ms = 750) {
    let id = 0;
    return (meta, ya) => {
      cancelAnimationFrame(id);
      const de = { ...actual }, K = Object.keys(meta);
      if (ya || quieto.matches) { Object.assign(actual, meta); pinta(actual); return; }
      const t0 = performance.now();
      const paso = t => {
        const u = Math.min(1, Math.max(0, (t - t0) / ms)), e = suave(u);
        K.forEach(k => { actual[k] = de[k] + (meta[k] - de[k]) * e; });
        pinta(actual);
        if (u < 1) id = requestAnimationFrame(paso);
      };
      id = requestAnimationFrame(paso);
    };
  }

  /* ---- 1. Escena de apertura: un valor que se sube o se baja ---- */
  function escena(caja, o) {
    const id = 'esc';
    caja.innerHTML = `<h2>${o.titulo}</h2><svg viewBox="0 ${o.y0 || 0} 600 ${o.alto || 300}" role="img" aria-label="${o.alt}"></svg>
      <div class="mando" role="group" aria-label="${o.nombre}">${o.botones
        ? o.botones.map((b, i) => `<button type="button" class="op" data-i="${i}">${b}</button>`).join('')
        : `<button type="button" class="mm" data-d="-1" aria-label="Menos: ${o.nombre}">−</button><output id="${id}V"></output><button type="button" class="mm" data-d="1" aria-label="Más: ${o.nombre}">+</button><input type="range" id="${id}R" min="${o.min}" max="${o.max}" step="1" aria-label="${o.nombre}">`}</div>
      <p class="dice" role="status"></p>`;
    const svg = caja.querySelector('svg'), dice = caja.querySelector('.dice'), R = caja.querySelector('input'), V = caja.querySelector('output');
    let v = o.ini;
    const est = { v };
    const ir = mover(est, s => { svg.innerHTML = o.pinta(s.v, v); }, 480);
    const pon = (n, ya) => {
      v = o.botones ? n : Math.max(o.min, Math.min(o.max, n));
      ir({ v }, ya);
      dice.innerHTML = `<span>${o.dice(v)}</span>`;
      if (R) { R.value = v; V.textContent = o.rot(v); caja.querySelectorAll('.mm').forEach(b => { b.disabled = +b.dataset.d < 0 ? v <= o.min : v >= o.max; }); }
      caja.querySelectorAll('.op').forEach((b, i) => b.setAttribute('aria-pressed', i === v));
    };
    caja.addEventListener('click', e => { const b = e.target.closest('.mm,.op'); if (b) pon(b.dataset.d ? v + +b.dataset.d : +b.dataset.i); });
    if (R) R.addEventListener('input', () => pon(+R.value));
    pon(v, true);
  }

  /* ---- Lienzo para los gráficos de las historias ---- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function lienzo(W, H, o) {
    const chico = W < 460, m = { l: chico ? 44 : 58, r: chico ? 30 : 42, t: 30, b: chico ? 36 : 44, ...(o.m || {}) }, [x0, x1] = o.x, [y0, y1] = o.y;
    const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
    const z = chico ? 13 : 16, op = a => a === undefined ? '' : ` opacity="${Math.max(0, Math.min(1, a)).toFixed(3)}"`;
    const L = {
      s: '', X, Y,
      ejes(xt = [], yt = []) {
        yt.forEach(v => { L.s += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 8}" y="${Y(v) + 5}" text-anchor="end" class="tk">${f(v)}</text>`; });
        xt.forEach(v => { L.s += `<text x="${X(v)}" y="${H - m.b + 19}" text-anchor="middle" class="tk">${f(v)}</text>`; });
        L.s += `<path class="ax" fill="none" d="M${m.l},${m.t - 10} V${H - m.b} H${W - m.r + 14}"/><text x="${Math.max(4, m.l - 14)}" y="14" class="nx">${esc(o.yl ?? 'P')}</text><text x="${W - 6}" y="${H - m.b + (chico ? 33 : 39)}" text-anchor="end" class="nx">${esc(o.xl ?? 'Q')}</text>`;
        return L;
      },
      curva(fn, c, e = {}) {
        if (e.a !== undefined && e.a < .01) return L;
        const a = e.de ?? x0, b = e.hasta ?? x1, P = [];
        for (let i = 0; i <= 90; i++) { const x = a + (b - a) * i / 90, y = fn(x); if (isFinite(y) && y >= y0 - 1e-6 && y <= y1 * 1.001) P.push([X(x), Y(y)]); }
        if (!P.length) return L;
        L.s += `<polyline fill="none" stroke="${c}" stroke-width="${e.w || 4.5}" stroke-linecap="round" stroke-linejoin="round" ${e.dash ? 'stroke-dasharray="3 10"' : ''} points="${P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"${op(e.a)}/>`;
        if (e.n) { const q = e.pie ? P[0] : P[P.length - 1]; L.s += `<text x="${q[0] + (e.dx ?? 8)}" y="${q[1] + (e.dy ?? 5)}" fill="${c}" class="nc"${op(e.a)}>${esc(e.n)}</text>`; }
        return L;
      },
      area(P, c, a = .3) { if (a > .005) L.s += `<polygon points="${P.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" fill="${c}"${op(a)}/>`; return L; },
      guia(x, y, a) { if (a === undefined || a > .01) L.s += `<path class="gd" fill="none" d="M${X(x0)},${Y(y)} H${X(x)} V${Y(y0)}"${op(a)}/>`; return L; },
      punto(x, y, t, e = {}) {
        if (e.a !== undefined && e.a < .01) return L;
        if (e.g) L.guia(x, y, e.a);
        L.s += `<circle cx="${X(x)}" cy="${Y(y)}" r="${e.r || (chico ? 7 : 9)}" fill="${e.c || 'currentColor'}" class="pt2"${op(e.a)}/>`;
        if (t) L.s += `<text x="${X(x) + (e.dx ?? 15)}" y="${Y(y) + (e.dy ?? 5)}" text-anchor="${e.an || 'start'}" font-size="${z}" class="np"${op(e.a)}>${esc(t)}</text>`;
        return L;
      },
      txt(x, y, t, c = 'currentColor', a, an = 'middle') { if (a === undefined || a > .01) L.s += `<text x="${X(x)}" y="${Y(y)}" text-anchor="${an}" font-size="${z}" fill="${c}" class="np"${op(a)}>${esc(t)}</text>`; return L; },
      // Etiqueta de precio pegada al eje vertical
      precio(y, t, a, c = '#ffd22e') { if (a === undefined || a > .01) { const w = t.length * (chico ? 7.6 : 9) + 14; L.s += `<g${op(a)}><rect x="${m.l - 3}" y="${Y(y) - 13}" width="${w}" height="26" rx="5" fill="${c}"/><text x="${m.l - 3 + w / 2}" y="${Y(y) + 5.5}" text-anchor="middle" class="ep" font-size="${z}">${esc(t)}</text></g>`; } return L; },
      linea(xa, ya, xb, yb, c, a, w = 3, dash) { if (a === undefined || a > .01) L.s += `<line x1="${X(xa)}" y1="${Y(ya)}" x2="${X(xb)}" y2="${Y(yb)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash ? 'stroke-dasharray="2 8"' : ''}${op(a)}/>`; return L; },
      // Llave que mide una distancia entre dos puntos
      mide(xa, ya, xb, yb, t, c, a, dy = -14) {
        if (a !== undefined && a < .01) return L;
        const A = X(xa), B = Y(ya), C = X(xb), D = Y(yb), h = Math.abs(C - A) > Math.abs(D - B);
        L.s += `<g${op(a)}><path d="M${A},${B} L${C},${D} ${h ? `M${A},${B - 8} v16 M${C},${D - 8} v16` : `M${A - 8},${B} h16 M${C - 8},${D} h16`}" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"/><text x="${(A + C) / 2 + (h ? 0 : 14)}" y="${(B + D) / 2 + (h ? dy : 5)}" text-anchor="${h ? 'middle' : 'start'}" font-size="${z + 1}" fill="${c}" class="nc">${esc(t)}</text></g>`;
        return L;
      }
    };
    return L;
  }

  /* ---- 2. Historia: pasos que mueven el gráfico ---- */
  function historia(caja, o) {
    const ini = { ...o.base, ...o.pasos[0].s };
    caja.classList.add('historia');
    caja.innerHTML = `<div class="hpasos">${o.pasos.map((p, i) => `<div class="hp${i ? '' : ' on'}" data-i="${i}"><b>${p.t}</b><p>${p.p}</p></div>`).join('')}</div>
      <div class="hgraf"><div class="hmarco"><svg role="img" aria-label="${o.alt}"></svg></div><div class="hpt" aria-hidden="true">${o.pasos.map(() => '<i></i>').join('')}</div></div>`;
    const svg = caja.querySelector('svg'), marco = caja.querySelector('.hmarco'), P = [...caja.querySelectorAll('.hp')], D = [...caja.querySelectorAll('.hpt i')];
    const estado = { ...ini };
    const pinta = () => {
      const W = marco.clientWidth || 560, H = marco.clientHeight || 420;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = o.dibuja(estado, W, H);
    };
    const ir = mover(estado, pinta);
    let k = -1;
    const activa = (i, ya) => {
      if (i === k) return; k = i;
      P.forEach((p, j) => p.classList.toggle('on', j === i));
      D.forEach((p, j) => p.classList.toggle('on', j <= i));
      let s = { ...o.base }; for (let j = 0; j <= i; j++) s = { ...s, ...o.pasos[j].s };
      ir(s, ya);
    };
    activa(0, true);
    // El paso activo es el último cuyo borde superior ya cruzó la línea de lectura
    let pend = false;
    const mira = () => {
      pend = false;
      const lim = innerWidth < 900 ? innerHeight * .8 : innerHeight * .62;
      let i = 0; P.forEach((p, j) => { if (p.getBoundingClientRect().top < lim) i = j; });
      activa(i);
    };
    const pide = () => { if (!pend) { pend = true; requestAnimationFrame(mira); } };
    addEventListener('scroll', pide, { passive: true });
    addEventListener('resize', () => { pinta(); pide(); });
    P.forEach((p, i) => p.addEventListener('click', () => activa(i)));
    new ResizeObserver(pinta).observe(marco);
    mira();
  }

  /* ---- 3. Soluciones que se descubren paso a paso ---- */
  function porPasos(det) {
    const d = det.querySelector(':scope > div'); if (!d) return;
    const G = [];
    let arrastra = [];
    const mete = (...e) => { G.push([...arrastra, ...e]); arrastra = []; };
    [...d.children].forEach(e => {
      if (/^H[2-5]$/.test(e.tagName)) arrastra.push(e);
      else if (e.matches('.eq.left') && e.querySelector(':scope > br')) {
        const lin = [[]];
        [...e.childNodes].forEach(n => { if (n.nodeName === 'BR') { n.remove(); lin.push([]); } else lin[lin.length - 1].push(n); });
        const S = lin.filter(l => l.some(n => n.textContent.trim())).map(l => { const s = document.createElement('span'); s.className = 'lin'; s.append(...l); e.append(s); return s; });
        S.forEach((s, i) => i ? G.push([s]) : mete(e, s));
      }
      else if (e.matches('ol, ul') && e.children.length > 1) [...e.children].forEach((li, i) => i ? G.push([li]) : mete(e, li));
      else if (e.matches('.grid2, .grid3') && e.children.length > 1) [...e.children].forEach((c, i) => i ? G.push([c]) : mete(e, c));
      else if (e.matches('div[id]') && !e.children.length && !e.textContent.trim()) arrastra.push(e);
      else mete(e);
    });
    if (arrastra.length) { if (G.length) G[G.length - 1].push(...arrastra); }
    if (G.length < 3) return;
    let n = 1;
    const c = document.createElement('div'); c.className = 'pasoa';
    c.innerHTML = '<button type="button" class="btn sig">Siguiente paso</button><button type="button" class="btn alt todo">Ver todo</button><span class="cuenta" role="status"></span>';
    d.append(c);
    const pon = (nuevo) => {
      G.forEach((g, i) => g.forEach(e => { e.classList.toggle('vela', i >= n); if (nuevo && i === n - 1) { e.classList.remove('llega'); void e.offsetWidth; e.classList.add('llega'); } }));
      const fin = n >= G.length;
      c.querySelector('.sig').textContent = fin ? 'Repetir desde el inicio' : 'Siguiente paso';
      c.querySelector('.todo').hidden = fin;
      c.querySelector('.cuenta').textContent = `Paso ${n} de ${G.length}`;
    };
    c.querySelector('.sig').addEventListener('click', () => { n = n >= G.length ? 1 : n + 1; pon(true); c.scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' }); });
    c.querySelector('.todo').addEventListener('click', () => { n = G.length; pon(); });
    pon();
    addEventListener('beforeprint', () => G.flat().forEach(e => e.classList.remove('vela')));
    addEventListener('afterprint', () => pon());
  }

  window.Animar = { escena, historia, lienzo, porPasos, f };
})();
