/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['pgift', 'easteregg', 'pascuas'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🐰 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()

    const esPascuas = (mes === 2 && dia >= 29) || (mes === 3 && dia <= 5)

    if (!esPascuas) {
      return m.reply(`🥚 ¡Ups! Los huevos de pascua están escondidos. Vuelve entre el *29 de marzo y el 5 de abril*.`)
    }

    if (user.lastEasterClaim === `${dia}/${mes}`) {
      if (mes === 3 && dia === 5) {
        return m.reply(`🐰 ¡Has encontrado todos los huevos este año! El evento de Pascuas ha finalizado. ¡Nos vemos el próximo año!`)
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

      return m.reply(`🥚 Ya has reclamado tu huevo de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana habrá otro escondido!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    coinsRecompensa = Math.floor(Math.random() * (4000000 - 1500000 + 1)) + 1500000
    xpRecompensa = Math.floor(Math.random() * (2500 - 1000 + 1)) + 1000

    const frasesPascuas = [
      "¡Has encontrado un huevo de chocolate gigante lleno de monedas!",
      "¡El conejo de pascua te ha dejado un detalle especial!",
      "¡Qué suerte! Este huevo tenía una recompensa increíble.",
      "¡Felices Pascuas! Disfruta de este regalo que estaba escondido para ti.",
      "Un dulce regalo para endulzar tu aventura en el RPG."
    ]
    fraseAleatoria = frasesPascuas[Math.floor(Math.random() * frasesPascuas.length)]

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastEasterClaim = `${dia}/${mes}` 

    const mensaje = `🐰 *REGALO DE PASCUAS* 🥚\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `✨ _¡Sigue buscando, el evento termina el 5 de abril!_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
