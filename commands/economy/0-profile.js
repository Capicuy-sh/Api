/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import moment from 'moment-timezone';
import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
  command: ['profile', 'perfil'],
  category: 'rpg',
  run: async (client, m, { prefix: pref }) => { 
    const prefix = pref || m.text.charAt(0) || '#'
    const texto = m.mentionedJid || []
    const who2 = texto.length > 0 ? texto[0] : m.quoted ? m.quoted.sender : m.sender
    
    let userId;
    try {
      userId = await resolveLidToRealJid(who2, client, m.chat);
    } catch {
      userId = who2;
    }

    const globalUsers = global.db.data.users || {}
    const user2 = globalUsers[userId]

    if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.')
    if (!user2) return m.reply('✎ El usuario aún no ha usado ningún comando del bot.')

    let perfil;
    try {
      perfil = await client.profilePictureUrl(userId, 'image');
    } catch (e) {
      perfil = 'https://cdn.stellarwa.xyz/files/1751246122292.jpg';
    }

    const idBot = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const settings = global.db.data.settings?.[idBot] || {}
    const currency = settings.currency || 'coins'
    const now = Date.now() 

    const personajes = user2.characters || []
    const valorTotalReal = personajes.reduce((acc, char) => acc + (parseInt(char.value) || 0), 0)
    const haremCount = personajes.length
    const totalCoins = (user2.coins || 0) + (user2.bank || 0)

    const allUsers = Object.entries(globalUsers).map(([key, value]) => ({ ...value, jid: key }))
    
    const rankLevel = [...allUsers].sort((a, b) => (b.level || 0) - (a.level || 0)).findIndex((u) => u.jid === userId) + 1
    const rankBal = [...allUsers].sort((a, b) => ((b.coins || 0) + (b.bank || 0)) - ((a.coins || 0) + (a.bank || 0))).findIndex((u) => u.jid === userId) + 1
    
    const waifuRankList = [...allUsers]
      .filter(u => (u.characters?.length || 0) > 0)
      .sort((a, b) => (b.characters?.length || 0) - (a.characters?.length || 0))
    
    const rankWaifusIndex = waifuRankList.findIndex((u) => u.jid === userId)
    const rankWaifus = rankWaifusIndex !== -1 ? `#${rankWaifusIndex + 1}` : 'Sin Rango'

    let rangeName = 'Normal'
    if ((user2.ultraVip || 0) > now) rangeName = 'UltraVIP'
    else if ((user2.superVip || 0) > now) rangeName = 'SuperVIP'
    else if ((user2.vip || 0) > now) rangeName = 'VIP'

    const desc = user2.description || `Sin descripción establecida\n> Use ${prefix}setdesc para colocar una.`
    const birth = user2.birth || `Sin especificar\n> Use ${prefix}setbirth para colocar tu cumpleaños`
    const hobby = user2.pasatiempo || `No definido\n> Use ${prefix}sethobby para colocar uno`
    const pareja = (user2.marry && globalUsers[user2.marry]) ? (globalUsers[user2.marry].name || 'Usuario') : 'Nadie'

    const profileText = `「✿」 *Perfil de Usuario*
◢ ${user2.name || 'Usuario'} ◤
────────────────
✎ ${desc}
────────────────
♛ *Cumpleaños ›* ${birth}
♛ *Género ›* ${user2.genre || 'Oculto'}
♛ *Pasatiempo ›* ${hobby}
♡ *Pareja ›* ${pareja}

✿ *Nivel ›* ${user2.level || 0}
✥ *Puesto LvlTop ›* #${rankLevel}
☆ *Puesto BalTop ›* #${rankBal}
亗 *Rango Premium ›* ${rangeName}

⛁ *Dinero Total ›* $${totalCoins.toLocaleString()} ${currency}
❒ *Comandos ›* ${(user2.usedcommands || 0).toLocaleString()} ejecutados

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`.trim()

/*
    const profileText = `「✿」 *Perfil de Usuario*
◢ ${user2.name || 'Usuario'} ◤
────────────────
✎ *Descripción ›*
${desc}
────────────────
♛ *Cumpleaños ›* ${birth}
♛ *Género ›* ${user2.genre || 'Oculto'}
♛ *Pasatiempo ›* ${hobby}
♡ *Pareja ›* ${pareja}

✿ *Nivel ›* ${user2.level || 0}
✥ *Puesto LvlTop ›* #${rankLevel}
☆ *Puesto BalTop ›* #${rankBal}
❀ *Puesto WaifusTop ›* ${rankWaifus}
亗 *Rango Premium ›* ${rangeName}

ꕥ *Harem ›* ${haremCount.toLocaleString()} personajes
✰ *Valor Harem ›* $${valorTotalReal.toLocaleString()}
⛁ *Dinero Total ›* $${totalCoins.toLocaleString()} ${currency}
❒ *Comandos ›* ${(user2.usedcommands || 0).toLocaleString()} ejecutados

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`.trim()
*/

    try {
      await client.sendMessage(
        m.chat,
        {
          image: { url: perfil },
          caption: profileText,
          mentions: [userId]
        },
        { quoted: m },
      )
    } catch (e) {
      console.error(e)
      m.reply(profileText)
    }
  }
};
