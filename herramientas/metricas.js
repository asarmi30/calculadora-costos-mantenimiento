// Métricas de mantenibilidad sin dependencias externas.
// Uso: node herramientas/metricas.js [archivo.js ...]   (por defecto: app.js o js/*.js, lo que exista)
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");

function archivosPorDefecto() {
  const dir = path.join(raiz, "js");
  if (fs.existsSync(path.join(dir, "controlador.js"))) return fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort().map((f) => "js/" + f);
  return ["app.js"];
}

// Quita comentarios y literales de texto para no contar palabras clave que no son código.
function limpiar(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\/\/.*$/gm, "")
    .replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g, '""');
}

const DECISIONES = /\b(if|for|while|case|catch)\b|&&|\|\||\?(?![.?])/g;

// Encuentra funciones (declaradas o flecha) con su cuerpo y calcula su complejidad ciclomática.
function funciones(src) {
  const limpio = limpiar(src);
  const encontradas = [];
  // Tres formas: function nombre(){}, flecha con llaves y método abreviado de objeto (  nombre(){ ).
  const re = /function\s+([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{|(\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*\{|^[ \t]+(?!if\b|for\b|while\b|switch\b|catch\b|function\b)([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{/gm;
  let m;
  while ((m = re.exec(limpio))) {
    const ini = m.index + m[0].length;
    let nivel = 1, i = ini;
    while (i < limpio.length && nivel > 0) { if (limpio[i] === "{") nivel++; else if (limpio[i] === "}") nivel--; i++; }
    encontradas.push({ nombre: m[1] || m[3] || "(flecha)", ini, fin: i - 1, linea: limpio.slice(0, m.index).split("\n").length });
  }
  return encontradas.map((f) => {
    // El cuerpo propio excluye las funciones anidadas.
    let cuerpo = limpio.slice(f.ini, f.fin);
    encontradas.filter((g) => g !== f && g.ini > f.ini && g.fin <= f.fin).forEach((g) => {
      cuerpo = cuerpo.replace(limpio.slice(g.ini, g.fin), "");
    });
    const decisiones = (cuerpo.match(DECISIONES) || []).length;
    return { nombre: f.nombre, linea: f.linea, complejidad: 1 + decisiones, usaDOM: /\bdocument\./.test(cuerpo) };
  });
}

function medir(lista) {
  const fuentes = lista.map((a) => ({ archivo: a, src: fs.readFileSync(path.join(raiz, a), "utf8") }));
  const todas = [];
  let loc = 0, getById = 0, globalesMutables = 0;
  fuentes.forEach(({ archivo, src }) => {
    const limpio = limpiar(src);
    loc += limpio.split("\n").filter((l) => l.trim() !== "").length;
    getById += (limpio.match(/getElementById/g) || []).length;
    globalesMutables += (limpio.match(/^(const|let|var)\s+[A-Za-z_$][\w$]*\s*=\s*\[\s*\]/gm) || []).length;
    funciones(src).forEach((f) => todas.push(Object.assign({ archivo }, f)));
  });
  const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
  const categoriaRepetida = (fuentes.map((f) => f.src).join("\n") + html).match(/["'>]Perfectivo["'<]/g) || [];
  const comp = todas.map((f) => f.complejidad);
  return {
    archivos: lista, lineasDeCodigo: loc, funciones: todas.length,
    complejidadMaxima: Math.max.apply(null, comp),
    complejidadPromedio: Math.round((comp.reduce((a, b) => a + b, 0) / comp.length) * 100) / 100,
    funcionesQueTocanDOM: todas.filter((f) => f.usaDOM).length,
    funcionesSinDOM: todas.filter((f) => !f.usaDOM && f.nombre !== "(flecha)").length,
    archivosConDOM: fuentes.filter((f) => /\bdocument\./.test(limpiar(f.src))).length,
    llamadasGetElementById: getById,
    estadoGlobalMutable: globalesMutables,
    lugaresDondeSeRepiteUnaCategoria: categoriaRepetida.length,
    detalle: todas
  };
}

if (require.main === module) {
  const lista = process.argv.length > 2 ? process.argv.slice(2) : archivosPorDefecto();
  const r = medir(lista);
  console.log("Archivos analizados: " + r.archivos.join(", "));
  console.log("Líneas de código (sin blancos ni comentarios): " + r.lineasDeCodigo);
  console.log("Funciones: " + r.funciones);
  console.log("Complejidad ciclomática máxima: " + r.complejidadMaxima + " | promedio: " + r.complejidadPromedio);
  console.log("Funciones que acceden al DOM: " + r.funcionesQueTocanDOM + " de " + r.funciones);
  console.log("Archivos que acceden al DOM: " + r.archivosConDOM + " de " + r.archivos.length);
  console.log("Funciones con nombre que no dependen del DOM (probables sin navegador): " + r.funcionesSinDOM);
  console.log("Llamadas a getElementById: " + r.llamadasGetElementById);
  console.log("Arreglos globales mutables: " + r.estadoGlobalMutable);
  console.log("Lugares donde se repite la lista de categorías (JS + HTML): " + r.lugaresDondeSeRepiteUnaCategoria);
  console.log("\nDetalle por función (archivo:línea, complejidad, ¿toca DOM?)");
  r.detalle.forEach((f) => console.log("  " + (f.archivo + ":" + f.linea).padEnd(24) + f.nombre.padEnd(24) + String(f.complejidad).padStart(2) + "  " + (f.usaDOM ? "DOM" : "-")));
}
module.exports = { medir };
