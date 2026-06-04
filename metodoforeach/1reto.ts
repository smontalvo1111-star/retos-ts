const notas: number[] = [4.5, 2.8, 3.0, 1.9, 4.1, 3.5];

notas.forEach((nota, i) => {
  const estado = nota >= 3.0 ? "✅ APROBADO" : "❌ REPROBADO";
  console.log(`Estudiante ${i + 1}: ${nota} → ${estado}`);
});
