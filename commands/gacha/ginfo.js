/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { objetos } from '../../lib/objects.js';
import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';

export default {
    command: ['gachainfo', 'ginfo', 'infogacha'],
    category: 'gacha',
    run: async (client, m, args) => {
        const db = global.db.data
        const chatId = m.chat
        const userId = m.sender
        const chatData = db.chats[chatId] || {}

        const user = db.users[userId]
        const now = Date.now()

        if (chatData.adminonly || !chatData.gacha)
            return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

        const itemData = objetos.find(o => o.id === 'ticket_voto');
        const ticketInInv = (user.inventory || []).find(item => item.name === itemData.name);
        const cantidadTickets = ticketInInv ? ticketInInv.quantity : 0;

        const userChatData = chatData.users?.[userId];
        const personajesEnVenta = userChatData?.personajesEnVenta?.length || 0;

        const cooldowns = {
            vote: Math.max(0, (user.voteCooldown || 0) - now),
            roll: Math.max(0, (user.rwCooldown || 0) - now)
        }

        const formatTime = (ms) => {
            if (ms <= 0) return 'Ahora'
            const totalSeconds = Math.floor(ms / 1000)
            const hours = Math.floor(totalSeconds / 3600)
            const minutes = Math.floor((totalSeconds % 3600) / 60)
            const seconds = totalSeconds % 60
            const parts = []
            if (hours > 0) parts.push(`${hours}h`)
            if (minutes > 0) parts.push(`${minutes}m`)
            if (seconds > 0) parts.push(`${seconds}s`)
            return parts.join(' ')
        }

        const nombre = user.name || m.pushName || userId.split('@')[0]
        const personajes = user.characters || []

        const valorTotalReal = personajes.reduce((acc, char) => {
            const votos = db.gachaVotes?.[char.name] || 0;
            const charData = characters.find(c => c.name === char.name) || char;
            const rarezaAct = getDynamicRarity({ ...charData, votes: votos });
            return acc + getPrice(rarezaAct);
        }, 0);

        const mensaje = `❀ Estado Gacha de:\n \`\`\`${nombre}\`\`\`

ⴵ RollChar » *${formatTime(cooldowns.roll)}*
❀ RobWaifu » *Próximamente...*

✥ Personajes en venta » *${personajesEnVenta}*
ꕥ Tickets de Voto » *${cantidadTickets.toLocaleString()}*

♡ Personajes » *${personajes.length}*
✰ Valor de colección » *$${valorTotalReal.toLocaleString()}*

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

        await client.sendMessage(chatId, { text: mensaje }, { quoted: m })
    }
};
