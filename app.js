// Calculadora de costos de mantenimiento

const actividades = [];
const VALOR_HORA_INICIAL = 56250;

const CATEGORIAS = [
  "Correctivo",
  "Adaptativo",
  "Perfectivo",
  "Preventivo"
];

// Calcula el costo de una actividad.
function calcularCosto(horas, valorHora) {
  return horas * valorHora;
}

// Obtiene el valor de hora ingresado por el usuario.
function obtenerValorHora() {
  const valor = Number(document.getElementById("valorHora").value);
  return valor > 0 ? valor : VALOR_HORA_INICIAL;
}

// Valida el nombre y las horas.
function validarDatos(nombre, horas) {
  if (nombre.trim() === "") {
    return "Escriba el nombre de la actividad.";
  }

  if (isNaN(horas) || horas <= 0) {
    return "Las horas deben ser un número mayor que cero.";
  }

  return "";
}

// Agrega una actividad una sola vez.
function agregarActividad(nombre, categoria, horas) {
  actividades.push({
    nombre: nombre,
    categoria: categoria,
    horas: horas,
    costo: calcularCosto(horas, obtenerValorHora())
  });
}

// Muestra la lista de actividades según el filtro seleccionado.
function mostrarLista() {
  const lista = document.getElementById("lista");
  const filtro = document.getElementById("filtro").value;

  lista.innerHTML = "";

  actividades
    .filter((a) => filtro === "Todas" || a.categoria === filtro)
    .forEach((a) => {
      const li = document.createElement("li");

      li.textContent =
        a.nombre + " (" + a.categoria + "): " +
        a.horas + " h - $ " + a.costo;

      lista.appendChild(li);
    });
}

// Calcula y muestra el total.
function mostrarTotal() {
  let total = 0;

  actividades.forEach((a) => {
    total += a.costo;
  });

  document.getElementById("total").textContent =
    "Total: $ " + total;
}

// Muestra los subtotales por categoría.
function mostrarSubtotales() {
  const contenedor = document.getElementById("subtotales");
  contenedor.innerHTML = "";

  CATEGORIAS.forEach((categoria) => {
    let subtotal = 0;

    actividades.forEach((a) => {
      if (a.categoria === categoria) {
        subtotal += a.costo;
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

// Evento único para agregar actividades.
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

// Evento para filtrar las actividades por categoría.
document.getElementById("filtro").addEventListener("change", mostrarLista);

// Recalcula los costos cuando cambia el valor de la hora.
document.getElementById("valorHora").addEventListener("input", () => {
  const valorHora = obtenerValorHora();

  actividades.forEach((a) => {
    a.costo = calcularCosto(a.horas, valorHora);
  });

  refrescar();
});

refrescar();