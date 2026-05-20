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

const symbolValue = {
    'A':1,
    'J':11,
    'Q':12,
    'K':13
}

// Referencias html
const btnPedir = document.querySelector('#btnPedir')
const btnNuevo = document.querySelector('#btnNuevo')
const btnDetener = document.querySelector('#btnDetener')
const ptosPlayerHTML = document.querySelector('#counter-player')
const cardsPlayerDiv = document.querySelector('#jugador')
const ptosPcHTML = document.querySelector('#counter-pc')
const cardPcDiv = document.querySelector('#computadora')


const symbols = ['C', 'D', 'H', 'S']
const createDeck = () => {
    let deckResult = []
    for (const symbol of symbols) {
        for (let i = 1; i < 14; i++){
            //let numeric = i in numericSymbol ? numericSymbol[i] : i
            let numeric = numericSymbol[i] ?? i
            deckResult.push(`${numeric}${symbol}`)
        }
    }
    return _.shuffle(deckResult)
}

//Esta funcion me permite tomar una carta
const pedirCarta = (deck) => {
    if (deck.length === 0) throw 'no hay mas cartas'
    return deck.pop()
}

const valorCarta = (carta) => {
    if (!carta) throw 'No existe una carta';
    if (carta[0] in symbolValue) return symbolValue[carta[0]]
    return carta.substring(0, carta.length - 1) * 1
}

// NEGOCIO

let myDeck = createDeck();
let ptosPlayer = 0;
let ptosPc = 0;

btnPedir.addEventListener('click', (e) => {
    let card = pedirCarta(myDeck)
    ptosPlayer += valorCarta(card)
    ptosPlayerHTML.textContent = ptosPlayer
    const imgCarta = document.createElement('img')
    imgCarta.src = `assets/cartas/${card}.png`
    cardsPlayerDiv.append(imgCarta)
})

const pcPlay = async (ptosMinimos) => {

    let card = pedirCarta(myDeck)
    ptosPc += valorCarta(card)
    ptosPcHTML.textContent = ptosPc
    const imgCarta = document.createElement('img')
    imgCarta.src = `assets/cartas/${card}.png`
    cardPcDiv.append(imgCarta)

    await new Promise(resolve => setTimeout(resolve, 600));


    if (
        (ptosPc >= ptosMinimos || ptosMinimos > 21 || ptosPc === ptosMinimos)
        && ptosPc + valorCarta(myDeck[myDeck.length - 1]) > 21
    ) return;


    await pcPlay(ptosMinimos)

}

btnDetener.addEventListener('click', async (e) => {
    btnPedir.disabled = true
    btnDetener.disabled = true
    await pcPlay(ptosPlayer)

    if (ptosPc === ptosPlayer) alert('EMPATE')
    else if (ptosPc < ptosPlayer && ptosPlayer <= 21 || ptosPc > 21) alert('GANASTE')
    else alert("PERDISTE")
})

btnNuevo.addEventListener('click', e => {
    myDeck = createDeck();
    ptosPlayer = 0
    ptosPc = 0
    ptosPlayerHTML.textContent = ptosPlayer
    ptosPcHTML.textContent = ptosPc
    cardPcDiv.innerHTML = ''
    cardsPlayerDiv.innerHTML = ''
    btnPedir.disabled = false
    btnDetener.disabled = false
})

