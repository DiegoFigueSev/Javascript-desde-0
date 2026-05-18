// cilo FOR IN y FOR OF

const nombres = [
    "Juan",
    "María",
    "Carlos",
    "Ana",
    "Luis",
    "Sofía",
    "Pedro",
    "Valeria",
    "Jorge",
    "Camila"
];
for (let i = 0; i < nombres.length; i++){
    console.log(nombres[i])
}


//? FOR OF ITERA SOBRE LOS ITEMS - NO SOBRE LOS INDICES
for (const numero of nombres) {
    if (numero === 'Pedro') continue;
    console.log(numero)
}


//? FOR IN ITERA SOBRE LOS INDICES - NO SOBRE LOS ITEMS
for (const numerosKey in nombres) {
    if (numerosKey == 2) continue;
    console.log(`${numerosKey}:${nombres[numerosKey]}`)
}


//! in TAMBIEN ME AYUDA A VERIFICAR SI HAY UN ELEMENTO DENTRO DE UN OBJETO O ARREGLO

