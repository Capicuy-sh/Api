/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['deltop'],
  isOwner: true,
  category: 'rpg',
  run: async (client, m, args, command, text, prefix) => {
    const db = global.db.data
    const chatId = m.chat


    const chatData = db.chats[chatId]
    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    if (!args[0]) 
      return m.reply(`《✧》 Por favor, ingresa el número del usuario que deseas borrar del top.\nEjemplo: *${prefix + command} 1*`)

    try {
      const users = Object.entries(db.users || {})
        .map(([key, data]) => {
          return {
            jid: key,
            name: data.name || 'Usuario',
            coins: data.coins || 0,
            bank: data.bank || 0
          }
        })

      const sorted = users.sort(
        (a, b) => (b.coins + b.bank) - (a.coins + a.bank)
      )

      const index = parseInt(args[0]) - 1 

      if (isNaN(index) || index < 0 || index >= sorted.length) {
        return m.reply(`《✧》 El número de usuario *${args[0]}* no es válido. Consulta el *${prefix}baltop* para ver la lista.`)
      }

      const userToDelete = sorted[index]
      const targetJid = userToDelete.jid

      db.users[targetJid].coins = 0
      db.users[targetJid].bank = 0

      await m.reply(`*Éxito:* Se han eliminado los fondos de *@${targetJid.split('@')[0]}* (Posición #${args[0]} del top).`, null, {
        mentions: [targetJid]
      })

    } catch (e) {
      console.error(e)
      await m.reply('Hubo un error al intentar eliminar al usuario.')
    }
  }
}