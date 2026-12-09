// DOM mínimo para ejecutar los scripts de la calculadora en Node sin navegador.
const vm = require("vm");
const fs = require("fs");
const path = require("path");

class Elemento {
  constructor(id, valor) {
    this.id = id;
    this.value = valor === undefined ? "" : valor;
    this.textContent = "";
    this.children = [];
    this.oyentes = {};
  }
  set innerHTML(v) { this.children = []; this.textContent = ""; }
  get innerHTML() { return ""; }
  appendChild(hijo) { this.children.push(hijo); return hijo; }
  addEventListener(tipo, fn) { (this.oyentes[tipo] = this.oyentes[tipo] || []).push(fn); }
  disparar(tipo) { (this.oyentes[tipo] || []).forEach((fn) => fn({ target: this })); }
}

// Crea la página con los ids de index.html y sus valores iniciales.
function crearPagina() {
  const iniciales = {
    valorHora: "56250", nombre: "", categoria: "Correctivo", horas: "",
    agregar: "", mensaje: "", filtro: "Todas", lista: "", total: "", subtotales: ""
  };
  const elementos = {};
  Object.keys(iniciales).forEach((id) => { elementos[id] = new Elemento(id, iniciales[id]); });
  return {
    elementos,
    getElementById: (id) => elementos[id],
    createElement: (tag) => new Elemento(tag, ""),
    // Texto de los <li> de una lista, en orden.
    texto: (id) => elementos[id].children.map((li) => li.textContent)
  };
}

// Carga los scripts indicados (en orden) como lo haría el navegador con <script src>.
function cargar(scripts, raiz) {
  const document = crearPagina();
  const contexto = vm.createContext({ document, console });
  scripts.forEach((s) => {
    vm.runInContext(fs.readFileSync(path.join(raiz, s), "utf8"), contexto, { filename: s });
  });
  document.contexto = contexto;
  return document;
}

module.exports = { cargar };
