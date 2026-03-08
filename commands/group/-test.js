export default {
    command: ['testbot'],
    category: 'grupo',
    run: async (client, m, { args, isOwner, isAdmin }) => {
        const db = global.db.data
        if (!m.isGroup) return 

        const chat = db.chats[m.chat]
        const botJid = client.user.id.split(':')[0] + '@s.whatsapp.net'
        const botSettings = db.settings[botJid] || {}
        const botName = botSettings.namebot2 || 'Bot'

        // El handler ya calcula isOwner e isAdmin, los usamos directamente
        if (!isOwner && !isAdmin) return 

        const action = args[0]?.toLowerCase()

        // Mostrar estado si no hay argumentos válidos
        if (!['on', 'off'].includes(action)) {
            const estadoActual = chat.bannedGrupo ?? false
            return m.reply(`*✿ ESTADO DE ${botName.toUpperCase()}*\n\n✐ *Actual ›* ${estadoActual ? '✗ Desactivado' : '✓ Activado'}\n\n✎ *Uso:* \n> • _${m.prefix}bot on/off @tag_\n> • _Responder al bot + *bot on/off*_\n> • _${m.prefix}bot on/off all_`)
        }

        // --- IDENTIFICACIÓN DEL OBJETIVO ---
        const isAll = args[1]?.toLowerCase() === 'all'
        const isMentioned = m.mentionedJid && m.mentionedJid.includes(botJid)
        const isQuoted = m.quoted && m.quoted.sender === botJid

        // Solo actuar si es "all", mención directa o respuesta al bot
        if (!isAll && !isMentioned && !isQuoted) return

        if (action === 'off') {
            if (chat.bannedGrupo) {
                if (!isAll) return m.reply(`《✧》 *${botName}* ya está apagado.`)
                return
            }
            chat.bannedGrupo = true
            return m.reply(`《✧》 *${botName}* desactivado con éxito.`)
        }

        if (action === 'on') {
            if (!chat.bannedGrupo) {
                if (!isAll) return m.reply(`《✧》 *${botName}* ya está activo.`)
                return
            }
            chat.bannedGrupo = false
            return m.reply(`《✧》 *${botName}* activado con éxito.`)
        }
    }
}
