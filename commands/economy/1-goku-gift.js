/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['gkgift', 'goku'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🐉 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()

    const esGokuDay = mes === 4 && [9, 10].includes(dia)

    if (!esGokuDay) {
      return m.reply(`☁️ ¡El camino de la serpiente es largo! El Día de Goku es el *9 de mayo*. ¡Vuelve en esa fecha!`)
    }

    if (user.lastGokuDayClaim === dia) {
      if (dia === 10) {
        return m.reply(`✨ ¡Gracias por reunir las Esferas del Dragón! El evento ha finalizado. ¡Nos vemos el próximo año!`)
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

      return m.reply(`🧡 Ya has recibido tu entrenamiento de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana habrá una última semilla del ermitaño!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (dia === 10) {
      coinsRecompensa = Math.floor(Math.random() * (1500000 - 600000 + 1)) + 600000
      xpRecompensa = Math.floor(Math.random() * (1000 - 500 + 1)) + 500

      const frasesPostGoku = [
        "¿Te quedaste sin energía ayer? ¡Toma esta semilla del ermitaño!",
        "Shenlong dejó un último deseo para los que llegaron tarde.",
        "Un pequeño extra antes de que la nube voladora se marche.",
        "¡Tu nivel de pelea sigue siendo impresionante! Aquí tienes un detalle."
      ]
      fraseAleatoria = frasesPostGoku[Math.floor(Math.random() * frasesPostGoku.length)]
    } else {
      coinsRecompensa = Math.floor(Math.random() * (8000000 - 4000000 + 1)) + 4000000
      xpRecompensa = Math.floor(Math.random() * (6000 - 3000 + 1)) + 3000

      const frasesGoku = [
        "¡FELIZ GOKU DAY! Has elevado tu Ki al máximo.",
        "¡Has reunido las 7 Esferas del Dragón! Shenlong te concede este botín.",
        "¡Hola, soy Goku! Come mucho y entrena duro con este regalo.",
        "¡Kame Hame Ha! Has desbloqueado una fortuna legendaria.",
        "En Japón el 9 de Mayo se escribe 05/09, por eso es el día de Gokú.",
        "En japonés el 5 se dice Go y el 9 Ku, así que 5 9 se pronuncia Goku."
      ]
      fraseAleatoria = frasesGoku[Math.floor(Math.random() * frasesGoku.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastGokuDayClaim = dia 

    const mensaje = `🏮 *${dia === 10 ? 'RECUERDO SAIYAN' : 'DÍA DE GOKU'}* 🐉\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `🔥 _${dia === 10 ? '¡Hasta el próximo año!' : '¡Vuelve mañana para el último deseo!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
