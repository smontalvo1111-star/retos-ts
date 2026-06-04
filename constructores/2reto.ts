class Estudiante {
  private notas: number[] = [];
  constructor(public readonly codigo: string, public nombre: string) {}

  agregarNota(n: number): void { this.notas.push(n); console.log(`📝 Nota agregada: ${n}`); }
  promedio(): number { return this.notas.reduce((acc, n) => acc + n, 0) / this.notas.length; }
  aprobado(): boolean { return this.promedio() >= 3.0; }
}

const e = new Estudiante("EST-001", "Sebastian");
[4.5, 3.2, 2.8, 4.0, 3.7].forEach(n => e.agregarNota(n));
console.log(`📊 Promedio: ${e.promedio().toFixed(2)}`);
console.log(`${e.aprobado() ? "✅ APROBADO" : "❌ REPROBADO"}`);
