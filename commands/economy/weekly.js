/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['weekly', 'semanal'],
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId]
    const monedas = botSettings.currency
    const chatData = db.chats[chatId]

    if (!m.isGroup) {
      return client.reply(m.chat, 'ꕥ Este comando solo puede ser utilizado en *Grupos*.', m)
    }

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    const user = db.users[m.sender]

    if (!user.weeklyStreak) user.weeklyStreak = 0
    if (!user.lastWeekly) user.lastWeekly = 0

    const now = Date.now()
    const oneWeek = 7 * 24 * 60 * 60 * 1000
    const twoWeeks = oneWeek * 2

    const timeSinceLast = now - user.lastWeekly

    if (timeSinceLast < oneWeek) {
      const tiempoRestante = msToTime(oneWeek - timeSinceLast)
      return m.reply(
        `✎ Debes esperar *${tiempoRestante}* para volver a reclamar tu recompensa semanal`,
      )
    }

    let perdioRacha = false
    if (timeSinceLast > twoWeeks && user.weeklyStreak > 0) {
      perdioRacha = true
      user.weeklyStreak = 0 
    }

    user.weeklyStreak += 1
    user.lastWeekly = now

    const recompensaCoins = calcularRecompensaSemanal(user.weeklyStreak)
    const recompensaExp = Math.floor(Math.random() * 5000) + (user.weeklyStreak * 500)
    const siguienteRecompensa = calcularRecompensaSemanal(user.weeklyStreak + 1)

    user.coins = (user.coins || 0) + recompensaCoins
    user.exp = (user.exp || 0) + recompensaExp

    const rachaExtra = user.weeklyStreak >= 4
      ? `\n> ☆ ¡Felicidades! Llevas *${user.weeklyStreak}* semanas seguidas.`
      : ''

    const info = `☆ 𝖱𝖾𝖼𝗈𝗆𝗉𝖾𝗇𝗌𝖺 𝖲𝖾𝗆𝖺𝗇𝖺𝗅

> ✿ *Semana Actual ›* ${user.weeklyStreak}
> ✿ *Exp ›* +${recompensaExp.toLocaleString()}
> ⛁ *${monedas} ›* $${recompensaCoins.toLocaleString()}

> ◈ *Semana próxima ›* $${siguienteRecompensa.toLocaleString()}${perdioRacha ? `\n\n> ⚠ *¡Perdiste tu racha por inactividad!*` : ''}${rachaExtra}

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

function calcularRecompensaSemanal(semana) {
  const base = 150000
  const incremento = 50000
  const maximo = 10000000
  const recompensa = base + (semana - 1) * incremento
  return Math.min(recompensa, maximo)
}

function msToTime(duration) {
  let seconds = Math.floor((duration / 1000) % 60),
    minutes = Math.floor((duration / (1000 * 60)) % 60),
    hours = Math.floor((duration / (1000 * 60 * 60)) % 24),
    days = Math.floor(duration / (1000 * 60 * 60 * 24))

  return `${days}d ${hours}h ${minutes}m ${seconds}s`
}