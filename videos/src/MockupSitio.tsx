// Video de muestra: la web de Digital Factory dentro de un portátil y un celular.
// El mismo estilo servirá para los proyectos, cambiando las grabaciones.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import escritorio from "../public/material/sitio-escritorio/indice.json";
import celular from "../public/material/sitio-celular/indice.json";

export const DURACION_S = 11;

type Indice = { ancho: number; alto: number; cuadros: { archivo: string; t: number }[]; raton: { t: number; x: number; y: number; clic?: boolean }[]; duracion: number };

// Cuadro de la grabación que corresponde al segundo t (el último que ya había aparecido).
function cuadroEn(indice: Indice, t: number) {
  const c = indice.cuadros;
  let a = 0, b = c.length - 1;
  if (t <= c[0].t) return c[0].archivo;
  while (a < b) { const m = (a + b + 1) >> 1; if (c[m].t <= t) a = m; else b = m - 1; }
  return c[a].archivo;
}

// Posición del mouse en el segundo t, interpolada entre los registros.
function ratonEn(indice: Indice, t: number) {
  const r = indice.raton;
  if (!r.length) return null;
  if (t <= r[0].t) return r[0];
  for (let i = 1; i < r.length; i++) {
    if (r[i].t >= t) { const k = (t - r[i - 1].t) / (r[i].t - r[i - 1].t || 1); return { x: r[i - 1].x + (r[i].x - r[i - 1].x) * k, y: r[i - 1].y + (r[i].y - r[i - 1].y) * k }; }
  }
  return r[r.length - 1];
}

const suave = Easing.bezier(0.22, 1, 0.36, 1);
const enOut = (f: number, a: number, b: number, de: number, a2: number) => interpolate(f, [a, b], [de, a2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });

// Onda que aparece donde se hace clic o se toca.
const Ondas = ({ indice, t, escala }: { indice: Indice; t: number; escala: number }) => (
  <>
    {indice.raton.filter((r) => r.clic && t >= r.t && t - r.t < 0.6).map((r) => {
      const k = (t - r.t) / 0.6;
      return <div key={r.t} style={{ position: "absolute", left: r.x * escala, top: r.y * escala, width: 90 * k * escala * 1.4, height: 90 * k * escala * 1.4, translate: "-50% -50%", borderRadius: "50%", border: `${3 * (1 - k) + 1}px solid #FF5A1F`, opacity: 1 - k }} />;
    })}
  </>
);

const Cursor = ({ x, y, escala, presionado }: { x: number; y: number; escala: number; presionado: boolean }) => (
  <svg viewBox="0 0 24 24" width={30} height={30} style={{ position: "absolute", left: x * escala - 4, top: y * escala - 3, scale: presionado ? 0.85 : 1, filter: "drop-shadow(0 3px 6px rgb(0 0 0 / .6))" }}>
    <path d="M4 2.5 L4 20 L8.6 15.6 L11.6 22 L14.6 20.6 L11.7 14.4 L18 14.4 Z" fill="#F5F5F5" stroke="#0A0A0A" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const MockupSitio = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // Entrada y salida (el video corre en bucle: empieza y termina en el fondo vacío).
  const entra = enOut(frame, 0, 26, 0, 1);
  const sale = interpolate(frame, [durationInFrames - 18, durationInFrames - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const visible = Math.min(entra, sale);

  // Tiempos dentro de cada grabación.
  const tEsc = Math.min(Math.max(t - 0.4, 0), (escritorio as Indice).duracion);
  const tCel = Math.min(Math.max(t - 1.6, 0), (celular as Indice).duracion);

  // Pantalla del portátil.
  const PW = 1180, PH = Math.round(PW * escritorio.alto / escritorio.ancho), esc = PW / escritorio.ancho;
  // Acercamiento al cubo mientras se arma (clic en la grabación del computador).
  const clics = (escritorio as Indice).raton.filter((r) => r.clic).map((r) => r.t + 0.4);
  const zoom = clics.length >= 2
    ? interpolate(t, [clics[0] - 0.2, clics[0] + 0.9, clics[1] - 0.6, clics[1] + 0.5], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) })
    : 0;
  // Punto del cubo en el video (portátil en left 160 + borde 18, top 120 + borde 18), para centrar el acercamiento ahí.
  const cuboX = 160 + 18 + 1010 * esc, cuboY = 120 + 18 + 470 * esc;
  const r = ratonEn(escritorio as Indice, tEsc);
  const presionado = (escritorio as Indice).raton.some((m) => m.clic && tEsc >= m.t && tEsc - m.t < 0.15);

  // Celular.
  const CW = 300, CH = Math.round(CW * celular.alto / celular.ancho), escC = CW / celular.ancho;

  return (
    <AbsoluteFill style={{ background: "#0A0A0A", overflow: "hidden", fontFamily: "sans-serif" }}>
      {/* Resplandor de la marca, se mueve lento */}
      <div style={{ position: "absolute", width: 900, height: 700, left: 520 + Math.sin(t / 2) * 40, top: 180, borderRadius: "50%", background: "#FF6A00", opacity: 0.13 * visible, filter: "blur(160px)" }} />
      <div style={{ position: "absolute", width: 700, height: 600, left: 900 + Math.cos(t / 2.4) * 40, top: 380, borderRadius: "50%", background: "#E5180B", opacity: 0.11 * visible, filter: "blur(160px)" }} />

      <AbsoluteFill style={{
        opacity: visible, filter: `blur(${(1 - entra) * 14}px)`,
        transform: `translateY(${(1 - entra) * 50}px) scale(${1 + zoom * 0.5}) translate(${zoom * (960 - cuboX)}px, ${zoom * (540 - cuboY)}px)`,
        transformOrigin: "50% 50%",
      }}>
        {/* Portátil */}
        <div style={{ position: "absolute", left: 160, top: 120, width: PW + 36, transform: `perspective(2200px) rotateX(${(1 - entra) * 10}deg)` }}>
          <div style={{ background: "#161616", borderRadius: "22px 22px 0 0", padding: "18px 18px 22px", boxShadow: "0 0 0 1.5px #2a2a2a inset, 0 40px 90px rgb(0 0 0 / .7)" }}>
            <div style={{ position: "absolute", left: "50%", top: 7, width: 6, height: 6, borderRadius: "50%", background: "#2c2c2c", translate: "-50% 0" }} />
            <div style={{ position: "relative", width: PW, height: PH, overflow: "hidden", borderRadius: 4, background: "#0A0A0A" }}>
              <Img src={staticFile(`material/sitio-escritorio/${cuadroEn(escritorio as Indice, tEsc)}`)} style={{ width: PW, height: PH, display: "block" }} />
              <Ondas indice={escritorio as Indice} t={tEsc} escala={esc} />
              {r && <Cursor x={r.x} y={r.y} escala={esc} presionado={presionado} />}
            </div>
          </div>
          {/* Base del portátil */}
          <div style={{ height: 20, margin: "0 -70px", background: "linear-gradient(#3a3a3a, #1c1c1c)", borderRadius: "0 0 22px 22px", boxShadow: "0 30px 60px rgb(0 0 0 / .6)" }}>
            <div style={{ width: 200, height: 8, margin: "0 auto", background: "#262626", borderRadius: "0 0 10px 10px" }} />
          </div>
        </div>

        {/* Celular, adelante a la derecha */}
        <div style={{
          position: "absolute", left: 1400, top: 300 + (1 - enOut(frame, 6, 34, 0, 1)) * 60,
          width: CW + 24, padding: 12, background: "#111", borderRadius: 54,
          boxShadow: "0 0 0 2px #2a2a2a inset, 0 50px 100px rgb(0 0 0 / .75)",
          opacity: enOut(frame, 6, 34, 0, 1) * (1 - zoom),
        }}>
          {/* Barra de estado arriba, para que la isla del celular no tape el encabezado de la web */}
          <div style={{ position: "relative", width: CW, height: CH + 40, overflow: "hidden", borderRadius: 42, background: "#0A0A0A" }}>
            <div style={{ position: "absolute", left: 0, top: 40, width: CW, height: CH }}>
              <Img src={staticFile(`material/sitio-celular/${cuadroEn(celular as Indice, tCel)}`)} style={{ width: CW, height: CH, display: "block" }} />
              <Ondas indice={celular as Indice} t={tCel} escala={escC} />
            </div>
            <div style={{ position: "absolute", left: "50%", top: 10, width: 92, height: 26, borderRadius: 20, background: "#000", translate: "-50% 0" }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
