/* Pequeña librería de gráficos SVG hecha a mano (sin dependencias).
   Graf.plot(elemento, opciones) dibuja ejes, curvas, puntos, áreas y textos,
   y se vuelve a dibujar cuando cambia el ancho del contenedor. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  // Números con coma decimal y espacio para los miles: 12 000; 1,5; 18 044,95
  const group = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const fmt = v => {
    if (!isFinite(v)) return '–';
    const r = Math.round(v * 100) / 100, neg = r < 0, [i, d] = String(Math.abs(r)).split('.');
    return (neg ? '−' : '') + group(i) + (d ? ',' + d : '');
  };
  const fmt2 = v => {
    if (!isFinite(v)) return '–';
    const neg = v < -0.004, [i, d] = Math.abs(v).toFixed(2).split('.');
    return (neg ? '−' : '') + group(i) + ',' + d;
  };
  const nice = (lo, hi, n) => {
    const span = hi - lo, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw)));
    const st = [1, 2, 2.5, 5, 10].map(m => m * p).find(s => span / s <= n) || p * 10;
    const out = [];
    for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) out.push(Math.round(v * 1e6) / 1e6);
    return out;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function draw(box, o) {
    const W = Math.max(box.clientWidth, 260);
    const H = o.h || Math.max(230, Math.min(380, W * 0.62));
    const m = { l: o.ml || 52, r: o.mr || 30, t: 32, b: 46 };
    const [x0, x1] = o.x, [y0, y1] = o.y;
    const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r);
    const Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.alt || 'Gráfico')}">`;
    const xt = o.xt || nice(x0, x1, W < 420 ? 4 : 6), yt = o.yt || nice(y0, y1, 5);
    yt.forEach(v => { s += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 7}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`; });
    xt.forEach(v => { s += `<text x="${X(v)}" y="${H - m.b + 18}" text-anchor="middle">${fmt(v)}</text>`; });
    (o.areas || []).forEach(a => {
      s += `<polygon points="${a.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" style="fill:${a.c || 'var(--morado)'};fill-opacity:${a.op || .22}"/>`;
      if (a.lab) s += `<text x="${X(a.lx)}" y="${Y(a.ly)}" text-anchor="middle" style="font-weight:600;fill:${a.tc || 'currentColor'}">${esc(a.lab)}</text>`;
    });
    (o.hl || []).forEach(h => { s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(h.y)}" y2="${Y(h.y)}" style="stroke:${h.c || 'var(--mut)'};stroke-width:${h.w || 2}" ${h.dash ? 'stroke-dasharray="6 5"' : ''}/>`; if (h.lab) s += `<text x="${W - m.r - 4}" y="${Y(h.y) - 6}" text-anchor="end" style="fill:${h.c || 'currentColor'};font-weight:600">${esc(h.lab)}</text>`; });
    (o.vl || []).forEach(h => { s += `<line y1="${m.t}" y2="${H - m.b}" x1="${X(h.x)}" x2="${X(h.x)}" style="stroke:${h.c || 'var(--mut)'};stroke-width:${h.w || 2}" ${h.dash ? 'stroke-dasharray="6 5"' : ''}/>`; if (h.lab) s += `<text x="${X(h.x) + 5}" y="${m.t + 12}" style="fill:${h.c || 'currentColor'};font-weight:600">${esc(h.lab)}</text>`; });
    const lines = (o.lines || []).slice();
    (o.fn || []).forEach(f => { const a = f.from ?? x0, b = f.to ?? x1, pts = []; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120, y = f.f(x); if (isFinite(y)) pts.push([x, y]); } lines.push({ ...f, pts }); });
    (o.fy || []).forEach(f => { const a = f.from ?? y0, b = f.to ?? y1, pts = []; for (let i = 0; i <= 120; i++) { const y = a + (b - a) * i / 120, x = f.g(y); if (isFinite(x)) pts.push([x, y]); } lines.push({ ...f, pts }); });
    s += `<defs><clipPath id="c${o._id}"><rect x="${m.l}" y="${m.t - 4}" width="${W - m.l - m.r + 4}" height="${H - m.t - m.b + 4}"/></clipPath></defs><g clip-path="url(#c${o._id})">`;
    lines.forEach(l => {
      const p = l.pts.map(q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ');
      s += `<polyline points="${p}" fill="none" style="stroke:${l.c || 'var(--morado)'};stroke-width:${(l.w || 2.6) + 1.2}" ${l.dash ? '' : 'class="tr" pathLength="1"'} stroke-linejoin="round" stroke-linecap="round" ${l.dash ? 'stroke-dasharray="7 6"' : ''}/>`;
      if (l.dots) l.pts.forEach(q => { s += `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="3.6" style="fill:${l.c || 'var(--morado)'}"/>`; });
    });
    s += `</g>`;
    lines.forEach(l => {
      if (!l.lab) return;
      const vis = l.pts.filter(q => q[0] >= x0 && q[0] <= x1 && q[1] >= y0 && q[1] <= y1);
      if (!vis.length) return;
      const q = l.lpos === 'start' ? vis[0] : l.lpos === 'end' ? vis[vis.length - 1] : vis.reduce((a, b) => (b[0] > a[0] || (b[0] === a[0] && b[1] > a[1]) ? b : a));
      let dx = l.ldx ?? 6, dy = l.ldy ?? -6, anc = 'start';
      if (X(q[0]) + dx + String(l.lab).length * 8 > W - 2) { anc = 'end'; dx = -(l.ldx ?? 6); dy = l.ldy ?? -8; }
      s += `<text x="${X(q[0]) + dx}" y="${Y(q[1]) + dy}" text-anchor="${anc}" style="fill:${l.c || 'var(--morado)'};font-weight:800;font-size:15px">${esc(l.lab)}</text>`;
    });
    (o.pts || []).forEach(p => {
      if (p.guide) s += `<polyline class="gd" points="${X(x0)},${Y(p.y)} ${X(p.x)},${Y(p.y)} ${X(p.x)},${Y(y0)}" fill="none"/>`;
      s += `<circle class="pt" cx="${X(p.x)}" cy="${Y(p.y)}" r="${(p.r || 5) + 1.5}" style="fill:${p.c || 'currentColor'};stroke:var(--gr,var(--bg));stroke-width:2.5"/>`;
      if (p.lab) s += `<text x="${X(p.x) + (p.dx ?? (p.guide ? 14 : 9))}" y="${Y(p.y) + (p.dy ?? (p.guide ? 5 : -10))}" text-anchor="${p.anchor || 'start'}" style="font-weight:600;fill:${p.c || 'currentColor'}">${esc(p.lab)}</text>`;
    });
    (o.texts || []).forEach(t => { s += `<text x="${X(t.x)}" y="${Y(t.y)}" text-anchor="${t.a || 'middle'}" style="fill:${t.c || 'currentColor'};font-weight:${t.b ? 700 : 500};font-size:${t.fs || 12.5}px">${esc(t.t)}</text>`; });
    s += `<line class="ax" x1="${m.l}" y1="${H - m.b}" x2="${W - m.r + 6}" y2="${H - m.b}"/><line class="ax" x1="${m.l}" y1="${H - m.b}" x2="${m.l}" y2="${m.t - 6}"/>`;
    s += `<text x="${W - 4}" y="${H - 6}" text-anchor="end" style="font-weight:800;font-size:14px">${esc(o.xl || 'Q')}</text>`;
    s += `<text x="${Math.max(4, m.l - 12)}" y="15" style="font-weight:800;font-size:14px">${esc(o.yl || 'P')}</text>`;
    const lee = xt.length && yt.length;
    if (lee) s += '<g class="mira"><line/><line/><rect rx="5" height="24" y="0"/><text y="16.5" text-anchor="middle"></text></g>';
    s += `</svg>`;
    box.innerHTML = s;
    const svg = box.firstChild;
    // Mira: al pasar el mouse se leen las coordenadas del punto
    if (lee) svg.addEventListener('pointermove', e => {
      const b = svg.getBoundingClientRect(), px = (e.clientX - b.left) * W / b.width, py = (e.clientY - b.top) * H / b.height, G = svg.querySelector('.mira');
      const ok = px >= m.l && px <= W - m.r && py >= m.t && py <= H - m.b; G.classList.toggle('si', ok); if (!ok) return;
      const [a, c, rc, tx] = G.children, set = (n, o) => Object.entries(o).forEach(([k, v]) => n.setAttribute(k, v));
      const vx = x0 + (px - m.l) / (W - m.l - m.r) * (x1 - x0), vy = y0 + (H - m.b - py) / (H - m.t - m.b) * (y1 - y0), red = (v, sp) => fmt(sp > 200 ? Math.round(v) : sp > 5 ? Math.round(v * 10) / 10 : v);
      set(a, { x1: px, x2: px, y1: py, y2: H - m.b }); set(c, { x1: m.l, x2: px, y1: py, y2: py });
      tx.textContent = `${red(vx, x1 - x0)} ; ${red(vy, y1 - y0)}`;
      const w = tx.textContent.length * 7.4 + 16, cx = Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, px));
      set(rc, { x: cx - w / 2, width: w, y: py > 60 ? py - 36 : py + 14 }); set(tx, { x: cx, y: (py > 60 ? py - 36 : py + 14) + 16.5 });
    });
  }

  // Un solo observador para todos los gráficos; solo se redibuja si cambia el ancho
  // (al dibujar cambia la altura de la caja, y eso no debe provocar otro dibujo).
  const redraw = box => { const w = box.clientWidth; if (w !== box._w) { box._w = w; draw(box, box._o); if (io && !box._vio) box.querySelector('.chart').classList.add('espera'); } };
  const ro = new ResizeObserver(entries => entries.forEach(e => redraw(e.target)));
  // Las curvas se trazan la primera vez que aparecen en pantalla
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target._vio = true; const v = e.target.querySelector('.chart'); if (v) { v.classList.remove('espera'); v.classList.add('entra'); } }), { threshold: .25 }) : null;
  let n = 0;
  window.Graf = {
    plot(el, o) {
      const box = typeof el === 'string' ? document.getElementById(el) : el;
      if (!box) return;
      o._id = ++n;
      box._o = o;
      box._w = box.clientWidth;
      draw(box, o);
      if (!box._obs) { box._obs = true; ro.observe(box); if (io) { box.querySelector('.chart').classList.add('espera'); io.observe(box); } }
    },
    fmt,
    fmt2
  };
})();
