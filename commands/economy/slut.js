/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['prostituirse', 'slut'],
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId]
    const chatData = db.chats[chatId]

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    const user = db.users[m.sender]
    const cooldown = 5 * 60 * 1000
    const remaining = (user.slutCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Debes esperar *${msToTime(remaining)}* para volver al club.`)

    const mensajesGanar = [
      "¡Tuviste una gran noche!",
      "Le acaricias el pene a un cliente habitual",
      "El admin se viene en tu boca",
      "El admin te manosea las tetas",
      "Te vistieron de neko kawaii en público",
      "Te haces la Loli del admin por un día",
      "Te dejas manosear por un extraño por dinero",
      "Eres la maid del admin por un día",
      "Un gay te paga para que lo hagas con él",
      "Tu SuggarMommy muere y te deja herencia",
      "Tu SuggarDaddy muere y te deja herencia",
      "Dejaste que un extraño te toque el culo por dinero",
      "Alguien te pone una correa y eres su mascota sexual por una hora",
      "Te vistieron de colegiala en público",
      "Te vistieron de milf en público",
      "Los integrantes del grupo te usaron como saco de cum",
      "Eres la perra de los admins por un día",
      "Unos Aliens te secuestraron y te usaron cómo objeto sexual",
      "Un enano se culió tu pierna"
    ]

    const mensajesPerder = [
      "La policía hizo una redada",
      "Intentaste cobrarle al cliente equivocado y te denunciaron",
      "El admin te bloqueó después del servicio",
      "Te disfrazaste sin que nadie te pagara",
      "La SuggarMommy te dejó por una waifu nueva",
      "Un extraño te robó el cosplay antes del evento",
      "Te manosearon sin pagar nada",
      "El gay se arrepintió en el último segundo",
      "Los Aliens te devolvieron con trauma"
    ]

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * 5000) + 500
    const success = Math.random() > 0.3
    user.slutCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      await m.reply(`${txt}, ganaste *$${amount.toLocaleString()} ${currency}*!`)
    } else {
      const loss = Math.min(amount, (user.coins || 0))
      user.coins -= loss
      const txt = pickRandom(mensajesPerder)
      await m.reply(`${txt}, perdiste *$${loss.toLocaleString()} ${currency}*.`)
    }
  }
}

function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60)
  const seconds = Math.floor((duration / 1000) % 60)
  return `${minutes}m y ${seconds}s`
}