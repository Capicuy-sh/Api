/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { objetos } from '../../lib/objects.js';

export default {
  command: ['bonus', 'bono'],
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId] || {}
    const monedas = botSettings.currency || 'Coins'
    const chatData = db.chats[chatId] || {}

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const user = db.users[m.sender]
    const recompensaCoins = 10000000 
    const cantidadTickets = 10
    const dosSemanasMs = 14 * 24 * 60 * 60 * 1000

    if (user.bonusClaimed) {
      return m.reply(`✕ Ya has reclamado tu bonus anteriormente. Este comando es de *un solo uso*.`)
    }

    const now = Date.now()

    user.coins = (user.coins || 0) + recompensaCoins

    let currentLimit = (user.ultraVip && user.ultraVip > now) ? user.ultraVip : now
    user.ultraVip = currentLimit + dosSemanasMs

    const itemInfo = objetos.find(o => o.id === 'ticket_voto');
    if (!user.inventory) user.inventory = [];
    
    let userTicket = user.inventory.find(item => item.name === itemInfo.name);
    if (userTicket) {
      userTicket.quantity += cantidadTickets;
    } else {
      user.inventory.push({ 
        name: itemInfo.name, 
        quantity: cantidadTickets,
        id: itemInfo.id 
      });
    }

    user.bonusClaimed = true

    const info = `✦ 𝖡𝗈𝗇𝗎𝗌 𝖤𝗌𝗉𝖾𝖼𝗂𝖺𝗅 ✦

> ✿ *Recompensa ›* $${recompensaCoins.toLocaleString()} ${monedas}
> ✿ *Tickets de voto ›* ${cantidadTickets} ${itemInfo.name}
> ✿ *Rango ›* ULTRAVIP (2 Semanas)
> ✿ *Estado ›* Reclamado exitosamente

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

    await client.sendMessage(
      chatId,
      {
        text: info,
        mentions: [],
      },
      { quoted: m },
    )
  },
};
