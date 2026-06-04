class Libro {
  prestado: boolean = false;
  constructor(public titulo: string, public autor: string, public paginas: number) {}

  prestar(): void { this.prestado = true; console.log(`📤 "${this.titulo}" prestado`); }
  devolver(): void { this.prestado = false; console.log(`📥 "${this.titulo}" devuelto`); }
  estado(): void { console.log(`📖 "${this.titulo}" → ${this.prestado ? "Prestado" : "Disponible"}`); }
}

const l1 = new Libro("Clean Code", "Robert Martin", 431);
const l2 = new Libro("TypeScript Handbook", "Microsoft", 250);

l1.estado(); l1.prestar(); l1.estado();
l2.estado();
