export default {
  command: ['bluff'],
  category: 'rpg',
  run: async (client, m, args, command, text, prefix) => {

    const db = global.db.data
    const user = db.users[m.sender]
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const monedas = db.settings[botId]?.currency || 'Coins'
    const now = Date.now()

    // ───── AYUDA ─────
    if (!args[0]) {
      return m.reply(
`🎭 *BLUFF – Juego de Engaño*

📌 *Cómo jugar*
• ${prefix}bluff <cantidad>
• 50% el bot te cree → ganas x2
• 50% no te cree → pierdes la apuesta

💰 *Límites*
• Normal: 4,000
• VIP: 20,000
• SuperVIP: 80,000
• UltraVIP: 250,000

📍 Ejemplo:
${prefix}bluff 1500`
      )
    }

    let apuesta = parseInt(args[0])
    if (isNaN(apuesta) || apuesta <= 0)
      return m.reply('✘ Ingresa una cantidad válida.')

    if ((user.coins || 0) < apuesta)
      return m.reply('✘ No tienes suficientes monedas.')

    // ───── DETECTAR RANGO ACTIVO ─────
    let limite = 4000
    let rango = 'Usuario Normal'

    if (user.ultraVip && user.ultraVip > now) {
      limite = 250000
      rango = 'UltraVIP'
    } else if (user.superVip && user.superVip > now) {
      limite = 80000
      rango = 'SuperVIP'
    } else if (user.vip && user.vip > now) {
      limite = 20000
      rango = 'VIP'
    }

    if (apuesta > limite) {
      return m.reply(
`✘ *Límite excedido*

👤 Rango: ${rango}
💰 Límite máximo: ${limite.toLocaleString()} ${monedas}`
      )
    }

    // ───── LÓGICA DEL BLUFF ─────
    const gana = Math.random() < 0.5

    if (gana) {
      user.coins += apuesta
      return m.reply(
`🎭 *BLUFF EXITOSO*
El bot te creyó 😏

👤 Rango: ${rango}
💸 Apostaste: ${apuesta.toLocaleString()}
🏆 Ganancia: ${(apuesta * 2).toLocaleString()} ${monedas}`
      )
    } else {
      user.coins -= apuesta
      return m.reply(
`🎭 *BLUFF FALLIDO*
El bot no te creyó 🤨

👤 Rango: ${rango}
💸 Perdiste: ${apuesta.toLocaleString()} ${monedas}`
      )
    }
  }
}