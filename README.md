# umh8261 · Inteligencia artificial en optimización

Laboratorios interactivos de apoyo a **Inteligencia artificial en optimización** (UMH 8261, obligatoria, 3 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8261/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`voraz`, `local`, `recocido`, `grasp`, `genetico`, `mate`, `pareto`).

> *English summary.* Seven labs to work with heuristics, metaheuristics and matheuristics: fill a knapsack against a greedy algorithm, untangle routes with 2-opt, cool down a simulated annealing, evolve a population and move points on a Pareto front. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| La mochila contra el voraz | Llena la mochila a mano e intenta superar a la regla voraz. | 4 tipos | 3 |
| Desenredar una ruta | Arrastra ciudades, invierte tramos y llega a un óptimo local. | 4 tipos | 3 |
| Enfriar sin quedarse atrapado | Elige temperatura y enfriamiento y mira cómo escapa de los valles. | 4 tipos | 3 |
| GRASP: azar con criterio | Regula cuánto azar hay en la construcción y compara muchos arranques. | 4 tipos | 3 |
| Una población que evoluciona | Haz avanzar generaciones y vigila el equilibrio entre mejora y diversidad. | 4 tipos | 3 |
| Fijar una parte y optimizar el resto | Combina búsqueda y resolución exacta de subproblemas. | 4 tipos | 3 |
| Mover el frente de Pareto | Arrastra soluciones y mira frentes, hipervolumen y apiñamiento. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 29/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- Unidades de la guía: técnicas heurísticas (laboratorios de construcción voraz y búsqueda local), metaheurísticas (recocido, GRASP y genéticos) y metaheurísticas multiobjetivo (Pareto).
- Las matheurísticas figuran en la descripción de la asignatura, pero no como unidad: el laboratorio que las trata es una propuesta.
- La evaluación de la guía es un 20 % de evaluación continua de prácticas y un 80 % de examen final. El simulacro de la app no reproduce ese examen.
- La guía no indica software; el código de ejemplo en Python es una propuesta.
- El resultado «diseñar, implementar» se trabaja solo en parte: la app enseña el mecanismo y el código, pero implementar en un problema propio queda para las prácticas.

## Límites

- Instancias pequeñas y simuladas: no permiten concluir qué algoritmo es mejor en problemas reales.
- No se tratan la búsqueda tabú, las colonias de hormigas, los enjambres de partículas ni NSGA-II completo (sí sus piezas: dominancia, frentes y distancia de apiñamiento).
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Javier Alcaraz Soria ([0000-0002-3526-508X](https://orcid.org/0000-0002-3526-508X)), Universidad Miguel Hernández de Elche
- José Juan López Espín ([0000-0001-6496-4018](https://orcid.org/0000-0001-6496-4018)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Alcaraz Soria, J., López Espín, J. (2026). *umh8261: interactive labs for Artificial intelligence in optimization (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769727 Metadatos en `CITATION.cff`.
