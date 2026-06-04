interface ConId { id: number; }

class Repositorio<T extends ConId> {
  private items: T[] = [];

  agregar(item: T): void { this.items.push(item); console.log(`✅ Agregado id: ${item.id}`); }
  buscarPorId(id: number): T | undefined { return this.items.find(i => i.id === id); }
  eliminar(id: number): void { this.items = this.items.filter(i => i.id !== id); console.log(`🗑️ Eliminado id: ${id}`); }
  todos(): T[] { return this.items; }
}

const repoProductos = new Repositorio<{ id: number; nombre: string }>();
repoProductos.agregar({ id: 1, nombre: "Laptop" });
repoProductos.agregar({ id: 2, nombre: "Mouse" });
console.log(`🔍 Buscar id 1:`, repoProductos.buscarPorId(1));
repoProductos.eliminar(2);
console.log(`📋 Todos:`, repoProductos.todos());
