{
const $ = (q, e = document) => e.querySelector(q);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mil = x => Math.round(x).toLocaleString('en-US');
const sol = x => 'S/ ' + mil(x >= 1000 ? Math.round(x / 50) * 50 : Math.round(x / 10) * 10);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CLAVE = 'trama-autoconsultoria-2', WA = 'https://wa.me/51933448692?text=', CITA = 'https://calendly.com/kwoodman-tramaconsultora/30min';
/* Dirección que recibe los contactos (Zapier → Notion). Vacía: la página no pide datos personales */
const DESTINO = '';
let S = {}, ahora = 'inicio';
const EJEMPLO = { ej: 1, problema: 'cotizar', donde: 'whatsapp', como: 'excepciones', dia: 12, min: 30, sueldo: 1800, impacto: 'medio', decide: 'dueno' };

/* ---------- Preguntas ---------- */
const PASOS = [
  { id: 'contacto', q: 'Primero, sus datos', ok: errorContacto },
  { id: 'problema', q: '¿Qué le quita más tiempo?', ay: 'Elija una sola tarea.', ops: Object.entries(PROBLEMAS).map(([k, p]) => [k, p.t]), ok: () => !S.problema ? 'Elija una tarea.' : S.problema === 'otro' && (S.otra || '').trim().length < 4 ? 'Escriba qué tarea es.' : '' },
  { id: 'donde', q: '¿Dónde lo lleva hoy?', ops: [['sistema', 'En un sistema'], ['excel', 'En Excel'], ['whatsapp', 'En chats y correos'], ['papel', 'En cuaderno o papeles'], ['memoria', 'En la cabeza de alguien']] },
  { id: 'como', q: '¿Cómo se resuelve cada caso?', ay: 'Piense en los últimos diez.', ops: [['igual', 'Siempre igual'], ['excepciones', 'Casi siempre igual, con excepciones'], ['distinto', 'Cada caso es distinto'], ['cadaquien', 'Cada quien lo hace a su manera']] },
  { id: 'cuanto', q: '¿Cuánto trabajo es?', grupos: [['dia', '¿Cuántos casos al día?', [[3, '1 a 5'], [12, '6 a 20'], [35, '21 a 50'], [70, 'Más de 50']]], ['min', '¿Cuánto demora cada uno?', [[5, '5 minutos'], [15, '15 minutos'], [30, 'Media hora'], [60, 'Una hora o más']]]], ok: () => S.dia && S.min ? '' : 'Elija una opción en cada grupo.' },
  { id: 'sueldo', q: '¿Cuánto gana al mes quien lo hace?', ay: 'Un aproximado. Sirve para saber cuánto le cuesta hoy.', ops: [[1200, 'Cerca de S/ 1,200'], [1800, 'Cerca de S/ 1,800'], [2500, 'Cerca de S/ 2,500'], [4000, 'S/ 4,000 o más']] },
  { id: 'impacto', q: 'Si sale mal, ¿qué pasa?', ops: [['bajo', 'Se corrige rápido'], ['medio', 'Pierdo dinero o un cliente'], ['alto', 'Hay un problema legal, de salud o con una persona']] },
  { id: 'decide', q: '¿Quién decide los casos difíciles?', ops: [['dueno', 'Yo'], ['encargado', 'Una persona encargada'], ['nadie', 'Nadie en particular']] },
  { id: 'resultado' }
];
for (const p of PASOS) p.ok ??= () => p.id === 'resultado' || S[p.id] ? '' : 'Elija una opción.';
function errorContacto() {
  if (S.ej || !DESTINO) return '';
  if ((S.nombre || '').trim().length < 2) return 'Escriba su nombre.|nombre';
  if ((S.empresa || '').trim().length < 2) return 'Escriba el nombre de su empresa.|empresa';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((S.correo || '').trim())) return 'Revise el correo.|correo';
  if (!/^(\+?51)?9\d{8}$|^\+\d{8,15}$/.test((S.celular || '').replace(/[\s()-]/g, ''))) return 'Revise el celular: nueve dígitos, o con el código de su país.|celular';
  return S.acepta ? '' : 'Marque la casilla para continuar.|acepta';
}

/* ---------- Hilo ---------- */
function trazo(w, h, p, f) {
  let d = ''; const N = Math.max(160, w / 2);
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = Math.min(1, Math.max(0, (t - p) * 3.2)) * Math.min(1, (1 - t) * 14);
    d += (i ? 'L' : 'M') + (10 + t * (w - 20) + a * Math.sin(t * 46 + f) * Math.min(46, w * .09)).toFixed(1) + ' ' + (h / 2 + a * (Math.cos(t * 37 - f * .7) * .3 + Math.sin(t * 17 + f) * .13) * h).toFixed(1);
  }
  return d;
}
let pv = 0, anim;
function hilo(meta) {
  const s = $('#hilo'), w = s.clientWidth, h = s.clientHeight; if (!w) return;
  const de = pv, t0 = performance.now(); cancelAnimationFrame(anim);
  s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = '<path/><circle r="6"/>';
  const cuadro = t => {
    const k = quieto ? 1 : Math.max(0, Math.min(1, (t - t0) / 650)); pv = de + (meta - de) * (1 - (1 - k) ** 3);
    s.firstChild.setAttribute('d', trazo(w, h, pv, pv * 6)); s.lastChild.setAttribute('cx', 10 + pv * (w - 20)); s.lastChild.setAttribute('cy', h / 2);
    if (k < 1) anim = requestAnimationFrame(cuadro);
  };
  cuadro(t0);
}
const mad = $('#madeja'); let visto = true, girando = 0;
function madeja(t) {
  girando = 0; const w = mad.clientWidth, h = mad.clientHeight; if (ahora !== 'inicio' || !w) return;
  const f = quieto ? 1 : t / 5200, pts = [];
  for (let i = 0; i < 640; i++) { const u = i / 639, a = Math.max(0, 1 - u / .72) ** .7 * Math.min(1, u * 9 + .25); pts.push((u * w + a * Math.sin(u * 88 + f) * w * .12).toFixed(1) + ' ' + (h / 2 + a * (Math.cos(u * 69 - f * .8) * .34 + Math.sin(u * 19 + f) * .12) * h).toFixed(1)); }
  mad.setAttribute('viewBox', `0 0 ${w} ${h}`); if (!mad.firstChild) mad.innerHTML = '<path/><circle r="13"/>';
  mad.firstChild.setAttribute('d', 'M' + pts.join('L')); mad.lastChild.setAttribute('cx', w * .86); mad.lastChild.setAttribute('cy', h / 2);
  if (!quieto && visto) gira();
}
const gira = () => { girando ||= requestAnimationFrame(madeja); };
const ojo = new IntersectionObserver(e => { visto = e[0].isIntersecting; if (visto) gira(); }); ojo.observe(mad);

/* ---------- Pantallas ---------- */
const op = (k, v, on, t) => `<button type="button" class="op" data-k="${k}" data-v="${v}" aria-pressed="${on}"><span>${t}</span></button>`;
const dato = (k, t, tipo, auto, ph, modo) => `<div class="campo"><label for="${k}">${t}</label><input class="texto" id="${k}" name="${k}" type="${tipo}" autocomplete="${auto}"${modo ? ` inputmode="${modo}"` : ''} maxlength="90" placeholder="${ph}" value="${esc(S[k])}"></div>`;
function cuerpo(p) {
  if (p.id === 'contacto') return `<div class="datos">${dato('nombre', 'Nombre', 'text', 'name', 'Ana Torres')}${dato('empresa', 'Empresa', 'text', 'organization', 'Nombre comercial')}${dato('correo', 'Correo', 'email', 'email', 'ana@empresa.pe', 'email')}${dato('celular', 'Celular', 'tel', 'tel', '987 654 321', 'tel')}</div>
    <label class="acepta" for="acepta"><input type="checkbox" id="acepta"${S.acepta ? ' checked' : ''}><span>Acepto que TRAMA use estos datos para contactarme sobre este diseño.</span></label>
    <details class="legal"><summary>Cómo usamos sus datos</summary><p>El responsable es MERCARITEC E.I.R.L., razón social de TRAMA. Los guardamos en Notion, por medio de Zapier, dos servicios con servidores fuera del Perú. No los vendemos ni los usamos para otro fin. Puede pedir verlos, corregirlos o borrarlos en kwoodman@tramaconsultora.com.</p></details>`;
  if (p.grupos) return p.grupos.map(([k, t, o]) => `<div class="grupo"><p id="g-${k}">${t}</p><div class="ops par" role="group" aria-labelledby="g-${k}">${o.map(([v, l]) => op(k, v, S[k] === v, l)).join('')}</div></div>`).join('');
  return `<div class="ops${p.id === 'problema' ? ' par' : ''}">${p.ops.map(([v, l]) => op(p.id, v, S[p.id] === v, l)).join('')}</div>` + (p.id === 'problema' ? `<div class="campo" id="cual"${S.problema === 'otro' ? '' : ' hidden'}><label for="otra">¿Cuál?</label><input class="texto" id="otra" maxlength="60" autocomplete="off" placeholder="Ej.: emitir guías de remisión" value="${esc(S.otra)}"></div>` : '');
}
const tarea = () => S.problema === 'otro' ? S.otra || 'Otra tarea' : PROBLEMAS[S.problema].t;
function pinta() {
  const i = PASOS.findIndex(p => p.id === ahora), p = PASOS[i], casa = ahora === 'inicio';
  $('#inicio').hidden = !casa; $('#app').hidden = casa;
  if (casa) { $('#empezar').textContent = S.nombre && !S.ej ? 'Continuar' : 'Empezar'; return gira(); }
  const fin = ahora === 'resultado', m = $('#paso');
  $('#app').className = 'app' + (fin ? ' fin' : '');
  $('#cuenta').textContent = fin ? 'Su diseño' : i ? `${i} de 7` : 'Sus datos';
  $('#ficha').innerHTML = S.problema && i > 1 ? `<dt>Su tarea</dt><dd>${esc(tarea())}</dd>` : '<dt>Al terminar</dt><dd>Verá el diseño de cómo debería funcionar y podrá probarlo.</dd>';
  m.innerHTML = fin ? resultado() : `<div class="hoja"><h2 tabindex="-1">${p.q}</h2>${p.ay ? `<p class="ayuda">${p.ay}</p>` : '<div class="aire"></div>'}${cuerpo(p)}</div>
    <div class="pie"><p class="err" id="err" role="alert"></p><div class="botones"><button type="button" class="atras" data-ir="atras">Atrás</button><button type="button" class="boton" data-ir="seguir">${i === 7 ? 'Ver mi diseño' : 'Continuar'}</button></div></div>`;
  hilo(i / (PASOS.length - 1)); scrollTo(0, 0); $('h2', m)?.focus({ preventScroll: true });
  $('#cine video')?.pause(); if (fin) { prueba(0, true); envia('Terminó'); }
}

/* ---------- Resultado ---------- */
const DICE = {
  reglas: ['No necesita IA. Le basta una regla.', 'Es más simple, más barato y siempre responde igual.'],
  mixta: ['Una regla decide. La IA solo lee.', 'La IA entiende lo que llega desordenado. Lo demás lo resuelve una regla.'],
  ia: ['Aquí la IA sí ayuda, con una persona al mando.', 'Cada caso es distinto: la IA propone y una persona aprueba.'],
  orden: ['Primero ponga orden. Todavía no es la IA.', 'Automatizar algo que cada quien hace distinto solo acelera el enredo.'],
  noconviene: ['Hoy no le conviene automatizar.', 'Son pocos casos o demoran poco. Empiece con esta versión simple, sin sistema.']
};
let actual = 0, reloj;
function pasosTrama(r) {
  const nadie = S.decide === 'nadie' ? 'Nombre a un responsable. ' : '';
  if (r === 'orden' || r === 'noconviene') return [['Esta semana', nadie + 'Escriba cómo se hace, en una sola hoja.'], ['Semana 2', 'Todos usan el mismo formato, sin excepción.'], ['Semanas 3 y 4', 'Anote cuántos casos hubo, cuánto demoraron y qué salió mal.'], ['Después', 'Repita esta autoconsultoría con esos números.']];
  return [['Diagnosticar', 'Medimos entre 10 y 30 casos reales para confirmar estas cifras.'], ['Gobernar', nadie + 'Dejamos por escrito los límites y quién aprueba.'], ['Implementar', 'Empezamos con el caso más común y casos reales. Su equipo queda capacitado.'], ['Acompañar', 'Revisamos los desvíos cada mes, según el soporte que se acuerde. Si no ahorra, se corrige o se detiene.']];
}
function cifras() {
  const c = cuenta(S);
  if (!c.nuevo) return `<p><b>${sol(c.hoy.mes)}</b>le cuesta hoy al mes</p><p><b>${mil(c.hoy.horas)} h</b>de trabajo al mes</p>`;
  const si = c.ahorro > 0;
  return `<p><b>${sol(c.hoy.mes)}</b>le cuesta hoy al mes</p><p><b>${sol(c.nuevo.mes)}</b>costaría ${si ? 'con este diseño' : 'automatizarlo'}</p><p><b>${si ? sol(c.ahorro) : c.desde ? mil(c.desde) : 'Nunca'}</b>${si ? 'de ahorro al mes' : c.desde ? `casos al mes harían falta; hoy son ${mil(c.casos)}` : 'convendría: cada caso ya es muy corto'}</p>${si ? `<p><b>${Math.max(1, Math.ceil(c.recupera))} ${c.recupera <= 1 ? 'mes' : 'meses'}</b>para recuperar la inversión</p>` : ''}`;
}
function resultado() {
  const r = respuesta(S), d = diseno(S), c = cuenta(S), simple = d.forma === 'simple', serv = PROBLEMAS[S.problema].serv;
  return `<div class="res">
  <section class="fallo v-${r}"><p class="pre">${S.ej ? 'Ejemplo con datos inventados · ' : ''}${esc(tarea())}</p><h2 tabindex="-1">${DICE[r][0]}</h2><p>${DICE[r][1]}</p></section>
  <section class="plano"><div class="titulo"><h3>Su diseño</h3><div class="seg vista"><button type="button" data-vista="hoy" aria-pressed="false">Así es hoy</button><button type="button" data-vista="debe" aria-pressed="true">Así debería ser</button></div></div>
    <div class="mesa"><div class="flujo" id="flujo"></div>
    <div class="prueba" id="prueba"><h4>Pruébelo: toque un caso</h4><div class="ops">${d.casos.map((x, k) => `<button type="button" class="op caso" data-caso="${k}" aria-pressed="${!k}"><span>${x.t}</span></button>`).join('')}</div><p class="dice" id="dice" aria-live="polite"></p></div></div></section>
  <section><h3>Cuánto le cuesta</h3><div class="cifras" id="cifras">${cifras()}</div>
    <details class="ajuste"><summary>Ajustar mis números</summary><div class="tresc">${[['dia', 'Casos al día'], ['min', 'Minutos por caso'], ['sueldo', 'Sueldo mensual, en soles']].map(([k, t]) => `<div class="campo"><label for="a-${k}">${t}</label><input class="texto" id="a-${k}" data-n="${k}" inputmode="decimal" autocomplete="off" value="${S[k]}"></div>`).join('')}</div></details>
    <p class="nota">Cifras aproximadas, con ${DIAS} días de trabajo al mes${c.nuevo ? `. Supone S/ ${mil(c.c.puesta)} de puesta en marcha repartidos en ${MESES} meses, S/ ${mil(c.c.licencia)} de licencias, ${c.c.mant} horas de mantenimiento al mes y el tiempo de quien revisa` : ''}. Se confirman midiendo casos reales.</p></section>
  <section><h3>Las reglas de su diseño</h3><ol class="cerrar">${d.limites.map(x => `<li>${x}</li>`).join('')}</ol>
    ${S.impacto === 'alto' ? '<p class="nota">Si el resultado afecta la contratación, el crédito o la salud de una persona, la norma peruana de IA puede pedir controles adicionales. Consúltelo con su abogado.</p>' : ''}</section>
  <section><h3>${simple ? 'Lo que puede hacer usted' : 'Cómo lo haría TRAMA'}</h3><ol class="semanas">${pasosTrama(r).map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join('')}</ol>
    ${simple ? '' : `<div class="serv"><p><b>${serv[0]}</b>${serv[2]}</p><p>${serv[1]}</p></div>`}</section>
  <section class="cierre"><h3>${simple ? '¿Lo conversamos?' : '¿Lo hacemos realidad?'}</h3><p>Kevin Woodman revisa este diseño con usted en 30 minutos.</p>
    <div class="acciones"><a class="boton claro" id="wa" target="_blank" rel="noopener" href="${WA + encodeURIComponent(resumen())}">Enviar mi diseño por WhatsApp</a><a class="borde" href="${CITA}" target="_blank" rel="noopener">Agendar 30 minutos</a><button class="borde" type="button" id="copia">Copiar mi diseño</button></div></section>
  <div class="otra"><button type="button" class="enlace" data-ir="atras">Corregir respuestas</button><button type="button" class="enlace" data-ir="nuevo">Revisar otra tarea</button></div></div>`;
}
function resumen() {
  const r = respuesta(S), d = diseno(S), c = cuenta(S);
  return [`AutoconsultorIA de TRAMA${S.ej ? ' (ejemplo)' : ''}`, ...(S.nombre && !S.ej ? [`${S.nombre.trim()}, ${S.empresa.trim()}`] : []), `Tarea: ${tarea()}`, `Resultado: ${DICE[r][0]}`, '', 'Mi diseño:', ...d.pasos.map((p, i) => `${i + 1}. ${p.quien}: ${p.que}`), '', `Hoy cuesta: ${sol(c.hoy.mes)} al mes`, ...(c.ahorro > 0 ? [`Ahorro estimado: ${sol(c.ahorro)} al mes`] : [])].join('\n');
}

/* El flujo: nodos en HTML y un hilo en SVG que rodea los pasos que el caso no usa */
function dibuja(hoy) {
  const d = diseno(S), f = $('#flujo');
  f.className = 'flujo' + (hoy ? ' hoy' : '');
  f.innerHTML = '<svg aria-hidden="true"><path class="base"/><path class="va"/><circle r="9"/></svg><ol>' + (hoy ? d.hoy.map(t => `<li><p>${t}</p></li>`) : d.pasos.map(p => `<li class="n-${p.id}" data-id="${p.id}"><b>${p.quien}</b><p>${p.que}</p></li>`)).join('') + '</ol>';
}
function prueba(k, quietoYa) {
  actual = k; clearTimeout(reloj); cancelAnimationFrame(prueba.a);
  const hoy = $('[data-vista=hoy]').getAttribute('aria-pressed') === 'true'; dibuja(hoy); $('#prueba').hidden = hoy;
  const f = $('#flujo'), s = $('svg', f), li = [...f.querySelectorAll('li')], H = f.clientHeight, X = 38, y = li.map(e => e.offsetTop + 27);
  s.setAttribute('viewBox', `0 0 64 ${H}`); s.style.height = H + 'px';
  const va = $('.va', s), base = $('.base', s), bola = $('circle', s);
  if (hoy) {
    let p = ''; const a = y[0], z = y.at(-1);
    for (let i = 0; i <= 240; i++) { const u = i / 240, e = Math.min(1, u * 8, (1 - u) * 8); p += (i ? 'L' : 'M') + (32 + e * Math.sin(u * 61) * 25).toFixed(1) + ' ' + (a + u * (z - a) + e * Math.cos(u * 47) * 24).toFixed(1); }
    va.setAttribute('d', p); bola.setAttribute('cx', 32); bola.setAttribute('cy', a); bola.style.opacity = 0; return;
  }
  const c = diseno(S).casos[k], usa = li.map(e => c.camino.includes(e.dataset.id));
  base.setAttribute('d', `M${X} ${y[0]}V${y.at(-1)}`);
  let p = `M${X} ${y[0]}`;
  for (let i = 1; i < y.length; i++) p += usa[i] ? usa[i - 1] ? `L${X} ${y[i]}` : `C10 ${(y[i - 1] + y[i]) / 2} ${X} ${(y[i - 1] + y[i]) / 2} ${X} ${y[i]}` : `C${X} ${(y[i - 1] + y[i]) / 2} 10 ${(y[i - 1] + y[i]) / 2} 10 ${y[i]}`;
  va.setAttribute('d', p); const L = va.getTotalLength();
  li.forEach((e, i) => e.classList.toggle('no', !usa[i]));
  const fin = () => { li.forEach((e, i) => e.classList.toggle('pasa', usa[i])); $('#dice').textContent = c.texto; };
  const pon = q => { const z = va.getPointAtLength(q * L); bola.setAttribute('cx', z.x); bola.setAttribute('cy', z.y); va.style.strokeDasharray = `${q * L} ${L}`; li.forEach((e, i) => { if (z.y >= y[i] - 4) e.classList.toggle('pasa', usa[i]); }); };
  if (quieto || quietoYa) { pon(1); return fin(); }
  $('#dice').textContent = '…'; const t0 = performance.now(), T = 1900;
  const cuadro = t => { if (!bola.isConnected) return; const q = Math.max(0, Math.min(1, (t - t0) / T)); pon(q); if (q < 1) prueba.a = requestAnimationFrame(cuadro); else fin(); };
  prueba.a = requestAnimationFrame(cuadro);
}

/* ---------- Acciones ---------- */
const lee = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } };
const guarda = () => { try { S.ej || localStorage.setItem(CLAVE, JSON.stringify(S)); } catch {} };
const ve = id => { ahora = id; if (location.hash.slice(1) !== id) location.hash = id; pinta(); };
function mueve(d) {
  const i = PASOS.findIndex(p => p.id === ahora);
  if (d > 0) { const e = PASOS[i].ok(); if (e) { const [t, c] = e.split('|'); $('#err').textContent = t; if (c) $('#' + c)?.focus(); return; } }
  guarda(); if (d > 0 && ahora === 'contacto') envia('Empezó'); if (S.ej && d < 0) return IR.inicio(); ve(!DESTINO && i + d === 0 ? 'inicio' : PASOS[i + d]?.id || 'inicio');
}
/* ---------- Envío a TRAMA: Zapier recibe y guarda en Notion ---------- */
function envia(etapa) {
  if (!DESTINO || S.ej || errorContacto()) return;
  S.id ||= Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const fin = etapa === 'Terminó', marca = fin ? JSON.stringify([S.id, ...PASOS.slice(1, 8).flatMap(p => p.grupos ? [S.dia, S.min] : [S[p.id]]), S.otra]) : S.id;
  if (S.enviado === marca) return;
  const d = { id: S.id, etapa, nombre: S.nombre, empresa: S.empresa, correo: S.correo, celular: S.celular, autorizo: `Aceptó ser contactado sobre este diseño, ${new Date().toISOString()}` };
  if (fin) Object.assign(d, { tarea: tarea(), resultado: DICE[respuesta(S)][0], respuestas: resumen().split('\n').slice(2).join('\n') });
  const id = S.id; fetch(DESTINO, { method: 'POST', body: new URLSearchParams(d), keepalive: true }).then(r => { if (r.ok && S.id === id) { S.enviado = marca; guarda(); } }).catch(() => {});
}
/* ---------- Video ---------- */
function video() {
  const c = $('#cine'), alto = matchMedia('(max-width:759px)').matches ? 'vertical' : 'horizontal';
  c.innerHTML = `<video controls playsinline autoplay preload="auto" poster="/autoconsultoria/video/portada-${alto}.jpg" src="/autoconsultoria/video/autoconsultoria-${alto}.mp4"></video><div class="tras" hidden><button type="button" class="boton claro" data-ir="empezar">Empezar</button><button type="button" class="enlace" data-ir="video">Ver otra vez</button></div>`;
  const v = $('video', c), t = $('.tras', c); v.onended = () => { t.hidden = false; }; v.onplay = () => { t.hidden = true; };
  c.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'center' }); v.play().catch(() => {});
}
const IR = {
  video,
  empezar() { if (S.ej) S = lee(); ve(PASOS.find(p => p.ok())?.id || 'resultado'); },
  ejemplo() { S = { ...EJEMPLO }; ve('resultado'); }, inicio() { if (S.ej) S = lee(); ve('inicio'); }, atras() { mueve(-1); }, seguir() { mueve(1); },
  nuevo() { if (S.ej) S = lee(); const { nombre, empresa, correo, celular, acepta } = S; S = { nombre, empresa, correo, celular, acepta }; guarda(); ve(errorContacto() ? 'contacto' : 'problema'); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ir) return IR[b.dataset.ir]();
  const marca = () => { for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); };
  if (b.dataset.caso) { marca(); prueba(+b.dataset.caso); if (innerWidth < 760) $('.plano').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); return; }
  if (b.dataset.vista) { marca(); return prueba(actual, true); }
  if (b.dataset.k) {
    const k = b.dataset.k, v = b.dataset.v; S[k] = isNaN(v) ? v : +v; marca(); $('#err').textContent = ''; guarda();
    if (k === 'problema') { $('#cual').hidden = v !== 'otro'; if (v === 'otro') { $('#otra').focus(); return; } }
    if ((k === 'dia' || k === 'min') && !(S.dia && S.min)) return;
    const aqui = ahora; return void setTimeout(() => ahora === aqui && mueve(1), quieto ? 0 : 260);
  }
  if (b.id === 'copia') navigator.clipboard.writeText(resumen()).then(() => b.textContent = 'Diseño copiado', () => b.textContent = 'No se pudo copiar');
});
document.addEventListener('input', e => {
  const t = e.target; if ($('#err')) $('#err').textContent = '';
  if (t.dataset.n) { const x = parseFloat(t.value.replace(/,(?=\d{3})/g, '').replace(',', '.')); if (x > 0) S[t.dataset.n] = x; }
  else if (t.id) S[t.id] = t.type === 'checkbox' ? t.checked : t.value;
  guarda();
});
/* Al ajustar números, la respuesta puede cambiar: se vuelve a armar todo el diseño */
document.addEventListener('change', e => {
  if (!e.target.dataset.n) return; const y = scrollY, foco = document.activeElement?.id;
  $('#paso').innerHTML = resultado(); $('.ajuste').open = true; prueba(0, true); scrollTo(0, y); if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return; e.preventDefault();
  if (e.target.dataset.n) return e.target.blur();
  const c = ['nombre', 'empresa', 'correo', 'celular'], i = c.indexOf(e.target.id); i >= 0 && i < 3 ? $('#' + c[i + 1]).focus() : ahora !== 'resultado' && mueve(1);
});
function deHash() {
  const id = location.hash.slice(1) || 'inicio'; if (id === ahora) return;
  const i = PASOS.findIndex(p => p.id === id), f = PASOS.findIndex(p => p.ok());
  ahora = i < 0 || !DESTINO && !i ? 'inicio' : f >= 0 && i > f ? f ? PASOS[f].id : 'inicio' : id; pinta();
}
addEventListener('hashchange', deHash);
let ancho = innerWidth; addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; if (ahora !== 'inicio') { hilo(PASOS.findIndex(p => p.id === ahora) / (PASOS.length - 1)); if (ahora === 'resultado') prueba(actual, true); } });
if (!DESTINO) $('.acciones small').textContent = 'Gratis. Siete preguntas de un toque.';
document.fonts?.ready.then(() => ahora === 'resultado' && prueba(actual, true));
const arranca = d => { S = d?.S || lee(); ahora = ''; deHash(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ S }));
hot?.ready ? hot.ready(arranca) : arranca(hot?.data);
}
