/* ══ Generadores de retos de la 8261. ══ */
const PLANTILLAS = {voraz: ['primero', 'valor', 'optimo', 'gap'], local: ['delta', 'vecinos', 'optlocal', 'rutas'], recocido: ['prob', 'temp0', 'enfria', 'decide'], grasp: ['umbral', 'tamano', 'exito', 'arranques'],
  genetico: ['cruce', 'mutacion', 'torneo', 'ruleta'], mate: ['subprob', 'residual', 'bola', 'tiempo'], pareto: ['domina', 'frente', 'hv', 'crowd']};
const TEMA_PL = {voraz: _tm('A1', PLANTILLAS.voraz), local: _tm('A2', PLANTILLAS.local), recocido: _tm('B1', PLANTILLAS.recocido), grasp: _tm('B2', PLANTILLAS.grasp), genetico: _tm('B3', PLANTILLAS.genetico), mate: _tm('B4', PLANTILLAS.mate), pareto: _tm('C1', PLANTILLAS.pareto)};
const ABC = 'ABCDEFGH';
const listaItems = it => ({es: it.map((o, i) => `${ABC[i]} (valor ${o.v}, peso ${o.w})`).join('; '), en: it.map((o, i) => `${ABC[i]} (value ${o.v}, weight ${o.w})`).join('; '), pt: it.map((o, i) => `${ABC[i]} (valor ${o.v}, peso ${o.w})`).join('; ')});
const nombres = x => x.map((b, i) => b ? ABC[i] : '').filter(Boolean).join(', ');
const listaPts = P => P.map((p, i) => `${ABC[i]}(${p[0]}, ${p[1]})`).join('  ');
/* mochila de 5 objetos con razones distintas; si malo, la voraz queda por debajo del óptimo */
function mochiReto(r, malo) { for (let k = 0; k < 5000; k++) { const it = Array.from({length: 5}, () => { const w = entre(r, 2, 12); return {w, v: entre(r, w, w * 3)}; }), cap = entre(r, 14, 22), q = it.map(o => o.v / o.w).sort((a, b) => a - b); if (q.some((x, i) => i && x - q[i - 1] < 0.08) || suma(it.map(o => o.w)) <= cap + 4) continue; const g = vorazMochila(it, cap), o = optMochila(it, cap); if (!malo || o.v > g.v) return {it, cap, g, o}; } throw Error('sin instancia'); }
/* puntos con coordenadas distintas en cada eje */
const puntos = (r, n, m = 9) => { const xs = mezcla(Array.from({length: m}, (_x, i) => i + 1), r).slice(0, n), ys = mezcla(Array.from({length: m}, (_x, i) => i + 1), r).slice(0, n); return xs.map((x, i) => [x, ys[i]]); };
const GEN = {
  voraz: {
    pre: r => { const {it, cap, g, o} = mochiReto(r, true), O = LABS.voraz.op; return {tipo: 'om', ...om(r, O.menos, [O.igual, O.mas]), a: [cap, listaItems(it)], solA: [nombres(g.x), g.v, nombres(o.x), o.v], clave: [O.menos], numeros: [g.v, o.v], data: {it, cap}}; },
    primero: r => { const {it, cap} = mochiReto(r), g = vorazMochila(it, cap), b = g.ord[0]; return {tipo: 'om', ...om(r, ABC[b], [0, 1, 2, 3, 4].filter(i => i !== b).map(i => ABC[i])), a: [cap, listaItems(it)], solA: [ABC[b], it[b].v, it[b].w, fx(it[b].v / it[b].w, 2)], numeros: [it[b].v / it[b].w], data: {it, cap}}; },
    valor: r => { const {it, cap, g} = mochiReto(r); return {tipo: 'num', ok: g.v, tolAbs: 0.01, a: [cap, listaItems(it)], solA: [g.ord.map(i => ABC[i]).join(' > '), nombres(g.x), g.v, g.w], numeros: [g.v], data: {it, cap}}; },
    optimo: r => { const {it, cap, o} = mochiReto(r); return {tipo: 'num', ok: o.v, tolAbs: 0.01, a: [cap, listaItems(it)], solA: [nombres(o.x), o.v, o.w], numeros: [o.v], data: {it, cap}}; },
    gap: r => { const o = entre(r, 80, 400, 20), h = o - entre(r, 2, Math.floor(o * 0.2)), x = gapMax(o, h); return {tipo: 'num', ok: x, tolAbs: 0.06, unidad: '%', a: [h, o], solA: [h, o, fx(x, 2)], numeros: [x], data: {o, h}}; }
  },
  local: {
    pre: r => { const n = elige(r, [20, 30, 50, 80]), O = LABS.local.op; return {tipo: 'om', ...om(r, O.local, [O.global, O.peor, O.azar]), a: [n], solA: [n], clave: [O.local], data: {n}}; },
    delta: r => { const ab = entre(r, 5, 14), cd = entre(r, 5, 14), ac = entre(r, 3, 12), bd = entre(r, 3, 12), x = ac + bd - ab - cd; return {tipo: 'num', ok: x, tolAbs: 0.01, a: [ab, cd, ac, bd], solA: [ab, cd, ac, bd, x, x < 0 ? LABS.local.op.mejora : LABS.local.op.nomejora], numeros: [x], data: {ab, cd, ac, bd}}; },
    vecinos: r => { const n = entre(r, 6, 60), x = nVecinos2opt(n); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [n], solA: [n, x], numeros: [x], data: {n}}; },
    optlocal: r => { const c = entre(r, 60, 120), ok = r() < 0.5, v = Array.from({length: 5}, () => c + entre(r, 1, 20)); if (!ok) v[Math.floor(r() * 5)] = c - entre(r, 1, 9); return {tipo: 'vf', ok, a: [c, lst(v)], solA: [Math.min(...v), c, ok ? LABS.local.op.siol : LABS.local.op.nool], data: {c, v}}; },
    rutas: r => { const n = entre(r, 5, 10), x = nRutas(n); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [n], solA: [n, n - 1, x], numeros: [x], data: {n}}; }
  },
  recocido: {
    pre: r => { const d = entre(r, 4, 12), T = elige(r, [5, 10, 20]), O = LABS.recocido.op; return {tipo: 'om', ...om(r, O.sube, [O.baja, O.igual, O.uno]), a: [d, T, 2 * T], solA: [fx(probAcepta(d, T), 2), fx(probAcepta(d, 2 * T), 2), T, 2 * T], clave: [O.sube], data: {d, T}}; },
    prob: r => { const d = entre(r, 2, 20), T = entre(r, 4, 25), x = probAcepta(d, T); return {tipo: 'num', ok: x, tolAbs: 0.011, a: [d, T], solA: [d, T, fx(x, 3)], numeros: [x], data: {d, T}}; },
    temp0: r => { const d = entre(r, 5, 40, 5), p = elige(r, [0.5, 0.6, 0.7, 0.8, 0.9]), x = -d / Math.log(p); return {tipo: 'num', ok: x, tolRel: 0.02, a: [d, num2(p)], solA: [d, num2(p), fx(x, 2)], numeros: [x], data: {d, p}}; },
    enfria: r => { const T0 = entre(r, 50, 200, 10), al = elige(r, [0.8, 0.85, 0.9, 0.95]), k = entre(r, 3, 12), x = T0 * al ** k; return {tipo: 'num', ok: x, tolRel: 0.02, a: [T0, num2(al), k], solA: [T0, num2(al), k, fx(x, 2)], numeros: [x], data: {T0, al, k}}; },
    decide: r => { let d, T, p, u; do { d = entre(r, 2, 15); T = entre(r, 4, 20); p = probAcepta(d, T); u = R2(r()); } while (Math.abs(p - u) < 0.08); return {tipo: 'vf', ok: u < p, a: [d, T, num2(u)], solA: [d, T, fx(p, 3), num2(u), u < p ? LABS.recocido.op.si : LABS.recocido.op.no], data: {d, T, u}}; }
  },
  grasp: {
    pre: r => { const n = elige(r, [10, 50, 100]), O = LABS.grasp.op; return {tipo: 'om', ...om(r, O.misma, [O.distinta, O.optima, O.aleat]), a: [n], solA: [n], clave: [O.misma], data: {n}}; },
    umbral: r => { const a = entre(r, 5, 20), b = a + entre(r, 10, 40, 5), al = elige(r, [0.1, 0.2, 0.3, 0.4, 0.5]), x = a + al * (b - a); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [a, b, num2(al)], solA: [a, num2(al), b, num2(x)], numeros: [x], data: {a, b, al}}; },
    tamano: r => { const c = eligeN(r, [4, 6, 7, 9, 11, 12, 14, 17, 19, 22, 24], 6), al = elige(r, [0.2, 0.3, 0.5]), q = rcl(c, al); return {tipo: 'num', ok: q.lista.length, tolAbs: 0.01, a: [lst(c), num2(al)], solA: [Math.min(...c), num2(al), Math.max(...c), num2(R3(q.umbral)), q.lista.length], data: {c, al}}; },
    exito: r => { const p = elige(r, [0.02, 0.05, 0.1, 0.15, 0.2]), n = entre(r, 5, 40, 5), x = 100 * (1 - (1 - p) ** n); return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [num2(p), n], solA: [num2(p), n, fx(x, 1)], numeros: [x], data: {p, n}}; },
    arranques: r => { const p = elige(r, [0.03, 0.05, 0.08, 0.1, 0.2]), q = elige(r, [0.9, 0.95, 0.99]), x = Math.ceil(Math.log(1 - q) / Math.log(1 - p) - 1e-9); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [num2(p), pcn(q * 100, 0)], solA: [num2(p), num2(R2(1 - q)), fx(Math.log(1 - q) / Math.log(1 - p), 2), x], numeros: [x], data: {p, q}}; }
  },
  genetico: {
    pre: r => { const j = entre(r, 2, 9), O = LABS.genetico.op; return {tipo: 'om', ...om(r, O.nunca, [O.cruce, O.selec, O.tiempo]), a: [j], solA: [j], clave: [O.nunca], data: {j}}; },
    cruce: r => { let a, b, k, h; const s = x => x.join(''); do { a = Array.from({length: 8}, () => r() < 0.5 ? 0 : 1); b = Array.from({length: 8}, () => r() < 0.5 ? 0 : 1); k = entre(r, 2, 6); h = cruce1(a, b, k); } while (new Set([s(h[0]), s(h[1]), s(a), s(b)]).size < 4); return {tipo: 'om', ...om(r, s(h[0]), [s(h[1]), s(a), s(b)]), a: [s(a), s(b), k], solA: [k, s(a.slice(0, k)), s(b.slice(k)), s(h[0])], clave: [s(h[0])], data: {a, b, k}}; },
    mutacion: r => { const n = entre(r, 10, 60, 5), pm = elige(r, [0.01, 0.02, 0.05, 0.1]), x = 100 * (1 - pm) ** n; return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [n, num2(pm)], solA: [n, num2(pm), fx(x, 1)], numeros: [x], data: {n, pm}}; },
    torneo: r => { const N = entre(r, 10, 50, 5), k = entre(r, 2, 6), x = 100 * probTorneo(N, k); return {tipo: 'num', ok: x, tolAbs: 0.3, unidad: '%', a: [N, k], solA: [N, k, fx(x, 1)], numeros: [x], data: {N, k}}; },
    ruleta: r => { const f = Array.from({length: 4}, () => entre(r, 5, 40)), i = Math.floor(r() * 4), T = suma(f), x = 100 * f[i] / T; return {tipo: 'num', ok: x, tolAbs: 0.3, unidad: '%', a: [lst(f), f[i]], solA: [f[i], T, fx(x, 1)], numeros: [x], data: {f, i}}; }
  },
  mate: {
    pre: r => { const k = entre(r, 8, 14), O = LABS.mate.op; return {tipo: 'om', ...om(r, O.doble, [O.uno, O.igual, O.mitad]), a: [k, k + 1], solA: [k, 2 ** k, k + 1, 2 ** (k + 1)], clave: [O.doble], data: {k}}; },
    subprob: r => { const n = entre(r, 20, 60, 5), k = entre(r, 5, 12), x = 2 ** k; return {tipo: 'num', ok: x, tolAbs: 0.01, a: [n, n - k], solA: [n, n - k, k, x], numeros: [x], data: {n, k}}; },
    residual: r => { const cap = entre(r, 40, 90, 5), w = Array.from({length: 3}, () => entre(r, 4, 12)), x = cap - suma(w); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [cap, lst(w)], solA: [cap, suma(w), x], numeros: [x], data: {cap, w}}; },
    bola: r => { const n = entre(r, 6, 25), k = elige(r, [1, 2]), x = bolaHamming(n, k); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [n, k], solA: [k === 1 ? `1 + ${n}` : `1 + ${n} + ${combin(n, 2)}`, x], numeros: [x], data: {n, k}}; },
    tiempo: r => { const k = entre(r, 10, 16), t0 = elige(r, [0.1, 0.2, 0.5, 1]), e = entre(r, 2, 6), x = t0 * 2 ** e; return {tipo: 'num', ok: x, tolRel: 0.01, unidad: 's', a: [k, num2(t0), k + e], solA: [num2(t0), e, num2(x)], numeros: [x], data: {k, t0, e}}; }
  },
  pareto: {
    pre: r => { const a = entre(r, 2, 5), b = entre(r, 6, 9), c = entre(r, 6, 9), d = entre(r, 2, 5), O = LABS.pareto.op; return {tipo: 'om', ...om(r, O.ning, [O.ada, O.bda]), a: [a, b, c, d], solA: [a, c, d, b], clave: [O.ning], data: {a, b, c, d}}; },
    domina: r => { const O = LABS.pareto.op, k = Math.floor(r() * 3), x = [entre(r, 3, 6), entre(r, 3, 6)], y = k === 2 ? [x[0] + entre(r, 1, 3), x[1] - entre(r, 1, 2)] : [x[0] + entre(r, 1, 3), x[1] + entre(r, 0, 3)], [A, B] = k === 1 ? [y, x] : [x, y], bien = [O.ada, O.bda, O.ning][k]; return {tipo: 'om', ...om(r, bien, [O.ada, O.bda, O.ning].filter(o => o !== bien)), a: [`(${A})`.replace(',', ', '), `(${B})`.replace(',', ', ')], solA: [bien], clave: [bien], data: {A, B, k}}; },
    frente: r => { const P = puntos(r, 7), nd = frentes(P).map((f, i) => f === 1 ? ABC[i] : '').filter(Boolean); return {tipo: 'num', ok: nd.length, tolAbs: 0.01, a: [listaPts(P)], solA: [nd.join(', '), nd.length], data: {P}}; },
    hv: r => { const x = eligeN(r, [1, 2, 3, 4, 5, 6, 7], 3).sort((a, b) => a - b), y = eligeN(r, [1, 2, 3, 4, 5, 6, 7], 3).sort((a, b) => b - a), P = x.map((v, i) => [v, y[i]]), h = hipervolumen(P, [8, 8]); return {tipo: 'num', ok: h, tolAbs: 0.01, a: [listaPts(P)], solA: [P.map((p, i) => `(8 − ${p[0]})·(${i ? P[i - 1][1] : 8} − ${p[1]})`).join(' + '), h], numeros: [h], data: {P, ref: [8, 8]}}; },
    crowd: r => { const x = [0, entre(r, 1, 3), entre(r, 4, 6), 10], y = [10, entre(r, 6, 9), entre(r, 2, 5), 0], P = x.map((v, i) => [v, y[i]]), d = apinamiento(P)[1]; return {tipo: 'num', ok: d, tolAbs: 0.011, a: [listaPts(P)], solA: [P[2][0], P[0][1], P[2][1], num2(R3(d))], numeros: [d], data: {P}}; }
  }
};
