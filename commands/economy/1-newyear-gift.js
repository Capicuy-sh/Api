/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['nygift', 'newyear'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🎊 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()

    const esOficial = (mes === 11 && dia === 31) || (mes === 0 && dia === 1)
    const esSecreto = (mes === 0 && dia === 2)

    if (!esOficial && !esSecreto) {
      return m.reply(`🎊 ¡Aún no es momento! El regalo de Año Nuevo solo está disponible el *31 de diciembre* y el *1 de enero*.`)
    }

    if (user.lastNewYearClaim === dia) {
      if (esSecreto) return m.reply(`🎆 ¡El evento ha finalizado! ¡Que tengas un excelente año!`)
      
      return m.reply(`✨ Ya has reclamado tu regalo de hoy.\n¡Vuelve mañana para ver si hay más sorpresas!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria, titulo;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (esOficial) {
      coinsRecompensa = 100000000 
      xpRecompensa = Math.floor(Math.random() * (10000 - 5000 + 1)) + 5000
      titulo = (mes === 0) ? 'REGALO DE AÑO NUEVO' : 'HAPPY NEW YEAR GIFT'
      
      const frasesOficiales = [
        "¡Bienvenido al nuevo año! Empecemos con el pie derecho.",
        "¡Feliz Año Nuevo! Que este sea tu mejor año.",
        "Se va el año, pero las monedas se quedan contigo. ¡Disfrútalas!",
        "¡Salud! Por 365 días más compartiendo en esta hermosa comunidad."
      ]
      fraseAleatoria = frasesOficiales[Math.floor(Math.random() * frasesOficiales.length)]
    } else if (esSecreto) {
      coinsRecompensa = 10000000
      xpRecompensa = 2000
      titulo = 'El recalentado'
      fraseAleatoria = "Parece que llegaste un poco tarde, pero el bot tiene un último regalo secreto para ti."
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastNewYearClaim = dia 

    const mensaje = `🎆 *${titulo}* ✨\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `🎊 _${esSecreto ? 'Mejor tarde que nunca_\n_SpaceNight Team te desea un próspero año nuevo!!!' : '¡Feliz Año Nuevo!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
