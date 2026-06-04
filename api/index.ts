// ============================================
// API REST - Gestión de Estudiantes
// Desarrollada con Bun nativo (sin frameworks)
// ============================================

// ---- INTERFACES ----
interface Estudiante {
  id: number;
  nombre: string;
  email: string;
  semestre: number;
  notas: number[];
}

interface RespuestaAPI {
  ok: boolean;
  mensaje: string;
  datos?: unknown;
}

// ---- CLASE REPOSITORIO (POO) ----
class RepositorioEstudiantes {
  private estudiantes: Estudiante[] = [
    { id: 1, nombre: "Ana García", email: "ana@uni.edu", semestre: 3, notas: [4.5, 3.8, 4.2] },
    { id: 2, nombre: "Bruno López", email: "bruno@uni.edu", semestre: 5, notas: [3.2, 2.9, 3.5] },
    { id: 3, nombre: "Carla Ruiz", email: "carla@uni.edu", semestre: 2, notas: [4.8, 4.5, 5.0] },
  ];
  private nextId: number = 4;

  obtenerTodos(): Estudiante[] {
    return this.estudiantes;
  }

  obtenerPorId(id: number): Estudiante | undefined {
    return this.estudiantes.find(e => e.id === id);
  }

  crear(datos: Omit<Estudiante, "id">): Estudiante {
    const nuevo: Estudiante = { id: this.nextId++, ...datos };
    this.estudiantes.push(nuevo);
    return nuevo;
  }

  actualizar(id: number, datos: Partial<Omit<Estudiante, "id">>): Estudiante | null {
    const index = this.estudiantes.findIndex(e => e.id === id);
    if (index === -1) return null;
    this.estudiantes[index] = { ...this.estudiantes[index], ...datos };
    return this.estudiantes[index];
  }

  eliminar(id: number): boolean {
    const index = this.estudiantes.findIndex(e => e.id === id);
    if (index === -1) return false;
    this.estudiantes.splice(index, 1);
    return true;
  }

  calcularPromedio(id: number): number | null {
    const est = this.obtenerPorId(id);
    if (!est || est.notas.length === 0) return null;
    return est.notas.reduce((a, n) => a + n, 0) / est.notas.length;
  }
}

// ---- CLASE SERVIDOR (POO) ----
class ServidorAPI {
  private repo: RepositorioEstudiantes;
  private readonly puerto: number;

  constructor(puerto: number) {
    this.puerto = puerto;
    this.repo = new RepositorioEstudiantes();
  }

  private respuesta(ok: boolean, mensaje: string, datos?: unknown, status: number = 200): Response {
    const body: RespuestaAPI = { ok, mensaje, datos };
    return new Response(JSON.stringify(body, null, 2), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  }

  private async manejarRuta(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    const metodo = req.method;

    // GET /estudiantes - obtener todos
    if (metodo === "GET" && path === "/estudiantes") {
      const todos = this.repo.obtenerTodos();
      return this.respuesta(true, `${todos.length} estudiantes encontrados`, todos);
    }

    // GET /estudiantes/:id - obtener uno
    if (metodo === "GET" && path.match(/^\/estudiantes\/\d+$/)) {
      const id = parseInt(path.split("/")[2]);
      const est = this.repo.obtenerPorId(id);
      if (!est) return this.respuesta(false, "Estudiante no encontrado", null, 404);
      return this.respuesta(true, "Estudiante encontrado", est);
    }

    // GET /estudiantes/:id/promedio - promedio de notas
    if (metodo === "GET" && path.match(/^\/estudiantes\/\d+\/promedio$/)) {
      const id = parseInt(path.split("/")[2]);
      const promedio = this.repo.calcularPromedio(id);
      if (promedio === null) return this.respuesta(false, "Estudiante no encontrado", null, 404);
      const estado = promedio >= 3.0 ? "APROBADO" : "REPROBADO";
      return this.respuesta(true, "Promedio calculado", { id, promedio: promedio.toFixed(2), estado });
    }

    // POST /estudiantes - crear
    if (metodo === "POST" && path === "/estudiantes") {
      try {
        const body = await req.json() as Omit<Estudiante, "id">;
        if (!body.nombre || !body.email || !body.semestre) {
          return this.respuesta(false, "Faltan campos obligatorios: nombre, email, semestre", null, 400);
        }
        const nuevo = this.repo.crear({ ...body, notas: body.notas ?? [] });
        return this.respuesta(true, "Estudiante creado exitosamente", nuevo, 201);
      } catch {
        return this.respuesta(false, "JSON inválido", null, 400);
      }
    }

    // PUT /estudiantes/:id - actualizar
    if (metodo === "PUT" && path.match(/^\/estudiantes\/\d+$/)) {
      try {
        const id = parseInt(path.split("/")[2]);
        const body = await req.json() as Partial<Omit<Estudiante, "id">>;
        const actualizado = this.repo.actualizar(id, body);
        if (!actualizado) return this.respuesta(false, "Estudiante no encontrado", null, 404);
        return this.respuesta(true, "Estudiante actualizado", actualizado);
      } catch {
        return this.respuesta(false, "JSON inválido", null, 400);
      }
    }

    // DELETE /estudiantes/:id - eliminar
    if (metodo === "DELETE" && path.match(/^\/estudiantes\/\d+$/)) {
      const id = parseInt(path.split("/")[2]);
      const eliminado = this.repo.eliminar(id);
      if (!eliminado) return this.respuesta(false, "Estudiante no encontrado", null, 404);
      return this.respuesta(true, `Estudiante ${id} eliminado correctamente`);
    }

    // Ruta no encontrada
    return this.respuesta(false, `Ruta ${metodo} ${path} no existe`, null, 404);
  }

  iniciar(): void {
    Bun.serve({
      port: this.puerto,
      fetch: (req) => this.manejarRuta(req),
    });

    console.log(`\n🚀 API Estudiantes corriendo en http://localhost:${this.puerto}`);
    console.log(`\n📋 ENDPOINTS DISPONIBLES:`);
    console.log(`  GET    /estudiantes           → Listar todos`);
    console.log(`  GET    /estudiantes/:id        → Obtener uno`);
    console.log(`  GET    /estudiantes/:id/promedio → Promedio de notas`);
    console.log(`  POST   /estudiantes           → Crear estudiante`);
    console.log(`  PUT    /estudiantes/:id        → Actualizar estudiante`);
    console.log(`  DELETE /estudiantes/:id        → Eliminar estudiante`);
    console.log(`\n⏳ Esperando peticiones...\n`);
  }
}

// ---- INICIAR SERVIDOR ----
const servidor = new ServidorAPI(3000);
servidor.iniciar();
