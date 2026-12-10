# Plan de reingeniería

Objetivo: reestructurar `app.js` sin cambiar el comportamiento visible, de forma que la lógica sea independiente del DOM, esté probada y no repita datos.

## Planeación de ramas y fusiones (decidida antes de empezar)

- Siete ramas cortas, cada una creada desde `main` actualizado y fusionada con "Create a merge commit" antes de crear la siguiente. Así no hay conflictos entre ramas ni ramas de ajuste posteriores.
- Ningún Pull Request se cierra sin fusionar. Si una revisión pide cambios, se corrigen en la misma rama antes de fusionar.
- Verificación antes de cada PR: `npm test` debe terminar en "TODAS LAS PRUEBAS APROBARON".

| Fase | PR | Rama | Responsable | Contenido |
|---|---|---|---|---|
| 1. Diagnóstico y línea base | 1 | `feature/linea-base-pr1` | Ana María | `herramientas/metricas.js`, `pruebas/dom-falso.js`, `pruebas/regresion.js`, `docs/diagnostico.md` |
| 2. Entorno y control de cambios | 2 | `reingenieria/f2-entorno` | Katherin | `package.json`, `pruebas/caso.js`, `pruebas/ejecutar-todo.js`, `.gitignore` verificado con `git check-ignore`, este plan |
| 3. Reestructuración incremental (A) | 3 | `reingenieria/f3a-modelo` | Katherin | `js/modelo.js` y `pruebas/modelo.test.js` |
| 3. Reestructuración incremental (B) | 4 | `reingenieria/f3b-vista` | Roberto | `js/vista.js` y `pruebas/vista.test.js` |
| 3. Reestructuración incremental (C) | 5 | `reingenieria/f3c-controlador` | Roberto | `js/controlador.js`, `index.html` (scripts y selectores), retiro de `app.js` |
| 4. Verificación y regresión | 6 | `reingenieria/f4-verificacion` | Ana María | métricas posteriores, prueba en navegador, `docs/resultados-reingenieria.md` |
| 5. Cierre y documentación | 7 | `reingenieria/f5-cierre` | Ana María | `README.md`, `CHANGELOG.md` |

Criterio de aceptación de cada fase: los 10 casos de regresión siguen aprobando y el comportamiento de la página en el navegador es el mismo.
