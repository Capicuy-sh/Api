/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['spgift', 'sanpatricio', 'patrickday'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`☘️ Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()

    const esSanPatricio = mes === 2 && [17, 18].includes(dia)

    if (!esSanPatricio) {
      return m.reply(`🍀 La suerte de los duendes solo aparece el *17 y 18 de marzo*. ¡Vuelve en esas fechas!`)
    }

    if (user.lastStPatrickClaim === dia) {
      if (dia === 18) {
        return m.reply(`🌈 ¡La olla de oro se ha agotado! El evento de San Patricio ha finalizado. ¡Nos vemos el próximo año!`)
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

      return m.reply(`☘️ Ya has buscado en el trébol hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana hay una última oportunidad de encontrar oro!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (dia === 18) {
      coinsRecompensa = Math.floor(Math.random() * (1000000 - 300000 + 1)) + 300000
      xpRecompensa = Math.floor(Math.random() * (800 - 300 + 1)) + 300

      const frasesPostPatrick = [
        "¿Mucha cerveza ayer? Aquí tienes unas monedas para la recuperación.",
        "El arcoíris se desvanece, pero algo de oro quedó para ti.",
        "¡Último trébol de la suerte del año!",
        "La suerte de Irlanda te acompaña un día más."
      ]
      fraseAleatoria = frasesPostPatrick[Math.floor(Math.random() * frasesPostPatrick.length)]
    } else {
      coinsRecompensa = Math.floor(Math.random() * (6000000 - 3000000 + 1)) + 3000000
      xpRecompensa = Math.floor(Math.random() * (4000 - 2000 + 1)) + 2000

      const frasesPatrick = [
        "¡Has encontrado la olla de oro al final del arcoíris!",
        "¡Feliz San Patricio! Que tu día esté lleno de tréboles de cuatro hojas.",
        "¡Un duende te ha bendecido con una gran fortuna!",
        "¡Salud! Disfruta de este regalo especial de San Patricio."
      ]
      fraseAleatoria = frasesPatrick[Math.floor(Math.random() * frasesPatrick.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastStPatrickClaim = dia 

    const mensaje = `☘️ *${dia === 18 ? 'RESACA DE SAN PATRICIO' : 'SUERTE DE SAN PATRICIO'}* 🎩\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `🌈 _${dia === 18 ? '¡Hasta el próximo año!' : '¡Vuelve mañana para el cierre del arcoíris!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
