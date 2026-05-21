// Set

/**
 * Coleccion de valores unicos
 *
 * Si agregamos duplicados lo ignora
 *
 * Ideal para busquedas rapidas
 */


const s = new Set([1,2,3,4,5,6])

//Metodos
s.add(3)
s.has(3)
s.delete(3)
s.size
s.clear()

// Operaciones de conjuntos
const union = new Set([...a, ...b]);
const inter = new Set([...a].filter(x => b.has(x)));
const diff  = new Set([...a].filter(x => !b.has(x)));