// Controlador: conecta la vista con el modelo. Es el único que guarda el estado.

function iniciar() {
  let actividades = [];

  function valorHoraActual() {
    return Modelo.normalizarValorHora(Vista.leerValorHora());
  }

  function refrescarLista() {
    Vista.mostrarLista(Modelo.filtrarPorCategoria(actividades, Vista.leerFiltro()));
  }

  function refrescar() {
    refrescarLista();
    Vista.mostrarTotal(Modelo.calcularTotal(actividades));
    Vista.mostrarSubtotales(Modelo.calcularSubtotales(actividades, Modelo.CATEGORIAS));
  }

  function alAgregar() {
    const datos = Vista.leerFormulario();
    const error = Modelo.validarDatos(datos.nombre, datos.horas);
    Vista.mostrarMensaje(error);

    if (error !== "") {
      return;
    }

    actividades = actividades.concat(
      Modelo.crearActividad(datos.nombre, datos.categoria, datos.horas, valorHoraActual())
    );
    refrescar();
  }

  function alCambiarValorHora() {
    actividades = Modelo.recalcularCostos(actividades, valorHoraActual());
    refrescar();
  }

  Vista.llenarCategorias(Modelo.CATEGORIAS);
  document.getElementById("agregar").addEventListener("click", alAgregar);
  document.getElementById("filtro").addEventListener("change", refrescarLista);
  document.getElementById("valorHora").addEventListener("input", alCambiarValorHora);
  refrescar();
}

iniciar();
