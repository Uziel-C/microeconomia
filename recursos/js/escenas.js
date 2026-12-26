/* La escena que abre cada tema y las historias que acompañan la teoría.
   Los números son los de los casos de clase; los de ejemplo se avisan en el texto. */
(function () {
  const { r, c, p, l, t, g, el, rep, gente, cajon, pila, limon, naranja, papa, pan, vaso, flor, saco, toldo, INK, MADERA, MAD2 } = Mercado;
  const { escena, historia, lienzo, f } = Animar;
  const RO = 'var(--red)', AZ = 'var(--blue)', MO = 'var(--morado)', OC = 'var(--ochre)', VE = 'var(--ok)';
  const ROPA = ['#e5341d', '#157a53', '#8a2f8f', '#1747c9', '#ffd22e', '#ff8a1f'];
  const quien = (i, o = {}) => gente(0, 0, { piel: [1, 0, 2, 3, 0, 1][i % 6], ropa: ROPA[i % 6], largo: i % 2 === 0, gorro: [0, 'gorra', 'panuelo', 0, 'paja', 0][i % 6] || '', cinta: ROPA[(i + 3) % 6], ...o });
  const chapa = (x, y, s, col = '#ffd22e', tx = '#c8201a', z = 18) => { const w = String(s).length * z * .56 + 18; return r(x - w / 2, y - z * .9, w, z * 1.45, col, 5) + t(x, y + z * .22, s, tx, z); };
  const op = (s, a) => `<g opacity="${a}">${s}</g>`;
  const piso = (y, w = 600) => r(0, y, w, 6, MADERA, 2) + r(0, y + 6, w, 30, '#e9d9bd');

  /* ================= Escenas ================= */
  const S = {
    2: { titulo: 'Mueve el precio y equilibra la balanza', alt: 'Balanza con lo que se ofrece y lo que se pide', nombre: 'precio del software', min: 4, max: 12, ini: 11, rot: v => 'S/ ' + v,
      pinta(v) {
        const qd = 600 - 30 * v, qs = 120 + 30 * v, a = Math.max(-13, Math.min(13, (qd - qs) / 18)), rad = a * Math.PI / 180, dx = 170 * Math.cos(rad), dy = 170 * Math.sin(rad);
        const plato = (x, y, dentro, n, col, tx) => g(x, y, l('M0,0 L-66,74 M0,0 L66,74', INK, 3) + dentro + p('M-84,74 L84,74 Q66,104 0,104 Q-66,104 -84,74Z', '#dfe5f2') + p('M84,74 Q66,104 0,104 Q40,98 54,74Z', '#aab6cf') + chapa(0, 128, n, col, tx, 19));
        const caja = (x, y) => r(x - 13, y - 21, 26, 20, '#1747c9', 3) + r(x - 13, y - 21, 7, 20, '#0f349b', 3) + r(x - 3, y - 15, 12, 3, '#ffd22e');
        const ns = Math.round(qs / 40), nd = Math.round(qd / 40);
        const cajas = rep(ns, i => caja(-42 + (i % 4) * 28, 74 - (i / 4 | 0) * 22));
        const gent = rep(nd, i => g(-48 + (i % 5) * 24 + (i / 5 | 0) * 12, 76 - (i / 5 | 0) * 24, c(0, -26, 9, ['#c98a5e', '#8a5230', '#d9a077'][i % 3]) + p('M-12,0 C-12,-14 -7,-18 0,-18 C7,-18 12,-14 12,0Z', ROPA[i % 6])));
        return piso(292) + r(280, 60, 40, 232, '#c8201a', 6) + r(306, 60, 14, 232, '#a11712', 6) + r(230, 272, 140, 22, '#a11712', 6)
          + `<g transform="translate(300 62) rotate(${a})">` + r(-178, -7, 356, 14, '#a11712', 7) + '</g>' + c(300, 62, 17, '#ffd22e') + c(300, 62, 7, '#c8201a')
          + plato(300 - dx, 62 - dy, cajas, 'se ofrecen ' + f(Math.round(qs)), '#1747c9', '#fff') + plato(300 + dx, 62 + dy, gent, 'se piden ' + f(Math.round(qd)), '#e5341d', '#fff');
      }, alto: 330,
      dice(v) { const d = 600 - 30 * v, s = 120 + 30 * v; return v === 8 ? '<b>Equilibrio.</b> A S/ 8 se piden 360 licencias y se ofrecen 360. La balanza queda quieta.' : v > 8 ? `<b>Exceso de oferta.</b> Se ofrecen ${s - d} licencias más de las que se piden: pesa más el lado de los vendedores.` : `<b>Escasez.</b> Se piden ${d - s} licencias más de las que hay: pesa más el lado de los compradores.`; } },

    3: { titulo: '¿Cuántas bebidas te cuesta cada pizza?', alt: 'Quince botellas y hasta cinco pizzas', nombre: 'pizzas producidas (millones)', min: 0, max: 5, ini: 2, rot: v => v + (v === 1 ? ' pizza' : ' pizzas'),
      pinta(v, meta) {
        const B = [15, 14, 12, 9, 5, 0], k = Math.round(v), q = B[k], ant = k ? B[k - 1] : 15;
        const bot = (x, y, e) => g(x, y, p('M-10,0 L-10,-36 Q-10,-44 -5,-48 L-5,-58 L5,-58 L5,-48 Q10,-44 10,-36 L10,0Z', e === 0 ? '#7a3b1d' : 'none', e === 0 ? '' : `stroke="${e === 1 ? '#e5341d' : '#b9a88c'}" stroke-width="2.5" stroke-dasharray="4 4"`) + (e === 0 ? r(-10, -32, 20, 15, '#e5341d') + r(-5, -62, 10, 6, '#ffd22e', 2) + r(5, -44, 5, 44, '#0002') : ''));
        const pizza = (x, y) => g(x, y, c(0, 0, 38, '#d98a35') + c(0, 0, 32, '#ffd76a') + p('M0,-32 A32,32 0 0 1 0,32 A46,46 0 0 0 0,-32Z', '#0001') + [[-12, -12], [12, -8], [-4, 12], [16, 14], [-18, 8]].map(z => c(z[0], z[1], 6.5, '#c8201a')).join('') + l('M-20,-6 l6,3 M4,-20 l5,5 M6,2 l7,2', '#3f9b45', 3.4));
        return rep(3, f1 => r(20, 98 + f1 * 78, 250, 8, MADERA, 2) + rep(5, i => { const n = f1 * 5 + i; return bot(46 + i * 49, 98 + f1 * 78, n < q ? 0 : n < ant ? 1 : 2); }))
          + r(20, 20, 8, 264, MAD2, 2) + r(262, 20, 8, 264, MAD2, 2) + rep(5, i => { const x = 346 + (i % 3) * 92 + (i > 2 ? 46 : 0), y = i > 2 ? 206 : 102; return c(x, y, 38, '#0000000d') + (i < k ? pizza(x, y) : l(`M${x - 34},${y} a34,34 0 1 0 68,0 a34,34 0 1 0 -68,0`, '#d8c7a8', 2.5, 'stroke-dasharray="5 6"')); });
      }, alto: 296,
      dice(v) { const B = [15, 14, 12, 9, 5, 0]; return v === 0 ? 'Con todo dedicado a las bebidas salen <b>15 millones</b> y ninguna pizza.' : `La pizza número ${v} cuesta <b>${B[v - 1] - B[v]} ${B[v - 1] - B[v] === 1 ? 'bebida' : 'bebidas'}</b> (de ${B[v - 1]} a ${B[v]}). ${v === 1 ? 'La primera sale barata.' : 'Cada pizza extra cuesta más que la anterior: eso es el costo marginal creciente.'}`; } },

    4: { titulo: '¿Quién decide el precio aquí?', alt: 'Puestos de un mercado según su estructura', nombre: 'tipo de mercado', ini: 0, botones: ['Perfecta', 'Monopolística', 'Oligopolio', 'Monopolio'],
      pinta(v, k) {
        const mini = (x, y, z, a, b, prod) => g(x, y, r(-34, -34, 68, 40, '#f3e6cf') + prod + r(-34, 0, 68, 22, b, 2) + r(-34, 16, 68, 6, '#0002') + p('M-32,-62 L32,-62 L40,-36 L-40,-36Z', a) + rep(5, i => p(`M${-40 + i * 16},-36 h16 a8,7 0 0 1 -16,0Z`, i % 2 ? '#fff' : a)) + rep(2, i => p(`M${-19.2 + i * 25.6},-62 h12.8 l3.2,26 h-16Z`, '#ffffffd9')), z);
        const pr = i => [pila(papa, 0, -8, 3, 20, 11, .56), pila(naranja, 0, -10, 3, 19, 14, .6), pila(limon, 0, -8, 3, 20, 12, .72), pila(pan, 0, -6, 2, 28, 10, .58)][i % 4];
        let s;
        if (k === 0) s = rep(10, i => mini(66 + (i % 5) * 117, 82 + (i / 5 | 0) * 104, .98, '#1747c9', '#ffd22e', pr(0)));
        else if (k === 1) s = rep(10, i => mini(66 + (i % 5) * 117, 82 + (i / 5 | 0) * 104, .98, ROPA[(i * 5 + 1) % 6 === 4 ? 0 : (i * 5 + 1) % 6], ['#ffd22e', '#fff', '#ffa3b7', '#c3e052'][i % 4], pr(i)));
        else if (k === 2) s = rep(3, i => mini(112 + i * 188, 142, 2, ['#e5341d', '#1747c9', '#157a53'][i], '#ffd22e', pr(1)));
        else s = g(300, 172, '', 1) + mini(300, 152, 2.7, '#8a2f8f', '#ffd22e', p('M-13,-14 L-15,-30 L-7,-23 L0,-32 L7,-23 L15,-30 L13,-14Z', '#f0b400') + c(0, -18, 2.4, '#e5341d'));
        const poder = [.04, .3, .66, 1], a = Math.floor(v), b = Math.ceil(v), w = poder[a] + (poder[b] - poder[a]) * (v - a);
        return s + t(92, 266, 'Poder sobre el precio', '#1b2340', 17, '') + r(190, 252, 390, 20, '#e4d8c2', 10) + r(190, 252, Math.max(20, 390 * w), 20, w > .6 ? '#e5341d' : w > .2 ? '#ff8a1f' : '#157a53', 10);
      }, alto: 284,
      dice: k => ['<b>Competencia perfecta.</b> Muchos puestos venden lo mismo. Si uno sube el precio, le compran al del costado: nadie decide el precio.', '<b>Competencia monopolística.</b> También son muchos, pero cada uno ofrece algo distinto. Eso le da un poquito de poder sobre su precio.', '<b>Oligopolio.</b> Son pocos y grandes. Cada uno vigila lo que hacen los otros antes de mover su precio.', '<b>Monopolio.</b> Hay un solo vendedor y ningún sustituto cercano: él fija el precio.'][k] },

    5: { titulo: '¿Cuánto vale el siguiente vaso?', alt: 'Vasos de jugo y la satisfacción que da cada uno', nombre: 'vasos que tomas', min: 1, max: 6, ini: 3, rot: v => v + (v === 1 ? ' vaso' : ' vasos'),
      pinta(v, k) {
        const U = [10, 7, 4, 2, 0, -2];
        return r(186, 197, 404, 65, '#f3e3c6') + piso(262) + g(92, 262, gente(0, 0, { piel: 0, largo: 1, ropa: '#1747c9', triste: k > 4, gorro: 'panuelo' }), 1.36) + (k > 4 ? g(140, 92, p('M0,0 q10,14 0,20 q-10,-6 0,-20Z', '#7cc8f5')) : '')
          + l('M184,196 H590', '#c9b48f', 2.5) + rep(6, i => {
            const x = 222 + i * 68, a = Math.max(0, Math.min(1, v - i)), h = U[i] * 13 * a, on = i < k;
            return (on ? '' : '') + vaso(x, 262, on ? .12 : .95, '#ff8a1f', .84) + (h > 0 ? r(x - 21, 196 - h, 42, h, i === k - 1 ? '#e5341d' : '#ffb000', 5) : h < 0 ? r(x - 21, 197, 42, -h, '#8a2f8f', 4) : '') + (on ? t(x, U[i] > 0 ? 188 - U[i] * 13 : U[i] < 0 ? 186 : 188, (U[i] > 0 ? '+' : U[i] < 0 ? '−' : '') + Math.abs(U[i]), '#1b2340', 21) : '');
          }) + t(390, 24, 'Satisfacción que agrega cada vaso', '#1b2340', 17);
      }, alto: 296,
      dice(v) { const U = [10, 7, 4, 2, 0, -2], s = U.slice(0, v).reduce((a, b) => a + b, 0); return `<b>Total: ${s} puntos.</b> ` + ['El primer vaso, con sed, es el que más vale.', 'El segundo todavía cae bien, pero ya vale menos que el primero.', 'El tercero agrega 4 puntos: menos de la mitad que el primero.', 'El cuarto casi no agrega nada.', 'El quinto agrega cero: aquí tu satisfacción total es la máxima.', 'El sexto te cae mal y resta 2.'][v - 1] + ' <small>(puntos de ejemplo)</small>'; } },

    6: { titulo: 'Sube el precio: ¿quién pierde a sus clientes?', alt: 'Gaseosas de una marca y bolsas de sal que se siguen vendiendo', nombre: 'precio de ambos productos', min: 4, max: 7, ini: 5, rot: v => 'S/ ' + v,
      pinta(v, k) {
        const G = [12, 9, 6, 3][k - 4], Z = [12, 11, 11, 10][k - 4];
        const lata = e => e ? r(-13, -44, 26, 44, '#e5341d', 5) + r(5, -44, 8, 44, '#0002', 4) + r(-13, -30, 26, 12, '#fff') + r(-10, -47, 20, 5, '#dfe5f2', 2) : r(-13, -44, 26, 44, 'none', 5, 'stroke="#c9b48f" stroke-width="2.5" stroke-dasharray="4 5"');
        const sal = e => e ? p('M-15,0 L-13,-42 L13,-42 L15,0Z', '#fff') + p('M4,-42 L13,-42 L15,0 L6,0Z', '#dfe5f2') + r(-12, -30, 24, 16, '#1747c9', 2) + t(0, -17, 'SAL', '#fff', 11) : p('M-15,0 L-13,-42 L13,-42 L15,0Z', 'none', 'stroke="#c9b48f" stroke-width="2.5" stroke-dasharray="4 5"');
        const estante = (x, tit, n, d) => g(x, 0, r(0, 36, 276, 214, '#f6ead3', 8) + t(138, 26, tit, '#1b2340', 18) + rep(3, a => r(0, 98 + a * 70, 276, 8, MADERA, 2) + rep(4, i => g(44 + i * 62, 98 + a * 70, d(a * 4 + i < n)))));
        return estante(12, 'Una marca de gaseosa', G, lata) + estante(312, 'Sal', Z, sal) + chapa(150, 272, `${G} vendidas · ingreso S/ ${G * k}`, '#e5341d', '#fff', 17) + chapa(450, 272, `${Z} vendidas · ingreso S/ ${Z * k}`, '#1747c9', '#fff', 17);
      }, alto: 292,
      dice: v => (v === 4 ? 'A S/ 4 las dos venden 12 unidades. Sube el precio y mira qué pasa.' : v === 5 ? '<b>La gaseosa</b> ya perdió 3 clientes: hay muchas otras marcas. <b>La sal</b> casi no se mueve.' : v === 6 ? '<b>Demanda elástica:</b> la gaseosa vende la mitad y su ingreso cae. <b>Demanda inelástica:</b> la sal vende casi lo mismo y su ingreso sube.' : 'Mismo aumento, resultado opuesto: la gaseosa ingresa <b>S/ 21</b> y la sal, <b>S/ 70</b>. Eso mide la elasticidad.') + ' <small>(cantidades de ejemplo)</small>' },

    7: { titulo: 'Contrata uno más: ¿cuánto aporta?', alt: 'Trabajadores en un taller con diez máquinas y lo que aporta cada uno', nombre: 'trabajadores', min: 1, max: 10, ini: 3, rot: v => v + (v === 1 ? ' trabajador' : ' trabajadores'),
      pinta(v, k) {
        const M = [10, 20, 30, 20, 15, 13, 4, 0, -4, -8];
        return t(300, 22, 'Unidades que agrega cada trabajador', '#1b2340', 17) + l('M14,152 H586', '#c9b48f', 2.5) + rep(10, i => {
          const x = 44 + i * 57, a = Math.max(0, Math.min(1, v - i)), h = M[i] * 3.4 * a, on = i < k;
          return (h > 0 ? r(x - 18, 152 - h, 36, h, i === k - 1 ? '#e5341d' : '#ffb000', 5) : h < 0 ? r(x - 18, 153, 36, -h * .8, '#8a2f8f', 4) : '') + (on ? t(x, M[i] > 0 ? 144 - M[i] * 3.4 : 144, (M[i] > 0 ? '+' : M[i] < 0 ? '−' : '') + Math.abs(M[i]), '#1b2340', 18) : '')
            + op(g(x, 262, quien(i, { triste: M[i] <= 0, gorro: 'gorra', cinta: '#1747c9', largo: 0 }), .53), on ? 1 : .13);
        }) + piso(262);
      }, alto: 296,
      dice(v) { const T = [10, 30, 60, 80, 95, 108, 112, 112, 108, 100][v - 1]; return `<b>Producción total: ${T}.</b> ` + (v < 3 ? 'Se reparten el trabajo y cada uno rinde más que el anterior.' : v === 3 ? 'El tercero es el que más aporta: 30 unidades.' : v === 4 ? 'Aquí el promedio por trabajador es el más alto (20): es el óptimo técnico.' : v < 8 ? 'Todavía suma, pero cada vez menos: las máquinas son las mismas.' : v === 8 ? 'El octavo no agrega nada: es el máximo de producción.' : 'Ya se estorban: contratar uno más hace bajar la producción.'); } },

    8: { titulo: 'Reparte el alquiler entre más unidades', alt: 'Costo por unidad dividido en alquiler y salarios', nombre: 'trabajadores contratados', min: 1, max: 7, ini: 2, rot: v => v + (v === 1 ? ' trabajador' : ' trabajadores'),
      pinta(v, k) {
        const Q = [20, 50, 90, 120, 140, 150, 155], i = Math.floor(v), u = v - i, q = Q[i - 1] + ((Q[i] ?? Q[i - 1]) - Q[i - 1]) * u, cf = 200 / q, cv = 100 * v / q, e = 14;
        const n = Math.round(q / 5);
        return piso(262) + rep(n, j => { const x = 26 + (j % 8) * 33, y = 262 - (j / 8 | 0) * 30; return r(x, y - 28, 31, 28, '#d79a55', 2) + r(x + 12, y - 28, 7, 28, '#f3d3a2') + r(x + 24, y - 28, 7, 28, '#0002'); })
          + t(156, 262 - Math.ceil(n / 8) * 30 - 14, f(Math.round(q)) + ' unidades al día', '#1b2340', 19) + r(396, 262 - cf * e - cv * e, 96, cf * e, '#8a2f8f') + r(396, 262 - cv * e, 96, cv * e, '#1747c9') + r(470, 262 - (cf + cv) * e, 22, (cf + cv) * e, '#0002')
          + t(384, 262 - cv * e - cf * e / 2 + 6, 'Alquiler', '#8a2f8f', 17, 'style="text-anchor:end"') + t(384, 262 - cv * e / 2 + 6, 'Salarios', '#1747c9', 17, 'style="text-anchor:end"') + chapa(444, 250 - (cf + cv) * e - 6, 'S/ ' + Graf.fmt2(200 / Q[k - 1] + 100 * k / Q[k - 1]), '#ffd22e', '#c8201a', 22)
          + t(546, 262 - cv * e - cf * e / 2 + 6, Graf.fmt2(cf), '#8a2f8f', 17) + t(546, 262 - cv * e / 2 + 6, Graf.fmt2(cv), '#1747c9', 17);
      }, alto: 296,
      dice(v) { return ['Con solo 20 unidades, cada una carga S/ 10 de alquiler: sale carísima.', 'Con 50 unidades el alquiler ya se reparte más.', 'El alquiler por unidad sigue bajando: ahora es S/ 2,22.', 'Cada unidad cuesta S/ 5: es el costo promedio más bajo.', 'Sigue en S/ 5: lo que ahorras en alquiler lo gastas en salarios.', 'El costo promedio vuelve a subir: el sexto trabajador agrega pocas unidades.', 'El alquiler por unidad casi no baja, pero los salarios pesan cada vez más. Por eso la curva tiene forma de U.'][v - 1] + ' <small>(alquiler S/ 200, salario S/ 100)</small>'; } },

    9: { titulo: 'Vendes las mismas papas que todos. ¿A cuánto?', alt: 'Tres puestos de papas y sus clientes', nombre: 'tu precio por kilo', min: 2, max: 4, ini: 3, rot: v => 'S/ ' + v,
      pinta(v, k) {
        const N = k === 3 ? [3, 3, 3] : k === 4 ? [5, 0, 4] : [1, 7, 1];
        const pu = (x, tu) => g(x, 0, r(-78, 66, 156, 84, '#a8743c') + g(0, 150, gente(0, 0, { piel: tu ? 0 : 1, ropa: tu ? '#e5341d' : '#157a53', mandil: '#fff', gorro: 'paja', cinta: '#1747c9', triste: tu && k !== 3 }), .66) + g(-48, 150, saco(0, 0, .5)) + g(48, 150, saco(0, 0, .5)) + r(-84, 146, 168, 12, MADERA, 3) + toldo(-88, 22, 176, 40, tu ? '#e5341d' : '#1747c9') + chapa(0, 168, 'S/ ' + (tu ? k : 3), '#ffd22e', '#c8201a', 21));
        let s = pu(102) + pu(300, 1) + pu(498) + piso(286), n = 0;
        [102, 300, 498].forEach((x, j) => { for (let i = 0; i < N[j]; i++) { const a = N[j], d = Math.min(34, 170 / Math.max(1, a)); s += g(x + (i - (a - 1) / 2) * d, 286, quien(n++), .5); } });
        return s + t(300, 6, 'Tu puesto', '#c8201a', 17);
      }, alto: 332, y0: -14,
      dice: v => ({ 2: '<b>Vendes a S/ 2 lo que igual podías vender a S/ 3.</b> A ese precio ya vendías todo lo que querías, así que solo regalas S/ 1 por kilo.', 3: '<b>Vendes al precio del mercado.</b> No lo elegiste tú: lo tomas. Lo único que decides es cuántos kilos llevar.', 4: '<b>Te quedaste sin clientes.</b> Tu papa es idéntica, así que nadie paga S/ 1 más. Por eso eres tomador de precios.' }[v]) },

    10: { titulo: 'Eres el único que vende agua. ¿A qué precio?', alt: 'Ocho clientes con lo máximo que pagarían y el precio del monopolista', nombre: 'precio de la botella', min: 1, max: 8, ini: 3, rot: v => 'S/ ' + v,
      pinta(v, k) {
        const n = 9 - k, b = (v - 1) * (9 - v);
        const bot = p('M-9,0 L-9,-22 Q-9,-27 -4,-29 L-4,-34 L4,-34 L4,-29 Q9,-27 9,-22 L9,0Z', '#7cc8f5') + r(-5, -38, 10, 5, '#1747c9', 2) + r(-9, -19, 18, 9, '#fff');
        return t(300, 22, 'Lo máximo que pagaría cada cliente', '#1b2340', 17) + rep(8, i => { const w = 8 - i, si = w >= k, x = 46 + i * 72.5, perd = !si && w > 1; return g(x, 214, quien(i, { triste: !si }), .74) + chapa(x, 62, 'S/ ' + w, si ? '#ffd22e' : perd ? '#8a2f8f' : '#dfe5f2', si ? '#c8201a' : perd ? '#fff' : '#4d5674', 17) + (si ? g(x + 22, 212, bot) : ''); })
          + piso(214) + t(62, 282, 'Ganancia', '#1b2340', 18) + r(116, 266, 400, 22, '#e4d8c2', 11) + r(116, 266, Math.max(22, 25 * b), 22, Math.round(b * 10) / 10 >= 16 ? '#157a53' : '#ff8a1f', 11) + t(556, 284, 'S/ ' + (k - 1) * n, '#1b2340', 21);
      }, alto: 300,
      dice(v) { const n = 9 - v, b = (v - 1) * n, x = Math.max(0, 8 - n - (v > 1 ? 1 : 0)) + (v > 1 ? 0 : 0); return `Vendes <b>${n}</b> ${n === 1 ? 'botella' : 'botellas'} y ganas <b>S/ ${b}</b>. ` + (v === 1 ? 'Es el precio de competencia: igual al costo (S/ 1). Todos compran y no ganas nada.' : v === 5 ? `Es tu máximo. Pero ${x} clientes (en morado) pagarían más de lo que cuesta la botella y se van sin agua: esa es la pérdida de eficiencia.` : v < 5 ? 'Si subes un poco el precio pierdes un cliente, pero ganas más con los que quedan.' : 'Te pasaste: pierdes demasiados clientes. Baja el precio.') + ' <small>(cada botella te cuesta S/ 1)</small>'; } }
  };

  // Tema 1: una bolsa, diez soles y más antojos que plata
  function escasez(caja) {
    const I = [['Pan', 3, () => pila(pan, 0, -10, 3, 26, 15, .74)], ['Papas', 2, () => pila(papa, 0, -10, 3, 26, 15, .8)], ['Jugo', 5, () => vaso(0, 0, 1, '#ff8a1f', .95)], ['Flores', 4, () => rep(3, i => flor(-20 + i * 20, -52 - (i % 2) * 10, ['#e5341d', '#fff', '#8a2f8f'][i], .8)) + p('M-26,-22 L26,-22 L20,0 L-20,0Z', '#1747c9')], ['Limones', 4, () => pila(limon, 0, -10, 4, 21, 15, .88)]], T = 10;
    const en = new Set([0, 2]);
    caja.innerHTML = `<h2>Tienes S/ 10. ¿Qué te llevas?</h2><svg viewBox="0 0 600 292" role="img" aria-label="Cinco productos, tu bolsa y tus diez soles"></svg><div class="mando" role="group" aria-label="Elige qué comprar">${I.map((x, i) => `<button type="button" class="op" data-i="${i}">${x[0]} S/ ${x[1]}</button>`).join('')}</div><p class="dice" role="status"></p>`;
    const svg = caja.querySelector('svg'), dice = caja.querySelector('.dice');
    const pinta = msg => {
      const g0 = [...en].reduce((a, i) => a + I[i][1], 0), q = T - g0;
      svg.innerHTML = rep(5, i => { const x = 62 + i * 119, si = en.has(i); return r(x - 54, 10, 108, 130, si ? '#ffe27a' : '#f6ead3', 10) + op(g(x, 104, I[i][2]()), si || I[i][1] <= q ? 1 : .32) + r(x - 54, 104, 108, 8, MADERA) + chapa(x, 128, 'S/ ' + I[i][1], si ? '#157a53' : '#fff', si ? '#fff' : '#1b2340', 17); })
        + t(300, 176, 'Tus diez soles', '#1b2340', 17) + rep(10, i => { const x = 66 + i * 52, u = i >= q; return u ? c(x, 212, 20, 'none', 'stroke="#c9b48f" stroke-width="2.5" stroke-dasharray="4 5"') : c(x, 214, 21, '#c98a00') + c(x, 211, 21, '#ffd22e') + c(x, 211, 15, '#f0b400') + t(x, 218, 'S/', '#7a4b00', 15); }) + t(300, 272, `Gastaste S/ ${g0} · Te quedan S/ ${q}`, '#1b2340', 20);
      caja.querySelectorAll('.op').forEach((b, i) => b.setAttribute('aria-pressed', en.has(i)));
      const falta = I.filter((_, i) => !en.has(i)).map(x => x[0].toLowerCase());
      dice.innerHTML = '<span>' + (msg || (falta.length ? `Te quedas sin ${falta.join(', ').replace(/, ([^,]*)$/, ' y $1')}. Llevarlo todo costaría <b>S/ 18</b> y tienes 10: por eso hay que <b>elegir</b>.` : '')) + '</span>';
    };
    caja.addEventListener('click', e => {
      const b = e.target.closest('.op'); if (!b) return; const i = +b.dataset.i, g0 = [...en].reduce((a, j) => a + I[j][1], 0);
      if (en.has(i)) { en.delete(i); pinta(); } else if (g0 + I[i][1] <= T) { en.add(i); pinta(); } else pinta(`<b>No alcanza.</b> ${I[i][0]} cuesta S/ ${I[i][1]} y te quedan S/ ${T - g0}. Para llevarlo tienes que devolver algo: ese es su costo de oportunidad.`);
    });
    pinta();
  }

  /* ================= Historias ================= */
  const sale = (a, b) => ({ [a]: b });
  const H = {};

  // Tema 1: el flujo circular con cosas que de verdad se mueven
  H.flujo = {
    alt: 'Flujo circular entre familias y empresas', base: { t: 0, f: 0, s: 0, b: 0, g: 0, e: 0 },
    dibuja(s, W, H0) {
      const k = Math.min(W / 560, H0 / 520), cx = (W - 560 * k) / 2, cy = (H0 - 520 * k) / 2, mv = (n, a, col, y, izq, tit, dib) => {
        if (a < .01) return '';
        return `<g opacity="${a}">` + r(140, y - 5, 280, 10, col, 5, 'opacity=".22"') + p(izq ? `M142,${y} l22,-14 v28Z` : `M418,${y} l-22,-14 v28Z`, col) + rep(3, i => `<g class="va ${izq ? 'vi' : 'vd'}" style="animation-delay:${-i * 1.6}s"><g transform="translate(${izq ? 400 : 160} ${y})">${dib}</g></g>`) + t(280, y - 27, tit, col, 18) + '</g>';
      };
      const mon = c(0, 2, 15, '#c98a00') + c(0, 0, 15, '#ffd22e') + t(0, 5, 'S/', '#7a4b00', 13), herr = c(0, -9, 8, '#c98a5e') + p('M-14,15 C-14,0 -8,-3 0,-3 C8,-3 14,0 14,15Z', '#157a53') + r(-10, -20, 20, 7, '#ffd22e', 3);
      return `<g transform="translate(${cx} ${cy}) scale(${k})">` + mv('b', s.b, OC, 44, false, 'Bienes y servicios', pan(0, 0, .8)) + mv('g', s.g, VE, 122, true, 'Gasto', mon) + mv('t', s.t, AZ, 400, true, 'Trabajo, tierra y capital', herr) + mv('s', s.s, VE, 478, false, 'Salarios, alquileres y beneficios', mon)
        + g(68, 276, r(-60, -88, 120, 96, '#e8921c') + g(0, 0, gente(0, 0, { gorro: 'chef', ropa: '#fff', mandil: '#8a2f8f', piel: 3 }), .58) + r(-64, -4, 128, 34, MADERA, 3) + toldo(-68, -122, 136, 34, '#8a2f8f') + t(0, 20, 'Empresas', '#fff', 19))
        + g(492, 276, g(-30, 0, quien(0), .56) + g(32, 0, quien(1), .56) + g(0, 8, quien(3), .44) + r(-64, 0, 128, 30, '#1747c9', 6) + t(0, 21, 'Familias', '#fff', 19))
        + (s.e > .01 ? `<g opacity="${s.e}" transform="translate(0 22)">` + r(216, 196, 128, 74, '#ffd22e', 10) + t(280, 226, 'Estado', '#1b2340', 21) + t(280, 250, 'cobra y devuelve', '#1b2340', 14) + l('M150,222 H206 M206,222 l-9,-6 M206,222 l-9,6 M410,222 H354 M354,222 l9,-6 M354,222 l9,6', RO, 4) + l('M206,246 H150 M150,246 l9,-6 M150,246 l9,6 M354,246 H410 M410,246 l-9,-6 M410,246 l-9,6', VE, 4) + t(178, 210, 'impuestos', RO, 13) + t(382, 210, 'impuestos', RO, 13) + t(178, 268, 'subsidios', VE, 13) + t(383, 268, 'transfer.', VE, 13) + '</g>' : '') + '</g>';
    },
    pasos: [
      { t: 'Las familias ponen el trabajo', p: 'También son dueñas de la tierra y del capital. Todo eso va hacia las empresas por el <strong>mercado de factores</strong>.', s: { t: 1 } },
      { t: 'Las empresas pagan por él', p: 'A cambio entregan salarios, alquileres y beneficios. El dinero viaja en <strong>sentido contrario</strong> al trabajo.', s: { s: 1 } },
      { t: 'Con esos factores producen', p: 'El pan sale de la empresa y llega a las familias por el <strong>mercado de bienes y servicios</strong>.', s: { b: 1 } },
      { t: 'Y las familias gastan', p: 'Pagan con lo mismo que ganaron. El dinero vuelve a la empresa y el círculo se cierra: por eso se llama <strong>flujo circular</strong>.', s: { g: 1 } },
      { t: 'El Estado está en el medio', p: 'Cobra impuestos a los dos, y devuelve subsidios a las empresas y transferencias a las familias.', s: { e: 1 } }
    ]
  };

  H.equilibrio = {
    alt: 'Demanda y oferta del software con el precio que sube y baja hasta el equilibrio', base: { d: 0, o: 0, e: 0, P: 8, pr: 0, gap: 0 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 640], y: [0, 20] }).ejes([0, 200, 400, 600], [0, 4, 8, 12, 16, 20]), qd = 600 - 30 * s.P, qs = 120 + 30 * s.P;
      L.curva(q => (600 - q) / 30, RO, { a: s.d, hasta: 600, n: 'D', dy: -14, dx: 4 }).curva(q => (q - 120) / 30, AZ, { a: s.o, de: 120, hasta: 640, n: 'S', dy: -8, dx: 2 });
      L.linea(0, s.P, 640, s.P, OC, s.pr, 3, true);
      if (Math.abs(qs - qd) > 6) L.mide(Math.min(qd, qs), s.P, Math.max(qd, qs), s.P, (qs > qd ? 'sobran ' : 'faltan ') + f(Math.round(Math.abs(qs - qd))), qs > qd ? MO : RO, s.gap, qs > qd ? -14 : 28);
      L.punto(qd, s.P, '', { c: RO, a: s.pr }).punto(qs, s.P, '', { c: AZ, a: s.pr });
      L.punto(360, 8, 'E (360; 8)', { a: s.e, g: 1, dx: 18 }).precio(s.P, 'S/ ' + f(Math.round(s.P * 10) / 10), s.pr);
      return L.s;
    },
    pasos: [
      { t: 'Los compradores', p: 'Q<sub>d</sub> = 600 − 30P. Si el precio baja, quieren más licencias: por eso la demanda va <strong>hacia abajo</strong>.', s: { d: 1 } },
      { t: 'Los vendedores', p: 'Q<sub>s</sub> = 120 + 30P. Si el precio sube, les conviene ofrecer más: la oferta va <strong>hacia arriba</strong>.', s: { o: 1 } },
      { t: 'El único punto en común', p: 'Se cruzan en P = 8 y Q = 360. Solo ahí todos encuentran lo que buscan.', s: { e: 1 } },
      { t: '¿Y si el precio es S/ 12?', p: 'Se ofrecen 480 y se piden 240: <strong>sobran 240</strong>. Los vendedores se quedan con licencias guardadas.', s: { pr: 1, P: 12, gap: 1 } },
      { t: 'Entonces bajan el precio', p: 'Con cada rebaja aparecen compradores y se retiran vendedores, hasta volver a S/ 8.', s: { P: 8 } },
      { t: '¿Y si es S/ 6?', p: 'Se piden 420 y solo hay 300: <strong>faltan 120</strong>. Los compradores compiten y el precio sube otra vez hacia S/ 8.', s: { P: 6 } }
    ]
  };

  const FP = [[0, 15], [2, 14], [4, 12], [6, 9], [8, 5], [10, 0]], fpp = (x, k = 1) => { x /= k; if (x > 10) return NaN; const i = Math.max(0, Math.min(4, Math.floor(x / 2))); return k * (FP[i][1] + (FP[i + 1][1] - FP[i][1]) * (x - FP[i][0]) / 2); };
  H.fpp = {
    alt: 'Frontera de posibilidades de espectáculos y comidas', base: { a: 1, k: 1, c: 0, u: 0, f: 0, x: 4, co: 0, d: 2, viejo: 0 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 13], y: [0, 19], xl: 'Espectáculos', yl: 'Comidas' }).ejes([0, 2, 4, 6, 8, 10, 12], [0, 5, 10, 15]), P = [];
      for (let i = 0; i <= 40; i++) P.push([10 * s.k * i / 40, fpp(10 * s.k * i / 40 - 1e-9, s.k)]);
      L.area([[0, 0], ...P], MO, .13);
      if (s.viejo > .01) L.curva(x => fpp(x - 1e-9), MO, { a: s.viejo * .5, dash: 1, hasta: 10 });
      L.curva(x => fpp(x - 1e-9, s.k), MO, { hasta: 10 * s.k, n: 'FPP', dy: -12, dx: 2 });
      const y1 = fpp(s.x), y2 = fpp(s.x + s.d - 1e-9);
      if (s.co > .01) L.linea(s.x, y1, s.x, y2, RO, s.co, 5).linea(s.x, y2, s.x + s.d, y2, VE, s.co, 5).txt(s.x - .25, (y1 + y2) / 2 - .3, '−' + f(Math.round(y1 - y2)) + ' comidas', RO, s.co, 'end').txt(s.x + s.d / 2, y2 - 1.5, '+2', VE, s.co).punto(s.x + s.d, y2, '', { a: s.co, c: MO });
      L.punto(4, 12, s.co > .5 ? '' : 'C: eficiente', { a: s.c, c: MO, dy: -8, dx: 14 }).punto(4, 9, 'U: ineficiente', { a: s.u, c: OC }).punto(4, 14, s.k > 1.1 ? 'F: ya se puede' : 'F: inalcanzable', { a: s.f, c: s.k > 1.1 ? VE : RO, dy: s.k > 1.1 ? 24 : -6, dx: s.k > 1.1 ? 10 : 14 });
      return L.s;
    },
    pasos: [
      { t: 'El límite de lo posible', p: 'Con los recursos de hoy puedes hacer 15 comidas, 10 espectáculos o cualquier mezcla <strong>dentro</strong> de la zona pintada.', s: {} },
      { t: 'Sobre la curva', p: 'En C (4 espectáculos y 12 comidas) usas todo lo que tienes. Es un punto <strong>eficiente</strong>.', s: { c: 1 } },
      { t: 'Por dentro', p: 'En U haces los mismos 4 espectáculos con solo 9 comidas: hay recursos parados. Es <strong>ineficiente</strong>.', s: { u: 1 } },
      { t: 'Por fuera', p: 'F (4; 14) suena bien, pero hoy no alcanza: es <strong>inalcanzable</strong>.', s: { f: 1 } },
      { t: 'Moverse cuesta', p: 'Pasar de 4 a 6 espectáculos te obliga a dejar <strong>3 comidas</strong>. Ese es su costo de oportunidad.', s: { u: 0, f: 0, co: 1 } },
      { t: 'Y cada vez cuesta más', p: 'Los dos últimos espectáculos (de 8 a 10) cuestan <strong>5 comidas</strong>. Por eso la curva es abombada.', s: { x: 8, c: 0 } },
      { t: 'Si mejora la tecnología', p: 'La frontera entera se expande y F, que era imposible, ahora queda <strong>dentro</strong>.', s: { co: 0, k: 1.2, viejo: 1, f: 1 } }
    ]
  };

  H.externalidad = {
    alt: 'Costo privado, costo social e impuesto por contaminar', base: { hs: 0, e1: 1, e2: 0, da: 0, im: 0 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 14], y: [0, 20] }).ejes([0, 7, 9], [0, 11, 13]);
      L.area([[7, 13], [9, 15], [9, 11]], RO, .35 * s.da);
      L.curva(q => 20 - q, RO, { hasta: 14, n: 'D', dy: -10 }).curva(q => 2 + q, AZ, { n: s.im > .5 ? 'S sin impuesto' : 'S', dx: s.im > .5 ? -118 : 6, dy: s.im > .5 ? 28 : 4, a: 1 - s.im * .55 });
      L.curva(q => 2 + 4 * s.hs + q, MO, { a: s.hs, hasta: 13.6, n: s.im > .5 ? 'S con impuesto' : 'Costo social', dx: -128, dy: -6 });
      L.mide(3, 5, 3, 5 + 4 * s.hs, s.im > .5 ? 'impuesto 4' : 'daño 4', MO, s.hs);
      L.punto(9, 11, 'Mercado: 9', { a: s.e1, g: 1, dx: 14, dy: 20 }).punto(7, 13, 'Lo que conviene: 7', { a: s.e2, g: 1, c: MO, an: 'end', dx: -8, dy: -16 });
      return L.s;
    },
    pasos: [
      { t: 'La fábrica y sus clientes', p: 'El mercado se pone de acuerdo en 9 unidades a S/ 11. Pero en ese precio <strong>falta alguien</strong>: el vecino que respira el humo.', s: {} },
      { t: 'El daño también es un costo', p: 'Cada unidad le causa S/ 4 de daño a un tercero. Si lo sumamos, el <strong>costo social</strong> queda por encima del que paga la fábrica.', s: { hs: 1 } },
      { t: 'Se produce de más', p: 'Para la sociedad lo mejor sería 7, no 9. En esas 2 unidades extra el costo supera al beneficio: es el triángulo rojo.', s: { e2: 1, da: 1 } },
      { t: 'Entra el Estado', p: 'Cobra un impuesto igual al daño: S/ 4 por unidad. Ahora la fábrica <strong>sí siente</strong> ese costo y el mercado baja solo a 7. <small>(números de ejemplo)</small>', s: { im: 1, da: 0, e1: .35 } }
    ]
  };

  H.demanda = {
    alt: 'Movimiento a lo largo de la demanda y desplazamientos de demanda y oferta', base: { P: 7, d: 0, o: 0, so: 0, m: 1, e: 0, fan: 0 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 14], y: [0, 12], xl: 'Q (cafés)' }).ejes();
      const D = q => 10 + s.d - q, O = q => 2 + s.o + q, qe = (8 + s.d - s.o) / 2, pe = 10 + s.d - qe;
      if (s.fan > .01) L.curva(q => 10 - q, RO, { a: s.fan * .45, dash: 1, hasta: 10, n: 'D₁', dy: -10, dx: 2 });
      L.curva(D, RO, { hasta: Math.min(14, 10 + s.d), n: Math.abs(s.d) > .3 ? 'D₂' : 'D', dy: -10, dx: 4 });
      if (s.so > .01) { if (s.o > .2) L.curva(q => 2 + q, AZ, { a: s.so * .45, dash: 1, n: 'S₁', dy: 16, dx: -2 }); L.curva(O, AZ, { a: s.so, n: s.o > .2 ? 'S₂' : 'S', dy: -4, dx: -4 }); }
      if (s.m > .01) { L.punto(3, 7, 'A', { a: s.m * (s.P < 6.9 ? .45 : 1), g: 1, dy: -12, dx: 8 }).punto(10 - s.P, s.P, s.P < 5 ? 'B' : '', { a: s.m, g: 1, c: RO, dy: -12, dx: 8 }); }
      if (s.e > .01) { L.punto(4, 6, 'E₁', { a: s.e * .5, g: 1, dy: 6 }).punto(qe, pe, 'E₂', { a: s.e, g: 1, c: MO }); L.precio(pe, pe > 6.05 ? 'sube' : pe < 5.95 ? 'baja' : 'P', s.e); }
      return L.s;
    },
    pasos: [
      { t: 'Así se compra café hoy', p: 'En A el café está caro y se toman pocos. La curva D dice cuánto se compraría a <strong>cada</strong> precio.', s: {} },
      { t: 'Baja el precio del café', p: 'Pasas de A a B <strong>por la misma curva</strong>. Nada se desplazó: es un movimiento a lo largo de la demanda.', s: { P: 4 } },
      { t: 'Ahora sube el ingreso', p: 'El café cuesta igual, pero la gente tiene más plata y compra más a cualquier precio. <strong>Toda la curva</strong> se va a la derecha.', s: { m: 0, d: 3, fan: 1 } },
      { t: 'El mercado se reacomoda', p: 'Con la oferta de siempre, el equilibrio pasa de E₁ a E₂: <strong>suben el precio y la cantidad</strong>.', s: { so: 1, e: 1 } },
      { t: '¿Y si el té baja de precio?', p: 'El té es un sustituto. Muchos dejan el café y la demanda se va a la izquierda: <strong>bajan el precio y la cantidad</strong>.', s: { d: -3 } },
      { t: 'Ahora golpea a la oferta', p: 'Una helada malogra la cosecha. La demanda no cambió: se mueve la <strong>oferta</strong> a la izquierda. Sube el precio y baja la cantidad.', s: { d: 0, fan: 0, o: 3 } }
    ]
  };

  H.optimo = {
    alt: 'Recta de presupuesto y curvas de indiferencia de café y empanadas', base: { I: 40, px: 2, U: 32, u: 0, u2: 0, e: 0, x: 10, y: 5, cr: 0, v: 0 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 30], y: [0, 16], xl: 'Cafés', yl: 'Empanadas' }).ejes([0, 10, 20, 30], [0, 5, 10, 15]), mx = s.I / s.px;
      if (s.v > .01) L.curva(x => (40 - 2 * x) / 4, AZ, { a: s.v * .45, dash: 1, hasta: 20 }).punto(10, 5, '', { a: s.v * .45 });
      L.area([[0, 0], [0, s.I / 4], [mx, 0]], AZ, .12).curva(x => (s.I - s.px * x) / 4, AZ, { hasta: mx, n: 'Presupuesto', dy: -14, dx: -6 });
      L.curva(x => 80 / x, RO, { a: s.u2, de: 5, n: 'U = 80', dy: -6, dx: -48 }).curva(x => s.U / x, MO, { a: s.u, de: 1.5, n: 'U = ' + f(Math.round(s.U)), dy: -8, dx: -48 });
      L.punto(4, 8, 'U = 32', { a: s.cr, dy: -10 }).punto(16, 2, '', { a: s.cr });
      L.punto(s.x, s.y, `(${f(Math.round(s.x))}; ${f(Math.round(s.y))})`, { a: s.e, g: 1, c: MO, dy: -12, dx: 12 });
      return L.s;
    },
    pasos: [
      { t: 'Hasta dónde llega tu plata', p: 'S/ 40, café a S/ 2 y empanada a S/ 4. Puedes comprar 20 cafés, 10 empanadas o lo que quede <strong>bajo la recta</strong>.', s: {} },
      { t: 'Una canasta posible', p: 'Con 4 cafés y 8 empanadas gastas todo y logras U = 32. Pero la curva <strong>corta</strong> la recta: se puede estar mejor.', s: { u: 1, cr: 1 } },
      { t: 'Demasiado ambicioso', p: 'U = 80 te gustaría más, pero no toca tu presupuesto en ningún punto. <strong>No alcanza</strong>.', s: { u2: 1 } },
      { t: 'La más alta que te alcanza', p: 'La curva sube hasta apenas <strong>rozar</strong> la recta: 10 cafés y 5 empanadas, con U = 50. Esa tangencia es el óptimo.', s: { u2: 0, cr: 0, U: 50, e: 1 } },
      { t: 'El café sube a S/ 4', p: 'La recta gira: el máximo de cafés baja de 20 a 10. Tu nuevo óptimo es 5 y 5, y tu satisfacción cae a <strong>25</strong>.', s: { px: 4, U: 25, x: 5, y: 5, v: 1 } },
      { t: 'Mejor aún: sube tu ingreso', p: 'Con el café otra vez a S/ 2 y S/ 56 en el bolsillo, la recta avanza en paralelo: 14 cafés, 7 empanadas y <strong>U = 98</strong>.', s: { px: 2, I: 56, U: 98, x: 14, y: 7 } }
    ]
  };

  H.ingreso = {
    alt: 'Demanda de pizzas y el rectángulo del ingreso total', base: { P: 20, z: 0 },
    dibuja(s, W, H0) {
      const q = (25 - s.P) * 2, L = lienzo(W, H0, { x: [0, 54], y: [0, 27], xl: 'Pizzas', yl: 'Precio' }).ejes([0, 10, 25, 40, 50], [0, 5, 12.5, 20, 25]);
      L.area([[0, 0], [0, s.P], [q, s.P], [q, 0]], '#ffb000', .5);
      L.curva(x => 25 - x / 2, RO, { hasta: 25, w: 6 }).curva(x => 25 - x / 2, AZ, { de: 25, hasta: 50, w: 6 });
      L.txt(13, 23.5, 'elástica', RO, s.z, 'start').txt(40, 8.5, 'inelástica', AZ, s.z, 'start');
      L.punto(q, s.P, '', { g: 1 }).precio(s.P, 'S/ ' + f(Math.round(s.P * 10) / 10)).txt(Math.max(q / 2, 9), Math.max(1.2, s.P / 2 - .5), 'IT = ' + f(Math.round(s.P * q * 2) / 2));
      return L.s;
    },
    pasos: [
      { t: 'Precio alto, pocas ventas', p: 'A S/ 20 se venden 10 pizzas. El rectángulo es el <strong>ingreso total</strong>: 20 × 10 = 200.', s: {} },
      { t: 'Bajas el precio y ganas', p: 'A S/ 15 se venden 20. Pierdes un poco en cada pizza, pero vendes el doble: el ingreso crece a <strong>300</strong>. Aquí la demanda es <strong>elástica</strong>.', s: { P: 15, z: 1 } },
      { t: 'El punto más alto', p: 'En S/ 12,50 y 25 pizzas el rectángulo es el más grande posible: <strong>312,50</strong>. La elasticidad es <strong>unitaria</strong>.', s: { P: 12.5 } },
      { t: 'Seguir bajando ya no conviene', p: 'A S/ 10 vendes 30, pero el ingreso vuelve a 300. Entraste a la zona <strong>inelástica</strong>.', s: { P: 10 } },
      { t: 'Barato y con poco ingreso', p: 'A S/ 5 vendes 40 pizzas, y ganas lo mismo que cuando vendías 10: apenas <strong>200</strong>.', s: { P: 5 } }
    ]
  };

  H.etapas = {
    alt: 'Producto total arriba y productos medio y marginal abajo', base: { L: 10, z1: 0, z2: 0, z3: 0 },
    dibuja(s, W, H0) {
      const h1 = H0 * .54, h2 = H0 - h1, PT = L => 60 * L * L - L ** 3, x = [0, 50];
      const A = lienzo(W, h1, { x, y: [0, 36000], xl: '', yl: 'PT', m: { l: W < 460 ? 52 : 66, b: 14 } }), B = lienzo(W, h2, { x, y: [-1000, 1400], xl: '', yl: 'PMe y PMg', m: { l: W < 460 ? 52 : 66, b: 30 } });
      [[0, 30, '#ffb000', s.z1], [30, 40, '#2ba36f', s.z2], [40, 50, '#e5341d', s.z3]].forEach(z => { A.area([[z[0], 0], [z[0], 36000], [z[1], 36000], [z[1], 0]], z[2], .22 * z[3]); B.area([[z[0], -1000], [z[0], 1400], [z[1], 1400], [z[1], -1000]], z[2], .22 * z[3]); });
      A.txt(15, 32800, 'Etapa I', undefined, s.z1).txt(35, 3000, 'Etapa II', undefined, s.z2).txt(45, 3000, 'III', undefined, s.z3);
      A.ejes([], [0, 16000, 32000]).curva(PT, MO, { hasta: 48, n: '' });
      const m = 120 * s.L - 3 * s.L ** 2; const u = 6;
      A.linea(s.L - u, PT(s.L) - m * u, s.L + u, PT(s.L) + m * u, OC, 1, 4).punto(s.L, PT(s.L), f(Math.round(PT(s.L))), { c: MO, dx: s.L > 25 ? -14 : 14, an: s.L > 25 ? 'end' : 'start', dy: s.L > 25 ? -12 : 14 });
      B.ejes([], [0, 900]); B.linea(0, 0, 50, 0, 'currentColor', .6, 2);
      B.curva(L => 60 * L - L * L, AZ, { hasta: 48, n: 'PMe', dx: -34, dy: -12 }).curva(L => 120 * L - 3 * L * L, RO, { hasta: 47.2, n: 'PMg', dx: -50, dy: 0 });
      B.punto(s.L, 60 * s.L - s.L ** 2, '', { c: AZ, r: 7 }).punto(s.L, m, '', { c: RO, r: 7 });
      B.s += `<line x1="${B.X(s.L)}" x2="${B.X(s.L)}" y1="0" y2="${h2 - 30}" class="gd"/><text x="${Math.min(W - 70, Math.max(80, B.X(s.L)))}" y="${h2 - 8}" text-anchor="middle" class="ep2">${Math.round(s.L)} trabajadores</text>`;
      return A.s + `<g transform="translate(0 ${h1})">${B.s}</g>`;
    },
    pasos: [
      { t: 'Los primeros trabajadores', p: 'PT = 60L² − L³. Con 10 trabajadores cada nuevo aporta más que el anterior: la curva se empina. La línea ocre es su pendiente, el <strong>PMg</strong>.', s: {} },
      { t: 'El que más aporta', p: 'En L = 20 el PMg llega a su máximo (1 200). Desde aquí empiezan los <strong>rendimientos decrecientes</strong>, aunque la producción sigue creciendo.', s: { L: 20 } },
      { t: 'Óptimo técnico', p: 'En L = 30 el PMe es el más alto y <strong>se cruza con el PMg</strong>: los dos valen 900. Termina la etapa I.', s: { L: 30, z1: 1 } },
      { t: 'Máxima producción', p: 'En L = 40 el PMg es <strong>cero</strong> y el PT llega a 32 000. Entre 30 y 40 está la etapa II, la zona eficiente.', s: { L: 40, z2: 1 } },
      { t: 'Uno más ya resta', p: 'Pasado ese punto el PMg es <strong>negativo</strong>: sobran manos para la misma maquinaria. Ninguna empresa racional se queda en la etapa III.', s: { L: 46, z3: 1 } }
    ]
  };

  H.costos = {
    alt: 'Curvas de costo fijo, variable, total promedio y marginal', base: { Q: 4, cfp: 1, cvp: 0, ctp: 0, mg: 0, p1: 0, p2: 0, br: 0, pt: 1 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 24], y: [0, 70], yl: 'Costo por unidad' }).ejes([0, 5, 10, 15, 20], [0, 20, 40, 60]);
      const V = q => .1 * q * q - 2 * q + 18, F = q => 225 / q, M = q => .3 * q * q - 4 * q + 18;
      L.curva(F, OC, { a: s.cfp, de: 3.2, hasta: 22, n: 'CFP' }).curva(V, AZ, { a: s.cvp, de: .5, hasta: 22, n: 'CVP', dy: 8 }).curva(q => F(q) + V(q), MO, { a: s.ctp, de: 3.2, hasta: 22, n: 'CTP', dy: -2 }).curva(M, RO, { a: s.mg, de: .5, hasta: 21.5, n: 'CMg', dx: -46, dy: -2 });
      if (s.br > .01) L.linea(s.Q, V(s.Q), s.Q, V(s.Q) + F(s.Q), OC, s.br, 5).txt(s.Q - .5, V(s.Q) + F(s.Q) / 2, 'CFP = ' + f(Math.round(F(s.Q) * 10) / 10), OC, s.br, 'end');
      if (s.pt > .01) L.punto(s.Q, F(s.Q), f(Math.round(F(s.Q) * 10) / 10), { a: s.pt, c: OC, dy: -12 });
      L.punto(10, 8, 'mínimo del CVP', { a: s.p1, c: AZ, dy: 26, dx: -30 }).punto(15, 25.5, 'mínimo del CTP', { a: s.p2, c: MO, an: 'end', dx: -4, dy: -18 });
      return L.s;
    },
    pasos: [
      { t: 'El alquiler, entre pocas unidades', p: 'El costo fijo es S/ 225. Con 4 unidades, cada una carga <strong>S/ 56,3</strong>.', s: {} },
      { t: 'Y entre muchas', p: 'Con 18 unidades cada una carga solo S/ 12,5. El CFP <strong>siempre baja</strong>, pero cada vez menos.', s: { Q: 18 } },
      { t: 'Lo que varía', p: 'El CVP primero baja, porque el equipo se organiza mejor, y luego sube, porque se satura: tiene forma de <strong>U</strong>.', s: { cvp: 1, pt: 0 } },
      { t: 'Súmalos', p: 'CTP = CFP + CVP. La distancia entre las dos curvas es justo el <strong>CFP</strong>, y por eso se van juntando.', s: { ctp: 1, br: 1, cfp: .25 } },
      { t: 'El costo de la siguiente unidad', p: 'El CMg pasa por el punto más bajo del CVP. Mientras está por debajo <strong>jala</strong> el promedio hacia abajo.', s: { mg: 1, br: 0, p1: 1, cfp: .15 } },
      { t: 'La escala eficiente', p: 'También cruza al CTP en su mínimo: 15 unidades a S/ 25,5. Producir ahí es lo más barato por unidad. <small>(números de ejemplo)</small>', s: { p2: 1 } }
    ]
  };

  H.competencia = {
    alt: 'Empresa competitiva con el precio que sube y baja', base: { P: 20, r: 0, q: 1, me: 0, x: 0, xq: 10 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 30], y: [0, 32], yl: 'P y costos' }).ejes([0, 10, 18, 24], [0, 10, 20, 30]), CT = q => 100 + 2 * q + .5 * q * q, q = Math.max(.01, s.P - 2), at = CT(q) / q, b = s.P * q - CT(q), gana = b >= 0;
      if (s.r > .01 && at < 33) L.area([[0, s.P], [q, s.P], [q, at], [0, at]], gana ? '#2ba36f' : '#e5341d', .38 * s.r);
      L.curva(x => 2 + x, RO, { hasta: 28, n: 'CMg', dx: -50, dy: 2 }).curva(x => CT(x) / x, MO, { de: 3.6, n: 'CTP', dx: -30, dy: 24 }).curva(x => 2 + .5 * x, OC, { n: 'CVP', dx: -30, dy: 24 });
      L.linea(0, s.P, 30, s.P, AZ, 1, 4);
      if (s.x > .01) L.mide(s.xq, s.xq + 2, s.xq, s.P, 'gana ' + f(Math.round(s.P - s.xq - 2)), VE, s.x);
      L.punto(q, s.P, 'Q = ' + f(Math.round(q)), { a: s.q, g: 1, dx: b < -20 ? 14 : -12, dy: b < -20 ? 22 : -12, an: b < -20 ? 'start' : 'end' }).precio(s.P, 'S/ ' + f(Math.round(s.P * 10) / 10));
      if (s.r > .01 && Math.abs(b) > 4) L.txt(Math.max(5.5, q / 2 + 1), (s.P + Math.min(at, 32)) / 2 - .5, (gana ? 'gana ' : 'pierde ') + f(Math.round(Math.abs(b))), 'currentColor', s.r);
      return L.s;
    },
    pasos: [
      { t: 'El precio viene dado', p: 'El mercado dice S/ 20 y la empresa lo toma. Solo decide cuánto producir. Su costo es CT = 100 + 2Q + 0,5Q².', s: { q: 0 } },
      { t: 'La unidad 10', p: 'Producirla cuesta S/ 12 y se vende a S/ 20: deja <strong>S/ 8</strong>. Conviene seguir.', s: { x: 1 } },
      { t: 'Hasta que CMg = P', p: 'En la unidad 18 el costo de la última ya iguala al precio. Una más costaría <strong>más de lo que da</strong>.', s: { x: 0, q: 1 } },
      { t: 'El beneficio es un rectángulo', p: 'Entre el precio (20) y el CTP (16,56), por 18 unidades: gana <strong>62</strong>.', s: { r: 1 } },
      { t: 'Si el precio sube a S/ 26', p: 'La empresa sube por su CMg hasta 24 unidades y gana <strong>188</strong>.', s: { P: 26 } },
      { t: 'Si baja a S/ 12', p: 'Produce 10 y <strong>pierde 50</strong>. Pero si cierra pierde los 100 del costo fijo: como el precio cubre el CVP, le conviene seguir.', s: { P: 12 } },
      { t: '¿Cuándo cerrar?', p: 'Cuando el precio ya no cubre ni el costo variable. Aquí el CVP más bajo es S/ 2: por debajo de eso, <strong>cierre temporal</strong>.', s: { P: 2.6, q: 0, r: 0 } }
    ]
  };

  H.monopolio = {
    alt: 'Monopolio con demanda, ingreso marginal y costo marginal', base: { i: 0, m: 0, e: 0, p: 0, c: 0, pie: 0, ec: 0, s: 0 },
    dibuja(s, W, H0) {
      const L = lienzo(W, H0, { x: [0, 74], y: [0, 150] }).ejes([0, 20, 30, 70], [0, 60, 80, 100, 140]);
      const Q = 20 + 10 * s.s, P = 140 - 2 * Q;
      L.area([[0, 140], [0, P], [Q, P]], '#ffb000', .5 * s.ec).area([[20, 100], [30, 80], [20, 60]], '#e5341d', .55 * s.pie);
      L.curva(q => 140 - 2 * q, RO, { hasta: 70, n: 'D', dy: -12, dx: 0 }).curva(q => 140 - 4 * q, AZ, { a: s.i, hasta: 35, n: 'IMg', dy: -12, dx: 2 }).curva(q => 20 + 2 * q, MO, { a: s.m, hasta: 62, n: 'CMg', dx: 6 });
      L.linea(20, 60, 20, 100, OC, s.p, 4, true);
      L.punto(20, 60, s.p > .5 ? '' : 'IMg = CMg', { a: s.e, c: AZ, dx: 16, dy: 18 }).punto(20, 100, 'Monopolio (20; 100)', { a: s.p, g: 1, dy: -6, dx: 14 }).punto(30, 80, 'Competencia (30; 80)', { a: s.c, g: 1, c: VE, dy: 6 });
      L.txt(3.4, 107, 'EC', undefined, s.ec).txt(23.3, 77, 'PIE', undefined, s.pie);
      return L.s;
    },
    pasos: [
      { t: 'Toda la demanda es suya', p: 'P = 140 − 2Q. Para vender más tiene que <strong>bajar el precio a todos</strong>, no solo al cliente nuevo.', s: {} },
      { t: 'Por eso su ingreso marginal cae más rápido', p: 'IMg = 140 − 4Q: empieza en el mismo punto y baja con el <strong>doble de pendiente</strong>.', s: { i: 1 } },
      { t: 'Lo que cuesta una más', p: 'CMg = 20 + 2Q. Se cruza con el IMg en <strong>Q = 20</strong>: esa es la cantidad que más le conviene.', s: { m: 1, e: 1 } },
      { t: 'Sube hasta la demanda', p: 'El precio no es 60. Con 20 unidades en venta, los clientes pagan hasta <strong>100</strong>, y eso cobra. Aquí se equivoca mucha gente.', s: { p: 1 } },
      { t: '¿Y si hubiera competencia?', p: 'Se produciría hasta que P = CMg: 30 unidades a <strong>80</strong>. Más cantidad y más barato.', s: { c: 1, e: .3 } },
      { t: 'Lo que nadie gana', p: 'Esas 10 unidades valían más de lo que costaban y no se hicieron. El triángulo es la <strong>PIE</strong>: (10 × 40) / 2 = 200.', s: { pie: 1 } },
      { t: 'Y lo que pierde el consumidor', p: 'Su excedente es de <strong>400</strong> con monopolio. Con competencia sería 900.', s: { ec: 1 } }
    ]
  };

  /* ---- Colocar todo en la página ---- */
  const e = document.querySelector('[data-escena]');
  if (e) { const n = +e.dataset.escena; n === 1 ? escasez(e) : escena(e, S[n]); }
  document.querySelectorAll('[data-historia]').forEach(x => historia(x, H[x.dataset.historia]));
  document.querySelectorAll('details.sol').forEach(Animar.porPasos);
})();
