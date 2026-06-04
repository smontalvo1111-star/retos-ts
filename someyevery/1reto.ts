const contraseñas: string[] = ["segura123", "admin2024", "clave1234", "abc", "typescript!"];

const todasSeguras = contraseñas.every(c => c.length >= 8);
const hayAdmin = contraseñas.some(c => c.includes("admin"));

console.log(`🔐 ¿Todas tienen al menos 8 caracteres? ${todasSeguras ? "✅ Sí" : "❌ No"}`);
console.log(`⚠️ ¿Alguna contiene 'admin'? ${hayAdmin ? "✅ Sí" : "❌ No"}`);
