/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


global.poker = global.poker || {}

const SUITS = ['♥️', '♦️', '♣️', '♠️']
const VALUES = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']

const createDeck = () => {
    let deck = []
    SUITS.forEach(s => VALUES.forEach((v, i) => deck.push({ suit: s, value: v, rank: i })))
    return deck.sort(() => Math.random() - 0.5)
}

const getEval = (hand, community) => {
    const all = [...hand, ...community].sort((a, b) => b.rank - a.rank)
    const ranks = all.map(c => c.rank)
    const counts = {}; ranks.forEach(r => counts[r] = (counts[r] || 0) + 1)
    const valCounts = Object.values(counts)
    const suitCounts = {}; all.forEach(c => suitCounts[c.suit] = (suitCounts[c.suit] || 0) + 1)
    const isFlush = Object.values(suitCounts).some(v => v >= 5)
    const uniqueRanks = [...new Set(ranks)]
    let isStraight = false
    for (let i = 0; i <= uniqueRanks.length - 5; i++) {
        if (uniqueRanks[i] - uniqueRanks[i+4] === 4) isStraight = true
    }
    const highCard = ranks[0]
    if (isFlush && isStraight) return { name: "Escalera Color", power: 9, high: highCard }
    if (valCounts.includes(4)) return { name: "Póker", power: 8, high: highCard }
    if (valCounts.includes(3) && valCounts.includes(2)) return { name: "Full House", power: 7, high: highCard }
    if (isFlush) return { name: "Color", power: 6, high: highCard }
    if (isStraight) return { name: "Escalera", power: 5, high: highCard }
    if (valCounts.includes(3)) return { name: "Tercia", power: 4, high: highCard }
    if (valCounts.filter(v => v === 2).length >= 2) return { name: "Doble Pareja", power: 3, high: highCard }
    if (valCounts.includes(2)) return { name: "Pareja", power: 2, high: highCard }
    return { name: "Carta Alta", power: 1, high: highCard }
}

export default {
    command: ['poker', 'delpoker', 'fold', 'check', 'call', 'allin', 'all-in', 'bet'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const userId = m.sender
        const chat = m.chat
        const gameId = chat + userId
        const user = db.users[userId]
        const now = new Date() * 1

        let maxBet = 100000 
        let rangeName = 'Normal'
        if (user.ultraVip > now) { maxBet = Infinity; rangeName = 'UltraVIP' }
        else if (user.superVip > now) { maxBet = 100000000; rangeName = 'SuperVIP' }
        else if (user.vip > now) { maxBet = 10000000; rangeName = 'VIP' }

        const game = global.poker[gameId]
        const render = (c) => c.length ? c.map(x => `${x.value}${x.suit}`).join(' | ') : 'En espera...'

        if (command === 'delpoker') {
            if (!game) return m.reply('⚠️ No hay ninguna mesa activa aquí.')
            delete global.poker[gameId]; return m.reply('ꕥ Mesa despejada con éxito.')
        }

        if (game && game.player === userId) {
            if (!m.quoted || m.quoted.id !== game.lastMsg) {
                return m.reply(`❌ *¡Acción inválida!* Debes responder al último mensaje de la mesa para poder jugar.`, null, { mentions: [userId] })
            }

            if (command === 'fold') {
                const finalMsg = `🏳️ *Te has retirado (Fold).*
────────────────
✥ Tus cartas: ${render(game.playerHand)}
✥ Bot cartas: ${render(game.botHand)}
────────────────
ꕥ El Bot se lleva $${game.pozo.toLocaleString()}.`
                delete global.poker[gameId]
                return m.reply(finalMsg)
            }

            if (command === 'allin' || command === 'all-in') {
                const resto = user.coins
                if (resto > maxBet && maxBet !== Infinity) return m.reply(`❌ Tu rango *${rangeName}* permite máximo $${maxBet.toLocaleString()}`)
                game.pozo += (resto * 2)
                user.coins = 0
                game.playerBet += resto
                game.isAllIn = true // Flag para completar mesa
                return procesarAvance(client, m, game, user, prefix, render, gameId)
            }

            if (command === 'bet' || command === 'call' || command === 'check') {
                if (command === 'bet') {
                    const monto = parseInt(args[0])
                    if (isNaN(monto) || monto <= 0) return m.reply(`*⚠️ USO:* ${prefix}bet <monto>`)
                    if (maxBet !== Infinity && monto > maxBet) return m.reply(`❌ Tu rango *${rangeName}* permite máximo $${maxBet.toLocaleString()}`)
                    if (user.coins < monto) return m.reply('❌ Fondos insuficientes.')
                    user.coins -= monto
                    game.pozo += (monto * 2) 
                    game.playerBet += monto
                }

                if (game.waitingResponse && command === 'check') return m.reply(`ⴵ El Bot subió. Debes usar *${prefix}call* para igualar, *${prefix}bet _<monto>_* para aumentar o *${prefix}fold*.`)

                if (game.waitingResponse && command === 'call') {
                    const deuda = game.currentBet - game.playerBet
                    if (user.coins < deuda) return m.reply('❌ No tienes para igualar.')
                    user.coins -= deuda
                    game.pozo += (deuda * 2) 
                    game.playerBet += deuda
                    game.waitingResponse = false
                }
                return procesarAvance(client, m, game, user, prefix, render, gameId)
            }
        }

        if (command === 'poker') {
            if (game) return m.reply(`⚠️ Ya hay una partida activa. Usa *${prefix}delpoker* para cerrarla.`)
            const apuesta = parseInt(args[0])
            if (isNaN(apuesta) || apuesta <= 0) return m.reply(`🃏 TEXAS HOLD'EM POKER 🃏

​✐ USO: ${prefix}poker <apuesta>
​────────────────
ꕥ Objetivo:
- Formar la mejor mano de 5 cartas usando tus 2 cartas privadas y las 5 comunitarias de la mesa.
- ​Gana quien tenga la mejor jugada o quien logre que todos los demás se retiren.

​ꕥ Como jugar:
1. ​*Pre-flop*
- Se te entregan 2 cartas ocultas.
- ​Se colocan las apuestas obligatorias (Ciegas).
2. ​*Flop:* Se colocan 3 cartas en la mesa.
3. ​*Turn:* Se agrega una carta más a la mesa (4).
4. ​*River:* Se revela la 5ta y última carta en la mesa.
5. *Showdown:* Se determina quien es el ganador.

> El bot puede aumentar la apuesta si así lo desea

✎ ​En cada ronda tenés 4 opciones:
*​fold:* retirarse de la mano y perder lo apostado.
*​check:* pasar el turno si nadie ha apostado antes.
*​call:* igualar la apuesta actual del bot.
​*bet:* subir la apuesta existente.


​El bot determina la mejor combinación de 5 cartas automáticamente.


​ꕥ Jerarquía de Manos
​Escalera Real > Escalera de Color > Póker > Full House > Color > Escalera > Trío > Doble Pareja > Pareja > Carta Alta.
────────────────
ꕥ Límites de apuesta:
- Normal: 100,000
- VIP: 1,000,000
- SuperVIP: 10,000,000
- UltraVIP: Sin límite

- ​Para eliminar una partida en cualquier momento usar el comando *${prefix}delpoker*

​❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`)

            if (maxBet !== Infinity && apuesta > maxBet) return m.reply(`❌ Tu rango *${rangeName}* permite máximo $${maxBet.toLocaleString()}`)
            if (user.coins < apuesta) return m.reply('❌ Saldo insuficiente.')

            user.coins -= apuesta
            const deck = createDeck()
            global.poker[gameId] = {
                player: userId, deck, 
                playerHand: [deck.pop(), deck.pop()],
                botHand: [deck.pop(), deck.pop()], 
                community: [],
                pozo: apuesta * 2, playerBet: apuesta, currentBet: apuesta,
                stage: 0, waitingResponse: false, lastMsg: '', isAllIn: false
            }

            const { key } = await client.reply(chat, `♣️ *NUEVA MESA DE PÓKER* ♦️
────────────────
✥ *Tus Cartas:* ${render(global.poker[gameId].playerHand)}
❀ *Pozo Inicial:* $${(apuesta * 2).toLocaleString()}
────────────────
_Responde con: *${prefix}check*, *bet <monto>* o *fold*_`, m, { mentions: [userId] })
            global.poker[gameId].lastMsg = key.id
        }
    }
}

async function procesarAvance(client, m, game, user, prefix, render, gameId) {
    if (game.isAllIn) {

        while (game.community.length < 5) {
            game.community.push(game.deck.pop())
        }
        game.stage = 4
    } else {
        if (game.stage < 3) {
            game.stage++
            if (game.stage === 1) game.community = [game.deck.pop(), game.deck.pop(), game.deck.pop()]
            else game.community.push(game.deck.pop())
        } else {
            game.stage = 4
        }
    }

    if (game.stage === 4) {
        const pRes = getEval(game.playerHand, game.community)
        const bRes = getEval(game.botHand, game.community)
        let f = `🏁 *SHOWDOWN${game.isAllIn ? ' (ALL-IN)' : ''}*
────────────────
✥ Tu mano: *${pRes.name}* ─ ${render(game.playerHand)}
✥ Bot: *${bRes.name}* ─ ${render(game.botHand)}
ꕥ Mesa: ${render(game.community)}
────────────────\n`
        if (pRes.power > bRes.power || (pRes.power === bRes.power && pRes.high > bRes.high)) {
            user.coins += game.pozo; f += `🏆 *GANASTE:* $${game.pozo.toLocaleString()}`
        } else if (pRes.power < bRes.power || (pRes.power === bRes.power && pRes.high < bRes.high)) {
            f += `❌ *EL BOT GANA.*`
        } else {
            user.coins += Math.floor(game.pozo / 2); f += `🤝 *EMPATE.*`
        }
        delete global.poker[gameId]; return m.reply(f)
    }

    const botEval = getEval(game.botHand, game.community)
    let iaMsg = `\n\n_Responde con: *${prefix}check*, *bet*, *all-in*, *fold*_`
    
    if (!game.isAllIn && botEval.power >= 2 && Math.random() > 0.6) {
        const raise = Math.floor(game.playerBet * 0.25)
        game.currentBet = game.playerBet + raise
        game.pozo += (raise * 2) 
        game.waitingResponse = true
        iaMsg = `\n\n✥ *El Bot subió la apuesta:* +$${raise.toLocaleString()}\n> Responde con *${prefix}call*, *bet*, *all-in* o *fold*`
    }

    const { key } = await client.reply(m.chat, `ꕥ *Mesa:* ${render(game.community)}\n✥ *Tus Cartas:* ${render(game.playerHand)}\n✎ *Pozo:* $${game.pozo.toLocaleString()}${iaMsg}`, m, { mentions: [game.player] })
    game.lastMsg = key.id
}
