// Map

/**
 * Como object pero la cale puede ser cualquier valor
 *
 * Mantiene orden en la insercion
 */

const m = new Map()

const m2 = new Map([["a", 1], ["b", 2]]);

console.log(m2)

// Métodos principales
m.set("clave", "valor")
m.set(objComoKey, 42)   // ← clave = objeto!
m.get("clave")          // "valor"
m.has("clave")          // true
m.delete("clave")
m.size                  // número de entradas
m.clear()

// Iterar
for (const [k, v] of m) {  }
m.forEach();
[...m.keys()];
[...m.values()];
[...m.entries()]

// Convertir a/desde Object
Object.fromEntries(m)   // Map → Object
new Map(Object.entries(obj)) // Object → Map