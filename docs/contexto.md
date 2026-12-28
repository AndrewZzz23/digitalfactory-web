# Contexto del negocio

## Quién es
Digital Factory: servicios de tecnología para empresas y comercios en Colombia. Lo atiende su dueño, desarrollador con experiencia en mantenimiento y desarrollo de software (Visual FoxPro, SQL Server, C#, TypeScript).

## Servicios (dichos por el dueño)
- Desarrollo de software a la medida: aplicaciones web, móviles y de escritorio.
- Instalación de servidores.
- Instalación de puntos POS.
- Escritorios remotos.
- Configuración de redes empresariales.
- Bots de WhatsApp.

El detalle de cada uno está en `src/data/negocio.ts`.

## Proyectos para mostrar (de su GitHub)
- Sistema de órdenes de trabajo, técnicos e inventario (web + app) para una empresa de seguridad electrónica. .NET, React, Expo, SQL Server.
- Bot de pedidos por WhatsApp con CRM para una empresa de lácteos. Node.js, TypeScript, Supabase.
- Tazk: gestor de tareas multiempresa con roles y auditoría. React, Supabase.
- BarberHub: citas para barberías con recordatorios por WhatsApp. En desarrollo.

## Decisiones tomadas
- Dominio `digitalfactory.com.co` (registrado el 2-dic-2026, vence el 2-dic-2027), DNS en el proveedor del dominio (imaginadw) apuntando a Netlify.
- Hosting en Netlify (plan gratis), sitio `silver-unicorn-ee8be0`.
- Stack: Astro + React (solo en las partes animadas o interactivas) + Motion para animaciones (3-dic-2026). GSAP se agrega solo si hace falta para efectos de scroll. Se eligió sobre Next.js porque da las mismas animaciones con un sitio más liviano.

## Sistema visual (en definición)
Se arma pieza por pieza desde referencias reales del mercado (`docs/referencias/mercado/`). Elegidas por el dueño: colores de Vercel y Supabase; letra de Resend y thoughtbot; maquetación de Resend, Oxide, Vercel y Evil Martians; animación de Resend, Oxide, Stripe, Supabase, Ramotion y Koombea.

**Colores (elegidos el 3-dic-2026, `docs/referencias/colores-opcion2.html`):** fondo neutro y un solo acento rojo-naranja, en **color sólido, sin degradados**. Al dueño le gusta porque se siente "estilo retro".
- Claro: fondo `#FAFAFA`, tarjetas `#FFFFFF`, texto `#0A0A0A`, texto suave `#5E5E5E`, bordes `#EAEAEA`, acento `#D93A0B` (botón con texto blanco).
- Oscuro: fondo `#0A0A0A`, tarjetas `#141414`, texto `#F5F5F5`, texto suave `#A3A3A3`, bordes `#262626`, acento `#FF5A1F` (botón con texto negro).
- Solo para difuminados de fondo: naranja `#FF6A00`, rojo `#E5180B`, amarillo `#FFC400`.
- Difuminado: **2B, suave** (resplandor naranja y rojo tenue detrás del visual de la portada; opacidad ~0,22 en claro, algo más en oscuro).
- Modo: **solo oscuro** (3-dic-2026). Los valores de "Claro" quedan como referencia, no se implementan.

**Logo (definido el 3-dic-2026):** elegido el camino **2A, cubo en fabricación**: cubo isométrico blanco y grises al que le falta una pieza, con el hueco en colores de la paleta, y el nombre «DIGITAL / FACTORY.» en dos líneas con el punto en rojo-naranja. Al dueño no le gustaron las letras esténcil (con cortes). Hueco en **«Brasa»**: piso `#FF5A1F`, pared izquierda `#C8160A`, pared derecha `#FF8A00`. Elegido el 3-dic-2026: letra **Michroma con la A sin travesaño** (contorno modificado desde la fuente, licencia OFL; la versión modificada no puede distribuirse como «Michroma», en el logo va como dibujo). Hueco: **piso negro `#1A1A1A`, pared izquierda roja `#C8160A`, pared derecha naranja `#FF8A00`** (piso elegido el 3-dic-2026 en `docs/referencias/logo-piso.html`). Caras del cubo: arriba `#F5F5F5`, izquierda `#C4C4C4`, derecha `#8F8F8F`. Manual de marca con variantes, negativos y usos en `docs/referencias/marca.html`. **Una tinta** (elegido el 3-dic-2026, `docs/referencias/logo-una-tinta.html`): cubo y paredes del hueco llenos, piso vacío, caras separadas por una línea del color del fondo. **Fondo claro** (elegido el 3-dic-2026): opción A, mismos tonos más oscuros: arriba `#D6D6D6`, izquierda `#A6A6A6`, derecha `#737373`, nombre `#0A0A0A`, punto `#D93A0B`. **Archivos finales** en `docs/marca/` (SVG y PNG de cada variante, ícono de perfil) y `public/favicon.svg` (cambia a los tonos claros si la pestaña es clara); se regeneran con `node docs/marca/generar.mjs`. El manual incluye un mosaico de marca (sección 08) con un **patrón de cubos** propuesto (cubos lisos en grises oscuros y uno solo en fabricación); PENDIENTE que el dueño lo apruebe. Los trazos del nombre están en `docs/marca/nombre-trazos.json`. Le gustó Michroma; la geométrica propia se descartó porque no se siente armónica (letras dibujadas a mano sin correcciones ópticas): usar una fuente profesional. Descartadas: `logo-propuestas.html` y el resto de `logo-propuestas-2.html`.

**Letra del sitio (elegida el 4-dic-2026, opción 3 de `docs/referencias/letra.html`, «retro de computador»):** **IBM Plex Sans** en titulares (peso 600, espaciado -0,025em) y texto (400/500); **IBM Plex Mono** en etiquetas y botones. Gratuitas (Google Fonts, licencia OFL); se pueden servir desde el propio sitio. Michroma queda solo para el logo.

**Animación (en definición, 4-dic-2026, `docs/referencias/animacion.html` y `animacion-2.html`):** portada con **A1, el cubo se arma** (la pieza que falta baja, encaja y sale, en bucle). **A4, partículas que forman el cubo** también le gustó para otra parte del sitio, pero con el cubo **llenándose de color** al formarse. Entrada al bajar (elegida el 4-dic-2026): **escalonada con desenfoque medio** (cada bloque llega uno tras otro, de borroso a nítido, ~6 px de desenfoque). Tarjetas (elegido el 4-dic-2026): **C4 + C7**, luz naranja que sigue el mouse y enciende el borde, y al pasar el mouse el texto sube y muestra lo que incluye el servicio. Al dueño A1 le parece «un video»: pidió que la portada sea interactiva (propuestas en `animacion-3.html`). Tampoco lo convencieron las versiones del cubo sólido interactivo; prefiere **las partículas (A4) en la portada**, interactivas y llenándose de color (`animacion-4.html`, opciones P1, P2 y P3; elegida la **versión enjambre**, `animacion-5.html`: muchos puntos sueltos alrededor del cubo que giran con el mouse; clic o toque arma el cubo y se llena de color; se arma solo una vez al cargar). Todo con Motion y respetando «reducir movimiento».

**Proyectos con video (3-dic-2026):** cada proyecto tiene un video corto que **arranca solo, siempre, sin sonido** y en bucle (con imagen de portada mientras carga). Debe verse premium y de buena calidad. Si más adelante se agrega una explicación con voz, lo decide el dueño. El dueño graba los videos; no deben mostrar nombres ni datos de clientes sin su permiso. Cuidar el peso: comprimidos y cargados solo al llegar a la sección.

**Videos de servicios (elegido el 28-dic-2026):** debajo de la portada, texto del servicio a un lado y video vertical al otro (`src/components/Videos.astro`). Al dejar el mouse encima, el video se abre hacia el lado hasta el 70 % del ancho y los lados se llenan con el mismo video difuminado. En celular va el texto y debajo el video. Descartado: video centrado que se abría a todo el ancho. Al dueño no le convencen el exceso de naranja ni las partículas de la portada; el rediseño propuesto (blanco y negro, sin partículas) lo rechazó. PENDIENTE en el video de bots: logo oficial de WhatsApp y fotos sin marcas visibles (Nike/Jordan, Fila, Ferrari).

## Pendiente de decidir (preguntar antes de inventar)
- [ ] Dirección visual. Referencias en `docs/referencias/`:
  - `propuestas-3-estilos.html`: Fábrica, Corporativo, Cielo. Al dueño le parecieron "demasiado IA y simples".
  - Direcciones conceptuales de impeccable (placa de inventario, talonario de órdenes, etc.): rechazadas el 3-dic-2026. El dueño prefiere partir de referencias reales del mercado.
  - `mercado/index.html`: 15 sitios reales de software e infraestructura, con colores, letra, maquetación y animación de cada uno. Siguiente paso: el dueño marca qué le gusta y de ahí se define el sistema visual pieza por pieza.
  - `propuesta-windows11.html`: sitio completo en el estilo Windows 11 del dueño (negro `#141414`, amarillo `#FFD200`, letra del sistema). Ojo: el negro con amarillo es también la marca de un cliente (Aguialarmas); el dueño debe decidir si lo usa o cambia el acento.
- [x] Número de WhatsApp y correo de contacto: WhatsApp +57 322 843 8554, correo ventas@digitalfactory.com.co (4-dic-2026).
- [x] Voz: **nosotros**, y al cliente se le habla de **usted** (4-dic-2026).
- [ ] Permiso para nombrar a cada cliente en proyectos.
- [x] Logo.

## Pendiente en el dominio
- [ ] Activar bloqueo de transferencia y renovación automática.
- [ ] Revisar que `www.digitalfactory.com.co` cargue (CNAME `www` → sitio de Netlify).
