/**
 * 2C dos de clubs
 * 2d dos de diamante
 * 2h dos de hearth
 * 2s dos de espada
 */

const numericSymbol = {
    1: 'A',
    11: 'J',
    12: 'Q',
    13: 'K'
}
const symbols = ['C', 'D', 'H', 'S']
const createDeck = () => {
    let deckResult = []
    for (const symbol of symbols) {
        for (let i = 1; i < 14; i++){
            //let numeric = i in numericSymbol ? numericSymbol[i] : i
            let numeric = numericSymbol[i] ?? i
            deckResult.push(`${numeric}${symbol}.png`)
        }
    }
    return _.shuffle(deckResult)
}

console.log(createDeck())