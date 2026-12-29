/* ══ Núcleo de la 8261: mochila, viajante, recocido, GRASP, genético, matheurística y Pareto. Lógica pura. ══ */
/* mochila 0-1: items [{v, w}], x = vector de 0/1 */
const mochila = (it, x) => ({v: suma(it.map((o, i) => x[i] ? o.v : 0)), w: suma(it.map((o, i) => x[i] ? o.w : 0))});
const CRIT = {ratio: o => o.v / o.w, valor: o => o.v, peso: o => -o.w};
function vorazMochila(it, cap, crit = 'ratio') {
  const x = it.map(() => 0), ord = it.map((_o, i) => i).sort((a, b) => CRIT[crit](it[b]) - CRIT[crit](it[a]) || a - b); let r = cap;
  ord.forEach(i => { if (it[i].w <= r) { x[i] = 1; r -= it[i].w; } }); return {x, ord, ...mochila(it, x)};
}
function optMochila(it, cap) {                       // programación dinámica exacta (pesos enteros)
  const n = it.length, F = Array.from({length: n + 1}, () => new Array(cap + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let c = 0; c <= cap; c++) F[i][c] = Math.max(F[i - 1][c], it[i - 1].w <= c ? F[i - 1][c - it[i - 1].w] + it[i - 1].v : 0);
  const x = new Array(n).fill(0); for (let i = n, c = cap; i > 0; i--) if (F[i][c] !== F[i - 1][c]) { x[i - 1] = 1; c -= it[i - 1].w; }
  return {x, ...mochila(it, x)};
}
const gapMax = (opt, v) => (opt - v) / opt * 100;     // maximizar
const gapMin = (opt, v) => (v - opt) / opt * 100;     // minimizar
function instMochila(n, seed, corr = 0.5) { const r = prng(seed), it = Array.from({length: n}, () => { const w = 3 + Math.floor(r() * 18); return {w, v: Math.max(2, Math.round(w * (1 + r() * 1.6 * (1 - corr)) + r() * 6))}; }); return {it, cap: Math.round(suma(it.map(o => o.w)) * 0.45)}; }
/* viajante euclídeo */
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const longitud = (P, T) => suma(T.map((c, i) => dist(P[c], P[T[(i + 1) % T.length]])));
/* construcción por vecino más cercano; con alfa > 0 elige al azar en la lista restringida de candidatos */
function rcl(costes, alfa) { const a = Math.min(...costes), b = Math.max(...costes), u = a + alfa * (b - a); return {umbral: u, lista: costes.map((_c, i) => i).filter(i => costes[i] <= u + 1e-9)}; }
function construye(P, alfa = 0, r = Math.random, ini = 0) {
  const T = [ini], q = P.map((_p, i) => i).filter(i => i !== ini);
  while (q.length) { const c = q.map(i => dist(P[T[T.length - 1]], P[i])), l = rcl(c, alfa).lista, k = alfa === 0 ? c.indexOf(Math.min(...c)) : l[Math.floor(r() * l.length)]; T.push(q.splice(k, 1)[0]); } return T;
}
const delta2opt = (P, T, i, j) => { const n = T.length, a = P[T[i]], b = P[T[i + 1]], c = P[T[j]], d = P[T[(j + 1) % n]]; return dist(a, c) + dist(b, d) - dist(a, b) - dist(c, d); };
const invierte = (T, i, j) => [...T.slice(0, i + 1), ...T.slice(i + 1, j + 1).reverse(), ...T.slice(j + 1)];
function mejor2opt(P, T) { let m = null; for (let i = 0; i < T.length - 1; i++) for (let j = i + 2; j < T.length; j++) { if (i === 0 && j === T.length - 1) continue; const d = delta2opt(P, T, i, j); if (d < -1e-9 && (!m || d < m.d)) m = {i, j, d}; } return m; }
function busca2opt(P, T) { let n = 0, m; while ((m = mejor2opt(P, T)) && n < 500) { T = invierte(T, m.i, m.j); n++; } return {T, n, L: longitud(P, T)}; }
const nVecinos2opt = n => n * (n - 3) / 2;
const nRutas = n => { let f = 1; for (let i = 2; i < n; i++) f *= i; return f / 2; };
/* recocido simulado (minimizar) */
const probAcepta = (d, T) => d <= 0 ? 1 : Math.exp(-d / T);
const PAISAJE = x => 34 + 0.012 * (x - 52) ** 2 + 13 * Math.sin(x / 4.6) + 6 * Math.sin(x / 2.1 + 1);   // x entero de 0 a 100
const OPT_PAISAJE = (() => { let m = 0; for (let x = 0; x <= 100; x++) if (PAISAJE(x) < PAISAJE(m)) m = x; return m; })();
function pasoSA(s, r, alfa) { const pasos = [-7, -3, -1, 1, 3, 7], x1 = clamp(s.x + pasos[Math.floor(r() * 6)], 0, 100), d = PAISAJE(x1) - PAISAJE(s.x), p = probAcepta(d, s.T), si = r() < p;
  return {x: si ? x1 : s.x, T: s.T * alfa, k: s.k + 1, mejor: si && PAISAJE(x1) < PAISAJE(s.mejor) ? x1 : s.mejor, d, p, si, empeora: si && d > 0}; }
/* genético sobre cadenas de bits: mochila con penalización */
const aptitud = (it, cap, x) => { const m = mochila(it, x); return m.w <= cap ? m.v : Math.max(0, m.v - 4 * (m.w - cap)); };
const cruce1 = (a, b, k) => [[...a.slice(0, k), ...b.slice(k)], [...b.slice(0, k), ...a.slice(k)]];
const probTorneo = (N, k) => 1 - (1 - 1 / N) ** k;   // torneo con reemplazamiento: probabilidad de que participe (y gane) el mejor
function generacion(pob, fit, r, pm, k, elite) {
  const f = pob.map(fit), sel = () => { let m = Math.floor(r() * pob.length); for (let i = 1; i < k; i++) { const c = Math.floor(r() * pob.length); if (f[c] > f[m]) m = c; } return pob[m]; }, out = [];
  if (elite) out.push(pob[f.indexOf(Math.max(...f))].slice());
  while (out.length < pob.length) { const [h1, h2] = cruce1(sel(), sel(), 1 + Math.floor(r() * (pob[0].length - 1))); for (const h of [h1, h2]) if (out.length < pob.length) out.push(h.map(b => r() < pm ? 1 - b : b)); } return out;
}
const diversidad = pob => media(pob[0].map((_b, j) => { const p = media(pob.map(x => x[j])); return 4 * p * (1 - p); }));   // 1 = mitad y mitad; 0 = todos iguales
/* matheurística: libera las variables L y resuelve exactamente ese subproblema (enumeración 2^k) */
function optimizaLibres(it, cap, x, L) {
  const fijo = mochila(it, x.map((b, i) => L.includes(i) ? 0 : b)), res = cap - fijo.w; let mejor = -1, mv = -1;
  for (let m = 0; m < 2 ** L.length; m++) { let v = 0, w = 0; for (let j = 0; j < L.length; j++) if (m >> j & 1) { v += it[L[j]].v; w += it[L[j]].w; } if (w <= res && v > mv) { mv = v; mejor = m; } }
  const y = x.slice(); L.forEach((i, j) => { y[i] = mejor >> j & 1; }); return {x: y, evals: 2 ** L.length, res};
}
const combin = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const bolaHamming = (n, k) => { let s = 0; for (let i = 0; i <= k; i++) s += combin(n, i); return s; };
/* Pareto, dos objetivos a minimizar */
const domina = (a, b) => a[0] <= b[0] && a[1] <= b[1] && (a[0] < b[0] || a[1] < b[1]);
function frentes(P) { const f = new Array(P.length).fill(0); let q = P.map((_p, i) => i), k = 1; while (q.length) { const nd = q.filter(i => !q.some(j => domina(P[j], P[i]))); nd.forEach(i => { f[i] = k; }); q = q.filter(i => !nd.includes(i)); k++; } return f; }
function hipervolumen(P, ref) { const N = P.filter(p => p[0] < ref[0] && p[1] < ref[1]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); let y = ref[1], h = 0; N.forEach(p => { if (p[1] < y) { h += (ref[0] - p[0]) * (y - p[1]); y = p[1]; } }); return h; }
function apinamiento(F) { const n = F.length, d = new Array(n).fill(0); [0, 1].forEach(k => { const o = F.map((_p, i) => i).sort((a, b) => F[a][k] - F[b][k]), rg = F[o[n - 1]][k] - F[o[0]][k] || 1; d[o[0]] = d[o[n - 1]] = Infinity; for (let i = 1; i < n - 1; i++) d[o[i]] += (F[o[i + 1]][k] - F[o[i - 1]][k]) / rg; }); return d; }
