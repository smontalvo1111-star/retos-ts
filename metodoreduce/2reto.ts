interface Producto { nombre: string; bodega: string; unidades: number; }

const productos: Producto[] = [
  { nombre: "Silla", bodega: "A", unidades: 50 },
  { nombre: "Mesa", bodega: "B", unidades: 30 },
  { nombre: "Lámpara", bodega: "A", unidades: 80 },
  { nombre: "Estante", bodega: "C", unidades: 20 },
  { nombre: "Sofá", bodega: "B", unidades: 15 },
  { nombre: "Espejo", bodega: "C", unidades: 40 }
];

const porBodega = productos.reduce<Record<string, number>>((acc, p) => {
  acc[p.bodega] = (acc[p.bodega] || 0) + p.unidades;
  return acc;
}, {});

console.log("🏭 Inventario por bodega:");
Object.entries(porBodega).forEach(([bodega, total]) => console.log(`  Bodega ${bodega}: ${total} unidades`));
