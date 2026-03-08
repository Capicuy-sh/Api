import { guardarHistorial } from '../../lib/historial.js'; // Asegúrate que la ruta sea correcta
import { areJidsSameUser } from '@whiskeysockets/baileys'

global.duelos = global.duelos || {}

export default {
    command: ['duelo', 'duel', 'gatillar', 'trigger', 'delduelo'],
    isOwner: true,
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const user = db.users[userId]
        const cmd = command.toLowerCase()

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.')

        // 1. Rendición
        if (cmd === 'delduelo') {
            if (!global.duelos[chatId]) return m.reply('🏳 ¿Contra quién te rindes?')
            
            // Guardar en historial la rendición
            const duelData = global.duelos[chatId]
            guardarHistorial(userId, 'juego', `Se rindió en un duelo (Perdió $${duelData.apuesta.toLocaleString()})`)
            
            const txt = `🏳 @${userId.split('@')[0]} se ha rendido.`
            delete global.duelos[chatId]
            return client.sendMessage(chatId, { text: txt, mentions: [userId] }, { quoted: m })
        }

        // 2. Iniciar Duelo
        if (cmd === 'duelo' || cmd === 'duel') {
            if (global.duelos[chatId]) return m.reply('⚠️ Ya tienes un duelo activo aquí.')

            let apuesta = parseInt(args[0])
            if (isNaN(apuesta) || apuesta <= 0) {
                return m.reply(`*⚔️ MODO DE JUEGO: DUELO* ⚔️\n\n` +
                    `Debes apostar una cantidad para retar al bot.\n` +
                    `*Uso:* ${prefix}${command} <monto>\n` +
                    `*Ejemplo:* ${prefix}${command} 500\n\n` +
                    `> El bot gatillará primero. Si sobrevive, será tu turno de usar *${prefix}gatillar*.`)
            }

            if (user.coins < apuesta) return m.reply(`❌ No tienes suficientes monedas (Tienes $${user.coins.toLocaleString()}).`)

            user.coins -= apuesta
            let tambor = [0, 0, 0, 0, 0, 1].sort(() => Math.random() - 0.5)

            global.duelos[chatId] = {
                jugador: userId,
                apuesta: apuesta,
                tambor: tambor,
                ronda: 1,
                turno: 'bot'
            }

            await m.reply(`⚔️ *DUELO VS EL BOT* ⚔️\n────────────────\n💰 *Apuesta:* $${apuesta.toLocaleString()}\n🔫 *Tambor:* Cargado con 1 bala.\n\n🤖 El bot comienza...`)

            return setTimeout(() => botTurn(client, m, chatId, prefix), 2000)
        }

        // 3. Gatillar
        if (cmd === 'gatillar' || cmd === 'trigger') {
            const duel = global.duelos[chatId]
            if (!duel) return
            if (duel.turno !== 'jugador') return m.reply('❌ Espera tu turno, el bot está procesando...')
            if (userId !== duel.jugador) return m.reply('❌ Este no es tu duelo.')

            const bala = duel.tambor.shift()

            if (bala === 1) {
                // HISTORIAL: Derrota al dispararse
                guardarHistorial(userId, 'juego', `Perdió $${duel.apuesta.toLocaleString()} en Duelo (Se disparó)`)
                
                delete global.duelos[chatId]
                return m.reply(`💥 *¡BAAANG!* 💥\n────────────────\n💀 Te has disparado. Perdiste *$${duel.apuesta.toLocaleString()}*.\n🏆 El Bot gana.`)
            } else {
                duel.turno = 'bot'
                duel.ronda++
                await m.reply(`💨 *¡CLIC!*... Te salvaste.\n\n🤖 Turno del Bot...`)
                return setTimeout(() => botTurn(client, m, chatId, prefix), 2000)
            }
        }
    }
}

async function botTurn(client, m, chatId, prefix) {
    const duel = global.duelos[chatId]
    if (!duel) return

    const bala = duel.tambor.shift()

    if (bala === 1) {
        const premio = duel.apuesta * 2
        global.db.data.users[duel.jugador].coins += premio
        
        // HISTORIAL: Victoria del jugador
        guardarHistorial(duel.jugador, 'juego', `Ganó $${premio.toLocaleString()} en Duelo (Bot se disparó)`)

        delete global.duelos[chatId]

        const txt = `💥 *¡BAAANG!* 💥\n────────────────\n🤖 El Bot se ha disparado.\n🏆 Ganador: @${duel.jugador.split('@')[0]}\n💰 Premio: *$${premio.toLocaleString()}*`
        return client.sendMessage(chatId, { text: txt, mentions: [duel.jugador] }, { quoted: m })
    } else {
        duel.turno = 'jugador'
        duel.ronda++
        const txt = `💨 *¡CLIC!*... El Bot sobrevive.\n\n👉 Tu turno @${duel.jugador.split('@')[0]}\nUsa: *${prefix}gatillar*`
        return client.sendMessage(chatId, { text: txt, mentions: [duel.jugador] }, { quoted: m })
    }
}
