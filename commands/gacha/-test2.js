export default {
  command: ['tdelchar'],
  category: 'gacha',
  run: async (client, m, args) => {
    const db = global.db.data
    const chatId = m.chat
    const userId = m.sender
    const chatData = db.chats[chatId]
    const user = db.users[userId]

    if (chatData.adminonly || !chatData.gacha)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    if (!user || !user.characters || user.characters.length === 0)
      return m.reply('《✧》 No tienes personajes reclamados en tu inventario global.')

    if (!args[0])
      return m.reply('✎ Especifica el nombre o escribe "bug" para limpiar espacios vacíos.')

    const input = args.join(' ').toLowerCase()
    let characterIndex = -1

    // --- LÓGICA PARA PERSONAJES BUG / UNDEFINED ---
    if (input === 'bug' || input === 'undefined' || input === 'null') {
        characterIndex = user.characters.findIndex(c => !c || !c.name || c.name === 'undefined')
    } else {
        // Búsqueda normal
        characterIndex = user.characters.findIndex(
            (c) => c && c.name && c.name.toLowerCase() === input
        )
    }

    if (characterIndex === -1) {
        return m.reply(`《✧》 No encontré el personaje "${args.join(' ')}" (o no hay espacios bug) en tu inventario.`)
    }

    // Extraemos el personaje (manejando si es undefined)
    const removed = user.characters.splice(characterIndex, 1)[0]

    // Ajustamos contadores de forma segura
    user.characterCount = user.characters.length

    // Si el objeto existía y tenía valor, lo restamos
    if (removed && removed.value) {
      user.totalRwcoins = Math.max(0, (user.totalRwcoins || 0) - removed.value)
    }

    const nombreMostrable = removed && removed.name ? removed.name : "Personaje Bug"

    return m.reply(
      `✐ *${nombreMostrable}* ha sido eliminado permanentemente para limpiar tu inventario.`,
    )
  },
};
