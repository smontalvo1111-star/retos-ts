interface Evento { descripcion: string; prioridad: "alta" | "media" | "baja"; }

const eventos: Evento[] = [
  { descripcion: "Servidor caído", prioridad: "alta" },
  { descripcion: "Reunión de equipo", prioridad: "media" },
  { descripcion: "Actualizar documentación", prioridad: "baja" },
  { descripcion: "Bug en producción", prioridad: "alta" },
  { descripcion: "Code review", prioridad: "media" }
];

const emojis = { alta: "🔴", media: "🟡", baja: "🟢" };

eventos.forEach(e => console.log(`${emojis[e.prioridad]} [${e.prioridad.toUpperCase()}] ${e.descripcion}`));
