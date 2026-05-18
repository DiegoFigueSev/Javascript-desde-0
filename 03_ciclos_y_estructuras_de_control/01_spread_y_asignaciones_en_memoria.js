
// TODOS LOS PRIMITIVOS SE PASAN POR VALOR
let a = 10
let b = a // ASIGNARA EL VALOOOR DE A
a = 50

console.log({ a, b })


// TODOS LOS OBEJTOS SE PASAN POR REFERENCIA
let juan = {
    nombre: 'Juan'
}

let ana = juan // HARA LA REFERENCIA A JUAN
ana.nombre = 'Ana'

console.log({ juan, ana })


//.............

const cambiaNombre = (persona) => {
    persona.nombre = "FigueFigue"
    return persona
}

let peter = {nombre: 'Peter'};
let tony = cambiaNombre(peter);

console.log({ peter, tony})


//? Para solucionar los problemas de pasar por memoria, tenemos que uswar los spread operations o tambien la otra forma tipo planner

console.log({ peter, tony })

tony = { ...peter, nombre: 'TonyTony' }

console.log({ peter, tony })