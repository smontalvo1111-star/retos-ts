type Libro = {
  readonly isbn: string;
  titulo: string;
  autor: string;
  paginas: number;
  anio: number;
  generos?: string[];
};

const libro1: Libro = { isbn: "978-1", titulo: "Clean Code", autor: "Robert Martin", paginas: 431, anio: 2008, generos: ["Programación"] };
const libro2: Libro = { isbn: "978-2", titulo: "TypeScript Deep Dive", autor: "Basarat Ali", paginas: 300, anio: 2019 };

libro1.anio = 2009;
libro2.generos = ["Programación", "TypeScript"];

[libro1, libro2].forEach(l => {
  console.log(`📖 ${l.titulo} | ${l.autor} | ${l.paginas}p | ${l.anio} | Géneros: ${l.generos?.join(", ") ?? "N/A"}`);
});
