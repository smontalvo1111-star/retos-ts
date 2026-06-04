const celsius: number[] = [0, 20, 37, 100, -10, 25];

const fahrenheit: number[] = celsius.map(c => c * 9 / 5 + 32);

console.log("🌡️ Conversión de temperaturas:");
celsius.forEach((c, i) => console.log(`  ${c}°C → ${fahrenheit[i]}°F`));
