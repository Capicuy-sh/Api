/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['economyboard', 'eboard', 'baltop'],
  isGroup: true,
  category: 'rpg',
  run: async (client, m, args, command, text, prefix) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId]
    const monedas = botSettings.currency
    const chatData = db.chats[chatId]

    if (!m.isGroup) {
      return client.reply(m.chat, 'ꕥ Este comando solo puede ser utilizado en *Grupos*.', m)
    }

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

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

      if (users.length === 0)
        return m.reply(`ꕥ No hay usuarios registrados en la base de datos.`)

      const sorted = users.sort(
        (a, b) => (b.coins + b.bank) - (a.coins + a.bank)
      )

      const page = parseInt(args[0]) || 1
      const pageSize = 10
      const totalPages = Math.ceil(sorted.length / pageSize)

      if (isNaN(page) || page < 1 || (totalPages > 0 && page > totalPages))
        return m.reply(`《✧》 La página *${page}* no existe. Hay *${totalPages}* páginas.`)

      const start = (page - 1) * pageSize
      const end = start + pageSize

      let textMsg = `*✩ EconomyBoard (✿◡‿◡)*\n\n`
      textMsg += sorted
        .slice(start, end)
        .map(({ name, coins, bank }, i) => {
          const total = coins + bank
          return `✩ ${start + i + 1} › *${name}*\n     Total → *${total.toLocaleString()} ${monedas}*`
        })
        .join('\n')

      textMsg += `\n\n> ⌦ Página *${page}* de *${totalPages}*`
      if (page < totalPages)
        textMsg += `\n> Para ver la siguiente página › *${prefix + command} ${page + 1}*`

      await client.sendMessage(chatId, { text: textMsg }, { quoted: m })
    } catch (e) {
      console.error(e)
      await m.reply('Hubo un error al generar el top global.')
    }
  }
}
