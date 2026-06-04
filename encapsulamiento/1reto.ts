class Cuenta {
  private _saldo: number = 0;
  private _titular: string;

  constructor(titular: string) { this._titular = titular; }

  get saldo(): number { return this._saldo; }
  get titular(): string { return this._titular; }
  set titular(valor: string) {
    if (!valor.trim()) throw new Error("El titular no puede estar vacío");
    this._titular = valor;
  }
  depositar(m: number): void {
    if (m <= 0) { console.log("❌ Monto inválido"); return; }
    this._saldo += m; console.log(`✅ Depósito de $${m.toLocaleString()}. Saldo: $${this._saldo.toLocaleString()}`);
  }
}

const c = new Cuenta("Sebastian");
c.depositar(500000); c.depositar(-100); c.depositar(200000);
console.log(`💰 Saldo final: $${c.saldo.toLocaleString()}`);
