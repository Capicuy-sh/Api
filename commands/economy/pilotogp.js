/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['pilotogp'],
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const botSettings = db.settings[botId]
    const chatData = db.chats[chatId]

    if (!m.isGroup) {
      return client.reply(m.chat, 'ꕥ Para poder correr una carrera debes ir a un grupo.', m)
    }

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    const user = db.users[m.sender]
    const cooldown = 10 * 60 * 1000
    const remaining = (user.pgpCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Debes esperar *${msToTime(remaining)}* para volver a la pista.`)

    const mensajesGanar = [
      `Ganas el Gran Premio de Mónaco en F1`, `Ganas el Gran Premio de Silverstone en F1`, `Ganas el Gran Premio de Bakú en F1`, `Tu equipo gana las 12h de LeMans`, `Tu equipo gana las 24h de LeMans`, `Tu equipo gana las 24h de Indianapolis`, `Ganas el Gran Premio de Buenos Aires en Turismo Carretera`, `Ganas el Gran Premio de Santa Fe en Turismo Carretera`, `Ganas el Gran Premio de Rio Negro en Turismo Carretera`, `Ganas el Gran Premio de Spielberg en MotoGP para KTM`, `Ganas el Gran Premio de LeMans en MotoGP para el equipo de fábrica`, `Ganas el Gran Premio de Termas de Río Hondo en MotoGP con Gresini Racing`, `Ganas el Gran Premio de Silverstone en MotoGP para Yamaha`, `Ganas el Gran Premio de Misano en MotoGP para Aprilia`, `Ganas el Gran Premio de Mugello en MotoGP para Ducati`
    ]

    const mensajesPerder = [
      `Se traba el DRS de tu monoplaza de F1, te retiras de la carrera, pierdes`, `Tu coche succiona una tapa de alcantarilla durante el F1 GP de Las Vegas, el monoplaza queda destrozado, pierdes`, `Pasas de largo la chicán en la recta de Monza, el monoplaza queda destrozado, pierdes`, `Chocas a 350km/h al final de la gran recta de LeMans, el coche queda hecho trizas, pierdes`, `Tu coche prototipo LeMans vuela por los aires a gran altura y te estrellas contra el suelo a gran velocidad, pierdes`, `Tu coche parte viela a las 22hs de las 24hs de LeMans, pierdes`, `Se te vuela el capot en plena recta de Rafaela en Turismo Carretera, el impacto te saca de pista y chocas contra un muro, pierdes`, `Toque en la chicana de Viedma, tu Falcon TC termina contra el paredón, pierdes`, `El motor del Chevy dice basta en la última vuelta de la serie de SuperTC2000, pierdes`,`Sufres un "highside" violento al salir de la curva 4, la moto queda destrozada, pierdes:`, `Pierdes el tren delantero de la moto en la frenada de San Donato y terminas en la grava, pierdes`, `Se te bloquea el freno delantero de la moto a 300km/h y sales despedido, pierdes`, `Contacto en la primera curva, te vas al suelo y la moto queda en llamas, pierdes`, `Un "chatter" insoportable te hace perder el control en la última curva de Jerez en MotoGP, pierdes`, `Te falla el 'holeshot device' en la salida, te embisten por detrás y quedas fuera del MotoGP, pierdes`
    ]

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * 50000) + 500
    const success = Math.random() > 0.3
    user.pgpCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      let mensajeFinal = `${txt} *$${amount.toLocaleString()} ${currency}*!`

      if (Math.random() <= 1/25) {
        const fastestLapBonus = 100000
        user.coins += fastestLapBonus
        mensajeFinal += `\n\n*¡VUELTA RÁPIDA!* 🏁\nHas marcado el mejor tiempo de la carrera: *+$${fastestLapBonus.toLocaleString()} ${currency}* extra.`
      }

      await m.reply(mensajeFinal)
    } else {
      const loss = Math.min(amount, (user.coins || 0))
      user.coins -= loss
      const txt = pickRandom(mensajesPerder)
      await m.reply(`${txt} *$${loss.toLocaleString()} ${currency}*.`)
    }
  }
}

function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60)
  const seconds = Math.floor((duration / 1000) % 60)
  return `${minutes}m y ${seconds}s`
}