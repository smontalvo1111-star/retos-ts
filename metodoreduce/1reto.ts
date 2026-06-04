const notas: number[] = [3.5, 4.0, 2.8, 4.5, 3.9, 4.2, 3.1, 4.8, 2.5, 3.7];

const suma = notas.reduce((acc, n) => acc + n, 0);
const promedio = suma / notas.length;

console.log(`📊 Suma total: ${suma.toFixed(2)}`);
console.log(`📈 Promedio: ${promedio.toFixed(2)}`);
