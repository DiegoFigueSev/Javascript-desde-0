/**
 * Los arreglos son una lista de informacion
 *
 * Continene un grupo de elementos internamente
 *
 * En JS los elementos de un arreglo no pueden ser lo mismo
 */

let miArreglo = [1, 2, 3, 4, 5, 6]
console.log(miArreglo)

let otroArreglo = new Array(3); // No es muy comun

console.log(otroArreglo.length);
console.log(otroArreglo)

// Los arreglos son: INDEXABLES (accesibles)

let variable;
variable = miArreglo[0]

console.log(variable)

// Arreglos ejemplos

let thingArray = [
    true,
    false,
    1 + 1,
    () => {},
    function hola(){},
    {a: 1},
    ["Diego", 'Figueroa', 'Sevillano'][1]
]

console.log(thingArray)


//--------------------------------------------------

let games = ['Zelda', 'Mario', 'Metroid', 'ChronoTrigger']

console.log(`Largo ${games.length}`)

console.log(`Ultimo elemento: ${games[games.length - 1]}`)

games.forEach(e => console.log(e.length))

let reducer = games.reduce((a, b) => `${a} mata a ${b}`)
console.log(reducer)

games.push('God of war')

games = [...games, 'Another one']

console.log({games})

console.log(games.includes("Another one"))

games.filter(e => e.length > 5)

console.log({ ...games })

games.unshift('Primer valor')

console.log({ ...games })

games = games.slice(1, games.length - 2)

console.log({...games})

let eliminados = games.splice(2, 2)

console.log({...games})
console.log({eliminados})


console.log('------------------------------MI PRO TIP')

console.log('Mario' in games)

console.log(1 in [1,2,3,4,5])
