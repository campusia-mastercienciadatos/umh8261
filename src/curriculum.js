/* ══ Currículo de la 8261 como datos. RA literales de la guía UMH (es, en). Temas y laboratorios: propuesta pendiente de revisión. ══ */
const CURSO = {codigo: '8261', modulos: [{id: 'A', c: '#A1222B'}, {id: 'B', c: '#1F5673'}, {id: 'C', c: '#0E7C66'}]};
const RA = raDe([
  ['Aprender técnicas avançadas para a resolução de problemas de otimização combinatória', _('Resolver a mano y con el simulador instancias pequeñas de la mochila y del viajante, y medir la distancia al óptimo.', 'Solve small knapsack and travelling salesman instances by hand and with the simulator, and measure the gap to the optimum.', 'Resolver à mão e com o simulador instâncias pequenas da mochila e do caixeiro-viajante, e medir a distância ao ótimo.')],
  ['Aprender a desenhar, implementar e aplicar técnicas meta-heurísticas', _('Ajustar los parámetros del recocido, GRASP y un genético y calcular sus pasos. La implementación propia se hace en las prácticas.', 'Tune the parameters of annealing, GRASP and a genetic algorithm and compute their steps. Your own implementation is done in the practical sessions.', 'Ajustar os parâmetros do recozimento, do GRASP e de um genético e calcular os seus passos. A implementação própria faz-se nas aulas práticas.')],
  ['Aprender a desenhar, implementar e aplicar técnicas heurísticas', _('Aplicar una regla voraz y movimientos 2-opt, y reconocer un óptimo local.', 'Apply a greedy rule and 2-opt moves, and recognise a local optimum.', 'Aplicar uma regra gulosa e movimentos 2-opt, e reconhecer um ótimo local.')]
]);
const TEMAS = [
  {id: 'A1', mod: 'A', ra: ['RA1', 'RA3'], t: _('Heurísticas constructivas', 'Constructive heuristics', 'Heurísticas construtivas')},
  {id: 'A2', mod: 'A', ra: ['RA1', 'RA3'], t: _('Búsqueda local', 'Local search', 'Pesquisa local')},
  {id: 'B1', mod: 'B', ra: ['RA2'], t: _('Recocido simulado', 'Simulated annealing', 'Recozimento simulado')},
  {id: 'B2', mod: 'B', ra: ['RA1', 'RA2'], t: _('GRASP y arranque múltiple', 'GRASP and multi-start', 'GRASP e arranque múltiplo')},
  {id: 'B3', mod: 'B', ra: ['RA2'], t: _('Algoritmos genéticos', 'Genetic algorithms', 'Algoritmos genéticos')},
  {id: 'B4', mod: 'B', ra: ['RA1', 'RA2'], t: _('Matheurísticas', 'Matheuristics', 'Mateheurísticas')},
  {id: 'C1', mod: 'C', ra: ['RA2'], t: _('Optimización multiobjetivo', 'Multi-objective optimization', 'Otimização multiobjetivo')}
];
const MISIONES = [
  {id: 'voraz', hub: _('Mochila', 'Knapsack', 'Mochila'), ico: 'scale', c: '#A1222B', temas: ['A1'], t: _('La mochila contra el voraz', 'Knapsack versus greedy', 'A mochila contra o guloso'), d: _('Llena la mochila a mano e intenta superar a la regla voraz.', 'Fill the knapsack by hand and try to beat the greedy rule.', 'Encha a mochila à mão e tente superar a regra gulosa.')},
  {id: 'local', hub: _('2-opt', '2-opt', '2-opt'), ico: 'route', c: '#B5452B', temas: ['A2'], t: _('Desenredar una ruta', 'Untangling a route', 'Desenredar uma rota'), d: _('Arrastra ciudades, invierte tramos y llega a un óptimo local.', 'Drag cities, reverse segments and reach a local optimum.', 'Arraste cidades, inverta troços e chegue a um ótimo local.')},
  {id: 'recocido', hub: _('Recocido', 'Annealing', 'Recozimento'), ico: 'flame', c: '#8A5A00', temas: ['B1'], t: _('Enfriar sin quedarse atrapado', 'Cooling without getting stuck', 'Arrefecer sem ficar preso'), d: _('Elige temperatura y enfriamiento y mira cómo escapa de los valles.', 'Choose temperature and cooling and see how it escapes from valleys.', 'Escolha temperatura e arrefecimento e veja como escapa dos vales.')},
  {id: 'grasp', hub: _('GRASP', 'GRASP', 'GRASP'), ico: 'refresh', c: '#1F5673', temas: ['B2'], t: _('GRASP: azar con criterio', 'GRASP: guided randomness', 'GRASP: acaso com critério'), d: _('Regula cuánto azar hay en la construcción y compara muchos arranques.', 'Set how much randomness the construction has and compare many starts.', 'Regule quanto acaso há na construção e compare muitos arranques.')},
  {id: 'genetico', hub: _('Genético', 'Genetic', 'Genético'), ico: 'users', c: '#6A4C93', temas: ['B3'], t: _('Una población que evoluciona', 'An evolving population', 'Uma população que evolui'), d: _('Haz avanzar generaciones y vigila el equilibrio entre mejora y diversidad.', 'Step through generations and watch the balance between improvement and diversity.', 'Avance gerações e vigie o equilíbrio entre melhoria e diversidade.')},
  {id: 'mate', hub: _('Matheurística', 'Matheuristic', 'Mateheurística'), ico: 'cpu', c: '#454A5C', temas: ['B4'], t: _('Fijar una parte y optimizar el resto', 'Fix a part and optimise the rest', 'Fixar uma parte e otimizar o resto'), d: _('Combina búsqueda y resolución exacta de subproblemas.', 'Combine search with the exact solution of subproblems.', 'Combine pesquisa e resolução exata de subproblemas.')},
  {id: 'pareto', hub: _('Pareto', 'Pareto', 'Pareto'), ico: 'target', c: '#0E7C66', temas: ['C1'], t: _('Mover el frente de Pareto', 'Moving the Pareto front', 'Mover a frente de Pareto'), d: _('Arrastra soluciones y mira frentes, hipervolumen y apiñamiento.', 'Drag solutions and see fronts, hypervolume and crowding.', 'Arraste soluções e veja frentes, hipervolume e aglomeração.')}
];
const REFS = [...REFS_BASE,
  {txt: 'Kirkpatrick, S., Gelatt, C. D. & Vecchi, M. P. (1983). Optimization by simulated annealing. Science, 220(4598), 671–680.', doi: '10.1126/science.220.4598.671'},
  {txt: 'Croes, G. A. (1958). A method for solving traveling-salesman problems. Operations Research, 6(6), 791–812.', doi: '10.1287/opre.6.6.791'},
  {txt: 'Feo, T. A. & Resende, M. G. C. (1995). Greedy randomized adaptive search procedures. Journal of Global Optimization, 6, 109–133.', doi: '10.1007/BF01096763'},
  {txt: 'Deb, K., Pratap, A., Agarwal, S. & Meyarivan, T. (2002). A fast and elitist multiobjective genetic algorithm: NSGA-II. IEEE Transactions on Evolutionary Computation, 6(2), 182–197.', doi: '10.1109/4235.996017'},
  {txt: 'Fischetti, M. & Lodi, A. (2003). Local branching. Mathematical Programming, 98, 23–47.', doi: '10.1007/s10107-003-0395-5'},
  {txt: 'Talbi, E.-G. Metaheuristics: From Design to Implementation. Wiley. (Bibliografía de la guía docente.)'},
  {txt: 'Martí, R., Pardalos, P. M. & Resende, M. G. C. (eds.). Handbook of Heuristics. Springer. (Bibliografía de la guía docente.)'}];
