/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

const MAX_NUMBER = 100
const COOLDOWN = 3000 

const getColorData = (number) => {
    if (number === 0) return { nombre: 'verde', emoji: '🟩' }
    if (number % 2 !== 0) return { nombre: 'rojo', emoji: '🟥' }
    return { nombre: 'negro', emoji: '⬛' }
}

function formatTime(ms) {
    const seconds = Math.ceil(ms / 1000)
    return `${seconds} segundo${seconds !== 1 ? 's' : ''}`
}

export default {
    command: ['ruleta', 'rt', 'roulette'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const user = db.users[userId]
        const now = Date.now()
        
        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.')

        const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
        const currency = db.settings[botId]?.currency || 'coins'

        const userChoice = (args[0] || '').toLowerCase()
        const apuesta = parseInt(args[1])
        const isColor = ['rojo', 'negro'].includes(userChoice)
        const isNumBet = !isNaN(userChoice) && userChoice !== '' && parseInt(userChoice) >= 0 && parseInt(userChoice) <= MAX_NUMBER

        if (!userChoice || (!isColor && !isNumBet) || isNaN(apuesta) || apuesta <= 0) {
            return m.reply(`🎡 *RULETA* 🎡

✐ USO: *${prefix}${command} _<numero|color>_ _<apuesta>_*

────────────────
ꕥ *Objetivo:*
Adivinar el color o número que va a salir


ꕥ *Como jugar:*
- Apostas a un color (Rojo🟥|Negro⬛) o a un número (0 al 100), si acertás ganás

Ejemplos:
${prefix}${command} rojo 500
${prefix}${command} 98 500

ꕥ *Premios según apuesta:*
Colores (🟥/⬛): *x2*
Números (1-100): *x20*
El Cero *0* (🟩): *x50*
────────────────
ꕥ Límites de apuesta:
Normal: 100,000
VIP: 1,000,000
SuperVIP: 10,000,000
UltraVIP: Sin límite
`)
        }

        if (args[0] === 'multi' || args[0] === 'multiplicadores') {
            return m.reply(`「🎡」| *RULETA: PAGOS*\n\nColores (🟥/⬛): *x2*\nNúmeros (1-100): *x20*\nEl Cero (🟩): *x50*\n\n_Nota: El premio incluye la devolución de tu apuesta._`)
        }

        let maxBet = 100000 // Normal
        let rangeName = 'Normal'
        if (user.ultraVip > now) { maxBet = Infinity; rangeName = 'UltraVIP' }
        else if (user.superVip > now) { maxBet = 10000000; rangeName = 'SuperVIP' }
        else if (user.vip > now) { maxBet = 1000000; rangeName = 'VIP' }

        if (apuesta > maxBet) return m.reply(`❌ Tu rango *${rangeName}* permite máximo $${maxBet.toLocaleString()}`)
        if ((user.coins || 0) < apuesta) return m.reply(`❌ No tienes suficientes *${currency}*.`)

        const remainingTime = (user.lastruleta || 0) + COOLDOWN - now
        if (remainingTime > 0) return m.reply(`ꕥ Espera *${formatTime(remainingTime)}*.`)

        user.coins -= apuesta
        user.lastruleta = now

        const winningNumber = Math.floor(Math.random() * (MAX_NUMBER + 1))
        const winData = getColorData(winningNumber)
        
        let multiplier = 0
        let userWins = false

        if (isColor) {
            if (userChoice === winData.nombre) {
                userWins = true
                multiplier = 2
            }
        } else if (parseInt(userChoice) === winningNumber) {
            userWins = true
            multiplier = (winningNumber === 0) ? 50 : 20
        }

        let resultadoMsg = ''
        let totalWin = 0

        if (userWins) {
            totalWin = apuesta * multiplier
            user.coins += totalWin

            resultadoMsg = `🎉 *¡GANASTE!*\n> Premio: *$${totalWin.toLocaleString()}*\n> Ganancia neta: *¥${(totalWin - apuesta).toLocaleString()}*`
        } else {
            resultadoMsg = `❌ *PERDISTE*\n> Se descontaron: *$${apuesta.toLocaleString()}* de tu billetera.`
        }

        const response = `「🎡」| *RULETA*
──────────────
*Número:* ${winningNumber} (${winData.emoji} ${winData.nombre.toUpperCase()})
*Tu Apuesta:* ${userChoice.toUpperCase()} ($${apuesta.toLocaleString()})
*Rango:* ${rangeName}
──────────────
${resultadoMsg}
*Saldo actual:* ¥${user.coins.toLocaleString()} ${currency}`

        await client.sendMessage(chatId, { text: response }, { quoted: m })
    }
}
