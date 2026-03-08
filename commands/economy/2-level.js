/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
  command: ['levelup', 'level', 'lvl'],
  isGroup: true,
  category: 'profile',
  run: async (client, m, args) => {
    const db = global.db.data
    const multiplier = global.multiplier || 1
    const who2 = m.mentionedJid[0] || m.quoted?.sender || m.sender
    const who = await resolveLidToRealJid(who2, client, m.chat)
    const user = db.users[who]

    if (!user) return m.reply(`「✎」 Usuario no registrado.`)

    const level = user.level || 0
    const exp = user.exp || 0
    const required = Math.floor(Math.pow(level + 1, 2) * 100 * multiplier)
    const percent = Math.min(Math.floor((exp / required) * 100), 99)
    
    const filled = Math.floor(percent / 10)
    const progressBar = '▰'.repeat(filled) + '▱'.repeat(10 - filled)

    const users = Object.entries(db.users).map(([key, value]) => ({ ...value, jid: key }))
    const rank = users.sort((a, b) => (b.level || 0) - (a.level || 0)).findIndex(u => u.jid === who) + 1

    const txt = `◢ ${user.name || 'Sin nombre'} ◤
[${progressBar}] *${percent}%*

☆ Experiencia › *${exp.toLocaleString()}*
❖ Nivel › *${level}*
✐ Puesto › *#${rank}*

❒ Comandos totales › *${user.usedcommands?.toLocaleString() || 0}*

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

    await client.sendMessage(m.chat, { text: txt, mentions: [who] }, { quoted: m })
  }
}
