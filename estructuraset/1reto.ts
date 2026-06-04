const etiquetas = new Set<string>();

etiquetas.add("tecnología");
etiquetas.add("IA");
etiquetas.add("tecnología");
etiquetas.add("desarrollo");
etiquetas.add("IA");

console.log(`📌 Total etiquetas: ${etiquetas.size}`);
console.log(`¿Tiene 'IA'? ${etiquetas.has("IA") ? "✅ Sí" : "❌ No"}`);

etiquetas.delete("desarrollo");

console.log("\n🏷️ Etiquetas finales:");
etiquetas.forEach(e => console.log(`  - ${e}`));
