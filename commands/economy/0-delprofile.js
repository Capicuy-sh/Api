/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
  command: ['delprofile'],
  isOwner: true,
  category: 'rpg',
  run: async (client, m, { prefix: pref }) => {
    const prefix = pref || m.text.charAt(0) || '#'
    1
    const texto = m.mentionedJid || []
    const who2 = texto.length > 0 ? texto[0] : m.quoted ? m.quoted.sender : m.sender
    const userId = await resolveLidToRealJid(who2, client, m.chat);

    if (!global.db.data.users[userId]) {
      return m.reply('✎ El usuario no tiene un perfil registrado.')
    }

    const isOwner = global.owner.map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
    if (m.sender !== userId && !isOwner) {
      return m.reply('《✧》 Solo puedes resetear tu propio perfil.')
    }

    const user = global.db.data.users[userId]

    user.description = ''
    user.birth = ''
    user.pasatiempo = ''
    user.genre = ''

    const successMsg = `「✿」 *Perfil Reseteado*
◢ ${user.name || 'Usuario'} ◤

Se han eliminado las siguientes configuraciones:
✎ Descripción
♛ Cumpleaños
♛ Género
♛ Pasatiempo

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

    try {
      await client.sendMessage(
        m.chat,
        {
          text: successMsg,
          mentions: [userId]
        },
        { quoted: m }
      )
    } catch (e) {
      console.error(e)
      m.reply('《✧》 Error al intentar resetear el perfil.')
    }
  }
}
