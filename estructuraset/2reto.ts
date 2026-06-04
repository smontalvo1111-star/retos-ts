const viajes: string[] = ["Colombia", "México", "Brasil", "Colombia", "Argentina", "México", "Chile", "Brasil"];

const unicos = new Set<string>(viajes);
const ordenados = [...unicos].sort();

console.log(`🌍 Países únicos visitados: ${unicos.size}`);
console.log("\n📋 Lista ordenada:");
ordenados.forEach((p, i) => console.log(`  ${i + 1}. ${p}`));
