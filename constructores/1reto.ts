class Producto {
  constructor(
    public readonly id: number,
    public nombre: string,
    private precio: number,
    private stock: number
  ) {}

  aumentarPrecio(porcentaje: number): void {
    this.precio += this.precio * (porcentaje / 100);
    console.log(`📈 Nuevo precio: $${this.precio.toLocaleString()}`);
  }
  reducirStock(cantidad: number): void {
    if (cantidad > this.stock) { console.log("❌ Stock insuficiente"); return; }
    this.stock -= cantidad; console.log(`📦 Stock restante: ${this.stock}`);
  }
  mostrarFicha(): void { console.log(`🏷️ [${this.id}] ${this.nombre} | $${this.precio.toLocaleString()} | Stock: ${this.stock}`); }
}

const p = new Producto(1, "Laptop", 2500000, 10);
p.mostrarFicha(); p.reducirStock(3); p.aumentarPrecio(10); p.mostrarFicha();
