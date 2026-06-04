interface Producto { nombre: string; dias_vencimiento: number; }

const lote: Producto[] = [
  { nombre: "Leche", dias_vencimiento: 5 },
  { nombre: "Pan", dias_vencimiento: 3 },
  { nombre: "Queso", dias_vencimiento: 45 },
  { nombre: "Yogur", dias_vencimiento: 12 },
  { nombre: "Mantequilla", dias_vencimiento: 60 }
];

const hayProximosAVencer = lote.some(p => p.dias_vencimiento < 7);
const todosVigentesMas30 = lote.every(p => p.dias_vencimiento > 30);

console.log(`⚠️ ¿Hay productos con menos de 7 días? ${hayProximosAVencer ? "✅ Sí" : "❌ No"}`);
console.log(`✅ ¿Todos tienen más de 30 días? ${todosVigentesMas30 ? "✅ Sí" : "❌ No"}`);
