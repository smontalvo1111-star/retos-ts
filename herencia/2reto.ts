abstract class Animal {
  constructor(public nombre: string) {}
  comer(): void { console.log(`🍽️ ${this.nombre} está comiendo`); }
  abstract hacerSonido(): void;
}

class Perro extends Animal {
  hacerSonido(): void { console.log(`🐶 ${this.nombre}: ¡Guau guau!`); }
}
class Gato extends Animal {
  hacerSonido(): void { console.log(`🐱 ${this.nombre}: ¡Miau miau!`); }
}
class Vaca extends Animal {
  hacerSonido(): void { console.log(`🐄 ${this.nombre}: ¡Muuu!`); }
}

const animales: Animal[] = [new Perro("Rex"), new Gato("Michi"), new Vaca("Lola")];
animales.forEach(a => { a.hacerSonido(); a.comer(); });
