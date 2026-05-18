// LOGICA BOOLEANA

const regresaTrue = () => {
    return true;
}

const regresaFalse = () => {
    return false
}

let isnull = null;

let isundefined = undefined;


//? Negacion
console.log(!!!!!!regresaTrue())


//? And

console.log(!regresaFalse() && !!regresaTrue())
//? Lo mas poderoso de and es que dispara acciones si la accion se cumple, como el CORTO CIRCUITO EN PYTHON
console.log(regresaFalse() && 3) //! SI UNA CONDICION DA FALSE DEJA DE EJECUTAR EL RESTO
console.log(!regresaFalse() && 3) // Se usa mucho en react

let a = 10
regresaFalse() && (a = a + 10)
console.log(a)

true && (a = a + 10)
console.log(a)


//? Or -> Usado en logica booleana condicional, peor tambien antes se usaba arto en asignacion
console.log(regresaTrue() || 3) //! SI UNA CONDICION SE CUMPLE CON TRUE, DEJA DE EJECUTAR EL RESTO

//PRO TIP!
const a1 = true && 'hola mundo' && regresaFalse() && 32 //ASIGNA EL ULTIMO FALSE
console.log(a1)

const a2 = regresaFalse() || isnull || isundefined || 3 || regresaTrue()
console.log(a2)

//? porque? porque : NULL, UNDEFINED regresa FALSE dentro de la logica booleana
