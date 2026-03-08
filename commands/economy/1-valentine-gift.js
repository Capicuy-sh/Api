/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['vgift', 'sanvalentin'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`❤️ Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth() 

    const esSanValentin = mes === 1 && [14, 15].includes(dia)

    if (!esSanValentin) {
      return m.reply(`💖 El amor aún no está en el aire... Vuelve el *14 y 15 de febrero* para reclamar tu regalo de San Valentín.`)
    }

    if (user.lastVdayClaim === dia) {
      if (dia === 15) {
        return m.reply(`💘 ¡Esperamos que hayas tenido un San Valentín lleno de amor! El evento ha finalizado por este año.`)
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

      return m.reply(`❤️ Ya has reclamado tu detalle de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana habrá un último regalo de amistad!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (dia === 15) {
      coinsRecompensa = Math.floor(Math.random() * (1500000 - 500000 + 1)) + 500000
      xpRecompensa = Math.floor(Math.random() * (1000 - 500 + 1)) + 500

      const frasesPostVday = [
        "¿Mucho chocolate ayer? Aquí tienes un pequeño extra para recuperarte.",
        "La amistad también se celebra. ¡Disfruta de este regalo!",
        "El amor se va, pero las monedas se quedan. ¡Feliz 15 de febrero!",
        "Un último detalle para cerrar este San Valentín con broche de oro."
      ]
      fraseAleatoria = frasesPostVday[Math.floor(Math.random() * frasesPostVday.length)]
    } else {
      coinsRecompensa = Math.floor(Math.random() * (5000000 - 2000000 + 1)) + 2000000
      xpRecompensa = Math.floor(Math.random() * (3000 - 1500 + 1)) + 1500

      const frasesVday = [
        "¡Feliz San Valentín! Que el amor y la fortuna te acompañen siempre.",
        "Un regalo especial para alguien especial. ¡Disfrútalo!",
        "¡Cupido ha lanzado una flecha cargada de monedas para ti!",
        "¡Que viva el amor! Aquí tienes tu detalle de San Valentín."
      ]
      fraseAleatoria = frasesVday[Math.floor(Math.random() * frasesVday.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastVdayClaim = dia 

    const mensaje = `❤️ *${dia === 15 ? 'AMISTAD Y CARIÑO' : 'REGALO DE SAN VALENTÍN'}* 🌹\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `💌 _${dia === 15 ? '¡Nos vemos el próximo año!' : '¡Vuelve mañana para un último detalle!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
