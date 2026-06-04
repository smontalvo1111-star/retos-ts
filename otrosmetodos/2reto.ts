interface Jugador { nombre: string; puntaje: number; }

const jugadores: Jugador[] = [
  { nombre: "Ana", puntaje: 850 },
  { nombre: "Bruno", puntaje: 920 },
  { nombre: "Carla", puntaje: 760 },
  { nombre: "David", puntaje: 1100 },
  { nombre: "Elena", puntaje: 980 }
];

const ranking = [...jugadores].sort((a, b) => b.puntaje - a.puntaje);

ranking.slice(0, 3).forEach((j, i) => console.log(`🏆 ${i + 1}. ${j.nombre} - ${j.puntaje}`));
console.log(`\n👥 Todos: ${jugadores.map(j => j.nombre).join(", ")}`);
