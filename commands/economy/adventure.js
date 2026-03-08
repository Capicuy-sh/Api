/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['aventura', 'adventure'],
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
    const remaining = (user.adventureCooldown || 0) - Date.now()
    const currency = botSettings.currency || 'Monedas'

    if (remaining > 0)
      return m.reply(`✿ Estás demasiado agotado por tu último viaje. Podrás salir de aventura en *${msToTime(remaining)}*.`)

    const mensajesGanar = [
      `Cruzas las Montañas Nevadas y encuentras un altar con ofrendas de oro`, 
      `Ayudas a una caravana de mercaderes y te recompensan generosamente`, 
      `Encuentras un oasis oculto en el desierto con tesoros enterrados`, 
      `Exploras una isla flotante y recolectas fragmentos de meteorito valiosos`, 
      `Escoltas a un príncipe a salvo y recibes una bolsa de joyas`, 
      `Descubres un valle de flores de cristal que brillan como diamantes`, 
      `Sobrevives a una tormenta mágica y encuentras restos de una civilización antigua`, 
      `Resuelves el acertijo de una esfinge y te otorga acceso a su cámara de oro`, 
      `Caminas por el Bosque de los Susurros y hallas una estatua de plata pura`, 
      `Llegas al fin del mundo y encuentras un cofre dejado por antiguos viajeros`
    ]

    const mensajesPerder = [
      `Un grupo de bandidos te asalta en el camino real, pierdes`, 
      `Te atrapa una tormenta de arena y pierdes parte de tu equipaje, pierdes`, 
      `Cruzas un puente podrido que colapsa con todas tus pertenencias, pierdes`, 
      `Un grupo de sirenas te encanta y te roban mientras duermes, pierdes`, 
      `Te enfermas de peste negra durante el viaje y pagas por medicina cara, pierdes`, 
      `Un gigante de las montañas te exige un tributo para dejarte pasar, pierdes`, 
      `Tu caballo muere de agotamiento y debes abandonar la carga pesada, pierdes`, 
      `Un espejismo te hace caminar en círculos gastando todos tus recursos, pierdes`, 
      `Te arrestan en una ciudad extranjera por no tener papeles y pagas fianza, pierdes`, 
      `Un rayo destruye tu mochila con todas las ganancias del día, pierdes`
    ]

    const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

    const amount = Math.floor(Math.random() * (15000 - 1000 + 1)) + 1000
    const success = Math.random() > 0.3
    user.adventureCooldown = Date.now() + cooldown

    if (success) {
      user.coins = (user.coins || 0) + amount
      const txt = pickRandom(mensajesGanar)
      let finalMsg = `${txt} *+$${amount.toLocaleString()} ${currency}*`

      if (Math.random() <= 0.02) {
        const bonusAmount = Math.floor(Math.random() * (18000 - 5000 + 1)) + 5000
        user.coins += bonusAmount
        finalMsg += `\n\n*¡DESCUBRIMIENTO ÉPICO!*\n¡Has encontrado una Reliquia Ancestral perdida! Un coleccionista te paga: *+$${bonusAmount.toLocaleString()} ${currency}* extra.`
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
