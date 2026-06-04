const perfil = {
  nombre: "Sebastian",
  profesion: "Desarrollador",
  experiencia: 3,
  habilidades: ["TypeScript", "React", "Node.js"]
};

const perfil2 = { ...perfil, nombre: "Ana", experiencia: 7 };

console.log(`👤 ${perfil.nombre} | ${perfil.profesion} | ${perfil.experiencia} años`);
console.log(`👤 ${perfil2.nombre} | ${perfil2.profesion} | ${perfil2.experiencia} años`);
console.log(`\n🔑 Claves: ${Object.keys(perfil).join(", ")}`);
