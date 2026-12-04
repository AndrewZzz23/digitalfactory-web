// Graba la web (con `npm run preview` corriendo) cuadro por cuadro, en buena calidad, para el video de muestra.
// Uso: node videos/capturar-sitio.mjs [escritorio|celular]
// Deja los cuadros y sus tiempos en videos/public/material/sitio-<modo>/ (no va a git).
import { chromium } from "../node_modules/playwright/index.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const modo = process.argv[2] ?? "escritorio";
const VISTA = modo === "celular" ? { width: 390, height: 844, escala: 2 } : { width: 1440, height: 900, escala: 1.5 };
const salida = path.join(path.dirname(fileURLToPath(import.meta.url)), "public", "material", `sitio-${modo}`);
fs.rmSync(salida, { recursive: true, force: true });
fs.mkdirSync(salida, { recursive: true });

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: VISTA.width, height: VISTA.height }, deviceScaleFactor: VISTA.escala, hasTouch: modo === "celular" });
await pagina.goto("http://localhost:4321/", { waitUntil: "networkidle" });
await pagina.waitForTimeout(800);

const cdp = await pagina.context().newCDPSession(pagina);
const cuadros = [];
let inicio = null;
cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
  inicio ??= metadata.timestamp;
  const archivo = `${String(cuadros.length).padStart(4, "0")}.jpg`;
  fs.writeFileSync(path.join(salida, archivo), Buffer.from(data, "base64"));
  cuadros.push({ archivo, t: +(metadata.timestamp - inicio).toFixed(3) });
  await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
});
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 90, everyNthFrame: 1, maxWidth: Math.round(VISTA.width * VISTA.escala), maxHeight: Math.round(VISTA.height * VISTA.escala) });

const raton = [];
const ahora = () => +(Date.now() / 1000 - (inicio ?? Date.now() / 1000)).toFixed(3); // mismo reloj que los cuadros
const esperar = (ms) => pagina.waitForTimeout(ms);
const mover = async (x, y) => { await pagina.mouse.move(x, y); raton.push({ t: ahora(), x, y }); };

// Guion: el mouse ronda los puntos, clic arma el cubo, se queda, clic lo suelta.
const cx = modo === "celular" ? 195 : 1010, cy = modo === "celular" ? 690 : 470;
await esperar(700);
if (modo === "celular") {
  await esperar(1500);
  raton.push({ t: ahora(), x: cx, y: cy, clic: true }); await pagina.mouse.click(cx, cy);
  await esperar(4200);
  raton.push({ t: ahora(), x: cx, y: cy, clic: true }); await pagina.mouse.click(cx, cy);
  await esperar(2600);
} else {
  for (let i = 0; i <= 60; i++) { await mover(cx + 260 - i * 2 + Math.cos(i / 6) * 90, cy + Math.sin(i / 6) * 90); await esperar(33); }
  await esperar(300);
  raton.push({ t: ahora(), x: cx, y: cy, clic: true }); await pagina.mouse.click(cx, cy);
  await esperar(3800);
  raton.push({ t: ahora(), x: cx, y: cy, clic: true }); await pagina.mouse.click(cx, cy);
  for (let i = 0; i <= 45; i++) { await mover(cx + Math.cos(i / 5) * 80, cy + Math.sin(i / 5) * 80); await esperar(33); }
  await esperar(800);
}
await cdp.send("Page.stopScreencast");
await navegador.close();

const duracion = cuadros.at(-1)?.t ?? 0;
fs.writeFileSync(path.join(salida, "indice.json"), JSON.stringify({ ancho: VISTA.width, alto: VISTA.height, cuadros, raton, duracion }));
console.log(`${modo}: ${cuadros.length} cuadros en ${duracion.toFixed(1)} s (${(cuadros.length / duracion).toFixed(1)} por segundo)`);
