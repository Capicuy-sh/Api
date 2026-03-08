/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['explorar', 'explore'],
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
    const cooldown = 10 * 60 * 1000
    const remaining = (user.exploreCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Debes descansar de tu última expedición. Vuelve en *${msToTime(remaining)}*.`)

    const mensajesGanar = [
  "Logras triangular con éxito la posición de una cumbre olvidada.",
  "Completas el levantamiento topográfico de un valle sin registrar.",
  "Encuentras un hito geodésico antiguo que confirma tus mediciones.",
  "Tu mapa del archipiélago es vendido a la Real Sociedad Geográfica.",
  "Descubres un paso de montaña que no figuraba en ninguna carta náutica.",
  "Finalizas el trazado de las cuevas con una precisión milimétrica.",
  "Identificas una anomalía magnética que revela un nuevo yacimiento.",
  "Tus cálculos de altitud son exactos; has corregido errores de siglos.",
  "Logras documentar el curso exacto de un río subterráneo.",
  "Un gremio de navegantes premia tu nueva carta de corrientes marinas."
];


    const mensajesPerder = [
  "Un error de cálculo en el azimut te deja varado en terreno pantanoso.",
  "La humedad extrema descalibra tu teodolito; pierdes días de trabajo.",
  "Una tormenta de arena borra las señales de referencia del terreno.",
  "Se rompe el cristal de tu brújula maestra y pierdes el rumbo.",
  "Tus anotaciones de campo se vuelven ilegibles tras caer al río.",
  "Un error de escala en tu plano hace que pierdas el rastro del campamento.",
  "La densa nubosidad impide la observación astral para fijar tu posición.",
  "Confundes un espejismo con un accidente geográfico y agotas tus recursos.",
  "Un desprendimiento de rocas destruye tus trípodes y herramientas de medición.",
  "El magnetismo de la zona vuelve locas tus agujas, invalidando el mapa."
];

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * (15000 - 1000 + 1)) + 1000
    const success = Math.random() > 0.3
    user.exploreCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      let finalMsg = `${txt} *+$${amount.toLocaleString()} ${currency}*`

      if (Math.random() <= 0.02) {
        const bonusAmount = Math.floor(Math.random() * (18000 - 5000 + 1)) + 5000
        user.coins += bonusAmount
        finalMsg += `\n\n*¡HALLAZGO LEGENDARIO!*\nEncontraste un objeto raro y valioso: *+$${bonusAmount.toLocaleString()} ${currency}* extra.`
      }

      await m.reply(finalMsg)
    } else {
      const loss = Math.max(1000, Math.min(amount, (user.coins || 0)))
      user.coins = Math.max(0, (user.coins || 0) - loss)
      const txt = pickRandom(mensajesPerder)
      await m.reply(`${txt} *-$${loss.toLocaleString()} ${currency}*.`)
    }
  }
}

function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60)
  const seconds = Math.floor((duration / 1000) % 60)
  return `${minutes}m y ${seconds}s`
}
