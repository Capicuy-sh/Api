/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

const HOUSE_STANDS_ON = 17
const suitSymbols = { 'S': '♠️', 'H': '❤️', 'D': '♦️', 'C': '♣️' }
const cardValues = {
    '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
    'J': 10, 'Q': 10, 'K': 10, 'A': 11 
}

global.blackjack = global.blackjack || {}

export default {
    command: ['blackjack', 'hit', 'stand', 'double', 'delblackjack', 'delbj', 'insure', 'noinsure'],
    category: 'casino',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const user = db.users[userId]
        const now = Date.now()
        const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
        const currency = db.settings[botId]?.currency || 'Monedas'

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.')
        if (!global.blackjack[chatId]) global.blackjack[chatId] = {}
        const game = global.blackjack[chatId][userId]

        const getHouseVisible = (hand) => {
            const card = hand[0].split('-')
            return `${card[0]}${suitSymbols[card[1]]}`
        }

        if (command === 'delblackjack' || command === 'delbj') {
            if (!game) return m.reply(`《✧》 No tienes ninguna partida activa.`)
            user.coins += (user.ultraVip > now) ? Math.floor(game.currentBet * 0.5) : 0
            delete global.blackjack[chatId][userId]
            return m.reply(`ꕥ *Mesa despejada*`)
        }

        if (['insure', 'noinsure'].includes(command)) {
            if (!game || !game.waitingInsurance) return
            const quotedId = m.quoted?.id || m.quoted?.stanzaId || m.quoted?.key?.id
            if (quotedId !== game.msgId) return m.reply('⚠️ Responde al mensaje de tu partida.')

            if (command === 'insure') {
                const insuranceCost = Math.floor(game.currentBet / 2)
                if (user.coins < insuranceCost) return m.reply('❌ No tienes saldo para el seguro.')
                user.coins -= insuranceCost
                game.insurance = true
                m.reply(`ꕥ *Seguro comprado:* Si el bot tiene Blackjack, no perderás tu apuesta inicial.`)
            }

            game.waitingInsurance = false 
            const playerValue = getHandValue(game.playerHand)
            const { key } = await m.reply(`🃏 *EL JUEGO CONTINÚA*\n────────────────\n✥ *Tus Cartas:*\n> ${formatHand(game.playerHand)} (*${playerValue}*)\n❀ *Casa:*\n> ${getHouseVisible(game.houseHand)} | ❓\n\n_Usa *${prefix}hit*, *${prefix}stand* o *${prefix}double*_`)
            game.msgId = key.id
            return
        }

        if (['hit', 'stand', 'double'].includes(command)) {
            if (!game) return
            if (game.waitingInsurance) return m.reply(`⚠️ Primero decide si quieres el seguro con *${prefix}insure* o *${prefix}noinsure*`)

            const quotedId = m.quoted?.id || m.quoted?.stanzaId || m.quoted?.key?.id
            if (quotedId !== game.msgId) return m.reply('⚠️ Responde al mensaje de tu partida.')

            if (command === 'hit') {
                game.playerHand.push(game.deck.pop())
                const val = getHandValue(game.playerHand)
                if (val > 21) {
                    const finalMsg = resolveGame(game, user, currency)
                    delete global.blackjack[chatId][userId]
                    return m.reply(`💥 *BUST (Te pasaste)*\n\n${finalMsg}`)
                }

                const { key } = await m.reply(`🃏 *BLACKJACK* 🃏\n────────────────\n✥ *Tus Cartas:*\n> ${formatHand(game.playerHand)} (*${val}*)\n❀ *Casa:*\n> ${getHouseVisible(game.houseHand)} | ❓\n────────────────\n_Responde con: *${prefix}hit*, *${prefix}stand* o *${prefix}double*_`)
                game.msgId = key.id
            }

            if (command === 'stand') {
                const result = resolveGame(game, user, currency)
                delete global.blackjack[chatId][userId]
                return m.reply(result)
            }

            if (command === 'double') {
                if (game.playerHand.length > 2) return m.reply('❌ No puedes doblar ahora.')
                if (user.coins < game.currentBet) return m.reply('❌ Saldo insuficiente.')
                user.coins -= game.currentBet
                game.currentBet *= 2
                game.playerHand.push(game.deck.pop())
                const result = resolveGame(game, user, currency)
                delete global.blackjack[chatId][userId]
                return m.reply(result)
            }
            return
        }

        if (command === 'blackjack') {
            if (game) return m.reply(`❌ Ya tienes una partida activa.`)
            let bet = parseInt(args[0])
            if (isNaN(bet) || bet <= 0) return m.reply(`🃏 *BLACKJACK* 🃏

✐ USO: *${prefix}blackjack _<apuesta>_*

────────────────
ꕥ *Objetivo:*
Obtener el mayor puntaje posible sin pasarse de 21

- Gana quien se acerque más a 21 sin pasarse

ꕥ *Como jugar:*

  1. *Apertura*
- Se abre la mesa con una apuesta

  2. *Reparto*
- El bot reparte 4 Cartas, dos para el jugador y dos para él
- El bot siempre tiene visible una de sus cartas

- En cada ronda tenés 3 opciones:
1. *hit*: pedir una carta extra sin apostar
2. *double*: pedir una carta extra doblando la apuesta inicial (no se puede volver a pedir más cartas)
3. *stand*: plantarse con ese puntaje y dar paso al crupier


- El bot siempre se planta al superar los 17 puntos

- Si al repartir el bot recibe un *As* como carta visible, se te ofrece un *seguro*
El seguro es una apuesta alterna sobre si el bot tiene o no *BlackJack*, si lo tiene, ganás, si no lo tiene perdés

ꕥ *Valores*
2 al 9: su valor numérico
10, J, Q y K: 10 puntos
As: Vale 11 o 1 siempre a favor del jugador
────────────────
ꕥ *Límites de apuesta:*
Normal: 100,000
VIP: 1,000,000
SuperVIP: 10,000,000
UltraVIP: Sin límite

- Para eliminar una partida en cualquier momento usar el comando *${prefix}delblackjack*

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`)

            if (user.coins < bet) return m.reply(`❌ Saldo insuficiente.`)

            user.coins -= bet
            const deck = createDeck()
            const playerHand = [deck.pop(), deck.pop()]
            const houseHand = [deck.pop(), deck.pop()]

            global.blackjack[chatId][userId] = {
                deck, playerHand, houseHand, currentBet: bet,
                msgId: null, timestamp: now, insurance: false, waitingInsurance: false
            }

            const activeGame = global.blackjack[chatId][userId]
            const playerValue = getHandValue(playerHand)
            const houseRank = houseHand[0].split('-')[0]

            if (houseRank === 'A' && playerValue !== 21) {
                activeGame.waitingInsurance = true
                const { key } = await m.reply(`*OFERTA DE SEGURO*\n\nLa casa muestra un *AS*. ¿Deseas comprar un seguro por *$${Math.floor(bet/2).toLocaleString()}*?\n\n> Responde con: *${prefix}insure* o *${prefix}noinsure*`)
                activeGame.msgId = key.id
                return
            }

            if (playerValue === 21) {
                const result = resolveGame(activeGame, user, currency)
                delete global.blackjack[chatId][userId]
                return m.reply(`👑 *BLACKJACK NATURAL*\n\n${result}`)
            }

            const { key } = await m.reply(`🃏 *BLACKJACK* 🃏\n────────────────\n✥ *Tus Cartas:*\n> ${formatHand(playerHand)} (*${playerValue}*)\n❀ *Casa:*\n> ${getHouseVisible(houseHand)} | ❓\n────────────────\n_Responde con: *${prefix}hit*, *${prefix}stand* o *${prefix}double*_`)
            activeGame.msgId = key.id
        }
    }
}

function createDeck() {
    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
    const suits = ['H', 'D', 'C', 'S']
    let deck = []
    for (const s of suits) for (const r of ranks) deck.push(`${r}-${s}`)
    return deck.sort(() => Math.random() - 0.5)
}

function getHandValue(hand) {
    let value = 0, aces = 0
    for (const c of hand) {
        const r = c.split('-')[0]
        value += cardValues[r] || 0; if (r === 'A') aces++
    }
    while (value > 21 && aces > 0) { value -= 10; aces-- }
    return value
}

function formatHand(hand) {
    return hand.map(c => {
        const parts = c.split('-')
        return `${parts[0]}${suitSymbols[parts[1]]}`
    }).join(' - ')
}

function resolveGame(game, user, currency) {
    let { playerHand, houseHand, deck, currentBet, insurance } = game
    let pVal = getHandValue(playerHand)
    
    if (pVal <= 21) {
        let hVal = getHandValue(houseHand)
        while (hVal < HOUSE_STANDS_ON) { 
            houseHand.push(deck.pop())
            hVal = getHandValue(houseHand)
        }
    }

    let hFinalVal = getHandValue(houseHand)
    const houseHasBJ = (hFinalVal === 21 && houseHand.length === 2)

    let res = `🃏 *RESULTADOS FINAL* 🃏\n────────────────\n`
    res += `✥ *Tus Cartas:*\n> ${formatHand(playerHand)} (*${pVal}*)\n`
    res += `❀ *Casa:*\n> ${formatHand(houseHand)} (*${hFinalVal}*)\n`
    res += `────────────────\n`

    if (insurance && houseHasBJ) {
        user.coins += currentBet 
        res += `🛡️ *Seguro Cobrado:* El bot tenía Blackjack, no pierdes tu apuesta.\n`
    }

    if (pVal > 21) {
        return res + `❌ *PERDISTE (BUST)*\nSaldo restado: -$${currentBet.toLocaleString()}\n\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`
    } else if (hFinalVal > 21 || pVal > hFinalVal) {
        const win = (pVal === 21 && playerHand.length === 2) ? Math.floor(currentBet * 2.5) : currentBet * 2
        user.coins += win
        return res + `🎉 *¡GANASTE!*\nPremio: $${win.toLocaleString()}`
    } else if (hFinalVal > pVal) {
        return res + `❌ *PERDISTE*\nSaldo restado: -$${currentBet.toLocaleString()}`
    } else {
        user.coins += currentBet
        return res + `🤝 *EMPATE*\nTu apuesta ha sido devuelta.`
    }
}
