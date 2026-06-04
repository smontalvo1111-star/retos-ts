interface Vehiculo {
  readonly placa: string;
  marca: string;
  modelo: string;
  año: number;
  kilometraje: number;
  disponible: boolean;
}

const v1: Vehiculo = { placa: "ABC123", marca: "Toyota", modelo: "Corolla", año: 2020, kilometraje: 45000, disponible: true };
const v2: Vehiculo = { placa: "XYZ789", marca: "Mazda", modelo: "CX-5", año: 2019, kilometraje: 82000, disponible: false };
const v3: Vehiculo = { placa: "DEF456", marca: "Renault", modelo: "Sandero", año: 2022, kilometraje: 12000, disponible: true };

[v1, v2, v3].forEach(v => {
  console.log(`🚗 ${v.placa} | ${v.marca} ${v.modelo} (${v.año}) | ${v.kilometraje}km | ${v.disponible ? "✅ Disponible" : "❌ No disponible"}`);
});
