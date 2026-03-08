/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
    command: ['groupbaltop', 'gbaltop', 'toplocal'],
    isGroup: true,
    category: 'economy',
    run: async (client, m, args) => {
        const db = global.db.data
        const chatId = m.chat

        const chatData = db.chats[chatId] || {}
        if (chatData.adminonly || !chatData.rpg)
            return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

        try {
            const botId = client.user.id.split(':')[0] + "@s.whatsapp.net"
            const botSettings = db.settings[botId] || {}
            const monedas = botSettings.currency || 'coins'
            
            const chat = db.chats[chatId]
            if (!chat || !chat.users) {
                return m.reply('ꕥ No se encontraron datos de usuarios en este grupo.')
            }

            const localUsers = []
            
            for (const jid in chat.users) {
                const user = db.users[jid]
                
                if (user) {
                    const total = (user.coins || 0) + (user.bank || 0)
                    
                    localUsers.push({
                        name: user.name || jid.split('@')[0],
                        total: total,
                        jid: jid
                    })
                }
            }

            if (localUsers.length === 0) {
                return m.reply('⚠ No hay usuarios con datos registrados en este grupo.')
            }

            localUsers.sort((a, b) => b.total - a.total)

            const page = parseInt(args[0]) || 1
            const pageSize = 10
            const totalPages = Math.ceil(localUsers.length / pageSize)
            
            if (page < 1 || (totalPages > 0 && page > totalPages))
                return m.reply(`ꕥ La página *${page}* no existe.`)

            const start = (page - 1) * pageSize
            const list = localUsers.slice(start, start + pageSize)

            const formatValue = (val) => {
                const formatted = Math.abs(val).toLocaleString()
                return val < 0 ? `-$${formatted}` : `$${formatted}`
            }

            let textMsg = `*🏆 TOP RIQUEZA LOCAL 🏆*\n`
            textMsg += `_Lógica de Balance Total_\n\n`
            
            textMsg += list.map((user, i) => {
                const pos = start + i + 1
                let medalla = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : '✩'
                return `${medalla} ${pos} › *${user.name}*\n     Total → *${formatValue(user.total)} ${monedas}*`
            }).join('\n\n')

            textMsg += `\n\n> ⌦ Página *${page}* de *${totalPages}*`
            
            const myRank = localUsers.findIndex(u => u.jid === m.sender) + 1
            if (myRank > 0) textMsg += `\n> Tu posición: *#${myRank}*`

            await client.sendMessage(chatId, { text: textMsg }, { quoted: m })

        } catch (err) {
            console.error(err)
            await m.reply(`❌ Error al generar el ranking local.`)
        }
    }
}
