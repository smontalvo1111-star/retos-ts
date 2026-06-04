const agenda = new Map<string, string>();

agenda.set("Sebastian", "300-123-4567");
agenda.set("Ana", "301-987-6543");
agenda.set("Bruno", "302-456-7890");
agenda.set("Carla", "303-111-2222");
agenda.set("David", "304-333-4444");

console.log(`📞 Sebastian: ${agenda.get("Sebastian")}`);
console.log(`📞 Carla: ${agenda.get("Carla")}`);

agenda.delete("Bruno");

console.log("\n📒 Contactos restantes:");
agenda.forEach((tel, nombre) => console.log(`  ${nombre}: ${tel}`));
