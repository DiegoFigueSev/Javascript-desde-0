// https://www.codewars.com/kata/545cedaa9943f7fe7b000048/train/javascript

function isPangram(string){
    const abc = new Set(('abcdefghijklmnopqrstuvwxyz'.split('')));
    const s = new Set()
    for (const letter of string.toLowerCase()){
        if (abc.has(letter)) s.add(letter)
    }

    console.log(s)
    console.log(s.size)
    return s.size === 26
}

console.log(isPangram('How quickly daft jumping zebras vex.'))


