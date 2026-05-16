
// Los comentarios son lineas de codigo que el interprete ignorara al ejecutarlo

/**
 * Este comentario nos ayuda a poder anotacioens sobre nuesrto codigo
 */



//? Una variable es un contenedor de informacion que apunta a un lugar en memoria

let a = 10; //?
var b = 20; //? var = variable, forma antigua de definir variables
const c = 30;

console.log(a)
console.log(b)
console.table({a, b, c})

//* Los problemas con var es que puedo cambiar propiedades del objeto acutal windows

//? Con let, la variable solo esta dentor de este scope

let name = 'Diego Figueroa' //? No sobreescriben las varaibles del objeto globl windows

console.log(name)


