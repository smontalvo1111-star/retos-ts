const carrito: string[] = [];

carrito.push("Laptop", "Mouse", "Teclado");
carrito.unshift("Monitor");
carrito.pop();

console.log(`¿Está el Mouse? ${carrito.includes("Mouse") ? "✅ Sí" : "❌ No"}`);
console.log(`Total productos: ${carrito.length}`);
carrito.forEach((p, i) => console.log(`${i + 1}. ${p}`));
