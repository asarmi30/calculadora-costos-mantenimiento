# Resultados de la reingeniería

## 1. Pruebas realizadas

Se ejecutaron las pruebas de regresión, modelo y vista.

**Resultado: 22 de 22 pruebas aprobadas.**

## 2. Métricas finales

- Archivos analizados: 3.
- Líneas de código: 140.
- Funciones: 27.
- Complejidad máxima: 4.
- Complejidad promedio: 1.22.
- Funciones que acceden al DOM: 11 de 27.
- Variables globales mutables: 0.
- Repeticiones de la lista de categorías: 1.

## 3. Organización del código

El proyecto quedó organizado bajo la arquitectura Modelo–Vista–Controlador (MVC):

- **Modelo:** contiene las reglas de negocio y los cálculos.
- **Vista:** se encarga de mostrar y leer la información de la página.
- **Controlador:** conecta el modelo con la vista.

## 4. Validación final

Se verificó el funcionamiento de la calculadora en Google Chrome, incluyendo filtros, costos y subtotales por categoría.

## 5. Conclusión

La reingeniería permitió separar las responsabilidades del código, reducir las variables globales mutables y mantener el funcionamiento de la calculadora. Todas las pruebas ejecutadas fueron aprobadas.
