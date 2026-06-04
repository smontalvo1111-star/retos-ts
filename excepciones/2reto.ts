const usuarios = [{ usuario: "sebastian", contraseña: "segura123" }];

function login(usuario: string, contraseña: string): string {
  if (!usuario) throw new Error("El usuario no puede estar vacío");
  if (contraseña.length < 6) throw new Error("La contraseña debe tener al menos 6 caracteres");
  if (!usuarios.some(u => u.usuario === usuario && u.contraseña === contraseña)) throw new Error("Usuario o contraseña incorrectos");
  return `✅ Bienvenido, ${usuario}!`;
}

const intentos = [
  { usuario: "sebastian", contraseña: "segura123" },
  { usuario: "", contraseña: "abc" },
  { usuario: "sebastian", contraseña: "wrongpass" }
];

intentos.forEach(({ usuario, contraseña }) => {
  try {
    console.log(login(usuario, contraseña));
  } catch (e: unknown) {
    if (e instanceof Error) console.log(`❌ Error: ${e.message}`);
  }
});
