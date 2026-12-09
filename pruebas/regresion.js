// Pruebas de regresión: el comportamiento visible debe ser idéntico antes y después de la reingeniería.
// Uso: node pruebas/regresion.js [script1.js script2.js ...]   (por defecto: la versión vigente)
const assert = require("assert");
const path = require("path");
const { cargar } = require("./dom-falso");

const raiz = path.join(__dirname, "..");
const fs = require("fs");
// Por defecto prueba la versión actual: la reestructurada (js/) si existe, o el app.js original.
const porDefecto = fs.existsSync(path.join(raiz, "js", "controlador.js"))
  ? ["js/modelo.js", "js/vista.js", "js/controlador.js"]
  : ["app.js"];
const scripts = process.argv.length > 2 ? process.argv.slice(2) : porDefecto;

let pasaron = 0;
function caso(nombre, fn) {
  try { fn(); pasaron++; console.log("  OK  " + nombre); }
  catch (e) { console.log("  FALLA  " + nombre + "\n        " + e.message); process.exitCode = 1; }
}
function agregar(d, nombre, categoria, horas) {
  d.elementos.nombre.value = nombre;
  d.elementos.categoria.value = categoria;
  d.elementos.horas.value = String(horas);
  d.elementos.agregar.disparar("click");
}

console.log("Regresión sobre: " + scripts.join(", "));

caso("R1 estado inicial: total en cero y cuatro subtotales", () => {
  const d = cargar(scripts, raiz);
  assert.strictEqual(d.elementos.total.textContent, "Total: $ 0");
  assert.deepStrictEqual(d.texto("subtotales"),
    ["Correctivo: $ 0", "Adaptativo: $ 0", "Perfectivo: $ 0", "Preventivo: $ 0"]);
  assert.deepStrictEqual(d.texto("lista"), []);
});

caso("R2 agrega una actividad válida (4 h x 56250)", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "Corregir error de login", "Correctivo", 4);
  assert.deepStrictEqual(d.texto("lista"), ["Corregir error de login (Correctivo): 4 h - $ 225000"]);
  assert.strictEqual(d.elementos.total.textContent, "Total: $ 225000");
  assert.strictEqual(d.texto("subtotales")[0], "Correctivo: $ 225000");
  assert.strictEqual(d.elementos.mensaje.textContent, "");
});

caso("R3 rechaza nombre vacío", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "   ", "Correctivo", 2);
  assert.strictEqual(d.elementos.mensaje.textContent, "Escriba el nombre de la actividad.");
  assert.deepStrictEqual(d.texto("lista"), []);
});

caso("R4 rechaza horas en cero, negativas o vacías", () => {
  [0, -3, ""].forEach((h) => {
    const d = cargar(scripts, raiz);
    agregar(d, "Tarea", "Adaptativo", h);
    assert.strictEqual(d.elementos.mensaje.textContent, "Las horas deben ser un número mayor que cero.");
    assert.deepStrictEqual(d.texto("lista"), []);
  });
});

caso("R5 el mensaje de error se borra al agregar bien", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "", "Correctivo", 1);
  agregar(d, "Tarea", "Correctivo", 1);
  assert.strictEqual(d.elementos.mensaje.textContent, "");
  assert.strictEqual(d.texto("lista").length, 1);
});

caso("R6 subtotales y total con varias categorías", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "A", "Correctivo", 2);
  agregar(d, "B", "Preventivo", 1);
  agregar(d, "C", "Correctivo", 1);
  assert.deepStrictEqual(d.texto("subtotales"),
    ["Correctivo: $ 168750", "Adaptativo: $ 0", "Perfectivo: $ 0", "Preventivo: $ 56250"]);
  assert.strictEqual(d.elementos.total.textContent, "Total: $ 225000");
});

caso("R7 el filtro muestra solo la categoría elegida y 'Todas' las muestra todas", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "A", "Correctivo", 1);
  agregar(d, "B", "Perfectivo", 1);
  d.elementos.filtro.value = "Perfectivo";
  d.elementos.filtro.disparar("change");
  assert.deepStrictEqual(d.texto("lista"), ["B (Perfectivo): 1 h - $ 56250"]);
  d.elementos.filtro.value = "Todas";
  d.elementos.filtro.disparar("change");
  assert.strictEqual(d.texto("lista").length, 2);
});

caso("R8 cambiar el valor de la hora recalcula todo", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "A", "Correctivo", 2);
  d.elementos.valorHora.value = "60000";
  d.elementos.valorHora.disparar("input");
  assert.deepStrictEqual(d.texto("lista"), ["A (Correctivo): 2 h - $ 120000"]);
  assert.strictEqual(d.elementos.total.textContent, "Total: $ 120000");
});

caso("R9 valor de hora inválido (0, negativo o vacío) vuelve al valor inicial 56250", () => {
  ["0", "-5", ""].forEach((v) => {
    const d = cargar(scripts, raiz);
    d.elementos.valorHora.value = v;
    agregar(d, "A", "Correctivo", 1);
    assert.deepStrictEqual(d.texto("lista"), ["A (Correctivo): 1 h - $ 56250"]);
  });
});

caso("R10 horas decimales", () => {
  const d = cargar(scripts, raiz);
  agregar(d, "A", "Adaptativo", 1.5);
  assert.deepStrictEqual(d.texto("lista"), ["A (Adaptativo): 1.5 h - $ 84375"]);
});

console.log(pasaron + " de 10 casos aprobados");
