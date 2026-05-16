
// Si no es un primitivo es un OBJETO

// Un objeto literal, es un objeto con pares de valores

let myLiteralObject = {
    name:'Diego',
    lastName:'Figueroa',
    age:24,
    data:{
        nothing:undefined,
        ci:8032745
    }
}

console.log(myLiteralObject)

let {name, lastName, _ } = myLiteralObject
console.log(lastName)

console.log(myLiteralObject.name)

let personName = myLiteralObject['name']

console.log(personName)


// MORE DETAILS ----------------------------------------

//? Nuevo dato
myLiteralObject.nuevodato = 101010

console.log(myLiteralObject)

delete myLiteralObject.nuevodato // Elimina permanentemente un dato de un objeto literal, no solo lo deja como null

console.log(myLiteralObject)

const entries = Object.entries(myLiteralObject)

console.log(entries)

Object.freeze(myLiteralObject)

myLiteralObject.nuevodato = personName

console.log(myLiteralObject)
