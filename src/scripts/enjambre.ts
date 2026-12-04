// Cubo de la marca hecho de puntos (portada). Los puntos flotan sueltos alrededor del cubo y giran
// con el mouse; clic o toque los junta, arman el cubo y se llena de color; otro clic los suelta.
// Solo se arma con clic (decisión del dueño, 4-dic-2026).
// Referencia aprobada: docs/referencias/animacion-5.html.

type Vec = [number, number, number];
type Punto = {
  h: [number, number]; // posición en el cubo (unidades del cubo)
  tipo: "arista" | "fuego" | "cara";
  nx: number; ny: number; // posición libre (distribución normal alrededor del cubo)
  lx: number; ly: number;
  x: number; y: number; vx: number; vy: number;
  fase: number; retraso: number; r: number;
};

const COLOR = { top: "#F5F5F5", izq: "#C4C4C4", der: "#8F8F8F", rojo: "#C8160A", naranja: "#FF8A00", piso: "#1A1A1A" };
const CARAS: [Vec[], string][] = [
  [[[0, 0, 2], [2, 0, 2], [2, 1, 2], [1, 1, 2], [1, 2, 2], [0, 2, 2]], COLOR.top],
  [[[2, 0, 0], [2, 2, 0], [2, 2, 1], [2, 1, 1], [2, 1, 2], [2, 0, 2]], COLOR.der],
  [[[0, 2, 0], [2, 2, 0], [2, 2, 1], [1, 2, 1], [1, 2, 2], [0, 2, 2]], COLOR.izq],
  [[[1, 1, 1], [1, 2, 1], [1, 2, 2], [1, 1, 2]], COLOR.rojo],
  [[[1, 1, 1], [2, 1, 1], [2, 1, 2], [1, 1, 2]], COLOR.naranja],
  [[[1, 1, 1], [2, 1, 1], [2, 2, 1], [1, 2, 1]], COLOR.piso],
];
const ARISTAS: [Vec, Vec][] = [
  [[0, 0, 2], [2, 0, 2]], [[2, 0, 2], [2, 1, 2]], [[2, 1, 2], [1, 1, 2]], [[1, 1, 2], [1, 2, 2]], [[1, 2, 2], [0, 2, 2]], [[0, 2, 2], [0, 0, 2]],
  [[2, 0, 2], [2, 0, 0]], [[2, 0, 0], [2, 2, 0]], [[2, 2, 0], [0, 2, 0]], [[0, 2, 0], [0, 2, 2]], [[2, 2, 0], [2, 2, 1]], [[2, 2, 1], [2, 1, 1]],
  [[2, 1, 1], [2, 1, 2]], [[2, 2, 1], [1, 2, 1]], [[1, 2, 1], [1, 2, 2]],
  // Las tres últimas son las del hueco: van en naranja.
  [[1, 1, 1], [2, 1, 1]], [[1, 1, 1], [1, 2, 1]], [[1, 1, 1], [1, 1, 2]],
];
// Cuadros de una pieza sobre cada cara visible, para rellenar el cubo de puntos: [eje, valor, rango u, rango v, ¿hueco?]
const CUADROS: ["x" | "y" | "z", number, [number, number], [number, number], boolean][] = [
  ["z", 2, [0, 1], [0, 1], false], ["z", 2, [1, 2], [0, 1], false], ["z", 2, [0, 1], [1, 2], false],
  ["x", 2, [0, 1], [0, 1], false], ["x", 2, [1, 2], [0, 1], false], ["x", 2, [0, 1], [1, 2], false],
  ["y", 2, [0, 1], [0, 1], false], ["y", 2, [1, 2], [0, 1], false], ["y", 2, [0, 1], [1, 2], false],
  ["x", 1, [1, 2], [1, 2], true], ["y", 1, [1, 2], [1, 2], true], ["z", 1, [1, 2], [1, 2], false],
];
const iso = ([x, y, z]: Vec): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const normal = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random());

export function iniciarEnjambre(portada: HTMLElement) {
  const lienzo = portada.querySelector<HTMLCanvasElement>("canvas.enjambre");
  const zona = portada.querySelector<HTMLElement>(".zona-cubo");
  const texto = portada.querySelector<HTMLElement>(".texto");
  const pista = portada.querySelector<HTMLElement>(".pista");
  const ctx = lienzo?.getContext("2d");
  if (!lienzo || !zona || !texto || !pista || !ctx) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const puntos: Punto[] = [];
  const nuevo = (h: [number, number], tipo: Punto["tipo"]): Punto => ({
    h, tipo, nx: normal(), ny: normal(), lx: 0, ly: 0, x: 0, y: 0, vx: 0, vy: 0,
    fase: Math.random() * 6.28, retraso: Math.random() * 350, r: tipo === "cara" ? 1.1 : 1.6,
  });
  ARISTAS.forEach(([a, b], n) => {
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      puntos.push(nuevo(iso([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]), n >= 15 ? "fuego" : "arista"));
    }
  });
  for (const [eje, val, [u0, u1], [v0, v1], hueco] of CUADROS) {
    for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) {
      const u = u0 + ((u1 - u0) * i) / 6, v = v0 + ((v1 - v0) * j) / 6;
      const q: Vec = eje === "z" ? [u, v, val] : eje === "x" ? [val, u, v] : [u, val, v];
      puntos.push(nuevo(iso(q), hueco ? "fuego" : "cara"));
    }
  }

  // Medidas: el lienzo cubre toda la portada; el cubo se centra en .zona-cubo.
  let W = 0, H = 0, s = 0, cx = 0, cy = 0, zw = 0, zh = 0;
  let caja = { l: 0, r: 0, t: 0, b: 0 }; // rectángulo del texto, para desvanecer los puntos cerca
  const medir = () => {
    const r = portada.getBoundingClientRect(), z = zona.getBoundingClientRect(), t = texto.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    lienzo.width = Math.round(W * d); lienzo.height = Math.round(H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    zw = z.width; zh = z.height; cx = z.left - r.left + zw / 2; cy = z.top - r.top + zh / 2;
    s = Math.min(zw, zh) * 0.11;
    caja = { l: t.left - r.left, r: t.right - r.left, t: t.top - r.top, b: t.bottom - r.top };
    for (const p of puntos) { p.lx = cx + p.nx * zw * 0.24; p.ly = cy + p.ny * zh * 0.26; }
  };
  medir();
  new ResizeObserver(medir).observe(portada);
  for (const p of puntos) { p.x = p.lx; p.y = p.ly; }

  let raton: { x: number; y: number } | null = null;
  let armado = false, desde = 0, lleno = 0;
  const armar = (si: boolean, t = performance.now()) => {
    armado = si; desde = t;
    pista.innerHTML = si ? "<b>Clic</b> para soltar" : "<b>Clic</b> para armar el cubo";
  };
  portada.addEventListener("pointermove", (e) => {
    const r = portada.getBoundingClientRect();
    raton = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  portada.addEventListener("pointerleave", () => { raton = null; });
  portada.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a, button")) return; // los enlaces y botones hacen lo suyo
    armar(!armado);
  });
  if (quieto) armar(true); // sin movimiento: se muestra el cubo armado y quieto

  // Solo se anima mientras la portada está en pantalla.
  let visible = true, pedido = 0;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !pedido) pedido = requestAnimationFrame(cuadro);
  }).observe(portada);

  function cuadro(t: number) {
    pedido = 0;
    if (!visible || !ctx) return;
    ctx.clearRect(0, 0, W, H);
    let desorden = 0;
    for (const p of puntos) {
      const hx = cx + p.h[0] * s, hy = cy + p.h[1] * s;
      let fx: number, fy: number, freno: number;
      if (armado && t - desde > p.retraso) {
        fx = (hx - p.x) * 0.05; fy = (hy - p.y) * 0.05; freno = 0.8;
      } else {
        const lx = p.lx + Math.sin(t / 2200 + p.fase) * 22, ly = p.ly + Math.cos(t / 2600 + p.fase) * 22;
        fx = (lx - p.x) * 0.006; fy = (ly - p.y) * 0.006; freno = 0.93;
        if (raton) {
          // Cerca del mouse, los puntos giran a su alrededor.
          const dx = raton.x - p.x, dy = raton.y - p.y, d = Math.hypot(dx, dy) || 1, R = 170;
          if (d < R) {
            const f = (1 - d / R) * 0.9, ux = dx / d, uy = dy / d;
            fx += (ux * 0.35 - uy) * f; fy += (uy * 0.35 + ux) * f;
          }
        }
      }
      if (quieto) {
        if (armado) { p.x = hx; p.y = hy; }
      } else {
        p.vx = (p.vx + fx) * freno; p.vy = (p.vy + fy) * freno; p.x += p.vx; p.y += p.vy;
      }
      desorden += Math.hypot(p.x - hx, p.y - hy);
    }
    desorden /= puntos.length;
    // Las caras se llenan de color solo cuando los puntos ya están en su sitio.
    const meta = armado && desorden < 2.5 ? 1 : 0;
    lleno = quieto ? meta : lleno + (meta - lleno) * (armado ? 0.06 : 0.2);
    if (lleno > 0.01) {
      ctx.globalAlpha = lleno;
      for (const [pts, color] of CARAS) {
        ctx.beginPath();
        pts.forEach((q, i) => { const [x, y] = iso(q); if (i) ctx.lineTo(cx + x * s, cy + y * s); else ctx.moveTo(cx + x * s, cy + y * s); });
        ctx.closePath();
        ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.stroke();
      }
    }
    for (const p of puntos) {
      // Se desvanecen cerca del texto y de los bordes, para que no se note dónde termina el lienzo.
      const dt = Math.hypot(Math.max(caja.l - p.x, 0, p.x - caja.r), Math.max(caja.t - p.y, 0, p.y - caja.b));
      const borde = Math.min(p.x, W - p.x, p.y, H - p.y);
      const ver = Math.min(1, Math.max(0, (dt - 10) / 90)) * Math.min(1, Math.max(0, borde / 60));
      ctx.globalAlpha = (p.tipo === "cara" ? 0.45 : 0.9) * (1 - lleno * 0.85) * ver;
      ctx.fillStyle = p.tipo === "fuego" ? "#FF6A1F" : "#F5F5F5";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    pedido = requestAnimationFrame(cuadro);
  }
  portada.classList.add("animada"); // oculta el cubo fijo de respaldo
  pedido = requestAnimationFrame(cuadro);
}
