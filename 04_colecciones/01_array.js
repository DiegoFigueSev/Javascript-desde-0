// ARRAY

/**
 * Es una lista ordenada, acepta cualquier tipo, con indine numerico
 *
 * Es indexable, permite duplicados y es mutable
 */

const a = [1, 2, 3, 4, 5, 6]

const person = [
    'Diego',
    'Figueroa',
    24,
    (int) => {
        console.log(int)
    },
    [1, 2, 4, 5]
]

// Lectura

let indice0 = a[0]

// Mutacion

a.push(3) // Agrega al final

let z = a.pop() // Elimina el ultimo

a.unshift(3) // Agrega al inicio

a.shift() // Elimina el inicio

a.splice(0, 1) // Elimina rango

// Edicion

a[0] = 10

// Funciones
a.map()
a.reduce()
a.filter()
a.forEach()

