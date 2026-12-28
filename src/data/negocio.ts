/**
 * Contenido del negocio: única fuente para todas las páginas.
 * Lo marcado con PENDIENTE lo debe confirmar el dueño antes de publicar.
 */

export const negocio = {
  nombre: "Digital Factory",
  dominio: "digitalfactory.com.co",
  // Formato internacional sin espacios, para el enlace de WhatsApp (+57 322 843 8554).
  whatsapp: "573228438554",
  correo: "ventas@digitalfactory.com.co",
  // Voz del sitio (4-dic-2026): hablamos como "nosotros" y tratamos al cliente de "usted".
  voz: "nosotros" as "yo" | "nosotros",
  whatsappVisible: "322 843 8554",
};

// Enlace de WhatsApp con un mensaje inicial ya escrito.
export const enlaceWhatsApp = (mensaje = "Hola, quiero información sobre sus servicios.") =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export type Servicio = {
  id: string;
  titulo: string;
  resumen: string;
  incluye: string[];
};

export const servicios: Servicio[] = [
  {
    id: "software",
    titulo: "Desarrollo de software a la medida",
    resumen:
      "Sistemas hechos para la forma en que trabaja la empresa: inventario, órdenes de trabajo, facturación, reportes.",
    incluye: ["Aplicaciones web", "Aplicaciones móviles (Android y iPhone)", "Aplicaciones de escritorio (Windows)", "Mantenimiento de sistemas heredados (Visual FoxPro)"],
  },
  {
    id: "bots",
    titulo: "Bots de WhatsApp",
    resumen: "El negocio responde, toma pedidos y agenda citas solo, a cualquier hora.",
    incluye: ["Pedidos y catálogo", "Citas y recordatorios", "Clientes guardados en un CRM"],
  },
  {
    id: "servidores",
    titulo: "Instalación de servidores",
    resumen: "Servidores para la oficina, configurados y con copias de seguridad.",
    incluye: ["Windows Server y SQL Server", "Copias de seguridad automáticas", "Monitoreo y soporte"],
  },
  {
    id: "escritorio-remoto",
    titulo: "Escritorios remotos",
    resumen: "El equipo trabaja desde casa o desde otra sede con el mismo sistema, de forma segura.",
    incluye: ["Acceso remoto seguro", "Usuarios y permisos"],
  },
  {
    id: "redes",
    titulo: "Redes empresariales",
    resumen: "Cableado, Wi-Fi y equipos de red ordenados y estables para oficinas y locales.",
    incluye: ["Diseño y cableado", "Wi-Fi empresarial"],
  },
  {
    id: "pos",
    titulo: "Puntos POS",
    resumen: "Cajas listas para vender: equipo, impresora, lector y software de punto de venta.",
    incluye: ["Instalación y capacitación", "Conexión con inventario"],
  },
];

export type VideoServicio = {
  servicio: string; // id del servicio
  archivo: string; // nombre en public/videos/ (con su .mp4 y su .jpg de portada)
};

// Para sumar el video de otro servicio: deje el .mp4 y el .jpg en public/videos/ y agregue una línea.
export const videos: VideoServicio[] = [{ servicio: "bots", archivo: "bots-whatsapp" }];

export type Proyecto = {
  titulo: string;
  descripcion: string;
  estado: "En producción" | "Publicado" | "En desarrollo";
  tecnologias: string[];
};

// Sin nombres de clientes hasta que el dueño confirme el permiso de cada uno.
export const proyectos: Proyecto[] = [
  {
    titulo: "Órdenes de trabajo, técnicos e inventario",
    descripcion:
      "Sistema web y app móvil para una empresa de seguridad electrónica: órdenes, marcaciones con GPS, inventario y auditoría de cada cambio.",
    estado: "En desarrollo",
    tecnologias: [".NET", "React", "Expo", "SQL Server"],
  },
  {
    titulo: "Bot de pedidos por WhatsApp con CRM",
    descripcion:
      "Para una empresa de lácteos: los clientes piden por WhatsApp, cada pedido y cliente queda guardado en un CRM y un panel muestra las ventas.",
    estado: "En producción",
    tecnologias: ["Node.js", "TypeScript", "Supabase", "React"],
  },
  {
    titulo: "Tazk · tareas para equipos",
    descripcion:
      "Gestor de tareas para varias empresas a la vez, con roles por equipo, ingreso con Google o Microsoft y registro de cada acción.",
    estado: "Publicado",
    tecnologias: ["React", "Supabase", "PostgreSQL"],
  },
  {
    titulo: "BarberHub · citas para barberías",
    descripcion: "Agendamiento para varias barberías, con recordatorios automáticos por WhatsApp y una app para el dueño.",
    estado: "En desarrollo",
    tecnologias: ["Next.js", "TypeScript", "PostgreSQL", "WhatsApp"],
  },
  {
    titulo: "Estadia · reservas para alquileres por temporada",
    descripcion:
      "Propiedades, reservas y calendario en un solo lugar, con página pública para cada empresa y sincronización con Airbnb.",
    // PENDIENTE: confirmar estado (¿está publicado?).
    estado: "En desarrollo",
    tecnologias: ["React", "TypeScript", "Supabase"],
  },
  {
    titulo: "Informes de ventas e ingresos",
    descripcion:
      "Para una distribuidora con varios puntos de venta: ventas por fecha y hora, forma de pago, punto de venta y vendedor, con exportación a Excel.",
    // PENDIENTE: confirmar estado.
    estado: "En producción",
    tecnologias: ["Node.js", "JavaScript"],
  },
];
