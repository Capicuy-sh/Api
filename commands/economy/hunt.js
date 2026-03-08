/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['hunt', 'cazar'],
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
    const remaining = (user.huntCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Tus armas están dañadas y necesitas descansar. Vuelve en *${msToTime(remaining)}*.`)

    const mensajesGanar = [
      `Cazas un jabalí gigante en el bosque profundo`, 
      `Atrapas una manada de ciervos plateados`, 
      `Logras abatir a un oso pardo que aterrorizaba la zona`, 
      `Capturas un ave fénix joven y vendes sus plumas`, 
      `Cazas un lobo alfa y cobras la recompensa del pueblo`, 
      `Encuentras el rastro de un tigre blanco y logras capturarlo`, 
      `Pescas un pez espada dorado de proporciones místicas`, 
      `Cazas una quimera menor que merodeaba las montañas`, 
      `Logras derribar a un bisonte de las estepas`, 
      `Atrapas una serpiente gigante de escamas de esmeralda`
    ]

    const mensajesPerder = [
      `La presa escapa y destroza tu arco en el proceso, pierdes`, 
      `Un oso te embosca por la espalda y te roba tus provisiones, pierdes`, 
      `Te quedas sin flechas en medio de la montaña y debes huir, pierdes`, 
      `Tu trampa falla y terminas atrapado tú mismo, pierdes`, 
      `Un grupo de lobos te rodea y te obliga a soltar tu bolsa de oro, pierdes`, 
      `Resbalas en el barranco mientras perseguías a un ciervo, pierdes`, 
      `La criatura resulta ser mucho más fuerte y te hiere gravemente, pierdes`, 
      `Tu pólvora se moja al cruzar el río y quedas indefenso, pierdes`, 
      `Un cazador rival te roba la presa y tus pertenencias, pierdes`, 
      `Te atacan hormigas carnívoras mientras acechabas y pierdes equipo, pierdes`
    ]

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * (15000 - 1000 + 1)) + 1000
    const success = Math.random() > 0.3
    user.huntCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      let finalMsg = `*¡CACERÍA EXITOSA!*\n\n${txt} *+$${amount.toLocaleString()} ${currency}*`

      if (Math.random() <= 0.02) {
        const bonusAmount = Math.floor(Math.random() * (18000 - 5000 + 1)) + 5000
        user.coins += bonusAmount
        finalMsg += `\n\n*¡AVISTAMIENTO MÍTICO!*\n¡Has cazado una criatura de leyenda! Vendes sus restos por: *+$${bonusAmount.toLocaleString()} ${currency}* extra.`
      }

      await m.reply(finalMsg)
    } else {
      const loss = Math.max(1000, Math.min(amount, (user.coins || 0)))
      user.coins = Math.max(0, (user.coins || 0) - loss)
      const txt = pickRandom(mensajesPerder)
      await m.reply(`*CACERÍA FALLIDA*\n\n${txt} *-$${loss.toLocaleString()} ${currency}*.`)
    }
  }
}

function msToTime(duration) {
  const minutes = Math.floor((duration / (1000 * 60)) % 60)
  const seconds = Math.floor((duration / 1000) % 60)
  return `${minutes}m y ${seconds}s`
}
