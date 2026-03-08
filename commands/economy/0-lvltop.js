/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
    command: ['lvltop', 'glvltop'],
    category: 'rpg',
    run: async (client, m, args, command) => {
        const db = global.db.data
        const chatId = m.chat
        const multiplier = global.multiplier || 1 
        const isLocal = command === 'glvltop'
        const typeLabel = isLocal ? 'LOCAL' : 'GLOBAL'

        if (!m.isGroup) return client.reply(m.chat, 'ꕥ Solo en *Grupos*.', m)

        try {
            let usersToRank = []

            const getProgress = (level, exp) => {
                const required = Math.floor(Math.pow(level + 1, 2) * 100 * multiplier)
                const percent = Math.min(Math.floor((exp / required) * 100), 99)
                
                const progressSize = 10
                const filled = Math.floor(percent / progressSize)
                const progressBar = '▰'.repeat(filled) + '▱'.repeat(progressSize - filled)
                
                return { percent, progressBar }
            }

            if (isLocal) {
                const chat = db.chats[chatId]
                if (!chat || !chat.users) return m.reply('ꕥ Sin datos en este grupo.')
                for (const jid in chat.users) {
                    const user = db.users[jid]
                    if (user) usersToRank.push({ name: user.name || jid.split('@')[0], level: user.level || 0, exp: user.exp || 0, jid })
                }
            } else {
                usersToRank = Object.entries(db.users).map(([jid, user]) => ({
                    name: user.name || jid.split('@')[0],
                    level: user.level || 0,
                    exp: user.exp || 0,
                    jid
                }))
            }

            usersToRank.sort((a, b) => b.level !== a.level ? b.level - a.level : b.exp - a.exp)

            const page = parseInt(args[0]) || 1
            const pageSize = 10
            const start = (page - 1) * pageSize
            const list = usersToRank.slice(start, start + pageSize)

            let textMsg = `*ꕥ TOP NIVEL ${typeLabel}*\n\n`
            textMsg += list.map((user, i) => {
                const pos = start + i + 1
                const { percent, progressBar } = getProgress(user.level, user.exp)
                let med = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : '✩'
                return `${med} ${pos} › *${user.name}*\n     *Nivel:* ${user.level} | *Progreso:* ${percent}%`
            }).join('\n\n')

            textMsg += `\n\n> ⌦ Página *${page}* de *${Math.ceil(usersToRank.length / pageSize)}*`
            
            const myRank = usersToRank.findIndex(u => u.jid === m.sender) + 1
            if (myRank > 0) textMsg += `\n> Tu posición: *#${myRank}*`

            await client.sendMessage(chatId, { text: textMsg }, { quoted: m })
        } catch (e) { m.reply('❌ Error al generar el ranking.') }
    }
}
