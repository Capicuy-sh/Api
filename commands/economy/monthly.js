/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['monthly', 'mensual'],
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId]
    const monedas = botSettings.currency
    const chatData = db.chats[chatId]

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    const user = db.users[m.sender]
    
    if (!user.monthlyStreak) user.monthlyStreak = 0
    if (!user.lastMonthly) user.lastMonthly = 0

    const now = Date.now()
    const oneMonth = 30 * 24 * 60 * 60 * 1000
    const twoMonths = oneMonth * 2

    const timeSinceLast = now - user.lastMonthly

    if (timeSinceLast < oneMonth) {
      const tiempoRestante = msToTime(oneMonth - timeSinceLast)
      return m.reply(
        `✎ Debes esperar *${tiempoRestante}* para volver a reclamar tu recompensa mensual.`,
      )
    }

    let perdioRacha = false
    if (timeSinceLast > twoMonths && user.monthlyStreak > 0) {
      perdioRacha = true
      user.monthlyStreak = 0 
    }

    user.monthlyStreak += 1
    user.lastMonthly = now

    const recompensaCoins = calcularRecompensaMensual(user.monthlyStreak)
    const recompensaExp = Math.floor(Math.random() * 5000) + (user.monthlyStreak * 500)
    const siguienteRecompensa = calcularRecompensaMensual(user.monthlyStreak + 1)

    user.coins = (user.coins || 0) + recompensaCoins
    user.exp = (user.exp || 0) + recompensaExp

    const rachaExtra = user.monthlyStreak >= 6
      ? `\n> ☆ ¡Felicidades! Llevas *${user.monthlyStreak}* meses seguidos.`
      : ''

    const info = `☆ 𝖱𝖾𝖼𝗈𝗆𝗉𝖾𝗇𝗌𝖺 𝖬𝖾𝗇𝗌𝗎𝖺𝗅

> ✿ *Mes Actual ›* ${user.monthlyStreak}
> ✿ *Exp ›* +${recompensaExp.toLocaleString()}
> ⛁ *${monedas} ›* $${recompensaCoins.toLocaleString()}

> ◈ *Próximo Mes ›* $${siguienteRecompensa.toLocaleString()}${perdioRacha ? `\n\n> ⚠ *¡Perdiste tu racha anterior por inactividad!*` : ''}${rachaExtra}

${globalThis.dev || ''}`

    await client.sendMessage(
      chatId,
      {
        text: info,
        mentions: [],
      },
      { quoted: m },
    )
  },
};

function calcularRecompensaMensual(mes) {
  const base = 600000
  const incremento = 100000
  const maximo = 50000000
  const recompensa = base + (mes - 1) * incremento
  return Math.min(recompensa, maximo)
}

function msToTime(duration) {
  let seconds = Math.floor((duration / 1000) % 60),
    minutes = Math.floor((duration / (1000 * 60)) % 60),
    hours = Math.floor((duration / (1000 * 60 * 60)) % 24),
    days = Math.floor(duration / (1000 * 60 * 60 * 24))

  return `${days}d ${hours}h ${minutes}m ${seconds}s`
}
