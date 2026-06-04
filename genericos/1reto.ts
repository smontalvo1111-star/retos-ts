class Pila<T> {
  private elementos: T[] = [];

  apilar(item: T): void { this.elementos.push(item); console.log(`📥 Apilado: ${item}`); }
  desapilar(): T | undefined { const item = this.elementos.pop(); console.log(`📤 Desapilado: ${item}`); return item; }
  tope(): T | undefined { return this.elementos[this.elementos.length - 1]; }
  vacia(): boolean { return this.elementos.length === 0; }
}

const pilaNum = new Pila<number>();
pilaNum.apilar(10); pilaNum.apilar(20); pilaNum.apilar(30);
console.log(`🔝 Tope: ${pilaNum.tope()}`);
pilaNum.desapilar();
console.log(`¿Vacía? ${pilaNum.vacia()}`);

const pilaStr = new Pila<string>();
pilaStr.apilar("TypeScript"); pilaStr.apilar("es genial");
console.log(`🔝 Tope: ${pilaStr.tope()}`);
