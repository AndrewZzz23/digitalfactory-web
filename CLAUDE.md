# Digital Factory — sitio web · guía para agentes

Sitio de servicios de Digital Factory en `digitalfactory.com.co`. Hecho con **Astro** (HTML estático) y publicado en **Netlify**: cada cambio en `main` se publica solo.

## Lee solo lo que necesites
| Si vas a… | Lee |
|---|---|
| Entender el negocio, los servicios y lo ya decidido | `docs/contexto.md` |
| Saber qué sigue | `docs/plan.md` |
| Cambiar textos, servicios, proyectos o contacto | `src/data/negocio.ts` (única fuente del contenido) |
| Ver propuestas de diseño anteriores | `docs/referencias/` (HTML de referencia, no es código del sitio) |

## Cómo trabajar (obligatorio)
- **No te adelantes.** Antes de cambios no triviales, presenta el plan o las opciones con tu recomendación y espera respuesta. Lo que no se decidió, se pregunta.
- **Diseño: nunca elijas colores, fuentes ni estilos por tu cuenta.** Primero propuestas visuales (artefacto o HTML en `docs/referencias/`), el dueño elige y después se implementa. Lo elegido se anota en `docs/contexto.md`.
- Lo pequeño (un typo, un ajuste pedido literalmente) va directo.
- **No inventes datos del negocio:** testimonios, cifras, clientes, años de experiencia, certificaciones. Si falta algo, déjalo marcado `PENDIENTE` y pregunta.
- Los nombres de clientes solo se publican con permiso del dueño (ver `docs/contexto.md`).
- Al terminar una tarea, marca su casilla en `docs/plan.md`.

## Superpoderes (skills)
- **impeccable** (`.claude/skills/impeccable`): dirección de diseño, crítica, pulido, accesibilidad y responsive.
- **emil-design-eng** (`.claude/skills/emil-design-eng`): detalles de interacción y animación (hover, transiciones, timing).
- **Taste skill** (opcional, se instala aparte; ver `README.md`): anti-"cara de IA" para sitios de empresa.
- **Playwright**: `npm run capturas` toma capturas en 1440, 768 y 390 px y avisa si algo se desborda o hay errores. Úsalo después de cada cambio visual.

## Convenciones
- Español en textos, nombres de archivos y comentarios.
- Componentes en `src/components/`, páginas en `src/pages/`, layout en `src/layouts/Base.astro`.
- TypeScript estricto (`astro check` corre en el build).
- Nada de librerías pesadas sin justificarlo; el sitio debe cargar rápido en celular.
- Cada página: `<title>` y `description` propios (SEO), textos en español de Colombia.

## Comandos
- `npm install` · `npm run dev` (http://localhost:4321)
- `npm run build` (revisa tipos y genera `dist/`) · `npm run preview`
- `npm run capturas` (con `preview` o `dev` corriendo; la primera vez `npx playwright install chromium`)
