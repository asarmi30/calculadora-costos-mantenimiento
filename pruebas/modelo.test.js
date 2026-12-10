// Pruebas unitarias del modelo (no necesitan navegador ni DOM).
const assert = require("assert");
const Modelo = require("../js/modelo.js");
const { caso, resumen } = require("./caso");

console.log("Modelo");

caso("M1 calcularCosto multiplica horas por valor de hora", () => {
  assert.strictEqual(Modelo.calcularCosto(4, 56250), 225000);
  assert.strictEqual(Modelo.calcularCosto(1.5, 56250), 84375);
});

caso("M2 normalizarValorHora usa 56250 si el valor no es mayor que cero", () => {
  assert.strictEqual(Modelo.normalizarValorHora("60000"), 60000);
  [0, -5, "", "abc", undefined].forEach((v) => {
    assert.strictEqual(Modelo.normalizarValorHora(v), 56250);
  });
});

caso("M3 validarDatos devuelve el mensaje correcto", () => {
  assert.strictEqual(Modelo.validarDatos("  ", 2), "Escriba el nombre de la actividad.");
  assert.strictEqual(Modelo.validarDatos("Tarea", 0), "Las horas deben ser un número mayor que cero.");
  assert.strictEqual(Modelo.validarDatos("Tarea", NaN), "Las horas deben ser un número mayor que cero.");
  assert.strictEqual(Modelo.validarDatos("Tarea", -1), "Las horas deben ser un número mayor que cero.");
  assert.strictEqual(Modelo.validarDatos("Tarea", 2), "");
});

caso("M4 crearActividad calcula el costo", () => {
  assert.deepStrictEqual(Modelo.crearActividad("A", "Correctivo", 2, 1000),
    { nombre: "A", categoria: "Correctivo", horas: 2, costo: 2000 });
});

caso("M5 recalcularCostos no modifica la lista original", () => {
  const original = [Modelo.crearActividad("A", "Correctivo", 2, 1000)];
  const nueva = Modelo.recalcularCostos(original, 3000);
  assert.strictEqual(nueva[0].costo, 6000);
  assert.strictEqual(original[0].costo, 2000);
});

caso("M6 filtrarPorCategoria respeta 'Todas'", () => {
  const lista = [Modelo.crearActividad("A", "Correctivo", 1, 10), Modelo.crearActividad("B", "Preventivo", 1, 10)];
  assert.strictEqual(Modelo.filtrarPorCategoria(lista, "Todas").length, 2);
  assert.deepStrictEqual(Modelo.filtrarPorCategoria(lista, "Preventivo").map((a) => a.nombre), ["B"]);
  assert.strictEqual(Modelo.filtrarPorCategoria(lista, "Adaptativo").length, 0);
});

caso("M7 calcularTotal y calcularSubtotales", () => {
  const lista = [
    Modelo.crearActividad("A", "Correctivo", 2, 100),
    Modelo.crearActividad("B", "Preventivo", 1, 100),
    Modelo.crearActividad("C", "Correctivo", 1, 100)
  ];
  assert.strictEqual(Modelo.calcularTotal(lista), 400);
  assert.strictEqual(Modelo.calcularTotal([]), 0);
  assert.deepStrictEqual(Modelo.calcularSubtotales(lista, Modelo.CATEGORIAS), [
    { categoria: "Correctivo", subtotal: 300 }, { categoria: "Adaptativo", subtotal: 0 },
    { categoria: "Perfectivo", subtotal: 0 }, { categoria: "Preventivo", subtotal: 100 }
  ]);
});

caso("M8 las categorías son las cuatro del SWEBOK", () => {
  assert.deepStrictEqual(Modelo.CATEGORIAS, ["Correctivo", "Adaptativo", "Perfectivo", "Preventivo"]);
});

resumen();
