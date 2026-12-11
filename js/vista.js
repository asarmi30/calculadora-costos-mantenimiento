// Vista: lo único que lee o escribe en la página (DOM). No contiene reglas de negocio.

function crearItem(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  return li;
}

function llenarOpciones(select, opciones) {
  opciones.forEach((texto) => {
    const opcion = document.createElement("option");
    opcion.textContent = texto;
    select.appendChild(opcion);
  });
}

const Vista = {
  // Las categorías se escriben una sola vez (en el modelo) y aquí se cargan en los dos selectores.
  llenarCategorias(categorias) {
    llenarOpciones(document.getElementById("categoria"), categorias);
    llenarOpciones(document.getElementById("filtro"), ["Todas"].concat(categorias));
  },

  leerFormulario() {
    return {
      nombre: document.getElementById("nombre").value,
      categoria: document.getElementById("categoria").value,
      horas: Number(document.getElementById("horas").value)
    };
  },

  leerValorHora() {
    return document.getElementById("valorHora").value;
  },

  leerFiltro() {
    return document.getElementById("filtro").value;
  },

  mostrarMensaje(texto) {
    document.getElementById("mensaje").textContent = texto;
  },

  mostrarLista(actividades) {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";
    actividades.forEach((a) => {
      lista.appendChild(
        crearItem(a.nombre + " (" + a.categoria + "): " + a.horas + " h - $ " + a.costo)
      );
    });
  },

  mostrarTotal(total) {
    document.getElementById("total").textContent = "Total: $ " + total;
  },

  mostrarSubtotales(subtotales) {
    const contenedor = document.getElementById("subtotales");
    contenedor.innerHTML = "";
    subtotales.forEach((s) => {
      contenedor.appendChild(crearItem(s.categoria + ": $ " + s.subtotal));
    });
  }
};

if (typeof module !== "undefined") {
  module.exports = Vista;
}
