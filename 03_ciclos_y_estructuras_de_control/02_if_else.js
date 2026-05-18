
// Estructuras de control


//? Que son?
//? Es una forma de editar la forma en la que ejecutamos nuestro codigo

/**
 * Nosotros decidimos que queremos ejecutar y cuando
 *
 * De hecho un lenguaje de programacion se lo define COMO LENGUAJE DE PROGRAMACION cuando tiene estructuras de control
 *
 * HTML es un lenguaje, estructurado, porque no manejamos logica
 * CSS es un lenguaje de esitlos, porque no manejamos logica (aunque ahora si)
 */

let a = 4;

if (a >= 10) console.log(`La variable ${{a}} es mayor o igual a diez`)
else console.log(`La variable a:${a} no es mayor a diez`)


// Pero podemos tener undefined o null

const hoy = new Date();

console.log(hoy.getDate())

// Podemos tener condiciones booleanas

/**
 *
 * = -> Asigna un valor a una variable/constante
 *
 * == -> Hace una comparacion debil, si apunta al mismo espacio en memoria da true o el tipado es diferente pero contenido igual
 *
 * === -> Hace una comparacion fuerte, si el contenido es el mismo da true, el tipo de dato igual debe ser igual
 *
 */

let person1 = {nombre:"Diego"}
let person2 = person1

if (person1 == person2) console.log('Son lo mismo')
else console.log("No son lo mismo")

let person3 = {nombre:"Diego"}
let person4 = {...person3}

if (person3 === person4) console.log('Son lo mismo')
else console.log("No son lo mismo")

if (2 == "2") console.log('Son lo mismo')
if (2 === "2") console.log('Son lo mismo')
else console.log("No son lo mismo")


//---------------------------------------SWITCH

let dia = 1;
switch (dia){
    case 1:
        console.log("Lunes")
        break;
    case 2:
        console.log('Martes')
        break;
    default:
        console.log("No se")
        break;
}

let diasDeLaSemana = {
    1: 'Lunes',
    2: 'Martes',
    3: 'Miercoles',
    4: 'Jueves'
}

console.log(diasDeLaSemana[1])