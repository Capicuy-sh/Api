/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['cgift', 'christmas', 'regalonavidad'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🎁 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth() 

    const esNavidad = mes === 11 && [24, 25, 26].includes(dia)

    if (!esNavidad) {
      return m.reply(`🎁 ¡Oh! El espíritu navideño solo aparece los días *24, 25 y 26 de diciembre*. ¡Vuelve en esas fechas!`)
    }

    if (user.lastChristmasClaim === dia) {
      if (dia === 26) {
        return m.reply(`🎅 ¡Ho Ho Ho! La Navidad ya ha finalizado, vuelve el próximo año para reclamar tus regalos.`)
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

      return m.reply(`🎅 Ya has reclamado tu regalo de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana habrá más sorpresas!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (dia === 26) {
      coinsRecompensa = Math.floor(Math.random() * (900000 - 200000 + 1)) + 200000
      xpRecompensa = Math.floor(Math.random() * (500 - 200 + 1)) + 200

      const frasesPostNavidad = [
        "¡Espero que hayas pasado una hermosa Navidad ayer! Aquí tienes un último detalle.",
        "¿Cómo estuvo ese festejo? ¡Espero que lo hayas pasado lindo! Un regalo de despedida.",
        "Pasó la Navidad, pero el espíritu sigue un poquito más.",
        "¡Qué linda Navidad pasamos! Disfruta de estas monedas sobrantes."
      ]
      fraseAleatoria = frasesPostNavidad[Math.floor(Math.random() * frasesPostNavidad.length)]
    } else {
      coinsRecompensa = Math.floor(Math.random() * (10000000 - 1000000 + 1)) + 1000000
      xpRecompensa = Math.floor(Math.random() * (6000 - 2000 + 1)) + 2000

      const frasesNavidenas = [
        "¡Que la magia de la Navidad ilumine tu corazón!",
        "¡Feliz Navidad! Que este regalo sea solo el comienzo de un gran día.",
        "¡Ho Ho Ho! Espero que pases unas fiestas increíbles.",
        "`S⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm` Te desea una muy Feliz Navidad."
      ]
      fraseAleatoria = frasesNavidenas[Math.floor(Math.random() * frasesNavidenas.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastChristmasClaim = dia 

    const mensaje = `🎁 *${dia === 26 ? 'RECUERDO DE NAVIDAD' : 'REGALO DE NAVIDAD'}* 🎄\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `🎅 _${dia === 26 ? '¡Nos vemos el próximo año!' : '¡Vuelve mañana para otro regalo!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
