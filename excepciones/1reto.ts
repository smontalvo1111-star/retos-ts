function retirar(saldo: number, monto: number): number {
  if (monto < 0) throw new Error("El monto no puede ser negativo");
  if (monto > saldo) throw new Error("Saldo insuficiente");
  return saldo - monto;
}

const intentos = [
  { saldo: 500000, monto: 200000 },
  { saldo: 500000, monto: -50000 },
  { saldo: 500000, monto: 600000 }
];

intentos.forEach(({ saldo, monto }) => {
  try {
    console.log(`✅ Retiro exitoso. Nuevo saldo: $${retirar(saldo, monto)}`);
  } catch (e: unknown) {
    if (e instanceof Error) console.log(`❌ Error: ${e.message}`);
  }
});
