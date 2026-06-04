const puntajes: number[] = [450, 320, 870, 150, 990, 600, 740, 280];

const top3 = [...puntajes].sort((a, b) => b - a).slice(0, 3);
const suma = top3.reduce((acc, p) => acc + p, 0);
const promedio = suma / top3.length;

console.log(`🏆 Top 3: ${top3.join(", ")}`);
console.log(`📊 Suma: ${suma}`);
console.log(`📈 Promedio: ${promedio.toFixed(2)}`);
