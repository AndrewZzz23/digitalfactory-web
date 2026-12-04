# digitalfactory-web

Sitio web de **Digital Factory** → https://digitalfactory.com.co

Hecho con [Astro](https://astro.build): se escribe casi como HTML y se publica como HTML estático (rápido y bueno para Google).

## Empezar en VS Code

1. Clona el repo y ábrelo en VS Code.
2. Instala la extensión recomendada **Astro** (VS Code te lo sugiere al abrir).
3. En la terminal:

```bash
npm install
```

```bash
npm run dev
```

4. Abre http://localhost:4321

## Estructura

```
src/
  data/negocio.ts     ← textos: servicios, proyectos, contacto (edita aquí)
  layouts/Base.astro  ← <head>, SEO y estilos globales
  pages/index.astro   ← página de inicio (cada archivo en pages/ es una URL)
public/               ← archivos tal cual (favicon, robots.txt, imágenes)
scripts/capturas.mjs  ← capturas con Playwright en computador, tablet y celular
docs/                 ← contexto del negocio, plan y propuestas de diseño
.claude/skills/       ← skills de diseño para Claude Code
```

## Claude Code y los skills

Abre Claude Code en la carpeta del proyecto (terminal de VS Code: `claude`). Lee `CLAUDE.md` y ya trae estos skills:

- **impeccable**: diseño, crítica y pulido de interfaces.
- **emil-design-eng**: detalles de interacción y animación.

### Taste skill (opcional)

Está en https://github.com/Leonxlnx/taste-skill (licencia MIT). No viene en el repo porque pesa unos 36 MB y agrega un *hook* que, cada vez que Claude termina, corre una revisión en el navegador (necesita Node 22+ y Chrome). Para instalarlo como plugin, dentro de Claude Code:

```
/plugin marketplace add Leonxlnx/taste-skill
```

```
/plugin install taste-skill@taste-skill
```

Ojo: sus reglas internas piden números de teléfono y correos de ejemplo (`.example`). En este sitio los datos de contacto son reales: manda lo que diga `CLAUDE.md`.

### Capturas con Playwright

La primera vez:

```bash
npx playwright install chromium
```

Luego, con `npm run dev` corriendo en otra terminal:

```bash
npm run capturas
```

Deja las imágenes en `capturas/` (no se suben a git).

## Publicación (Netlify)

Netlify publica `main` automáticamente (`netlify.toml` ya está listo). Para conectarlo, una sola vez:

1. En Netlify, abre el sitio actual (`silver-unicorn-ee8be0`) → **Project configuration → Build & deploy → Link repository** (o *Link to Git*).
2. Elige GitHub → `digitalfactory-web`, rama `main`.
3. Netlify lee `netlify.toml`: comando `npm run build`, carpeta `dist`.

El dominio `digitalfactory.com.co` ya apunta a ese sitio, así que no hay que tocar el DNS.
