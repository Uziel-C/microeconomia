/* Cabecera, menú, navegación entre temas y pie de página, comunes a todo el sitio. */
(function () {
  const P = [
    { f: 'index.html', t: 'Inicio', s: 'Los diez puestos' },
    { f: 'temas/tema1.html', n: 1, t: 'Introducción a la microeconomía', s: 'Semana 1' },
    { f: 'temas/tema2.html', n: 2, t: 'Modelos, oferta, demanda y equilibrio', s: 'Semana 2' },
    { f: 'temas/tema3.html', n: 3, t: 'FPP, costo de oportunidad y costo marginal', s: 'Semana 3' },
    { f: 'temas/tema4.html', n: 4, t: 'Mercados, mano invisible y Estado', s: 'Semana 4' },
    { f: 'temas/tema5.html', n: 5, t: 'Demanda, oferta y teoría del consumidor', s: 'Semanas 5 y 6' },
    { f: 'temas/tema6.html', n: 6, t: 'Elasticidad de la demanda', s: 'Semana 7' },
    { f: 'temas/tema7.html', n: 7, t: 'Producción y productividad', s: 'Semanas 9 y 10' },
    { f: 'temas/tema8.html', n: 8, t: 'Costos y minimización (Lagrange)', s: 'Semanas 11 y 12' },
    { f: 'temas/tema9.html', n: 9, t: 'Competencia perfecta', s: 'Semana 13' },
    { f: 'temas/tema10.html', n: 10, t: 'Monopolio y discriminación de precios', s: 'Semana 14' },
    { f: 'secciones/practicas.html', t: 'Prácticas dirigidas resueltas', s: 'Semanas 1 a 14' },
    { f: 'secciones/examenes.html', t: 'Exámenes resueltos', s: 'PC1, parcial, PC2, sustitutorio, final' },
    { f: 'secciones/formulario.html', t: 'Formulario y glosario', s: 'Todo en una hoja' },
    { f: 'secciones/autoevaluacion.html', t: 'Autoevaluación', s: 'Preguntas con respuesta inmediata' },
    { f: 'secciones/descargas.html', t: 'Descargar material', s: 'Sesiones, prácticas y exámenes' }
  ];
  // Raíz del sitio a partir de la ubicación de este archivo (recursos/js/base.js): los enlaces funcionan desde cualquier carpeta
  const ROOT = new URL('../../', document.currentScript.src);
  const L = f => new URL(f, ROOT).href;
  const norm = u => decodeURI(u).replace(/\/(index\.html)?$/i, '/index.html').toLowerCase();
  const herePath = norm(location.pathname);
  const i = Math.max(0, P.findIndex(p => norm(new URL(p.f, ROOT).pathname) === herePath));
  const here = P[i].f;
  const cur = f => (f === here ? ' aria-current="page"' : '');

  // Cada página usa los colores de su puesto
  const ID = p => p.n || (p.f.match(/secciones\/(\w+)/) || [])[1] || null;
  const yo = ID(P[i]);
  if (yo) { const k = Mercado.color(yo), z = document.documentElement.style; z.setProperty('--fondo', k.fondo); z.setProperty('--toldo', k.toldo); }
  const fig = document.querySelector('.hero .fig');
  if (yo && fig) { const st = document.createElement('div'); st.className = 'stall'; fig.replaceWith(st); st.innerHTML = Mercado.puesto(yo, fig.dataset.escena ? 760 : 560); st.append(fig); }
  document.querySelectorAll('.lab').forEach(x => x.insertAdjacentHTML('afterbegin', '<span class="toldo" aria-hidden="true"></span>'));

  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `<div class="wrap">
    <a class="brand" href="${L('index.html')}"><svg viewBox="0 0 40 34" aria-hidden="true"><path d="M5 14H35V32H5Z" fill="#ffd22e"/><path d="M8 2H32L38 14H2Z" fill="#e5341d"/><path d="M16 2H24L26 14H14Z" fill="#fff"/><path d="M2 14a6 5 0 0 0 12 0a6 5 0 0 0 12 0a6 5 0 0 0 12 0Z" fill="#b3200f"/><path d="M14 14a6 5 0 0 0 12 0Z" fill="#dfe5f2"/></svg><span><b>Micro</b>economía</span></a>
    <nav class="toplinks" aria-label="Accesos rápidos">
      <a href="${L('secciones/practicas.html')}"${cur('secciones/practicas.html')}>Prácticas</a>
      <a href="${L('secciones/examenes.html')}"${cur('secciones/examenes.html')}>Exámenes</a>
      <a href="${L('secciones/formulario.html')}"${cur('secciones/formulario.html')}>Formulario</a>
      <a href="${L('secciones/autoevaluacion.html')}"${cur('secciones/autoevaluacion.html')}>Autoevaluación</a>
      <a href="${L('secciones/descargas.html')}"${cur('secciones/descargas.html')}>Descargar</a>
    </nav>
    <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="drawer">Temas</button>
  </div>`;
  document.body.prepend(top);

  const dr = document.createElement('div');
  dr.className = 'drawer';
  dr.id = 'drawer';
  dr.innerHTML = `<div class="shade" data-close></div><nav aria-label="Todos los temas">
    <span class="toldo" aria-hidden="true"></span><button class="close-btn" data-close aria-label="Cerrar menú">×</button>
    <h2>Contenido del curso</h2>
    <ol>${P.map(p => `<li><a href="${L(p.f)}"${cur(p.f)}><span class="mini">${Mercado.puesto(ID(p) || 1)}</span><div>${p.n ? p.n + '. ' : ''}${p.t}<small>${p.s}</small></div></a></li>`).join('')}</ol>
  </nav>`;
  document.body.append(dr);
  const btn = document.getElementById('menuBtn');
  const setOpen = o => { dr.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); if (o) dr.querySelector('.close-btn').focus(); };
  btn.addEventListener('click', () => setOpen(true));
  dr.addEventListener('click', e => { if (e.target.closest('[data-close]')) setOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  const main = document.querySelector('main');

  // 1) Problemas: el gráfico va al lado del enunciado y no escondido en la solución
  document.querySelectorAll('.prob').forEach(pr => {
    const viz = [...pr.querySelectorAll('.viz, details.sol div[id]:empty')];
    if (!viz.length) return;
    const head = pr.querySelector(':scope > h4, :scope > h3');
    const body = document.createElement('div'); body.className = 'pbody';
    const txt = document.createElement('div'); txt.className = 'ptext';
    const vz = document.createElement('div'); vz.className = 'pviz';
    [...pr.childNodes].forEach(n => { if (n !== head) txt.append(n); });
    viz.forEach(v => { v.classList.add('viz'); vz.append(v); });
    body.append(txt, vz); pr.append(body);
  });

  // 2) Secciones numeradas, índice lateral fijo y fila de saltos a cada problema
  const secs = main ? [...main.querySelectorAll('section[id]')].filter(s => s.querySelector('h2, h3')) : [];
  secs.forEach((s, k) => {
    const h = s.querySelector('h2') || s.querySelector('h3');
    if (h && h.tagName === 'H2') h.insertAdjacentHTML('afterbegin', `<span class="secn" aria-hidden="true">${k + 1}</span>`);
    const probs = [...s.querySelectorAll('.prob')];
    if (probs.length >= 3) {
      const row = document.createElement('nav'); row.className = 'pchips'; row.setAttribute('aria-label', 'Problemas de esta sección');
      row.innerHTML = '<span>Ir al problema:</span>' + probs.map((p, j) => { p.id = p.id || `${s.id}-p${j + 1}`; const t = (p.querySelector('h4,h3')?.textContent || '').trim(); const m = t.match(/^(\d+(?: y \d+)*|[\d, y]+)\./); return `<a href="#${p.id}" title="${t.replace(/"/g, '&quot;')}">${m ? m[1] : j + 1}</a>`; }).join('');
      (h || s.firstChild).after(row);
    }
  });
  let tocLinks = [];
  if (main && secs.length >= 3) {
    document.body.classList.add('hastoc');
    const content = document.createElement('div'); content.className = 'mcontent';
    [...main.childNodes].forEach(n => content.append(n));
    const aside = document.createElement('aside'); aside.className = 'toc';
    const cp = P[i];
    aside.innerHTML = `<div class="toc-in"><div class="toc-h">${cp.n ? 'Tema ' + cp.n : 'En esta página'}<small>${cp.t}</small></div>
      <ol>${secs.map((s, k) => `<li><a href="#${s.id}"><span>${k + 1}</span>${(s.querySelector('h2,h3').textContent).replace(/^\d+/, '').trim()}</a></li>`).join('')}</ol>
      <div class="toc-p" id="tocP"></div></div>`;
    main.classList.add('withtoc');
    main.append(aside, content);
    tocLinks = [...aside.querySelectorAll('a')];
  }
  if (main && i !== 0) {
    const prev = P[i - 1], next = P[i + 1];
    const pg = document.createElement('div');
    pg.innerHTML = `<nav class="pager" aria-label="Anterior y siguiente">
      ${prev ? `<a href="${L(prev.f)}">${Mercado.puesto(ID(prev) || 1)}<span><small>← Anterior</small>${prev.t}</span></a>` : '<span></span>'}
      ${next ? `<a class="nx" href="${L(next.f)}">${Mercado.puesto(ID(next) || 1)}<span><small>Siguiente →</small>${next.t}</span></a>` : ''}
    </nav>`;
    (main.querySelector('.mcontent') || main).append(pg);
  }

  // 3) Barra de progreso, sección activa y botón para volver arriba
  const bar = document.createElement('div'); bar.className = 'progress'; document.body.append(bar);
  const up = document.createElement('button'); up.className = 'totop'; up.type = 'button'; up.setAttribute('aria-label', 'Volver arriba'); up.textContent = '↑';
  up.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  document.body.append(up);
  const chipsNav = document.querySelector('.secnav .wrap');
  let ticking = false, last = -1;
  function spy() {
    ticking = false;
    const sh = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (sh > 0 ? scrollY / sh * 100 : 0) + '%';
    up.classList.toggle('show', scrollY > 700);
    if (!secs.length) return;
    let k = 0;
    secs.forEach((s, j) => { if (s.getBoundingClientRect().top < 140) k = j; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = secs.length - 1;
    if (k === last) return; last = k;
    const id = secs[k].id;
    tocLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
    const tp = document.getElementById('tocP'); if (tp) tp.textContent = `Sección ${k + 1} de ${secs.length}`;
    if (chipsNav) chipsNav.querySelectorAll('a').forEach(a => {
      const on = a.getAttribute('href') === '#' + id; a.classList.toggle('on', on);
      if (on) chipsNav.scrollLeft = a.offsetLeft - chipsNav.clientWidth / 2 + a.clientWidth / 2;
    });
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  addEventListener('resize', spy);
  spy();
  const ft = document.createElement('footer');
  ft.className = 'foot';
  ft.innerHTML = `${Mercado.fila()}<div><div class="wrap"><p>Guía de estudio elaborada a partir de las sesiones, prácticas dirigidas y evaluaciones del curso de Microeconomía, semestre 2026-II (Facultad de Ciencias Contables). Bibliografía del curso: Parkin (2020), Pindyck y Rubinfeld (2018), Mankiw (2004, 2011), Samuelson y Nordhaus (2010).</p><a href="${L('secciones/descargas.html')}">Descargar material</a> · <a href="${L('index.html')}">Volver al inicio</a></div></div>`;
  document.body.append(ft);

  // Los gráficos cambian la altura al dibujarse: volver a ubicar el ancla del enlace
  addEventListener('load', () => {
    const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) setTimeout(() => t.scrollIntoView({ behavior: 'instant' }), 60);
  });

  // Etiquetas para tablas apiladas en celular
  const lab = () => document.querySelectorAll('table.stack').forEach(t => {
    const h = t.rows[0] ? [...t.rows[0].cells].map(c => c.textContent) : [];
    t.querySelectorAll('tbody td').forEach(td => { if (!td.dataset.l) td.dataset.l = h[td.cellIndex] || ''; });
  });
  lab();
  // Solo se recalcula cuando una calculadora rehace una tabla apilada (no con cada redibujo de gráfico)
  let pend = false;
  new MutationObserver(ms => {
    if (pend || !ms.some(m => m.target.closest && m.target.closest('table.stack'))) return;
    pend = true; requestAnimationFrame(() => { pend = false; lab(); });
  }).observe(document.body, { childList: true, subtree: true });
})();
