// Ejecuta la regresión y todas las pruebas unitarias. Termina con error si alguna falla.
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const archivos = ["regresion.js"].concat(
  fs.readdirSync(__dirname).filter((f) => f.endsWith(".test.js")).sort()
);

let fallo = false;
archivos.forEach((archivo) => {
  const r = spawnSync(process.execPath, [path.join(__dirname, archivo)], { stdio: "inherit" });
  if (r.status !== 0) fallo = true;
  console.log("");
});

console.log(fallo ? "HAY PRUEBAS FALLIDAS" : "TODAS LAS PRUEBAS APROBARON");
process.exit(fallo ? 1 : 0);
