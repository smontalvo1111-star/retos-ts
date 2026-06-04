interface Curso { codigo: string; nombre: string; creditos: number; aprobado: boolean; }

const cursos: Curso[] = [
  { codigo: "MAT101", nombre: "Matemáticas", creditos: 4, aprobado: true },
  { codigo: "PRG202", nombre: "Programación", creditos: 3, aprobado: true },
  { codigo: "FIS101", nombre: "Física", creditos: 4, aprobado: false },
  { codigo: "ING303", nombre: "Inglés", creditos: 2, aprobado: true },
  { codigo: "BD404", nombre: "Bases de Datos", creditos: 3, aprobado: false }
];

cursos.forEach(c => console.log(`${c.aprobado ? "✅" : "❌"} ${c.codigo} | ${c.nombre} | ${c.creditos} créditos`));

const aprobados = cursos.filter(c => c.aprobado);
const creditosAprobados = aprobados.reduce((acc, c) => acc + c.creditos, 0);
console.log(`\n📊 Aprobados: ${aprobados.length}/${cursos.length} (${(aprobados.length / cursos.length * 100).toFixed(0)}%)`);
console.log(`🎓 Créditos aprobados: ${creditosAprobados}`);
