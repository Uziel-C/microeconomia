/* Figuras listas para usar. En el HTML basta con:
   <div class="viz" data-fig='{"t":"eq","d":[200,10],"s":[20,5]}'></div>
   y este archivo dibuja el gráfico. Requiere graficos.js. */
(function () {
  const T = 'var(--morado)', R = 'var(--red)', B = 'var(--blue)', O = 'var(--ochre)', M = 'var(--mut)', G = 'var(--ok)';
  const f = Graf.fmt;
  const sub = (el, n) => { el.innerHTML = Array.from({ length: n }, () => '<div></div>').join(''); return [...el.children]; };
  const cap = (el, t) => { if (t) el.insertAdjacentHTML('beforeend', `<div class="vcap">${t}</div>`); };

  const F = {
    // Equilibrio lineal: d = [a, b] para Qd = a − bP; s = [c, d] para Qs = c + dP. d2/s2: curvas nuevas. p: precios a marcar.
    eq(el, o) {
      const [a, b] = o.d, [c, d] = o.s;
      const P = (a - c) / (b + d), Q = a - b * P;
      let P2, Q2;
      const a2 = o.d2 ? o.d2[0] : a, b2 = o.d2 ? o.d2[1] : b, c2 = o.s2 ? o.s2[0] : c, d2 = o.s2 ? o.s2[1] : d;
      if (o.d2 || o.s2) { P2 = (a2 - c2) / (b2 + d2); Q2 = a2 - b2 * P2; }
      const ym = o.ymax || Math.max(a / b, a2 / b2, P * 1.5, P2 ? P2 * 1.3 : 0, ...(o.p || []).map(x => x.p * 1.15));
      const xm = o.xmax || Math.max(a, a2, Q * 1.6, c + d * ym * 0.9) * 1.02;
      const sup = (cc, dd) => ({ g: p => cc + dd * p, from: Math.max(0, -cc / dd), to: ym });
      const fy = [{ g: p => a - b * p, c: R, lab: o.d2 ? 'D₁' : 'D', from: 0, to: a / b }, { ...sup(c, d), c: B, lab: o.s2 ? 'S₁' : 'S' }];
      if (o.d2) fy.push({ g: p => a2 - b2 * p, c: R, dash: true, lab: 'D₂', from: 0, to: a2 / b2 });
      if (o.s2) fy.push({ ...sup(c2, d2), c: B, dash: true, lab: 'S₂' });
      const pts = [{ x: Q, y: P, lab: `${o.d2 || o.s2 ? 'E₁' : 'E'} (${f(Q)}; ${f(P)})`, guide: true }];
      if (P2 !== undefined) pts.push({ x: Q2, y: P2, lab: `E₂ (${f(Q2)}; ${f(P2)})`, guide: true, c: o.d2 ? R : B, anchor: 'end', dx: -8 });
      const hl = (o.p || []).map(x => ({ y: x.p, c: O, dash: true, lab: x.lab }));
      (o.p || []).forEach(x => { pts.push({ x: a - b * x.p, y: x.p, r: 4, c: R }, { x: c + d * x.p, y: x.p, r: 4, c: B }); });
      Graf.plot(sub(el, 1)[0], { x: [0, xm], y: [0, ym], xl: o.xl || 'Q', yl: o.yl || 'P', ml: o.ml, alt: 'Equilibrio de mercado', fy, pts, hl });
    },
    // Desplazamiento cualitativo: c = 'd' | 's' | 'm' (movimiento); k = +1 aumenta, −1 disminuye
    shift(el, o) {
      const D = s => p => 10 + s - p, S = s => p => p - 2 + s;
      const k = 2.5 * (o.k || 1), dS = o.c === 'd' ? k : 0, sS = o.c === 's' ? k : 0;
      const P1 = (12 + dS - sS) / 2, Q1 = 10 + dS - P1;
      const fy = [{ g: D(0), c: R, lab: o.dl || 'D₁' }, { g: S(0), c: B, lab: o.sl || 'S₁' }];
      if (dS) fy.push({ g: D(dS), c: R, dash: true, lab: 'D₂' });
      if (sS) fy.push({ g: S(sS), c: B, dash: true, lab: 'S₂' });
      const pts = [{ x: 4, y: 6, lab: 'E₁', guide: true }];
      if (o.c === 'm') pts.push({ x: 5.5, y: 4.5, lab: 'B', c: R, guide: true });
      else pts.push({ x: Q1, y: P1, lab: 'E₂', guide: true, c: o.c === 'd' ? R : B });
      const arrow = o.c === 'm' ? 'movimiento sobre D' : (o.c === 'd' ? 'demanda ' : 'oferta ') + ((o.k || 1) > 0 ? 'aumenta →' : '← disminuye');
      Graf.plot(sub(el, 1)[0], { x: [0, 12], y: [0, 10], xt: [], yt: [], h: o.h || 250, alt: 'Desplazamiento de curvas', fy, pts, texts: [{ x: 0.3, y: 0.7, t: arrow, c: o.c === 's' ? B : R, b: true, a: 'start' }], xl: o.xl || 'Q', yl: o.yl || 'P' });
      const up = (a, b) => b > a + 1e-9 ? 'sube ↑' : b < a - 1e-9 ? 'baja ↓' : 'igual';
      cap(el, o.c === 'm' ? 'No se desplaza ninguna curva: solo cambia la cantidad demandada.' : `Precio ${up(6, P1)} · Cantidad ${up(4, Q1)}`);
    },
    // FPP o cualquier poligonal: pts, marcas y opcionalmente el costo marginal debajo
    fpp(el, o) {
      const d = o.pts, mx = Math.max(...d.map(p => p[0])), my = Math.max(...d.map(p => p[1]));
      const box = sub(el, o.cmg ? 2 : 1);
      Graf.plot(box[0], { x: [0, mx * 1.08], y: [0, my * 1.12], xl: o.xl, yl: o.yl, ml: o.ml || (my >= 1000 ? 60 : 52), h: o.h || 250, alt: 'Frontera de posibilidades de producción',
        lines: [{ pts: d, c: T, dots: true, lab: 'FPP' }], areas: [{ pts: [[0, 0], ...d], c: T, op: .1 }],
        pts: (o.mark || []).map(m => ({ ...m, c: m.c === 'r' ? R : m.c === 'o' ? O : undefined })) });
      if (o.cmg) {
        const cm = d.slice(1).map((p, i) => [(p[0] + d[i][0]) / 2, Math.abs((d[i][1] - p[1]) / (p[0] - d[i][0]))]);
        Graf.plot(box[1], { x: [0, mx * 1.08], y: [0, Math.max(...cm.map(c => c[1])) * 1.25], xl: o.xl, yl: 'CMg', h: 190, lines: [{ pts: cm, c: R, dots: true, lab: 'CMg' }] });
      }
      cap(el, o.cap);
    },
    // Rectas de presupuesto: b = [[I, Px, Py, 'etiqueta'], ...]
    budget(el, o) {
      const xm = Math.max(...o.b.map(b => b[0] / b[1])) * 1.1, ym = Math.max(...o.b.map(b => b[0] / b[2])) * 1.12;
      const cols = [T, R, B, O];
      Graf.plot(sub(el, 1)[0], { x: [0, xm], y: [0, ym], xl: o.xl || 'X', yl: o.yl || 'Y', h: o.h || 260, alt: 'Rectas de presupuesto',
        fn: o.b.map((b, i) => ({ f: x => (b[0] - b[1] * x) / b[2], from: 0, to: b[0] / b[1], c: cols[i], dash: i > 0, lab: b[3], lpos: i % 2 ? 'start' : undefined, ldx: i % 2 ? 8 : undefined, ldy: i % 2 ? 4 : undefined })),
        pts: o.b.flatMap((b, i) => [{ x: b[0] / b[1], y: 0, r: 3.5, c: cols[i] }, { x: 0, y: b[0] / b[2], r: 3.5, c: cols[i] }]) });
      cap(el, o.cap);
    },
    // Óptimo Cobb-Douglas U = A·X^a·Y^b. c = [[A, a, b, I, Px, Py, 'nombre'], ...] (varios consumidores en un mismo gráfico)
    opt(el, o) {
      const cols = [T, R, B];
      const cs = o.c.map(([A, a, b, I, px, py, n]) => { const X = a / (a + b) * I / px, Y = b / (a + b) * I / py; return { a, b, I, px, py, X, Y, n, lvl: X ** a * Y ** b }; });
      const xm = Math.max(...cs.map(c => c.I / c.px)) * 1.08, ym = Math.max(...cs.map(c => c.I / c.py)) * 1.1;
      const fn = [], pts = [];
      cs.forEach((c, i) => {
        fn.push({ f: x => (c.I - c.px * x) / c.py, from: 0, to: c.I / c.px, c: M, lab: cs.length > 1 && cs[0].I !== c.I ? 'I = ' + f(c.I) : (i ? undefined : 'Presupuesto'), lpos: 'start', ldx: 8, ldy: 4 });
        fn.push({ f: x => (c.lvl / x ** c.a) ** (1 / c.b), from: c.X * 0.32, to: xm, c: cols[i], lab: 'U' + (c.n ? ' ' + c.n : '') });
        pts.push({ x: c.X, y: c.Y, c: cols[i], lab: `${c.n ? c.n + ': ' : ''}(${f(c.X)}; ${f(c.Y)})`, guide: true });
      });
      Graf.plot(sub(el, 1)[0], { x: [0, xm], y: [0, ym], xl: o.xl || 'X', yl: o.yl || 'Y', h: o.h || 280, alt: 'Óptimo del consumidor', fn, pts });
      cap(el, o.cap);
    },
    // Sustitutos perfectos U = ua·X + ub·Y: solución de esquina
    subst(el, o) {
      const { I, px, py, ua, ub } = o, X = ua / px >= ub / py ? I / px : 0, Y = X ? 0 : I / py, U = ua * X + ub * Y;
      const xm = Math.max(I / px, U / ua) * 1.08, ym = Math.max(I / py, U / ub) * 1.1;
      Graf.plot(sub(el, 1)[0], { x: [0, xm], y: [0, ym], xl: o.xl || 'X', yl: o.yl || 'Y', h: o.h || 260, alt: 'Solución de esquina',
        fn: [{ f: x => (I - px * x) / py, from: 0, to: I / px, c: M, lab: 'Presupuesto', lpos: 'start', ldx: 8, ldy: 4 }, { f: x => (U - ua * x) / ub, from: 0, to: U / ua, c: T, lab: 'U = ' + f(U) }],
        pts: [{ x: X, y: Y, lab: `Óptimo (${f(X)}; ${f(Y)})`, c: R, anchor: 'end', dx: -8 }] });
      cap(el, o.cap);
    },
    // Tabla de producción: pt = [PT con 1, 2, 3… trabajadores]
    prod(el, o) {
      const pt = [0, ...o.pt], n = o.pt.length, [g1, g2] = sub(el, 2);
      const rows = o.pt.map((v, i) => ({ L: i + 1, pt: v, pmg: v - pt[i], pme: v / (i + 1) }));
      const mx = Math.max(...rows.map(r => r.pme)), ot = rows.filter(r => mx - r.pme < 1e-9).reduce((a, b) => Math.abs(b.pmg - b.pme) < Math.abs(a.pmg - a.pme) ? b : a);
      const top = Math.max(...o.pt), mp = rows.filter(r => r.pt === top).pop();
      Graf.plot(g1, { x: [0, n + 0.5], y: [0, top * 1.18], xl: o.xl || 'L', yl: 'PT', h: 200, lines: [{ pts: pt.map((v, i) => [i, v]), c: T, dots: true, lab: 'PT' }], pts: [{ x: mp.L, y: mp.pt, lab: 'Máximo', guide: true }], vl: [{ x: ot.L, c: G, dash: true, w: 1.5 }] });
      const lo = Math.min(0, ...rows.map(r => r.pmg)), hi = Math.max(...rows.map(r => Math.max(r.pmg, r.pme)));
      Graf.plot(g2, { x: [0, n + 0.5], y: [lo, hi * 1.2], xl: o.xl || 'L', yl: 'PMe y PMg', h: 210, hl: lo < 0 ? [{ y: 0, c: M, w: 1 }] : [], vl: [{ x: ot.L, c: G, dash: true, w: 1.5 }],
        lines: [{ pts: rows.map(r => [r.L, r.pme]), c: T, dots: true, lab: 'PMe' }, { pts: rows.map(r => [r.L, r.pmg]), c: R, dots: true, lab: 'PMg', lpos: 'end' }],
        pts: [{ x: ot.L, y: ot.pme, lab: 'Óptimo técnico' }] });
      cap(el, o.cap || `Óptimo técnico en L = ${ot.L}; máximo de producción en L = ${mp.L}.`);
    },
    // Costos: q = cantidades, cv = costos variables, cf = costo fijo. tot: también CF, CV, CT
    costs(el, o) {
      const rows = o.q.map((q, i) => { const ct = o.cf + o.cv[i], pq = i ? o.q[i - 1] : 0, pc = i ? o.cf + o.cv[i - 1] : o.cf; return { q, cv: o.cv[i], ct, cfp: o.cf / q, cvp: o.cv[i] / q, ctp: ct / q, cmg: (ct - pc) / (q - pq) }; });
      const mn = rows.reduce((a, b) => b.ctp < a.ctp ? b : a), qm = o.q[o.q.length - 1] * 1.06;
      const box = sub(el, o.tot ? 2 : 1);
      if (o.tot) Graf.plot(box[0], { x: [0, qm], y: [0, Math.max(...rows.map(r => r.ct)) * 1.1], xl: 'Q', yl: 'Costos totales', h: 200, ml: 58,
        lines: [{ pts: [[0, o.cf], ...rows.map(r => [r.q, o.cf])], c: O, lab: 'CF' }, { pts: [[0, 0], ...rows.map(r => [r.q, r.cv])], c: B, dots: true, lab: 'CV', lpos: 'end', ldx: -28 }, { pts: [[0, o.cf], ...rows.map(r => [r.q, r.ct])], c: T, dots: true, lab: 'CT', lpos: 'end', ldx: -28 }] });
      const cap2 = Math.min(Math.max(...rows.map(r => Math.max(r.ctp, r.cmg))) * 1.1, mn.ctp * 3.2);
      Graf.plot(box[box.length - 1], { x: [0, qm], y: [0, cap2], xl: 'Q', yl: 'Costo por unidad', h: o.tot ? 220 : 260,
        lines: [{ pts: rows.map(r => [r.q, r.ctp]), c: T, dots: true, lab: 'CTP' }, { pts: rows.map(r => [r.q, r.cvp]), c: B, dots: true, lab: 'CVP' }, { pts: rows.map(r => [r.q, r.cfp]), c: O, dots: true, lab: 'CFP' }, { pts: rows.map(r => [r.q, r.cmg]), c: R, dots: true, lab: 'CMg' }],
        pts: [{ x: mn.q, y: mn.ctp, lab: 'CTP mínimo', dy: 18 }] });
      cap(el, o.cap);
    },
    // Empresa competitiva: CT = a·Q³ + b·Q² + c·Q + F, precio P
    cp(el, o) {
      const { a, b, c, F, P } = o, CT = q => a * q ** 3 + b * q * q + c * q + F, CMg = q => 3 * a * q * q + 2 * b * q + c, CVP = q => a * q * q + b * q + c;
      const Q = a === 0 ? (P - c) / (2 * b) : (-2 * b + Math.sqrt(4 * b * b - 12 * a * (c - P))) / (6 * a);
      const qs = a > 0 ? -b / (2 * a) : 0, ps = CVP(qs), ctp = CT(Q) / Q, ben = P * Q - CT(Q);
      const qmax = Math.max(Q * 1.45, 4), top = o.ymax || Math.max(P * 1.5, ctp * 1.25);
      Graf.plot(sub(el, 1)[0], { x: [0, qmax], y: [0, top], xl: 'Q', yl: 'P, costos', h: o.h || 280, alt: 'Empresa en competencia perfecta',
        areas: [{ pts: [[0, ctp], [Q, ctp], [Q, P], [0, P]], c: ben >= 0 ? G : R, op: .28, lab: (ben >= 0 ? 'Beneficio ' : 'Pérdida ') + f(ben), lx: Q / 2, ly: (P + ctp) / 2 }],
        hl: [{ y: P, c: B, lab: 'P = IMg = ' + f(P) }],
        fn: [{ f: CMg, c: R, lab: 'CMg', from: Math.max(qs * 0.5, qmax * 0.02), to: qmax }, { f: q => CT(q) / q, c: T, lab: 'CTP', from: qmax * 0.08, to: qmax, lpos: 'start', ldx: 8, ldy: 4 }, ...(o.cvp ? [{ f: CVP, c: O, lab: 'CVP', from: qmax * 0.03, to: qmax }] : [])],
        pts: [{ x: Q, y: P, lab: 'Q* = ' + f(Q), guide: true, anchor: 'end', dx: -8, dy: -10 }, ...(o.cvp ? [{ x: qs, y: ps, lab: `Cierre (${f(qs)}; ${f(ps)})`, dy: 18 }] : [])] });
      cap(el, o.cap);
    },
    // Monopolio: P = a − bQ; CT = c·Q² + d·Q + F
    mono(el, o) {
      const { a, b, c, d } = o, Qm = (a - d) / (2 * b + 2 * c), Pm = a - b * Qm, Qc = (a - d) / (b + 2 * c), Pc = a - b * Qc, cm = 2 * c * Qm + d;
      Graf.plot(sub(el, 1)[0], { x: [0, (a / b) * 1.02], y: [Math.min(0, d), a * 1.05], h: o.h || 280, alt: 'Monopolio',
        areas: [{ pts: [[0, a], [0, Pm], [Qm, Pm]], c: O, op: .35, lab: 'EC', lx: Qm / 3, ly: Pm + (a - Pm) / 3 }, { pts: [[Qm, Pm], [Qm, cm], [Qc, Pc]], c: M, op: .4 }],
        fn: [{ f: q => a - b * q, c: R, lab: 'D', from: 0, to: a / b }, { f: q => a - 2 * b * q, c: B, lab: 'IMg', from: 0, to: a / (2 * b), lpos: 'end', ldx: 4 }, { f: q => 2 * c * q + d, c: T, lab: 'CMg', from: 0, to: a / b }],
        pts: [{ x: Qm, y: Pm, lab: `Monopolio (${f(Qm)}; ${f(Pm)})`, guide: true }, { x: Qc, y: Pc, lab: `Competencia (${f(Qc)}; ${f(Pc)})`, guide: true }, { x: Qm, y: cm, r: 4, lab: 'CMg = ' + f(cm), dy: 16 }],
        texts: [{ x: Qm + (Qc - Qm) * 0.45, y: (Pm + cm + Pc) / 3, t: 'PIE', b: true }] });
      cap(el, o.cap);
    },
    // Métodos de producción en el plano L–K, con la recta de isocosto del más barato. m = [['A', L, K], ...]
    methods(el, o) {
      const ms = o.m.map(([n, L, K]) => ({ n, L, K }));
      ms.forEach(x => { x.ef = !ms.some(y => y !== x && y.L <= x.L && y.K <= x.K && (y.L < x.L || y.K < x.K)); x.c = o.w * x.L + o.r * x.K; });
      const best = ms.filter(x => x.ef).reduce((a, b) => b.c < a.c ? b : a);
      const lm = Math.max(...ms.map(x => x.L)) * 1.3, km = Math.max(...ms.map(x => x.K)) * 1.35;
      const efs = ms.filter(x => x.ef).sort((a, b) => a.L - b.L);
      Graf.plot(sub(el, 1)[0], { x: [0, lm], y: [0, km], xl: 'Trabajo L', yl: 'Capital K', h: o.h || 270, alt: 'Métodos de producción',
        lines: efs.length > 1 ? [{ pts: efs.map(x => [x.L, x.K]), c: T, lab: 'eficientes', dash: true }] : [],
        fn: [{ f: L => (best.c - o.w * L) / o.r, from: 0, to: best.c / o.w, c: O, lab: 'isocosto ' + f(best.c), lpos: 'start', ldx: 8, ldy: 12 }],
        pts: ms.map(x => ({ x: x.L, y: x.K, c: x === best ? G : x.ef ? T : R, r: x === best ? 7 : 5, lab: `${x.n}: ${f(x.c)}${x.ef ? '' : ' ✗'}` })) });
      cap(el, o.cap || `Verde: ${best.n}, técnica y económicamente eficiente. Rojo con ✗: técnicamente ineficiente.`);
    },
    // Elasticidad entre puntos de una tabla: p y q ordenados por precio
    elas(el, o) {
      const pts = o.p.map((p, i) => [o.q[i], p]), segs = [];
      for (let i = 1; i < pts.length; i++) {
        const [q1, p1] = pts[i - 1], [q2, p2] = pts[i], e = Math.abs(((q2 - q1) / ((q1 + q2) / 2)) / ((p2 - p1) / ((p1 + p2) / 2)));
        segs.push({ pts: [pts[i - 1], pts[i]], c: Math.abs(e - 1) < 1e-6 ? O : e > 1 ? R : B, w: 4, e, m: [(q1 + q2) / 2, (p1 + p2) / 2] });
      }
      const xm = Math.max(...o.q) * 1.15, ym = Math.max(...o.p) * 1.12;
      Graf.plot(sub(el, 1)[0], { x: [0, xm], y: [0, ym], h: o.h || 280, alt: 'Elasticidad por tramos', lines: segs,
        pts: pts.map(p => ({ x: p[0], y: p[1], r: 3.5 })), texts: segs.map(s => ({ x: s.m[0] + xm * 0.03, y: s.m[1], t: Graf.fmt(s.e), c: s.c, b: true, a: 'start' })) });
      cap(el, o.cap || 'Rojo: elástica (|E| > 1) · Azul: inelástica (|E| < 1) · Ocre: unitaria. El número es |E| del tramo.');
    },
    // Etapas de la producción con PT = 60L² − L³
    stages(el, o) {
      Graf.plot(sub(el, 1)[0], { x: [0, 48], y: [0, 36000], xl: 'L', yl: 'PT', ml: 60, h: o.h || 260, alt: 'Etapas de la producción',
        areas: [{ pts: [[30, 0], [30, 36000], [40, 36000], [40, 0]], c: T, op: .14, lab: 'Etapa II', lx: 35, ly: 34000, tc: T }],
        fn: [{ f: L => 60 * L * L - L ** 3, c: T, from: 0, to: 46, lab: 'PT' }],
        pts: [{ x: 30, y: 27000, lab: 'L = 30', anchor: 'end', dx: -8 }, { x: 40, y: 32000, lab: 'L = 40', anchor: 'end', dx: -8, dy: 16 }],
        texts: [{ x: 12, y: 34000, t: 'Etapa I', b: true }, { x: 45, y: 30000, t: 'III', b: true }] });
      cap(el, o.cap || 'L = 30: PMe máximo. L = 40: PT máximo. Etapa I: cada trabajador aumenta la producción y el PMe sube. Etapa II (zona eficiente): sigue aumentando, pero cada vez menos. Etapa III: la producción disminuye.');
    },
    // Lagrange: isocuanta Q = A·L^a·K^b tangente a la recta de isocosto (fija = K de corto plazo, opcional)
    lag(el, o) {
      const { A, a, b, w, r, Q } = o, c = (b * w) / (a * r), L = Math.pow(Q / (A * Math.pow(c, b)), 1 / (a + b)), K = c * L, C = w * L + r * K;
      const iso = l => Math.pow(Q / (A * Math.pow(l, a)), 1 / b), lm = Math.max(C / w, L * 2.2), km = Math.max(C / r, K * 2.2) * 1.05;
      const pts = [{ x: L, y: K, lab: `Óptimo (L = ${f(L)}; K = ${f(K)})`, guide: true, c: G }];
      const hl = [];
      if (o.kfix) { const Ls = Math.pow(Q / (A * Math.pow(o.kfix, b)), 1 / a); pts.push({ x: Ls, y: o.kfix, c: R, lab: `Corto plazo (L = ${f(Ls)}; K = ${f(o.kfix)})`, dy: 18 }); hl.push({ y: o.kfix, c: R, dash: true, w: 1.5 }); }
      Graf.plot(sub(el, 1)[0], { x: [0, lm], y: [0, km], xl: 'Trabajo L', yl: 'Capital K', h: o.h || 270, alt: 'Isocuanta e isocosto', hl,
        fn: [{ f: iso, from: Math.max(lm * 0.04, Math.pow(Q / (A * Math.pow(km, b)), 1 / a)), to: lm, c: T, lab: 'Q = ' + f(Q) }, { f: l => (C - w * l) / r, from: 0, to: C / w, c: O, lab: 'CT = ' + f(C), lpos: 'start', ldx: 14, ldy: 22 }], pts });
      cap(el, o.cap || `La isocuanta toca al isocosto más bajo posible: ahí PMgL/PMgK = w/r = ${f(w)}/${f(r)}.`);
    },
    // Opciones de Graf.plot en JSON (sin funciones)
    raw(el, o) { Graf.plot(sub(el, 1)[0], o.o); cap(el, o.cap); },
    // Varias figuras cualitativas pequeñas: l = [{c, k, title}, ...]
    shifts(el, o) {
      const boxes = sub(el, o.l.length); el.classList.add('vgrid');
      o.l.forEach((s, i) => { F.shift(boxes[i], { ...s, h: 190 }); boxes[i].insertAdjacentHTML('afterbegin', `<div class="vcap" style="font-weight:600;color:var(--ink)">${s.title}</div>`); });
    }
  };

  function render(root = document) {
    root.querySelectorAll('[data-fig]').forEach(el => {
      try { const o = JSON.parse(el.dataset.fig); F[o.t](el, o); }
      catch (e) { el.textContent = 'No se pudo dibujar este gráfico.'; console.error(e, el.dataset.fig); }
    });
  }
  window.Fig = { ...F, render };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => render()); else render();
})();
