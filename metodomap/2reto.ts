interface Empleado { nombre: string; cargo: string; salario: number; }

const empleados: Empleado[] = [
  { nombre: "Ana", cargo: "Desarrolladora", salario: 3500000 },
  { nombre: "Bruno", cargo: "Diseñador", salario: 2800000 },
  { nombre: "Carla", cargo: "Gerente", salario: 5000000 }
];

const tarjetas: string[] = empleados.map(e => `🪪 ${e.nombre} - ${e.cargo} - $${e.salario.toLocaleString()}`);

tarjetas.forEach(t => console.log(t));
