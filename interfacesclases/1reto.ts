interface MedioPago { usuario: string; pagar(monto: number): void; }

class PagoTarjeta implements MedioPago {
  constructor(public usuario: string) {}
  pagar(monto: number): void { console.log(`💳 ${this.usuario} pagó $${monto.toLocaleString()} con tarjeta`); }
}
class PagoEfectivo implements MedioPago {
  constructor(public usuario: string) {}
  pagar(monto: number): void { console.log(`💵 ${this.usuario} pagó $${monto.toLocaleString()} en efectivo`); }
}
class PagoTransferencia implements MedioPago {
  constructor(public usuario: string) {}
  pagar(monto: number): void { console.log(`🏦 ${this.usuario} pagó $${monto.toLocaleString()} por transferencia`); }
}

const pagos: MedioPago[] = [new PagoTarjeta("Ana"), new PagoEfectivo("Bruno"), new PagoTransferencia("Carla")];
pagos.forEach(p => p.pagar(150000));
