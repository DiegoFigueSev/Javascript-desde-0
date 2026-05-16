
// FUNCIONES

//* Que es uan funcion/

function greeting(name){
    name = name.toLowerCase();
    name = [...name].map((e, i)=> {
        if (i % 2 === 0) {
            console.log(e.toUpperCase())
            return e.toUpperCase();
        }
        return e;
    }).reduce((a, b) => a + b)
    console.log(`Hello ${name}!`)
}

// No es conveniente del todo definir una funcion con function porque es editable

// greeting = 3; ERROOR

const greetingSafely = (name) => {
    greeting(name)
    return 'Succefully'
}

const anotherExample = function () {
    console.log("I am another")
}

greetingSafely('Diego Figueroa')

let a = greetingSafely('Diego Figueroa')
console.log(a)


// ---------------------------------- PRO TIP

const useCrearPersona = (nombre, apellido, edad=24) => {
    return {
        nombre,
        apellido,
        edad,
        setEdad:(edad) => {
            console.log(this)
            return {
                ...this,
                edad: edad
            }

        },
    }
}

const { nombre, apellido, edad , setEdad} = useCrearPersona('Diego', 'Figueroa')

console.log(nombre)
console.log(apellido)
console.log(edad)

newStatus = setEdad(3434)
console.log(newStatus)


let myPerson = {
    apellido: 'Figueroa',
    edad: 24,
    datos: [1, 2, 3, 4, 5]
}

const myFunc = ({ nombre, apellido }) => {

    nombre = nombre ?? 'Roberto'

    console.log(nombre)
    console.log(apellido)
}

myFunc(myPerson)