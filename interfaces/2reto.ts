interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descuento?: number;
  descripcion?: string;
}

const p1: Producto = { id: 1, nombre: "Laptop", precio: 2500000, descuento: 15, descripcion: "Laptop gamer 16GB RAM" };
const p2: Producto = { id: 2, nombre: "Mouse", precio: 80000 };

[p1, p2].forEach(p => {
  const precioFinal = p.descuento ? p.precio * (1 - p.descuento / 100) : p.precio;
  console.log(`🛒 ${p.nombre} | Precio final: $${precioFinal.toLocaleString()} ${p.descuento ? `(${p.descuento}% desc.)` : "(sin descuento)"}`);
});
