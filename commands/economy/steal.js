import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
  command: ['steal', 'rob', 'robar'],
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId]
    const monedas = botSettings.currency
    const chatData = db.chats[chatId]

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const mentioned = m.mentionedJid || []
    const who2 = mentioned[0] || (m.quoted ? m.quoted.sender : null)
    const target = await resolveLidToRealJid(who2, client, m.chat);

    if (!who2 || target === m.sender)
      return m.reply(`《✧》 Debes mencionar a quien quieras robarle *${monedas}*.`)

    const senderData = db.users[m.sender]
    const targetData = db.users[target]

    if (!targetData) return m.reply('《✧》 El usuario mencionado no está registrado.')

    if ((targetData.coins || 0) < 50)
      return m.reply(`《✧》 *@${target.split('@')[0]}* no tiene suficiente *${monedas}* para robarle.`, { mentions: [target] })

    const remainingTime = (senderData.roboCooldown || 0) - Date.now()
    if (remainingTime > 0)
      return m.reply(`ꕥ Debes esperar *${msToTime(remainingTime)}* antes de robar nuevamente.`)

    senderData.roboCooldown = Date.now() + 30 * 60 * 1000 

    const cantidadRobada = Math.min(Math.floor(Math.random() * 5000) + 50, targetData.coins)
    senderData.coins = (senderData.coins || 0) + cantidadRobada
    targetData.coins -= cantidadRobada

    await client.sendMessage(chatId, {
        text: `ꕥ Le robaste *$${cantidadRobada.toLocaleString()} ${monedas}* a *@${target.split('@')[0]}*.`,
        mentions: [target]
    }, { quoted: m })
  }
}

function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60)
  const seconds = Math.floor((duration / 1000) % 60)
  return `${minutes} m y ${seconds} s`
}
