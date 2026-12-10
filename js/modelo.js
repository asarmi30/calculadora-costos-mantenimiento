// Modelo: reglas de negocio de la calculadora. No usa el DOM, por eso se puede probar en Node.

const VALOR_HORA_INICIAL = 56250;

const CATEGORIAS = ["Correctivo", "Adaptativo", "Perfectivo", "Preventivo"];

// Calcula el costo de una actividad.
function calcularCosto(horas, valorHora) {
  return horas * valorHora;
}

// Devuelve el valor de hora válido: si no es mayor que cero, usa el valor inicial.
function normalizarValorHora(valor) {
  const numero = Number(valor);
  return numero > 0 ? numero : VALOR_HORA_INICIAL;
}

// Valida el nombre y las horas; devuelve el mensaje de error o "" si todo está bien.
function validarDatos(nombre, horas) {
  if (nombre.trim() === "") {
    return "Escriba el nombre de la actividad.";
  }

  if (isNaN(horas) || horas <= 0) {
    return "Las horas deben ser un número mayor que cero.";
  }

  return "";
}

// Crea una actividad con su costo ya calculado.
function crearActividad(nombre, categoria, horas, valorHora) {
  return {
    nombre: nombre,
    categoria: categoria,
    horas: horas,
    costo: calcularCosto(horas, valorHora)
  };
}

// Devuelve las mismas actividades con el costo recalculado para otro valor de hora.
function recalcularCostos(actividades, valorHora) {
  return actividades.map((a) => crearActividad(a.nombre, a.categoria, a.horas, valorHora));
}

// Devuelve las actividades de la categoría pedida ("Todas" no filtra).
function filtrarPorCategoria(actividades, filtro) {
  return actividades.filter((a) => filtro === "Todas" || a.categoria === filtro);
}

// Suma el costo de todas las actividades.
function calcularTotal(actividades) {
  return actividades.reduce((suma, a) => suma + a.costo, 0);
}

// Devuelve el subtotal de cada categoría, en el orden de la lista de categorías.
function calcularSubtotales(actividades, categorias) {
  return categorias.map((categoria) => ({
    categoria: categoria,
    subtotal: calcularTotal(filtrarPorCategoria(actividades, categoria))
  }));
}

const Modelo = {
  VALOR_HORA_INICIAL, CATEGORIAS, calcularCosto, normalizarValorHora, validarDatos,
  crearActividad, recalcularCostos, filtrarPorCategoria, calcularTotal, calcularSubtotales
};

// En el navegador no existe "module"; en Node sirve para las pruebas.
if (typeof module !== "undefined") {
  module.exports = Modelo;
}
