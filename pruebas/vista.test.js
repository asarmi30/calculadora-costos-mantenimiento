// Pruebas de la vista con un DOM falso.
const assert = require("assert");
const path = require("path");
const { cargar } = require("./dom-falso");
const { caso, resumen } = require("./caso");

const raiz = path.join(__dirname, "..");
console.log("Vista");

// Carga solo modelo y vista (sin controlador) para probar la vista aislada.
function pagina() { return cargar(["js/modelo.js", "js/vista.js"], raiz); }

function conVista(d, codigo) {
  const vm = require("vm");
  return vm.runInContext(codigo, d.contexto);
}

caso("V1 llenarCategorias carga los dos selectores desde una sola lista", () => {
  const d = pagina();
  conVista(d, 'Vista.llenarCategorias(Modelo.CATEGORIAS)');
  assert.deepStrictEqual(d.texto("categoria"), ["Correctivo", "Adaptativo", "Perfectivo", "Preventivo"]);
  assert.deepStrictEqual(d.texto("filtro"), ["Todas", "Correctivo", "Adaptativo", "Perfectivo", "Preventivo"]);
});

caso("V2 mostrarLista, mostrarTotal y mostrarSubtotales usan el formato esperado", () => {
  const d = pagina();
  conVista(d, 'Vista.mostrarLista([{nombre:"A",categoria:"Correctivo",horas:2,costo:100}])');
  conVista(d, 'Vista.mostrarTotal(100)');
  conVista(d, 'Vista.mostrarSubtotales([{categoria:"Correctivo",subtotal:100}])');
  assert.deepStrictEqual(d.texto("lista"), ["A (Correctivo): 2 h - $ 100"]);
  assert.strictEqual(d.elementos.total.textContent, "Total: $ 100");
  assert.deepStrictEqual(d.texto("subtotales"), ["Correctivo: $ 100"]);
});

caso("V3 mostrarLista limpia la lista anterior", () => {
  const d = pagina();
  conVista(d, 'Vista.mostrarLista([{nombre:"A",categoria:"Correctivo",horas:1,costo:1}])');
  conVista(d, 'Vista.mostrarLista([])');
  assert.deepStrictEqual(d.texto("lista"), []);
});

caso("V4 leerFormulario convierte las horas a número", () => {
  const d = pagina();
  d.elementos.nombre.value = "X"; d.elementos.categoria.value = "Perfectivo"; d.elementos.horas.value = "3";
  const datos = conVista(d, "Vista.leerFormulario()");
  assert.strictEqual(datos.nombre, "X");
  assert.strictEqual(datos.categoria, "Perfectivo");
  assert.strictEqual(datos.horas, 3);
});

resumen();
