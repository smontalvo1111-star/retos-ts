interface Estudiante { nombre: string; promedio: number; asistencia: number; }

const estudiantes: Estudiante[] = [
  { nombre: "Ana", promedio: 4.5, asistencia: 95 },
  { nombre: "Bruno", promedio: 3.8, asistencia: 88 },
  { nombre: "Carla", promedio: 4.1, asistencia: 92 },
  { nombre: "David", promedio: 2.9, asistencia: 95 },
  { nombre: "Elena", promedio: 4.8, asistencia: 98 }
];

const destacados = estudiantes.filter(e => e.promedio >= 4.0 && e.asistencia > 90);

console.log(`⭐ Estudiantes destacados: ${destacados.length}`);
console.log(`📋 Nombres: ${destacados.map(e => e.nombre).join(", ")}`);
