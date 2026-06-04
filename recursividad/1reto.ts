function potencia(base: number, exponente: number): number {
  if (exponente === 0) return 1;
  return base * potencia(base, exponente - 1);
}

console.log(`2^10 = ${potencia(2, 10)}`);
console.log(`3^5 = ${potencia(3, 5)}`);
console.log(`5^3 = ${potencia(5, 3)}`);
