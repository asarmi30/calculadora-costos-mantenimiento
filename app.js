// Calculadora de costos de mantenimiento
const actividades = [];
const VALOR_HORA_INICIAL = 56250; // 9.000.000 / 160 horas al mes
const CATEGORIAS = ["Correctivo", "Adaptativo", "Perfectivo", "Preventivo"];

// Calcula el costo de una actividad según sus horas y el valor de la hora.
function calcularCosto(horas, valorHora) {
  return horas * valorHora;
}

// Lee el valor de la hora escrito por el usuario. Si no es válido, usa el valor inicial.
function obtenerValorHora() {
  const valor = Number(document.getElementById("valorHora").value);
  return valor > 0 ? valor : VALOR_HORA_INICIAL;
}

// Crea una actividad y la guarda en la lista.
function agregarActividad(nombre, categoria, horas) {
  actividades.push({
    nombre: nombre,
    categoria: categoria,
    horas: horas,
    costo: calcularCosto(horas, obtenerValorHora()),
  });
}

// Revisa los datos del formulario. Devuelve un mensaje de error, o "" si todo está bien.
function validarDatos(nombre, horas) {
  if (nombre.trim() === "") {
    return "Escriba el nombre de la actividad.";
  }
  if (isNaN(horas) || horas <= 0) {
    return "Las horas deben ser un número mayor que cero.";
  }
  return "";
}

// Muestra la lista de actividades en pantalla.
function mostrarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  actividades.forEach((a) => {
    const li = document.createElement("li");
    li.textContent = a.nombre + " (" + a.categoria + "): " + a.horas + " h - $ " + a.costo;
    lista.appendChild(li);
  });
}

// Calcula el total de las actividades y lo muestra en pantalla.
function mostrarTotal() {
  let total = 0;
  actividades.forEach((a) => {
    total = total + a.costo;
  });
  document.getElementById("total").textContent = "Total: $ " + total;
}

// Muestra el subtotal de cada categoría de mantenimiento.
function mostrarSubtotales() {
  const contenedor = document.getElementById("subtotales");
  contenedor.innerHTML = "";
  CATEGORIAS.forEach((categoria) => {
    let subtotal = 0;
    actividades.forEach((a) => {
      if (a.categoria === categoria) {
        subtotal = subtotal + a.costo;
      }
    });
    const li = document.createElement("li");
    li.textContent = categoria + ": $ " + subtotal;
    contenedor.appendChild(li);
  });
}

// Actualiza toda la pantalla.
function refrescar() {
  mostrarLista();
  mostrarTotal();
  mostrarSubtotales();
}

// Evento del botón "Agregar": lee el formulario y actualiza la pantalla.
document.getElementById("agregar").addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value;
  const categoria = document.getElementById("categoria").value;
  const horas = Number(document.getElementById("horas").value);

  const error = validarDatos(nombre, horas);
  document.getElementById("mensaje").textContent = error;
  if (error !== "") {
    return;
  }

  agregarActividad(nombre, categoria, horas);
  refrescar();
});

// Al cambiar el valor de la hora, se recalculan los costos de todas las actividades.
document.getElementById("valorHora").addEventListener("input", () => {
  const valorHora = obtenerValorHora();
  actividades.forEach((a) => {
    a.costo = calcularCosto(a.horas, valorHora);
  });
  refrescar();
});

refrescar();
