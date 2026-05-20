// https://www.codewars.com/kata/53dbd5315a3c69eed20002dd/train/javascript

function filter_list(l) {
    let result = []
    for (let e of l){
        if (typeof e === "number") result.push(e)
    }
    return result;
}

console.log(filter_list([1,2,3]))

for (const number of [1, 2, 3, 4]) {
    console.log(typeof number)
}