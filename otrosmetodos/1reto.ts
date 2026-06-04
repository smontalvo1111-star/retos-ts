interface Empleado { id: number; nombre: string; cargo: string; }

const empleados: Empleado[] = [
  { id: 1, nombre: "Ana", cargo: "Desarrolladora" },
  { id: 5, nombre: "Bruno", cargo: "Gerente" },
  { id: 3, nombre: "Carla", cargo: "Diseñadora" },
  { id: 5, nombre: "David", cargo: "Vendedor" }
];

const emp5 = empleados.find(e => e.id === 5);
const pos5 = empleados.findIndex(e => e.id === 5);
const hayGerente = empleados.some(e => e.cargo === "Gerente");

console.log(`🔍 Empleado con id 5: ${emp5?.nombre}`);
console.log(`📍 Posición: ${pos5}`);
console.log(`👔 ¿Hay algún Gerente? ${hayGerente ? "✅ Sí" : "❌ No"}`);
