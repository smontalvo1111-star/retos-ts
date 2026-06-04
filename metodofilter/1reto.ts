interface Producto { nombre: string; precio: number; descuento: number; }

const productos: Producto[] = [
  { nombre: "Laptop", precio: 2500000, descuento: 25 },
  { nombre: "Mouse", precio: 80000, descuento: 10 },
  { nombre: "Monitor", precio: 900000, descuento: 30 },
  { nombre: "Teclado", precio: 150000, descuento: 5 },
  { nombre: "Auriculares", precio: 200000, descuento: 22 }
];

productos.filter(p => p.descuento > 20).forEach(p => {
  const precioFinal = p.precio * (1 - p.descuento / 100);
  console.log(`🏷️ ${p.nombre} | Antes: $${p.precio.toLocaleString()} | Ahora: $${precioFinal.toLocaleString()} (${p.descuento}% off)`);
});
