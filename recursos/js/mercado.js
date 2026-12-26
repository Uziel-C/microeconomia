/* Los puestos del mercado: todas las ilustraciones del sitio, dibujadas en SVG.
   Mercado.puesto(id, ancho) devuelve el puesto de un tema (toldo, casera y productos).
   El mostrador está en y = 0; lo que se apoya en él se dibuja hacia arriba. */
(function () {
  const INK = '#1b2340', PIEL = ['#c98a5e', '#a9683f', '#8a5230', '#d9a077'], MADERA = '#b5773c', MAD2 = '#8f5a2a';
  const r = (x, y, w, h, c, q = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}" ${e}/>`;
  const c = (x, y, q, f, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
  const el = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
  const p = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
  const l = (d, s, w = 4, e = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
  const t = (x, y, s, f, z = 20, e = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Sansita,Georgia,serif" font-weight="800" font-size="${z}" fill="${f}" ${e}>${s}</text>`;
  const g = (x, y, s, k = 1, a = 0) => `<g transform="translate(${x} ${y})${a ? ` rotate(${a})` : ''}${k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  /* ---- Productos ---- */
  const limon = (x, y, k = 1) => g(x, y, el(0, 0, 13, 10.5, '#8cc63f') + p('M-3,10.2 A13,10.5 0 0 0 13,0 A18,14 0 0 1 -3,10.2Z', '#659a24') + el(-4, -4, 4, 2, '#d3ee8d') + c(13, 0, 2, '#659a24'), k);
  const papa = (x, y, k = 1, a = 0) => g(x, y, p('M-17,1 C-18,-11 -5,-13 4,-11 C15,-9 19,-1 16,6 C12,13 -15,13 -17,1Z', '#c99a5b') + p('M16,6 C12,13 -8,12 -14,7 C-2,9 10,6 16,-3 C17.5,0 17,3 16,6Z', '#a3743a') + c(-5, -3, 1.6, '#8a5f2c') + c(6, -4, 1.4, '#8a5f2c') + c(0, 3, 1.4, '#8a5f2c'), k, a);
  const pan = (x, y, k = 1) => g(x, y, p('M-20,6 C-22,-14 22,-14 20,6 C18,11 -18,11 -20,6Z', '#e6a04a') + p('M20,6 C18,11 -18,11 -20,6 C-6,8 10,6 18,-3 C20,0 20.5,3 20,6Z', '#b9702a') + l('M-9,-3 q4,-5 9,-5 M1,-1 q4,-4 9,-3', '#fbd592', 2.6), k);
  const naranja = (x, y, k = 1, f = '#ff8a1f', s = '#d96505') => g(x, y, c(0, 0, 14, f) + p('M-6,12.6 A14,14 0 0 0 12.6,-6 A20,20 0 0 1 -6,12.600Z', s) + el(-5, -6, 4, 2.4, '#ffd29a') + p('M0,-13 q6,-9 13,-6 q-4,8 -13,6Z', '#3f9b45'), k);
  const pila = (fn, x, y, n, dx, dy, k = 1) => { let s = ''; for (let f = 0; f < n; f++) for (let i = 0; i < n - f; i++) s += fn(x + (i - (n - f - 1) / 2) * dx, y - f * dy, k); return s; };
  const cajon = (x, y, w, h, dentro = '') => g(x, y, dentro + r(-w / 2, -h, w, h, MADERA, 3) + r(-w / 2, -h * .42, w, h * .1, MAD2) + r(-w / 2, -h * .95, 9, h * .95, MAD2, 2) + r(w / 2 - 9, -h * .95, 9, h * .95, MAD2, 2));
  const letrero = (x, y, s, w = 58, f = '#ffd22e', a = -4, z = 22) => g(x, y, r(-2, 0, 4, 34, MAD2) + r(-w / 2, -32, w, 36, f, 5) + r(-w / 2, -1, w, 5, '#0002', 2) + t(0, -6, s, '#c8201a', z), 1, a);
  const saco = (x, y, k = 1, f = '#e0c08a') => g(x, y, p('M-32,0 C-42,-26 -36,-50 -27,-58 L27,-58 C36,-50 42,-26 32,0Z', f) + p('M32,0 C42,-26 36,-50 27,-58 L12,-58 C22,-40 22,-18 10,0Z', '#bd9558') + el(0, -58, 29, 8, '#a57d45') + papa(-13, -62, .85) + papa(12, -63, .85, 20) + papa(0, -70, .9, -10), k);
  const vaso = (x, y, h, f, k = 1) => g(x, y, p('M-17,-58 L17,-58 L12,0 L-12,0Z', '#ffffffb8') + (h ? p(`M${-12 - 5 * h},${-54 * h} L${12 + 5 * h},${-54 * h} L11,-3 L-11,-3Z`, f) + p(`M${3 + 5 * h},${-54 * h} L${12 + 5 * h},${-54 * h} L11,-3 L4,-3Z`, '#0002') : '') + l('M-17,-58 L17,-58', '#fff', 3) + l('M6,-58 L14,-80 L22,-82', '#e5341d', 4), k);
  const flor = (x, y, f, k = 1) => g(x, y, l('M0,8 Q-3,30 0,52', '#3f9b45', 4) + p('M-1,32 q-15,-4 -17,-15 q14,1 17,15Z', '#3f9b45') + rep(6, i => `<ellipse cx="0" cy="-10" rx="7" ry="10" fill="${f}" transform="rotate(${i * 60})"/>`) + c(0, 0, 6, '#ffd22e'), k);
  const hoja = (x, y, k = 1, a = 0, n = '') => g(x, y, r(-30, -78, 60, 78, '#fff', 3) + r(22, -78, 8, 78, '#0001') + (n ? t(0, -50, n, '#e5341d', 26) : '') + rep(n ? 3 : 5, i => r(-22, (n ? -38 : -66) + i * 12, i % 2 ? 34 : 44, 4, '#9fb0d6', 2)), k, a);
  const balanza = (x, y, a = 0) => g(x, y, r(-26, -10, 52, 10, '#c8201a', 4) + r(-4, -96, 8, 90, '#c8201a', 3) + c(0, -96, 8, '#ffd22e')
    + `<g transform="translate(0 -92) rotate(${a})">` + r(-66, -4, 132, 8, '#a11712', 4) + [-60, 60].map(q => `<g transform="translate(${q} 0) rotate(${-a})">` + l('M0,0 L-24,40 M0,0 L24,40', INK, 2) + (q < 0 ? limon(-9, 32, .85) + limon(9, 32, .85) + limon(0, 21, .85) : r(-13, 14, 26, 25, '#5d6b8a', 4) + r(-6, 8, 12, 8, '#5d6b8a', 2) + t(0, 33, '1', '#fff', 16)) + p('M-30,38 L30,38 Q24,54 0,54 Q-24,54 -30,38Z', '#dfe5f2') + p('M30,38 Q24,54 0,54 Q16,50 18,38Z', '#aab6cf') + '</g>').join('') + '</g>');

  /* ---- Personas: busto detrás del mostrador ---- */
  function gente(x, y, o = {}) {
    const s = PIEL[o.piel || 0], h = o.pelo || '#2a1a17', f = o.ropa || '#1747c9', a = o.k || 1;
    let q = '';
    if (o.trenzas) q += p('M-25,-120 C-42,-100 -36,-70 -34,-44 L-24,-44 C-24,-70 -26,-90 -18,-104Z', h) + p('M25,-120 C42,-100 36,-70 34,-44 L24,-44 C24,-70 26,-90 18,-104Z', h) + r(-35, -52, 12, 6, '#e5341d', 2) + r(23, -52, 12, 6, '#e5341d', 2);
    if (o.largo) q += p('M-28,-118 C-34,-90 -32,-70 -26,-62 L26,-62 C32,-70 34,-90 28,-118Z', h);
    q += p('M-50,0 C-50,-46 -44,-66 -18,-72 L18,-72 C44,-66 50,-46 50,0Z', f) + p('M50,0 C50,-46 44,-66 18,-72 L10,-72 C30,-56 32,-26 30,0Z', '#0002');
    q += p('M-10,-92 L10,-92 L12,-70 Q0,-60 -12,-70Z', s) + p('M-10,-84 Q0,-76 10,-84 L11,-74 Q0,-66 -11,-74Z', '#0002');
    if (o.mandil) q += p('M-24,-48 L24,-48 L30,0 L-30,0Z', o.mandil) + l('M-22,-48 L-15,-71 M22,-48 L15,-71', o.mandil, 6) + r(-15, -26, 30, 18, '#0001', 4);
    q += c(-24, -108, 5, s) + c(24, -108, 5, s) + p('M-24,-116 C-24,-140 24,-140 24,-116 C25,-94 14,-82 0,-82 C-14,-82 -25,-94 -24,-116Z', s) + p('M24,-116 C25,-94 14,-82 0,-82 C12,-90 16,-104 15,-132 C21,-128 24,-122 24,-116Z', '#0000001c');
    q += p('M-26,-108 C-30,-146 30,-146 26,-108 C22,-120 14,-126 2,-126 C-10,-126 -22,-120 -26,-108Z', h);
    q += c(-9, -108, 2.9, INK) + c(9, -108, 2.9, INK) + l('M-14,-116 q5,-3 9,-1 M14,-116 q-5,-3 -9,-1', h, 2.2) + el(-15, -99, 5, 3, '#e5341d55') + el(15, -99, 5, 3, '#e5341d55');
    q += o.triste ? l('M-7,-91 Q0,-97 7,-91', INK, 2.8) : p('M-9,-98 Q0,-86 9,-98Z', '#fff', `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`);
    if (o.lentes) q += `<g fill="none" stroke="${INK}" stroke-width="2.6">` + '<circle cx="-9" cy="-108" r="7.5"/><circle cx="9" cy="-108" r="7.5"/></g>';
    if (o.gorro === 'paja') q += el(0, -128, 46, 9, '#f0cf7a') + p('M-23,-129 C-22,-158 22,-158 23,-129Z', '#f0cf7a') + p('M23,-129 C22,-150 10,-152 6,-151 C14,-146 15,-136 14,-128Z', '#cfa84c') + p('M-23,-136 L23,-136 L23,-128 L-23,-128Z', o.cinta || '#e5341d');
    if (o.gorro === 'gorra') q += p('M-26,-120 C-27,-148 27,-148 26,-120Z', o.cinta || '#e5341d') + p('M0,-124 C20,-128 42,-122 44,-115 C30,-118 14,-118 0,-118Z', o.cinta || '#e5341d') + p('M0,-124 C20,-128 42,-122 44,-115 C30,-118 14,-118 0,-118Z', '#0003');
    if (o.gorro === 'chef') q += r(-22, -138, 44, 18, '#fff', 3) + c(-14, -146, 13, '#fff') + c(14, -146, 13, '#f1ece2') + c(0, -151, 15, '#fff');
    if (o.gorro === 'panuelo') q += p('M-27,-110 C-31,-146 31,-146 27,-110 C16,-124 -16,-124 -27,-110Z', o.cinta || '#e5341d') + rep(5, i => c(-16 + i * 8, -128 - (i % 2) * 6, 2, '#fff'));
    if (o.brazo) q += l(`M${o.brazo[0] < 0 ? -40 : 40},-44 Q${o.brazo[0] * .8},${o.brazo[1] + 42} ${o.brazo[0]},${o.brazo[1]}`, f, 17) + c(o.brazo[0], o.brazo[1], 9, s);
    return g(x, y, q, a);
  }

  /* ---- Toldo ---- */
  function toldo(x, y, w, h, a, b = '#fff') {
    const n = Math.max(7, Math.round(w / 40) | 1), k = w / n, u = 16;
    let s = '';
    for (let i = 0; i < n; i++) {
      const f = i % 2 ? b : a, x0 = x + i * k, m = v => x + u + (v - x) * (w - 2 * u) / w;
      s += p(`M${m(x0)},${y} L${m(x0 + k)},${y} L${x0 + k},${y + h} L${x0},${y + h}Z`, f) + p(`M${x0},${y + h} h${k} v7 a${k / 2},${k / 2.4} 0 0 1 ${-k},0Z`, f) + p(`M${x0},${y + h} h${k} v7 a${k / 2},${k / 2.4} 0 0 1 ${-k},0Z`, '#0000001f');
    }
    return p(`M${x + 10},${y + h} h${w - 20} v44 h${20 - w}Z`, '#0002') + s + r(x + u - 6, y - 6, w - 2 * u + 12, 10, INK, 5);
  }

  /* ---- Un puesto por página: [fondo claro, color del toldo, fondo del puesto, centro, lados] ---- */
  const E = {
    1: ['#ffc83d', '#1747c9', '#e8921c', () => gente(0, 0, { trenzas: 1, gorro: 'paja', ropa: '#e5341d', mandil: '#fff', piel: 1, brazo: [74, -84] }) + g(82, -92, c(0, 0, 17, '#ffe27a') + c(0, 0, 13, '#f0b400') + t(0, 6, 'S/', '#7a4b00', 15)) + cajon(-92, 0, 82, 34, pila(naranja, -0, -36, 3, 26, 20, .95)) + cajon(98, 0, 74, 30, rep(4, i => g(-24 + i * 16, -30, p('M-6,4 C-9,-16 -4,-30 0,-38 C5,-30 9,-16 6,4Z', i % 2 ? '#f9b233' : '#e5341d') + p('M0,-36 q-2,-8 3,-11', '#3f9b45', 'stroke="#3f9b45" stroke-width="3"')))),
      () => cajon(-212, 0, 84, 38, pila(papa, 0, -40, 3, 28, 17, .9)) + cajon(214, 0, 84, 38, pila(limon, 0, -40, 4, 20, 15, .85))],
    2: ['#c3e052', '#e5341d', '#6d9a1e', () => gente(-6, 0, { gorro: 'gorra', cinta: '#1747c9', ropa: '#fff', mandil: '#1747c9', piel: 0 }) + g(92, 0, balanza(0, 0), .82) + cajon(-94, 0, 86, 34, pila(limon, 0, -37, 4, 21, 16, .9)) + letrero(-94, -96, 'S/ 8', 58),
      () => cajon(-214, 0, 84, 36, pila(limon, 0, -39, 4, 20, 16, .9)) + cajon(222, 0, 80, 36, pila(limon, 0, -39, 4, 19, 16, .85))],
    3: ['#f8b56b', '#8a2f8f', '#b8621c', () => gente(0, 0, { gorro: 'chef', ropa: '#fff', mandil: '#8a2f8f', piel: 3 }) + cajon(-94, 0, 90, 28, pila(pan, 0, -33, 3, 28, 17, .8)) + g(94, 0, r(-36, -6, 72, 6, '#dfe5f2', 3) + r(-28, -40, 56, 34, '#ffe3c2', 5) + p('M-28,-36 a5,5 0 0 1 5,-5 h46 a5,5 0 0 1 5,5 v8 q-7,9 -14,0 q-7,9 -14,0 q-7,9 -14,0 q-7,9 -14,0Z', '#7a3b1d') + r(-18, -64, 36, 24, '#ffe3c2', 4) + p('M-18,-62 h36 v8 q-6,8 -12,0 q-6,8 -12,0 q-6,8 -12,0Z', '#e5341d') + c(0, -70, 7, '#e5341d')),
      () => cajon(-214, 0, 84, 28, pila(pan, 0, -33, 3, 26, 17, .78)) + g(216, 0, rep(3, i => g(-28 + i * 28, 0, r(-11, -44 - i * 14, 22, 44 + i * 14, '#ffe3c2', 4) + r(-11, -44 - i * 14, 22, 10, '#8a2f8f', 4))))],
    4: ['#ffa3b7', '#157a53', '#c44b6c', () => gente(0, 0, { gorro: 'panuelo', cinta: '#1747c9', ropa: '#ffd22e', mandil: '#157a53', piel: 2, largo: 1 }) + [-1, 1].map(s => rep(3, i => flor(s * 94 + (i - 1) * 21, -76 - (i % 2) * 12, ['#e5341d', '#fff', '#ffb000'][i], .95)) + g(s * 94, 0, p('M-32,-38 L32,-38 L25,0 L-25,0Z', s < 0 ? '#1747c9' : '#8a2f8f') + p('M14,-38 L32,-38 L25,0 L10,0Z', '#0002'))).join(''),
      () => [-1, 1].map(s => rep(3, i => flor(s * 214 + (i - 1) * 21, -78 + (i % 2) * 12, ['#8a2f8f', '#fff', '#e5341d'][i], .95)) + g(s * 214, 0, p('M-32,-40 L32,-40 L25,0 L-25,0Z', s < 0 ? '#e5341d' : '#1747c9') + p('M14,-40 L32,-40 L25,0 L10,0Z', '#0002'))).join('')],
    5: ['#ff9d42', '#1747c9', '#c9560f', () => gente(0, 0, { largo: 1, gorro: 'gorra', cinta: '#fff', ropa: '#8a2f8f', mandil: '#ffd22e', piel: 0 }) + vaso(-118, 0, 1, '#ff8a1f') + vaso(-78, 0, .66, '#ff8a1f') + vaso(78, 0, .36, '#ff8a1f') + vaso(118, 0, .14, '#ff8a1f'),
      () => cajon(-218, 0, 84, 34, pila(naranja, 0, -36, 3, 27, 21, .95)) + g(216, 0, r(-22, -18, 44, 18, INK, 5) + p('M-18,-18 L-24,-74 L24,-74 L18,-18Z', '#ffffffb8') + p('M-19,-22 L-22,-52 L22,-52 L19,-22Z', '#e5341d') + r(-20, -82, 40, 9, INK, 4) + c(0, -9, 4, '#ffd22e'))],
    6: ['#ffe04a', '#157a53', '#c29500', () => gente(0, 0, { ropa: '#157a53', mandil: '#fff', piel: 1, gorro: 'paja', cinta: '#157a53', brazo: [-66, -76] }) + g(-88, -152, c(0, 14, 17, '#fff') + c(0, 14, 17, 'none', `stroke="${INK}" stroke-width="3"`) + l('M0,14 L8,5', '#e5341d', 3) + l('M0,31 l-8,5 16,7 -16,7 16,7 -16,7 8,5 v8', INK, 3) + limon(-10, 88, .9) + limon(10, 88, .9) + p('M-30,94 L30,94 Q22,110 0,110 Q-22,110 -30,94Z', '#dfe5f2')) + cajon(94, 0, 88, 34, pila(limon, 0, -37, 4, 21, 16, .95)) + letrero(96, -98, 'S/ 12', 66),
      () => cajon(-214, 0, 84, 34, pila(limon, 0, -37, 4, 20, 16, .9)) + cajon(218, 0, 84, 34, pila(naranja, 0, -36, 3, 27, 21, .92))],
    7: ['#86cdf8', '#e5341d', '#2c7fb5', () => gente(-58, 0, { lentes: 1, ropa: '#ffd22e', piel: 0, k: .95 }) + g(62, 0, r(-52, -10, 104, 10, MAD2, 3) + p('M-44,-10 L-44,-30 L10,-30 L10,-58 L-34,-58 L-34,-44 L-46,-44 L-46,-72 Q-46,-78 -40,-78 L30,-78 Q38,-78 38,-70 L38,-10Z', INK) + c(44, -56, 14, '#5d6b8a') + c(44, -56, 5, '#ffd22e') + r(-41, -44, 3, 24, '#dfe5f2') + p('M-84,-10 C-70,-28 -50,-14 -36,-18 L-20,-10Z', '#e5341d') + r(-6, -90, 12, 12, '#e5341d', 2) + r(-16, -72, 38, 5, '#ffd22e', 2)),
      () => g(-212, 0, rep(4, i => r(-38, -16 * (i + 1), 76, 15, ['#e5341d', '#ffd22e', '#8a2f8f', '#fff'][i], 5) + r(20, -16 * (i + 1), 18, 15, '#0002', 5))) + g(214, 0, rep(4, i => g(-33 + i * 22, 0, r(-7, -40, 14, 40, ['#ffd22e', '#e5341d', '#157a53', '#fff'][i], 2) + r(-9, -44, 18, 5, MADERA, 2) + r(-9, -5, 18, 5, MADERA, 2))))],
    8: ['#97e0c4', '#8a2f8f', '#2b9070', () => gente(0, 0, { lentes: 1, largo: 1, pelo: '#5b5560', ropa: '#1747c9', piel: 3 }) + g(-92, 0, r(-32, -62, 64, 62, INK, 7) + r(-25, -55, 50, 16, '#c3e052', 3) + t(12, -42, '360', INK, 14) + rep(9, i => r(-24 + (i % 3) * 17, -34 + (i / 3 | 0) * 11, 13, 8, i === 8 ? '#e5341d' : '#dfe5f2', 2))) + g(92, 0, p('M-40,0 L-40,-54 Q-20,-62 0,-52 Q20,-62 40,-54 L40,0 Q20,-8 0,0 Q-20,-8 -40,0Z', '#fff') + p('M0,-52 Q20,-62 40,-54 L40,0 Q20,-8 0,0Z', '#e8ecf6') + l('M-31,-44 h22 M-31,-34 h22 M-31,-24 h14 M9,-44 h22 M9,-34 h22', '#8ea0cc', 3) + t(20, -14, 'CT', '#e5341d', 17)),
      () => g(-214, 0, rep(3, i => rep(4 - i, j => el(-30 + j * 20 + i * 9, -5 - i * 9, 11, 5, '#c98a00') + el(-30 + j * 20 + i * 9, -8 - i * 9, 11, 5, '#ffd22e')))) + g(214, 0, r(-38, -44, 76, 44, '#157a53', 6) + r(-38, -30, 76, 5, '#0002') + r(-12, -34, 24, 12, '#ffd22e', 3) + l('M-18,-44 q0,-15 18,-15 q18,0 18,15', INK, 5))],
    9: ['#ecc08a', '#1747c9', '#a8743c', () => [-1, 0, 1].map(i => gente(i * 98, 0, { k: .86, ropa: ['#e5341d', '#157a53', '#8a2f8f'][i + 1], mandil: '#fff', piel: i + 1, gorro: 'paja', cinta: ['#1747c9', '#e5341d', '#157a53'][i + 1], trenzas: i !== 0 })).join('') + [-1, 0, 1].map(i => cajon(i * 98, 0, 82, 26, rep(3, j => papa(-24 + j * 24, -28, .8, j * 25)))).join('') + [-1, 0, 1].map(i => g(i * 98, -3, r(-24, -17, 48, 18, '#ffd22e', 4) + t(0, -3, 'S/ 3', '#c8201a', 14))).join(''),
      () => [-1, 1].map(s => gente(s * 204, 0, { k: .86, ropa: s < 0 ? '#ffd22e' : '#1747c9', mandil: '#fff', piel: s < 0 ? 0 : 1, gorro: 'paja' }) + cajon(s * 204, 0, 82, 26, rep(3, j => papa(-24 + j * 24, -28, .8, j * 25))) + g(s * 204, -3, r(-24, -17, 48, 18, '#ffd22e', 4) + t(0, -3, 'S/ 3', '#c8201a', 14))).join('')],
    10: ['#ff8d78', '#8a2f8f', '#b23a28', () => gente(0, 0, { ropa: INK, piel: 0, lentes: 1, brazo: [-70, -70] }) + p('M-22,-128 L-26,-154 L-12,-142 L0,-158 L12,-142 L26,-154 L22,-128Z', '#ffd22e') + p('M22,-128 L26,-154 L12,-142 L8,-128Z', '#d99a00') + c(0, -134, 3.5, '#e5341d') + p('M-10,-72 L0,-62 L10,-72 L10,-54 L0,-62 L-10,-54Z', '#e5341d') + g(-78, -78, c(0, 0, 11, 'none', 'stroke="#ffd22e" stroke-width="6"') + r(-3, 10, 6, 34, '#ffd22e', 2) + r(2, 30, 11, 5, '#ffd22e') + r(2, 38, 8, 5, '#ffd22e')) + g(88, 0, p('M-26,0 L-26,-50 Q-26,-60 -12,-64 L-12,-76 L12,-76 L12,-64 Q26,-60 26,-50 L26,0Z', '#7cc8f5') + p('M8,-64 L12,-64 Q26,-60 26,-50 L26,0 L10,0Z', '#3d93c9') + r(-13, -84, 26, 10, '#1747c9', 3) + r(-26, -44, 52, 26, '#fff') + t(0, -25, 'S/ 20', '#c8201a', 17)),
      () => g(-212, 0, r(-46, -58, 92, 48, '#ffd22e', 5) + r(-34, -10, 6, 10, MAD2) + r(28, -10, 6, 10, MAD2) + t(0, -36, 'ÚNICO', '#c8201a', 21) + t(0, -18, 'vendedor', INK, 15)) + g(212, 0, rep(3, i => r(-37 + i * 26, -30 - i * 0, 22, 30, '#7cc8f5', 4) + r(-31 + i * 26, -36, 10, 8, '#1747c9', 2)))],
    practicas: ['#c3e052', '#1747c9', '#6d9a1e', () => gente(0, 0, { trenzas: 1, ropa: '#e5341d', piel: 1, brazo: [66, -70] }) + g(70, -86, r(-5, -26, 10, 46, '#ffd22e', 2) + p('M-5,20 L5,20 L0,31Z', INK) + r(-5, -32, 10, 8, '#e5341d', 2), 1, 24) + hoja(-96, 0, .95, -5) + g(98, 0, rep(3, i => r(-36, -14 * (i + 1), 72, 13, ['#1747c9', '#8a2f8f', '#e5341d'][i], 3) + r(-36, -14 * (i + 1) + 3, 62, 3, '#fff8'))), () => hoja(-214, 0, .95, 4) + hoja(214, 0, .95, -4)],
    examenes: ['#ffa3b7', '#1747c9', '#c44b6c', () => gente(0, 0, { ropa: '#157a53', piel: 0, largo: 1, brazo: [-70, -58] }) + hoja(-86, -14, 1, -7, '20') + g(96, 0, c(0, -40, 34, INK) + c(0, -40, 27, '#fff') + l('M0,-40 L0,-58 M0,-40 L12,-34', '#e5341d', 4) + r(-6, -84, 12, 12, INK, 3)), () => hoja(-212, 0, .95, 5, '18') + hoja(212, 0, .95, -5, '19')],
    formulario: ['#86cdf8', '#8a2f8f', '#2c7fb5', () => gente(-66, 0, { ropa: '#ffd22e', piel: 2, lentes: 1, gorro: 'gorra', brazo: [48, -76] }) + g(58, 0, r(-62, -104, 128, 98, MADERA, 5) + r(-55, -97, 114, 84, '#20364a', 2) + t(2, -66, 'Qd = Qs', '#fff', 22) + t(2, -34, 'CMg = P', '#ffd22e', 22)), () => hoja(-212, 0, .95, 4) + g(212, 0, rep(3, i => r(-36, -16 * (i + 1), 72, 15, ['#e5341d', '#ffd22e', '#157a53'][i], 3)))],
    autoevaluacion: ['#ffe04a', '#e5341d', '#c29500', () => gente(-62, 0, { ropa: '#8a2f8f', piel: 3, trenzas: 1, gorro: 'paja', brazo: [40, -84] }) + g(62, -66, c(0, 0, 56, INK) + rep(8, i => `<path d="M0,0 L0,-49 A49,49 0 0 1 34.650,-34.650Z" fill="${['#e5341d', '#fff', '#1747c9', '#ffd22e'][i % 4]}" transform="rotate(${i * 45})"/>`) + c(0, 0, 10, INK) + p('M-9,-66 L9,-66 L0,-46Z', '#157a53')) + r(56, -12, 12, 12, INK), () => g(-212, 0, rep(3, i => c(-26 + i * 26, -14, 14, ['#1747c9', '#e5341d', '#157a53'][i]) + t(-26 + i * 26, -8, ['a', 'b', 'c'][i], '#fff', 17))) + cajon(212, 0, 84, 34, pila(naranja, 0, -36, 3, 27, 21, .92))],
    descargas: ['#ff9d42', '#157a53', '#c9560f', () => gente(0, 0, { gorro: 'gorra', cinta: '#157a53', ropa: '#1747c9', piel: 1 }) + [[-94, 78, 56], [94, 84, 44]].map(b => g(b[0], 0, r(-b[1] / 2, -b[2], b[1], b[2], '#d79a55', 3) + r(b[1] / 2 - 14, -b[2], 14, b[2], '#0002') + r(-7, -b[2], 14, b[2], '#f3d3a2') + r(-b[1] / 2 + 6, -18, 20, 11, '#fff', 2))).join('') + g(92, -44, r(-26, -36, 52, 36, '#d79a55', 3) + r(-6, -36, 12, 36, '#f3d3a2')), () => [-1, 1].map(s => g(s * 212, 0, r(-40, -46, 80, 46, '#d79a55', 3) + r(-7, -46, 14, 46, '#f3d3a2') + r(26, -46, 14, 46, '#0002'))).join('')]
  };

  function puesto(id, w = 340, o = {}) {
    const [, a, f, centro, lados] = E[id], h = w / 2, wide = w > 400;
    return `<svg class="puesto" viewBox="${-h} -232 ${w} 234" role="img" aria-hidden="true" focusable="false">` + r(-h + 16, -180, w - 32, 182, f) + p(`M${-h + 16},-120 H${h - 16} M${-h + 16},-60 H${h - 16}`, 'none', 'stroke="#0001" stroke-width="3"')
      + (w > 700 ? cajon(-318, 0, 84, 36, pila(naranja, 0, -38, 3, 27, 20, .9)) + cajon(318, 0, 84, 36, pila(limon, 0, -39, 4, 20, 16, .9)) : '') + (wide ? lados() : '') + centro() + r(-h + 10, -190, 11, 192, MADERA) + r(h - 21, -190, 11, 192, MAD2) + toldo(-h, -226, w, 48, a) + (o.mas || '') + r(-h, -2, w, 4, '#0003') + `</svg>`;
  }
  // Fila de productos para el pie de página
  const fila = () => `<svg viewBox="0 -74 1200 76" aria-hidden="true" preserveAspectRatio="xMidYMax slice">` + rep(12, i => { const x = 50 + i * 100; return [() => cajon(x, 0, 84, 28, pila(limon, 0, -31, 4, 20, 14, .82)), () => cajon(x, 0, 84, 28, pila(naranja, 0, -30, 3, 26, 18, .8)), () => saco(x, 0, .78), () => cajon(x, 0, 84, 28, pila(pan, 0, -33, 2, 34, 17, .82))][i % 4](); }) + `</svg>`;

  // Los colores de cada página salen de su puesto
  const color = id => ({ fondo: E[id][0], toldo: E[id][1] });
  window.Mercado = { puesto, fila, color, gente, cajon, pila, limon, naranja, papa, pan, vaso, flor, saco, toldo, letrero, r, c, p, l, t, g, el, rep, INK, MADERA, MAD2 };
})();
