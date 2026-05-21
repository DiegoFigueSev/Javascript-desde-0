// Object

/**
 * Pares calve valor
 *
 * LA CLAVE SIEMPRE ES STRING O SYMBOL
 *
 * La coleccion mas fundamental de JS
 *
 * LOS OBJETOS Y COLECCIONES SE PASAN POR REFERENCIA AL MOMENTO DE LA ASIGNACION
 */

// Crear

const o = new Object();
const obj = {nombre: 'Diego', apellido: 'Figueroa', edad: 34};

// Leer y escribir

o.nombre
o['nombre']

o.nombre = 'ROBERTO'

delete o['edad']

// Itearcion

Object.keys(o).map()
Object.values().forEach()
Object.entries().filter()

// Clonar Mezclar

const clon = {...obj}
