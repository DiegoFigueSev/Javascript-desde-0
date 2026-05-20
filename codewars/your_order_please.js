
const searchNumber = (text) => {
    for (const letter of text){
        if (!Number.isNaN(Number(letter))) return Number(letter)
    }
    return 0;
}

function order(words){
    const memo = {}
    let wordsList = words.split(' ')
    for (const word of wordsList){
        memo[searchNumber(word)] = word
    }
    let orderWords = []
    for (let i=0; i <= wordsList.length ; i++){
        orderWords.push(memo[i])
    }
    return orderWords.join(' ').trim()
}
