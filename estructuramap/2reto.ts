const frase = "colombia no va a pasar de cuartos en el mundial si siguen jugando asi de mal";

const contador = new Map<string, number>();

frase.split(" ").forEach(palabra => {
  contador.set(palabra, (contador.get(palabra) || 0) + 1);
});

console.log("📊 Frecuencia de palabras:");
contador.forEach((frecuencia, palabra) => console.log(`  ${palabra}: ${frecuencia}`));
