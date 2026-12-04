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
- Stack: Astro (4-dic-2026).

## Pendiente de decidir (preguntar antes de inventar)
- [ ] Dirección visual. Referencias en `docs/referencias/`:
  - `propuestas-3-estilos.html`: Fábrica, Corporativo, Cielo. Al dueño le parecieron "demasiado IA y simples".
  - `propuesta-windows11.html`: sitio completo en el estilo Windows 11 del dueño (negro `#141414`, amarillo `#FFD200`, letra del sistema). Ojo: el negro con amarillo es también la marca de un cliente (Aguialarmas); el dueño debe decidir si lo usa o cambia el acento.
- [ ] Número de WhatsApp y correo de contacto.
- [ ] Voz: "yo" o "nosotros".
- [ ] Permiso para nombrar a cada cliente en proyectos.
- [ ] Logo.

## Pendiente en el dominio
- [ ] Activar bloqueo de transferencia y renovación automática.
- [ ] Revisar que `www.digitalfactory.com.co` cargue (CNAME `www` → sitio de Netlify).
