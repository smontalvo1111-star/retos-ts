class Estudiante {
  private _notas: number[] = [];

  get notas(): number[] { return [...this._notas]; }
  set notas(valores: number[]) {
    if (!valores.every(n => n >= 0 && n <= 5)) throw new Error("Todas las notas deben estar entre 0 y 5");
    this._notas = valores;
  }
  get promedio(): number { return this._notas.reduce((a, n) => a + n, 0) / this._notas.length || 0; }
  get estado(): string { return this.promedio >= 3.0 ? "✅ APROBADO" : "❌ REPROBADO"; }
}

const e = new Estudiante();
e.notas = [4.5, 3.2, 4.0, 2.8, 3.9];
console.log(`📊 Promedio: ${e.promedio.toFixed(2)}`);
console.log(`📋 Estado: ${e.estado}`);
