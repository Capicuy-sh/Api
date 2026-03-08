/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['wkgift', 'wizardkings'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`👑 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth() 

    const esReyes = mes === 0 && [5, 6, 7].includes(dia)

    if (!esReyes) {
      return m.reply(`👑 ¡Oh! Los Reyes Magos solo aparecen los días *5, 6 y 7 de enero*. ¡Vuelve el próximo año!`)
    }

    if (user.lastReyesClaim === dia) {
      if (dia === 7) {
        return m.reply(`🐫 Los Reyes Magos ya se han marchado al Lejano Oriente. ¡Nos vemos el próximo año!`)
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

      return m.reply(`🐫 Ya has recibido tu regalo de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Aún queda magia por descubrir!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria, titulo;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (dia === 7) {
      titulo = 'RECUERDO DE LOS REYES'
      coinsRecompensa = Math.floor(Math.random() * (800000 - 300000 + 1)) + 300000
      xpRecompensa = Math.floor(Math.random() * (600 - 200 + 1)) + 200

      const frasesDespedida = [
        "Los camellos ya se ven a lo lejos, pero dejaron este último cofre para ti.",
        "¡Se acabó el Roscón! Pero aquí tienes unas monedas que quedaron en el zapato.",
        "Melchor, Gaspar y Baltasar ya regresan a casa, ¡nos vemos el año que viene!",
        "La magia se desvanece... ¡pero nos dejaron un último regalo de despedida!"
      ]
      fraseAleatoria = frasesDespedida[Math.floor(Math.random() * frasesDespedida.length)]

    } else if (dia === 6) {
      titulo = 'REGALO DE REYES MAGOS'
      coinsRecompensa = Math.floor(Math.random() * (12000000 - 2000000 + 1)) + 2000000
      xpRecompensa = Math.floor(Math.random() * (8000 - 3000 + 1)) + 3000

      const frasesReyes = [
        "¡Melchor, Gaspar y Baltasar han dejado esto en tus zapatos!",
        "¡La estrella de Belén te ha guiado hasta este gran botín!",
        "¡Feliz Día de Reyes! Disfruta de este regalo real.",
        "`S⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm` te desea un mágico Día de Reyes."
      ]
      fraseAleatoria = frasesReyes[Math.floor(Math.random() * frasesReyes.length)]

    } else {
      titulo = 'VÍSPERA DE REYES'
      coinsRecompensa = Math.floor(Math.random() * (5000000 - 1000000 + 1)) + 1000000
      xpRecompensa = Math.floor(Math.random() * (4000 - 1500 + 1)) + 1500

      const frasesVispera = [
        "¡Ya se acercan los camellos! Aquí tienes un adelanto de los Magos de Oriente.",
        "¿Dejaste pasto y agua? Los Reyes te envían esta recompensa anticipada.",
        "La magia de los Reyes Magos está por comenzar.",
        "¡Casi es hora de abrir los regalos!"
      ]
      fraseAleatoria = frasesVispera[Math.floor(Math.random() * frasesVispera.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastReyesClaim = dia 

    const mensaje = `👑 *${titulo}* 🐫\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `✨ _${dia === 7 ? '¡Buen viaje a sus majestades!' : '¡Disfruta de la magia!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
