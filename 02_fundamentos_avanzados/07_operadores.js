// ASIGNACION

let a = 2 //simple

a -= 1 //resta
a += 1 //suma
a /= 2 //divide
a *= 2 //multiplica
a **= 2 //potencia
a %= 2 // modulo

a &&= 5 // SI a es truthy
a ||= 4 // Si a es falsy

a ??= 4 // SIMILAR A FLUTTER ?= si a es null o undefined le asigna el valor



// COMPARACION

5 == '5' // igualdad con cohercion
5 != '5' // distinto con coercion

5 > 5 //mayor que
5 < 10 // menor que

5 >= 5 // mayo o igual que
10 <= 4 // menor o igual que

5 === 5 // ESTRICTAMENTE IGUAL
5 !== '5' // ESTRICTAMENTE DISTINTO



// LOGICOS // BOOLEANOS

true && false //y
!true // negacion
true || false // o
!!'hola' // castear a booleano

//PODEROSO!
let myNull = null
let message = myNull ?? 'hola'
message?.toUpperCase()




// TIPO
typeof 23 // number en string
[1,2] instanceof Array // true

//OJO
3 in [1, 2, 3, 4, 5] // PROPIEDAD DE OBJETO

