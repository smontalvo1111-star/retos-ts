class CuentaBancaria {
  private saldo: number = 0;
  constructor(public titular: string, public numero: string) {}

  depositar(monto: number): void { this.saldo += monto; console.log(`💵 Depósito: $${monto.toLocaleString()}`); }
  retirar(monto: number): void {
    if (monto > this.saldo) { console.log("❌ Saldo insuficiente"); return; }
    this.saldo -= monto; console.log(`💸 Retiro: $${monto.toLocaleString()}`);
  }
  consultarSaldo(): void { console.log(`💰 Saldo actual de ${this.titular}: $${this.saldo.toLocaleString()}`); }
}

const cuenta = new CuentaBancaria("Sebastian", "001-2345");
cuenta.depositar(1000000);
cuenta.depositar(500000);
cuenta.retirar(300000);
cuenta.consultarSaldo();
