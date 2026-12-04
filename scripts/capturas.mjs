// Toma capturas del sitio en computador, tablet y celular para revisar que nada se rompa.
// Uso: npm run build && npm run preview   (en otra terminal)  →  npm run capturas [url]
// La primera vez: npx playwright install chromium
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const url = process.argv[2] ?? "http://localhost:4321/";
const anchos = [
  { nombre: "computador", width: 1440, height: 900 },
  { nombre: "tablet", width: 768, height: 1024 },
  { nombre: "celular", width: 390, height: 844 },
];

await mkdir("capturas", { recursive: true });
const navegador = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
for (const a of anchos) {
  const pagina = await navegador.newPage({ viewport: { width: a.width, height: a.height } });
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  await pagina.goto(url, { waitUntil: "networkidle" });
  const desborde = await pagina.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await pagina.screenshot({ path: `capturas/${a.nombre}.png`, fullPage: true });
  console.log(
    `${a.nombre} (${a.width}px): ${desborde > 0 ? `se desborda ${desborde}px a lo ancho` : "sin desborde"}` +
      (errores.length ? ` · errores: ${errores.join(" | ")}` : ""),
  );
  await pagina.close();
}
await navegador.close();
