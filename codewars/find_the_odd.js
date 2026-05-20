// https://www.codewars.com/kata/54da5a58ea159efa38000836/train/javascript

function findOdd(A) {
    let memo = {};
    let counter = 0;
    for (const a of A){
        if (a in memo) continue;
        for (const b of A){
            if (a === b) counter++;
        }
        if (counter % 2 !== 0) return a;
        memo[a] = counter;
        counter = 0;
    }
    return 0;
}