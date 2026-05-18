//WHILE y DO WHILE

const nombres = ['Diego', 'Roberto', 'Daniela', 'Celeste', 'Hernan', 'Pepe', 'Jorge']

let i = 0;

while (i < nombres.length) {

    if (i === 2){
        i++;
        continue;
    }


    if (i > 3) break;
    console.log(nombres[i])

    i++;
}

console.log("////////////////////////")

i = 0;
do {
    console.log(nombres[i]);
    i++
} while (i > nombres.length);
