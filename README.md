# Calculadora de costos de mantenimiento

Aplicación web para calcular costos de actividades de mantenimiento de software según su categoría: correctivo, adaptativo, perfectivo y preventivo.

## Cómo ejecutar

Abre el archivo `index.html` en Google Chrome. No requiere instalación.

## Estructura del proyecto

- `index.html`: estructura de la aplicación.
- `js/modelo.js`: reglas de negocio y cálculos.
- `js/vista.js`: elementos visuales e interacción con el DOM.
- `js/controlador.js`: conecta el modelo y la vista.
- `pruebas/`: pruebas de regresión y pruebas unitarias.
- `herramientas/metricas.js`: análisis de métricas del código.
- `docs/`: documentación del proyecto.

## Pruebas

Ejecutar en la terminal:

`npm test`

Resultado final: todas las pruebas aprobadas.

## Integrantes

- Roberto Mario Deart Pérez
- Katherin Dayana Rodríguez Cruz
- Ana María Sarmiento Núñez

## Reingeniería

Se reorganizó el código utilizando la arquitectura Modelo-Vista-Controlador (MVC), separando las reglas de negocio, la presentación y el control de la aplicación.