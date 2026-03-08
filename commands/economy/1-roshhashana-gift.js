/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['roshhashana', 'rhgift'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🍎 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()
    const esRoshHashana = mes === 8 && [22, 23].includes(dia)

    if (!esRoshHashana) {
      return m.reply(`🍯 El dulce año nuevo aún no llega. Vuelve el *22 y 23 de septiembre* para celebrar Rosh Hashaná.`)
    }

    if (user.lastRoshClaim === dia) {
      if (dia === 23) {
        return m.reply(`✨ ¡Shaná Tová! El evento ha finalizado. ¡Que tengas un año inscrito en el libro de la vida!`)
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

      return m.reply(`🍎 Ya has recibido tu bendición de hoy.\n\n⌛ *Vuelve en:* ${tiempoEspera}\n¡Mañana habrá un último regalo dulce!`)
    }

    let coinsRecompensa, xpRecompensa, fraseAleatoria;
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    if (dia === 23) {
      coinsRecompensa = Math.floor(Math.random() * (2000000 - 800000 + 1)) + 800000
      xpRecompensa = Math.floor(Math.random() * (1200 - 600 + 1)) + 600

      const frasesPostRosh = [
        "Que la dulzura de la miel te acompañe todo el año.",
        "Último regalo de Rosh Hashaná. ¡Que sea un año de éxitos!",
        "El Shofar ha sonado una vez más para traerte fortuna.",
        "¡Shaná Tová Umetuká! Un regalo final para tu cuenta."
      ]
      fraseAleatoria = frasesPostRosh[Math.floor(Math.random() * frasesPostRosh.length)]
    } else {
      coinsRecompensa = Math.floor(Math.random() * (7000000 - 3000000 + 1)) + 3000000
      xpRecompensa = Math.floor(Math.random() * (5000 - 2000 + 1)) + 2000

      const frasesRosh = [
        "¡Shaná Tová! Que seas inscrito en el libro de la vida con mucha fortuna.",
        "¡Has recibido un regalo tan dulce como una manzana con miel!",
        "Que este nuevo año traiga abundancia a tu inventario.",
        "¡Celebrando el Año Nuevo Judío! Toma esta gran recompensa."
      ]
      fraseAleatoria = frasesRosh[Math.floor(Math.random() * frasesRosh.length)]
    }

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastRoshClaim = dia 

    const mensaje = `🍎 *${dia === 23 ? 'DULCE RECUERDO' : 'ROSH HASHANÁ'}* 🍯\n\n` +
      `${fraseAleatoria}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `✨ _${dia === 23 ? '¡Hasta el próximo año!' : '¡Vuelve mañana para más dulzura!'}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
