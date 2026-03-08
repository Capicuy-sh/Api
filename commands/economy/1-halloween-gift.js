/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['hgift', 'halloween'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🎃 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()

    const esHalloween = (mes === 9 && dia === 31) || (mes === 10 && dia === 1)

    if (!esHalloween) {
      return m.reply(`👻 ¡Buu! Los fantasmas solo aparecen el *31 de octubre* y el *1 de noviembre*. ¡Vuelve en esa fecha!`)
    }

    if (user.lastHalloweenClaim === dia) {
      if (mes === 10 && dia === 1) {
        return m.reply(`⚰️ Las luces se apagan y los monstruos descansan. El evento de Halloween ha finalizado. ¡Nos vemos el próximo año!`)
      }

      const mañana = new Date(now)
      mañana.setHours(24, 0, 0, 0) 

      const diff = mañana - now
      const horas = Math.floor(diff / (1000 * 60 * 60))
      const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const segundos = Math.floor((diff % (1000 * 60)) / 1000)

      let tiempoEspera = ""
      if (horas > 0) tiempoEspera += `${horas}h `
      if (minutos > 0) tiempoEspera += `${minutos}m `
      tiempoEspera += `${segundos}s`

      return m.reply(`🎃 Ya has recogido tus dulces de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana habrá un último susto!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (mes === 10 && dia === 1) {
      coinsRecompensa = Math.floor(Math.random() * (1200000 - 400000 + 1)) + 400000
      xpRecompensa = Math.floor(Math.random() * (900 - 400 + 1)) + 400

      const frasesPostHalloween = [
        "¿Sobreviviste a la noche de brujas? Aquí tienes unas monedas de recompensa.",
        "Los dulces que quedaron después de la fiesta son para ti.",
        "Un último regalo antes de que los fantasmas desaparezcan.",
        "¡Qué noche! Toma este pequeño botín por tu valentía."
      ]
      fraseAleatoria = frasesPostHalloween[Math.floor(Math.random() * frasesPostHalloween.length)]
    } else {
      coinsRecompensa = Math.floor(Math.random() * (7000000 - 3500000 + 1)) + 3500000
      xpRecompensa = Math.floor(Math.random() * (5000 - 2500 + 1)) + 2500

      const frasesHalloween = [
        "¡Dulce o Truco! Has recibido un botín terroríficamente grande.",
        "¡Has entrado a una casa embrujada y encontraste un tesoro!",
        "¡Feliz Halloween! Que los sustos se conviertan en monedas hoy.",
        "¡Cuidado con la bruja! Te ha dejado caer este regalo de oro."
      ]
      fraseAleatoria = frasesHalloween[Math.floor(Math.random() * frasesHalloween.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastHalloweenClaim = dia 

    const mensaje = `🎃 *${mes === 10 ? 'RESACA DE HALLOWEEN' : 'NOCHE DE BRUJAS'}* 🕸️\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `🕯️ _${mes === 10 ? '¡Hasta el próximo año!' : '¡Mañana última oportunidad de recoger dulces!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
