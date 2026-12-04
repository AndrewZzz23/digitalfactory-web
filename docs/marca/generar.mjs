// Genera los archivos del logo (SVG y PNG) y el favicon del sitio.
// Uso: node docs/marca/generar.mjs   (los PNG necesitan `npx playwright install chromium`)
// El nombre son trazos de Michroma (licencia OFL) con la A sin travesaño, en nombre-trazos.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(aqui, "../..");
const N = JSON.parse(fs.readFileSync(path.join(aqui, "nombre-trazos.json"), "utf8"));

const U = 60; // lado de una pieza del cubo
const HUECO = { rojo: "#C8160A", naranja: "#FF8A00", piso: "#1A1A1A" };
const TEMAS = {
  "fondo-oscuro": { top: "#F5F5F5", izq: "#C4C4C4", der: "#8F8F8F", ...HUECO, texto: "#F5F5F5", punto: "#FF5A1F" },
  "fondo-claro": { top: "#D6D6D6", izq: "#A6A6A6", der: "#737373", ...HUECO, texto: "#0A0A0A", punto: "#D93A0B" },
  blanco: { tinta: "#FFFFFF" },
  negro: { tinta: "#000000" },
};

// Proyección isométrica: el cubo queda centrado en (0,0), 207.8 de ancho y 240 de alto.
const iso = ([x, y, z]) => [(x - y) * 0.866 * U, (x + y) * 0.5 * U - z * U];
const CARAS = {
  top: [[0, 0, 2], [2, 0, 2], [2, 1, 2], [1, 1, 2], [1, 2, 2], [0, 2, 2]],
  der: [[2, 0, 0], [2, 2, 0], [2, 2, 1], [2, 1, 1], [2, 1, 2], [2, 0, 2]],
  izq: [[0, 2, 0], [2, 2, 0], [2, 2, 1], [1, 2, 1], [1, 2, 2], [0, 2, 2]],
  rojo: [[1, 1, 1], [1, 2, 1], [1, 2, 2], [1, 1, 2]],
  naranja: [[1, 1, 1], [2, 1, 1], [2, 1, 2], [1, 1, 2]],
  piso: [[1, 1, 1], [2, 1, 1], [2, 2, 1], [1, 2, 1]],
};

// Encoge un polígono simple una distancia d hacia adentro (para separar caras en una tinta sin usar trazos).
function encoger(pts, d) {
  const area = pts.reduce((s, [x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return s + x * y2 - x2 * y; }, 0);
  const signo = area > 0 ? 1 : -1;
  const lineas = pts.map(([x, y], i) => {
    const [x2, y2] = pts[(i + 1) % pts.length], l = Math.hypot(x2 - x, y2 - y);
    const nx = (-(y2 - y) / l) * signo, ny = ((x2 - x) / l) * signo; // normal hacia adentro
    return [x + nx * d, y + ny * d, x2 - x, y2 - y];
  });
  return lineas.map((a, i) => {
    const b = lineas[(i - 1 + lineas.length) % lineas.length];
    const t = ((a[0] - b[0]) * a[3] - (a[1] - b[1]) * a[2]) / (b[2] * a[3] - b[3] * a[2]);
    return [b[0] + b[2] * t, b[1] + b[3] * t];
  });
}
// Autocomprobación: un cuadrado de 10 encogido 1 queda de 8.
console.assert(JSON.stringify(encoger([[0, 0], [10, 0], [10, 10], [0, 10]], 1).map((p) => p.map(Math.round))) === "[[1,1],[9,1],[9,9],[1,9]]", "encoger() falla");

const poli = (pts, color, extra = "") => `<polygon points="${pts.map((p) => p.map((v) => +v.toFixed(2)).join(",")).join(" ")}" fill="${color}"${extra}/>`;

function cubo(t) {
  if (t.tinta) {
    // Una tinta: caras y paredes llenas, piso vacío, separadas por 0.08 de pieza.
    return ["top", "der", "izq", "rojo", "naranja"].map((c) => poli(encoger(CARAS[c].map(iso), U * 0.04), t.tinta)).join("");
  }
  return Object.entries(CARAS).map(([c, pts]) => poli(pts.map(iso), t[c], ` class="${c}"`)).join("");
}

// Medidas del nombre (unidades de los trazos): DIGITAL arriba, FACTORY. abajo.
const NOMBRE = { x: 9.38, y: 1.44, ancho: N.anchoFactory + 27 - 9.38, alto: 201.56 - 1.44 };
function nombre(t, una = false) {
  const tinta = t.tinta || t.texto, punto = t.tinta || t.punto;
  const fin = `<path d="${N.factory}" fill="${tinta}"/><rect x="${(N.anchoFactory + 12).toFixed(2)}" y="185" width="15" height="15" fill="${punto}"/>`;
  return `<path d="${N.digital}" fill="${tinta}"/>` + (una ? `<g transform="translate(592.94,-122)">${fin}</g>` : fin);
}

const CUBO = { x: -103.92, y: -120, ancho: 207.84, alto: 240 };
const svg = (vb, cuerpo, titulo) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map((v) => +v.toFixed(2)).join(" ")}" role="img" aria-label="${titulo}"><title>${titulo}</title>${cuerpo}</svg>\n`;

function variante(tipo, t) {
  if (tipo === "isotipo") return svg([-120, -120, 240, 240], cubo(t), "Digital Factory");
  if (tipo === "logotipo") return svg([NOMBRE.x, NOMBRE.y, NOMBRE.ancho, NOMBRE.alto], nombre(t), "Digital Factory");
  if (tipo === "linea") return svg([NOMBRE.x, NOMBRE.y, 592.94 + N.anchoFactory + 27 - NOMBRE.x, 78.12], nombre(t, true), "Digital Factory");
  if (tipo === "horizontal") {
    const k = (CUBO.alto * 0.58) / NOMBRE.alto, x = CUBO.x + CUBO.ancho + CUBO.alto * 0.2 - NOMBRE.x * k, y = -(NOMBRE.y + NOMBRE.alto / 2) * k;
    return svg([CUBO.x, CUBO.y, x + (NOMBRE.x + NOMBRE.ancho) * k - CUBO.x, CUBO.alto], cubo(t) + `<g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${k.toFixed(5)})">${nombre(t)}</g>`, "Digital Factory");
  }
  if (tipo === "vertical") {
    const k = (CUBO.ancho * 1.75) / NOMBRE.ancho, x = -(NOMBRE.x + NOMBRE.ancho / 2) * k, y = CUBO.y + CUBO.alto * 1.2 - NOMBRE.y * k, w = NOMBRE.ancho * k;
    return svg([-w / 2, CUBO.y, w, CUBO.alto * 1.2 + NOMBRE.alto * k], cubo(t) + `<g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${k.toFixed(5)})">${nombre(t)}</g>`, "Digital Factory");
  }
}

const salida = path.join(aqui, "svg");
fs.mkdirSync(salida, { recursive: true });
const archivos = [];
for (const tipo of ["horizontal", "vertical", "isotipo", "logotipo", "linea"])
  for (const tema of Object.keys(TEMAS)) {
    const nombreArchivo = `${tipo}-${tema}.svg`;
    fs.writeFileSync(path.join(salida, nombreArchivo), variante(tipo, TEMAS[tema]));
    archivos.push(nombreArchivo);
  }

// Ícono de perfil (WhatsApp, redes): cubo sobre cuadro negro; cabe entero si la red lo recorta en círculo.
const lado = 240 / 0.62;
const perfil = svg([-lado / 2, -lado / 2, lado, lado], `<rect x="${-lado / 2}" y="${-lado / 2}" width="${lado}" height="${lado}" fill="#0A0A0A"/>` + cubo(TEMAS["fondo-oscuro"]), "Digital Factory");
fs.writeFileSync(path.join(salida, "icono-perfil.svg"), perfil);

// Favicon: colores normales en pestañas oscuras y los del fondo claro en pestañas claras.
const c = TEMAS["fondo-claro"];
const favicon = svg([-120, -120, 240, 240], `<style>@media (prefers-color-scheme: light){.top{fill:${c.top}}.izq{fill:${c.izq}}.der{fill:${c.der}}}</style>` + cubo(TEMAS["fondo-oscuro"]), "Digital Factory");
fs.writeFileSync(path.join(raiz, "public", "favicon.svg"), favicon);
console.log(`SVG: ${archivos.length + 1} en docs/marca/svg, favicon en public/favicon.svg`);

// PNG con fondo transparente (el ícono de perfil, con su fondo negro).
const pngs = [
  ["horizontal-fondo-oscuro.svg", 2400], ["horizontal-fondo-claro.svg", 2400], ["vertical-fondo-oscuro.svg", 1600], ["vertical-fondo-claro.svg", 1600],
  ["isotipo-fondo-oscuro.svg", 1024], ["isotipo-fondo-claro.svg", 1024], ["icono-perfil.svg", 1024],
];
const { chromium } = await import("playwright");
const navegador = await chromium.launch();
const pagina = await navegador.newPage();
fs.mkdirSync(path.join(aqui, "png"), { recursive: true });
for (const [archivo, ancho] of pngs) {
  await pagina.setContent(`<body style="margin:0"><img src="data:image/svg+xml;base64,${fs.readFileSync(path.join(salida, archivo)).toString("base64")}" style="width:${ancho}px;display:block"></body>`);
  const img = await pagina.$("img");
  await pagina.setViewportSize({ width: ancho, height: Math.ceil((await img.boundingBox()).height) });
  await img.screenshot({ path: path.join(aqui, "png", archivo.replace(".svg", `-${ancho}.png`)), omitBackground: true });
}
await navegador.close();
console.log(`PNG: ${pngs.length} en docs/marca/png`);
