/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

const COOLDOWN = 60 * 60 * 1000

const getMultiplier = (val) => {
    if (val === 1) return 4
    if (val >= 2 && val <= 4) return 2
    if (val >= 5 && val <= 6) return 3
    return 0
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    const parts = []
    if (hours > 0) parts.push(`${hours}h`)
    if (minutes > 0) parts.push(`${minutes}m`)
    if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`)
    
    return parts.join(' ')
}

export default {
    command: ['dadosvip', 'dicevip'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const chatConfig = db.chats[chatId] || {}
1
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

        const isUltra = (user.ultraVip || 0) > now
        const isSuper = (user.superVip || 0) > now
        const isVip = (user.vip || 0) > now

        if (!isVip && !isSuper && !isUltra) {
            return m.reply(`❌ Este comando es exclusivo para usuarios *Premium*\n\nCompra un rango *Premium* para poder utilizar este comando\n\n> ${prefix}vip + _<numero>_ + _<h|d|s|m>_\n> #supervip + _<numero>_ + _<h|d|s|m>_\n> #ultravip + _<numero>_ + _<h|d|s|m>_.`)
        }

        let rangeName = isUltra ? 'UltraVIP' : isSuper ? 'SuperVIP' : 'VIP'

        if (args[0] === 'multi' || args[0] === 'multiplicadores') {
            const multipliersMessage = `「🎲」| *INFO DADOS VIP*
────────────────
*Como jugar*:
Apuestas una cantidad y lanzas dos dados. ¡Siempre ganas un multiplicador! 

*Límites de Apuesta:*
• VIP: Hasta 10M
• SuperVIP: Hasta 100M
• UltraVIP: Hasta 1000M 

*Valores de Dados*:
• Dado 1️⃣: *x4*
• Dados 2️⃣, 3️⃣, 4️⃣: *x2*
• Dados 5️⃣, 6️⃣: *x3*

*Lógica de Multiplicador:*
• Dados *diferentes*: Se suman
• Dados *iguales*: Se multiplican
────────────────`
            return m.reply(multipliersMessage)
        }

        const rawApuesta = args[0]
        if (!rawApuesta || isNaN(rawApuesta) || parseInt(rawApuesta) <= 0) {
            return m.reply(`*⚠️ Uso Incorrecto*\n\nUsa: *${prefix}${command} [apuesta]*\n\n*Ejemplo:* ${prefix}${command} 500000`)
        }

        const apuesta = parseInt(rawApuesta)

        if (apuesta > 1000000000 && isUltra) return m.reply(`✥ Ups, el límite máximo de apuesta es de *$1000M* ${currency}.`)
        if (apuesta > 100000000 && isSuper && !isUltra) return m.reply(`❌ Como *SuperVIP* solo puedes apostar hasta *$100M*\nCompra *UltraVIP* para apostar más.`)
        if (apuesta > 10000000 && isVip && !isSuper && !isUltra) return m.reply(`❌ Como *VIP* solo puedes apostar hasta *$10M*\nCompra un rango más alto para apostar más.`)

        const remainingTime = (user.lastdicevip || 0) + COOLDOWN - now
        if (remainingTime > 0) return m.reply(`⏳ Debes esperar *${formatTime(remainingTime)}* para volver a usar los Dados VIP.`)

        if (apuesta < 100) return m.reply(`ꕥ El mínimo es $100 ${currency}.`)
        if ((user.coins || 0) < apuesta) return m.reply(`ꕥ No tienes suficientes *${currency}* fuera del banco.`)

        user.coins -= apuesta
        user.lastdicevip = now

        const dado1 = Math.floor(Math.random() * 6) + 1
        const dado2 = Math.floor(Math.random() * 6) + 1
        const diceEmojis = { 1: '⚀', 2: '⚁', 3: '⚂', 4: '⚃', 5: '⚄', 6: '⚅' }

        const m1 = getMultiplier(dado1)
        const m2 = getMultiplier(dado2)

        let finalMult = dado1 === dado2 ? (m1 * m2) : (m1 + m2)
        let logicText = dado1 === dado2 ? `¡DOBLE IMPACTO! (x${m1} × x${m2})` : `(x${m1} + x${m2})`

        const totalWin = Math.floor(apuesta * finalMult)
        user.coins += totalWin

        const response = `「🎲」| _*DADOS VIP*_
──────────────
*Lanzamiento*:
Dado1: ${diceEmojis[dado1]} ${dado1}
Dado2: ${diceEmojis[dado2]} ${dado2}
*Tu Apuesta:* $${apuesta.toLocaleString()}
*Rango*: ${rangeName}
──────────────
🎉 ¡Has recibido un multiplicador de *x${finalMult}*!
*Bonus:* ${logicText}
*Total Recibido:* $${totalWin.toLocaleString()} ${currency}

*Nuevo Saldo:* $${user.coins.toLocaleString()} ${currency}`

        await client.sendMessage(chatId, { text: response }, { quoted: m })
    }
}
