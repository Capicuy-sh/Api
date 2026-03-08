/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['chulo', 'pimp'],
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
    const remaining = (user.chuloCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Tus trabajadores están ocupados. Vuelve a cobrar en *${msToTime(remaining)}*.`)

    const mensajesGanar = [
      "Tus chicas tuvieron una noche movida en el club",
      "Cobras la comisión semanal a los trabajadores del barrio",
      "Un cliente VIP dejó una propina generosa en tu local",
      "Extendiste tu territorio a la zona norte y las ganancias subieron",
      "Tu mejor trabajadora consiguió un contrato exclusivo con el admin",
      "Pusiste en su lugar a un cliente problemático y te pagó el doble",
      "El negocio de masajes 'con final feliz' fue todo un éxito hoy",
      "Tus subordinados te traen el porcentaje de las calles",
      "Un jeque árabe visitó tu club y tiró billetes por todos lados",
      "Hackeaste el OnlyFans de la competencia y desviaste fondos",
      "Tus chicas de alquiler para eventos fueron contratadas por un millonario"
    ]

    const mensajesPerder = [
      "La policía clausuró uno de tus locales clandestinos",
      "Uno de tus trabajadores se escapó con la recaudación del día",
      "Una redada de narcóticos te obligó a pagar sobornos caros",
      "La competencia te quemó el club principal",
      "Un cliente se fue sin pagar y tus matones no pudieron alcanzarlo",
      "Te denunciaron por proxenetismo y tuviste que pagar fianza",
      "Tus trabajadores hicieron huelga exigiendo mejores condiciones",
      "Perdiste una apuesta de alto riesgo en una pelea de gallos en el club"
    ]

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * 25000) + 5000
    const success = Math.random() > 0.3
    user.chuloCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      await m.reply(`*¡NEGOCIO REDONDO!*\n\n${txt}, recolectaste *$${amount.toLocaleString()} ${currency}*!`)
    } else {
      const loss = Math.min(amount, (user.coins || 0))
      user.coins -= loss
      const txt = pickRandom(mensajesPerder)
      await m.reply(`*PROBLEMAS EN LA CALLE*\n\n${txt}, perdiste *$${loss.toLocaleString()} ${currency}*.`)
    }
  }
}

function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60)
  const seconds = Math.floor((duration / 1000) % 60)
  return `${minutes}m y ${seconds}s`
}
