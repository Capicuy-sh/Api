/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

const COOLDOWN = 30 * 60 * 1000
const COOLDOWN_GAME = 30 * 60 * 1000 
global.crash = global.crash || {}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes}m ${seconds}s`
}

export default {
    command: ['crash', 'stop'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const user = db.users[userId]
        const now = Date.now()
        const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
        const currency = db.settings[botId]?.currency || 'coins'

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.')

        if (command === 'stop') {
            const game = global.crash[chatId]
            if (!game || !game.active) return 
            
            if (game.userId !== userId) return m.reply(`「ꕥ」Solo el piloto *@${game.userId.split('@')[0]}* puede cobrar.`, null, { mentions: [game.userId] })

            const quotedId = m.quoted?.id || m.quoted?.stanzaId || m.quoted?.key?.id
            if (quotedId !== game.msgId) return m.reply(`「✎」Debes responder al mensaje del avión en vuelo.`)

            if (game.currentMultiplier < 2) {
                return m.reply(`⚠️ ¡Peligro! Debes esperar al menos hasta el multiplicador *x2.00* para saltar.`)
            }

            if (game.interval) clearInterval(game.interval)
            
            const totalWin = Math.floor(game.apuesta * game.currentMultiplier)
            user.coins += totalWin
            
            const finalMult = game.currentMultiplier.toFixed(2)
            delete global.crash[chatId]

            return m.reply(`🛫 *¡ATERRIZAJE EXITOSO!*\n\n> *Multiplicador ›* x${finalMult}\n> *Ganancia ›* $${totalWin.toLocaleString()} ${currency}\n\n_Has aterrizado a salvo._`)
        }

        if (command === 'crash') {
            if (args[0] === 'how') {
                return m.reply(`🛫 *GUÍA DE CRASH DINÁMICO*\n\n1. Inicia: *${prefix}crash <apuesta>*\n2. El multiplicador sube aleatoriamente entre 1x y 1.5x por segundo.\n3. Responde al avión con *${prefix}stop*.\n\n*Reglas:*\n- No puedes cobrar antes de *x2.00*.\n- Tiempo de gracia: El avión no explota antes de los 5 segundos.\n- Límite máximo: *x30.00*`)
            }

            if (global.crash[chatId]) return m.reply('ꕥ Ya hay un vuelo en curso en este grupo.')

            let maxBet = 50000
            if (user.ultraVip > now) maxBet = 100000000
            else if (user.superVip > now) maxBet = 10000000
            else if (user.vip > now) maxBet = 1000000

            const apuesta = parseInt(args[0])
            if (isNaN(apuesta) || apuesta <= 0) return m.reply(`*⚠️ USO:* ${prefix}crash <cantidad>`)
            if (apuesta > maxBet) return m.reply(`❌ Límite excedido. Tu máximo es $${maxBet.toLocaleString()}`)
            if (user.coins < apuesta) return m.reply(`❌ No tienes suficientes ${currency}.`)

            const wait = (user.lastcrash || 0) + COOLDOWN_GAME - now
            if (wait > 0) return m.reply(`ꕥ Estás agotado. Espera *${formatTime(wait)}*.`)

            user.coins -= apuesta
            user.lastcrash = now

            const crashAt = 5000 + Math.floor(Math.random() * 25000) 
            const startTime = Date.now()

            const { key } = await client.sendMessage(chatId, { text: `🛫 *¡TURBINAS ENCENDIDAS!*\n\n亗 Multiplicador: *x1.00*\n✥ Ganancia actual: *$${apuesta.toLocaleString()}*\n\n_✐ Responde con *${prefix}stop* para cobrar (Mínimo x2.00)_` }, { quoted: m })

            global.crash[chatId] = {
                active: true,
                userId: userId,
                apuesta: apuesta,
                msgId: key.id,
                currentMultiplier: 1.00,
                interval: setInterval(async () => {
                    const elapsed = Date.now() - startTime
                    const currentGame = global.crash[chatId]

                    if (!currentGame) return clearInterval(this)

                    if (elapsed >= crashAt) {
                        clearInterval(currentGame.interval)
                        const finalMult = currentGame.currentMultiplier.toFixed(2)
                        delete global.crash[chatId]
                        return await client.sendMessage(chatId, { 
                            text: `💥 *¡BOOOOOM!*\n\nEl avión explotó en *x${finalMult}*.\nPerdiste: *$${apuesta.toLocaleString()} ${currency}*`, 
                            edit: key 
                        })
                    }

                    const randomIncrement = (Math.random() * (1.5 - 1.0) + 1.0)
                    currentGame.currentMultiplier += randomIncrement

                    if (currentGame.currentMultiplier >= 30) {
                        clearInterval(currentGame.interval)
                        const totalWin = Math.floor(apuesta * 30)
                        user.coins += totalWin
                        delete global.crash[chatId]
                        return await client.sendMessage(chatId, { 
                            text: `🚀 *¡FUERA DE ÓRBITA!*\n\nAlcanzaste el límite de *x30.00*.\nGanaste: *$${totalWin.toLocaleString()} ${currency}*`, 
                            edit: key 
                        })
                    }

                    
                    await client.sendMessage(chatId, { 
                        text: `🛫 *VUELO EN PROGRESO...*\n\nꕥ Multiplicador: *x${currentGame.currentMultiplier.toFixed(2)}*\n✥ Ganancia: *$${Math.floor(apuesta * currentGame.currentMultiplier).toLocaleString()}*\n\n_✐ Responde con *${prefix}stop*!_`,
                        edit: key 
                    }).catch(() => {
                        clearInterval(currentGame.interval)
                        delete global.crash[chatId]
                    })
                }, 500)
            }
        }
    }
}
