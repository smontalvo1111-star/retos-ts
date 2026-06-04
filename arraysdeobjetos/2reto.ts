interface Venta { id: number; vendedor: string; monto: number; region: string; }

const ventas: Venta[] = [
  { id: 1, vendedor: "Ana", monto: 500000, region: "Norte" },
  { id: 2, vendedor: "Bruno", monto: 300000, region: "Sur" },
  { id: 3, vendedor: "Ana", monto: 800000, region: "Centro" },
  { id: 4, vendedor: "Carla", monto: 450000, region: "Norte" },
  { id: 5, vendedor: "Bruno", monto: 600000, region: "Sur" },
  { id: 6, vendedor: "Carla", monto: 200000, region: "Centro" }
];

const mayorVenta = ventas.reduce((max, v) => v.monto > max.monto ? v : max);
const porRegion = ventas.reduce<Record<string, number>>((acc, v) => { acc[v.region] = (acc[v.region] || 0) + v.monto; return acc; }, {});
const vendedoresUnicos = [...new Set(ventas.map(v => v.vendedor))];

console.log(`💰 Mayor venta: ${mayorVenta.vendedor} - $${mayorVenta.monto.toLocaleString()}`);
console.log(`\n🗺️ Por región:`, porRegion);
console.log(`\n👥 Vendedores: ${vendedoresUnicos.join(", ")}`);
