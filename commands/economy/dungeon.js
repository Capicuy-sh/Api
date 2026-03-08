/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['mazmorra', 'dungeon'],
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
    const remaining = (user.dungeonCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Tus heridas aún no sanan. Podrás volver a la mazmorra en *${msToTime(remaining)}*.`)

    const mensajesGanar = [
      `Derrotas a un Caballero Oscuro y saqueas su armadura de oro`, 
      `Limpias una sala llena de esqueletos y encuentras un cofre antiguo`, 
      `Vences a una Hidra en las profundidades y recolectas sus escamas valiosas`, 
      `Atraviesas un pasadizo secreto que lleva a la tesorería del castillo`, 
      `Logras sobrevivir a una horda de orcos y te llevas su botín de guerra`, 
      `Encuentras una reliquia bendita en el altar de una cripta olvidada`, 
      `Derrotas a un Mímico que pretendía engañarte y te quedas con su oro`, 
      `Exploras las catacumbas y desentierras un cáliz de diamantes`, 
      `Vences al Gran Golem de piedra que custodiaba la salida`, 
      `Rescatas los suministros de una expedición fallida anterior`
    ]

    const mensajesPerder = [
      `Un grupo de goblins te embosca en la oscuridad, pierdes`, 
      `Caes en un pozo lleno de ácido y dañas tu equipo, pierdes`, 
      `Un dragón joven protege su nido y te obliga a soltar tu oro para escapar, pierdes`, 
      `Te quedas atrapado en una trampa de tiempo y mueres de hambre, pierdes`, 
      `Un nigromante maldice tu bolsa de dinero y se desvanece, pierdes`, 
      `La estructura del calabozo colapsa y pierdes tus pertenencias en el derrumbe, pierdes`, 
      `Un espectro drena tu energía vital y te roba tus riquezas, pierdes`, 
      `Bebes una poción que resultó ser veneno y debes pagar por la cura, pierdes`, 
      `Un ladrón de sombras te corta la bolsa mientras dormías en una zona segura, pierdes`, 
      `Te pierdes en el laberinto infinito y debes pagar a un guía para salir, pierdes`
    ]

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * (15000 - 1000 + 1)) + 1000
    const success = Math.random() > 0.3
    user.dungeonCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      let finalMsg = `${txt} *+$${amount.toLocaleString()} ${currency}*`

      if (Math.random() <= 0.02) {
        const bonusAmount = Math.floor(Math.random() * (18000 - 5000 + 1)) + 5000
        user.coins += bonusAmount
        finalMsg += `\n\n*¡BOTÍN DE JEFE!*\n¡Has derrotado al Guardián de la Mazmorra! Encontraste un objeto legendario: *+$${bonusAmount.toLocaleString()} ${currency}* extra.`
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
