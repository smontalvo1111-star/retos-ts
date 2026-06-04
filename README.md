# 📚 API REST - Gestión de Estudiantes
Desarrollada con **Bun nativo** (sin frameworks externos) y **TypeScript**.

## 🚀 Cómo ejecutar
```bash
bun run api/index.ts
```

## 📋 Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /estudiantes | Listar todos los estudiantes |
| GET | /estudiantes/:id | Obtener un estudiante por ID |
| GET | /estudiantes/:id/promedio | Ver promedio y estado del estudiante |
| POST | /estudiantes | Crear nuevo estudiante |
| PUT | /estudiantes/:id | Actualizar estudiante |
| DELETE | /estudiantes/:id | Eliminar estudiante |

## 🧪 Ejemplos de uso

### Obtener todos
```
GET http://localhost:3000/estudiantes
```

### Obtener uno
```
GET http://localhost:3000/estudiantes/1
```

### Ver promedio
```
GET http://localhost:3000/estudiantes/1/promedio
```

### Crear estudiante
```
POST http://localhost:3000/estudiantes
Content-Type: application/json

{
  "nombre": "Sebastian Montalvo",
  "email": "sebastian@uni.edu",
  "semestre": 4,
  "notas": [4.5, 3.8, 4.0]
}
```

### Actualizar estudiante
```
PUT http://localhost:3000/estudiantes/1
Content-Type: application/json

{
  "semestre": 4,
  "notas": [4.5, 4.8, 5.0]
}
```

### Eliminar estudiante
```
DELETE http://localhost:3000/estudiantes/1
```

## 🏗️ Arquitectura (POO)

- **Interface `Estudiante`** → Define la estructura de datos
- **Interface `RespuestaAPI`** → Estandariza todas las respuestas
- **Clase `RepositorioEstudiantes`** → Gestiona los datos (CRUD)
- **Clase `ServidorAPI`** → Maneja las rutas y el servidor Bun

## 🛠️ Tecnologías
- **Bun** (runtime y servidor HTTP)
- **TypeScript** (tipado estricto)
- Sin dependencias externas
