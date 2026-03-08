/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
    command: ['infiel'],
    category: 'bromas',
    run: async (client, m) => {
        const db = global.db.data
        const users = db.users
        const chat = db.chats[m.chat]

        if (!chat) return m.reply('ꕥ No se encontraron datos de este grupo.')

        const participants = Object.keys(chat.users || {})

        if (participants.length < 2) return m.reply('ꕥ No hay suficientes usuarios registrados en el grupo.')

        let casados = []
        for (const jid of participants) {
            const user = users[jid]
            if (user?.marry && users[user.marry]) {
                casados.push(jid)
            }
        }

        if (casados.length === 0) {
            return m.reply('✿ No hay ningún usuario casado en este grupo. ¡Todos son fieles! (●´ϖ`●)')
        }

        const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

        const infielJid = pickRandom(casados)
        const infielData = users[infielJid]
        const suParejaJid = infielData.marry
        const suParejaName = users[suParejaJid]?.name || 'su pareja'

        const candidatosAmante = participants.filter(jid => jid !== infielJid && jid !== suParejaJid)

        if (candidatosAmante.length === 0) {
            return m.reply('✿ No hay nadie disponible en el grupo para ser el amante.')
        }

        const amanteJid = pickRandom(candidatosAmante)

        const texto = `🚨 *ESCÁNDALO EN EL GRUPO* 🚨\n\n` +
            `Hemos descubierto que @${infielJid.split('@')[0]} le está siendo infiel a _*${suParejaName}*_ con @${amanteJid.split('@')[0]} 😱\n\n` +
            `> ¡Vaya par de amantes se han buscado!`

        await client.sendMessage(m.chat, { 
            text: texto, 
            mentions: [infielJid, amanteJid] 
        }, { quoted: m })
    }
}
