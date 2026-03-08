/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

const COOLDOWN = 3000 

const getMultiplier = (val) => {
    if (val === 1) return 4
    if (val >= 2 && val <= 4) return 2
    if (val >= 5 && val <= 6) return 3
    return 0
}

function formatTime(ms) {
    const seconds = Math.ceil(ms / 1000)
    return `${seconds} segundo${seconds !== 1 ? 's' : ''}`
}

export default {
    command: ['dados', 'dice'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const chatConfig = db.chats[chatId] || {}

    if (!m.isGroup) {
      return client.reply(m.chat, 'ꕥ Este comando solo puede ser utilizado en *Grupos*.', m)
    }

        if (chatConfig.adminonly || !chatConfig.rpg) {
            return m.reply(`✎ Los comandos están desactivados en este grupo.`)
        }

        const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
        const botSettings = db.settings[botId] || {}
        const currency = botSettings.currency || 'coins'
        const user = db.users[userId]
        const now = Date.now()

        // --- MENÚ DE MULTIPLICADORES ---
        if (args[0] === 'multi' || args[0] === 'multiplicadores') {
            const multipliersMessage = `「🎲」| *INFO DADOS*
────────────────
*Como jugar*:
Apuestas a un número (1-6). Si el *Dado 1* cae en tu número, ¡ganas! El *Dado 2* define tu suerte extra.

*Límites de Apuesta:*
• Normal: Hasta 100k
• VIP: Hasta 1M
• SuperVIP: Hasta 10M
• UltraVIP: Sin límite

*Valores de Dados*:
• Dado 1️⃣: *x4*
• Dados 2️⃣, 3️⃣, 4️⃣: *x2*
• Dados 5️⃣, 6️⃣: *x3*

*Lógica de Ganancia*:
• Si son números *diferentes*: Se suman los multiplicadores.
• Si son números *iguales*: Se multiplican entre sí.

*Ejemplos*:
Si apuestas al 6 y sale 6 y 5: (x3 + x3) = *x6*
si apuestas al 2 y sale 2 y 6: (x2 + x3) = *x5*
Si apuestas al 1 y sale 1 y 1: (x4 × x4) = *x16*
────────────────`
            return m.reply(multipliersMessage)
        }

        let rangeName = 'Normal'
        const isUltra = user.ultraVip > now
        const isSuper = user.superVip > now
        const isVip = user.vip > now

        if (isUltra) rangeName = 'UltraVIP'
        else if (isSuper) rangeName = 'SuperVIP'
        else if (isVip) rangeName = 'VIP'

        const userChoice = parseInt(args[0])
        const rawApuesta = args[1]

        if (isNaN(userChoice) || userChoice < 1 || userChoice > 6 || !rawApuesta || isNaN(rawApuesta) || parseInt(rawApuesta) <= 0) {
            return m.reply(`*⚠️ Uso Incorrecto*\n\nUsa: *${prefix}${command} + _<1-6>_ + _<apuesta>_*\n\n*Ejemplo:* ${prefix}${command} 6 1000\n*Info:* ${prefix}${command} multi`)
        }

                const apuesta = parseInt(rawApuesta)

        if (apuesta > 10000000 && !isUltra) {
            return m.reply(`❌ Para apuestas mayores a 10M debes ser *UltraVIP*\n> Usa *${prefix}ultravip _<cantidad>_ <_h/d/s/m>_* para comprar UltraVIP`)
        }

        if (apuesta > 1000000 && !isSuper && !isUltra) {
            return m.reply(`❌ Para apuestas mayores a 1M debes ser *SuperVIP*\n> Usa *${prefix}supervip _<cantidad>_ _<h/d/s/m>_* para comprar SuperVIP`)
        }

        if (apuesta > 100000 && !isVip && !isSuper && !isUltra) {
            return m.reply(`❌ Para apuestas mayores a 100k debes ser *VIP*\n> Usa *${prefix}vip _<cantidad>_ _<h/d/s/m>_* para comprar VIP`)
        }

        const remainingTime = (user.lastdice || 0) + COOLDOWN - now
        if (remainingTime > 0) return m.reply(`⏳ Espera *${formatTime(remainingTime)}*.`)

        if (apuesta < 100) return m.reply(`ꕥ El mínimo es $100 ${currency}.`)
        if ((user.coins || 0) < apuesta) return m.reply(`ꕥ No tienes suficientes *${currency}*.`)

        user.coins -= apuesta
        user.lastdice = now

        const dado1 = Math.floor(Math.random() * 6) + 1
        const dado2 = Math.floor(Math.random() * 6) + 1
        const diceEmojis = { 1: '⚀', 2: '⚁', 3: '⚂', 4: '⚃', 5: '⚄', 6: '⚅' }

        let resultadoMsg = ''
        let win = false

        if (dado1 === userChoice) {
            win = true
            const m1 = getMultiplier(dado1)
            const m2 = getMultiplier(dado2)

            let finalMult = 0
            let logicText = ''

            if (dado1 === dado2) {
                finalMult = m1 * m2
                logicText = `¡DUAL! (x${m1} × x${m2})`
            } else {
                finalMult = m1 + m2
                logicText = `(x${m1} + x${m2})`
            }

            const totalWin = Math.floor(apuesta * finalMult)
            user.coins += totalWin
            resultadoMsg = `🎉 *¡Felicidades!* Ganaste *$${totalWin.toLocaleString()} ${currency}*\n*Bonus:* ${logicText}`
        } else {
            resultadoMsg = `❌ *¡Mala suerte!* Perdiste *$${apuesta.toLocaleString()} ${currency}*`
        }

        const response = `「🎲」| _*DADOS*_
──────────────
*Tu Elección:* ${userChoice}
*Resultado:*
Dado1: ${diceEmojis[dado1]} ${dado1}
Dado2: ${diceEmojis[dado2]} ${dado2}
*Rango:* ${rangeName}
──────────────
${resultadoMsg}
*Nuevo Saldo:* $${user.coins.toLocaleString()} ${currency}`

        await client.sendMessage(chatId, { text: response }, { quoted: m })
    }
}
