


const actividades = [];
const VALOR_HORA = 56250;

const CATEGORIAS = [
  "Correctivo",
  "Adaptativo",
  "Perfectivo",
  "Preventivo"
];


function calcularCosto(horas, valorHora) {
  return horas * valorHora;
}

// Agrega una actividad a la lista.
function agregarActividad(nombre, categoria, horas) {
  actividades.push({
    nombre: nombre,
    categoria: categoria,
    horas: horas,
    costo: calcularCosto(horas, VALOR_HORA)
  });
}

// Valida los datos del formulario.
function validarDatos(nombre, horas) {
  if (nombre.trim() === "") {
    return "Escriba el nombre de la actividad.";
  }

  if (isNaN(horas) || horas <= 0) {
    return "Las horas deben ser un número mayor que cero.";
  }

  return "";
}

// Muestra la lista de actividades.
function mostrarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  actividades.forEach((a) => {
    const li = document.createElement("li");
    li.textContent =
      a.nombre + " (" + a.categoria + "): " +
      a.horas + " h - $ " + a.costo;

    lista.appendChild(li);
  });
}

// Calcula y muestra total.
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

function refrescar() {
  mostrarLista();
  mostrarTotal();
  mostrarSubtotales();
}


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


refrescar();
