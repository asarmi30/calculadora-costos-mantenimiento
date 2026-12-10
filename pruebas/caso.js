// Ayudante mínimo para escribir casos de prueba sin dependencias.
let aprobados = 0;
let total = 0;

function caso(nombre, fn) {
  total++;
  try { fn(); aprobados++; console.log("  OK  " + nombre); }
  catch (e) { console.log("  FALLA  " + nombre + "\n        " + e.message); process.exitCode = 1; }
}

function resumen() {
  console.log(aprobados + " de " + total + " casos aprobados");
}

module.exports = { caso, resumen };
