/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

const findCharacterByName = (name, characters) => {
  return (characters || []).find((p) => p.name?.toLowerCase() === name.toLowerCase())
}

export default {
  command: ['trade', 'cambiar', 'accept', 'aceptar'],
  category: 'gacha',
  run: async (client, m, args, command, text, prefix) => {
    const db = global.db.data
    const chatId = m.chat
    const userId = m.sender
    const chatData = db.chats[chatId] || {}

    if (chatData.adminonly || !chatData.gacha)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    if (['accept', 'aceptar'].includes(command)) {
      const intercambio = chatData.intercambios?.find(
        (i) => i.expiracion > Date.now() && i.destinatario === userId
      )

      if (!intercambio) return m.reply('✎ No tienes ninguna solicitud de intercambio activa dirigida a ti.')

      const solicitanteGlobal = db.users[intercambio.solicitante]
      const destinatarioGlobal = db.users[intercambio.destinatario]

      if (!solicitanteGlobal || !destinatarioGlobal) 
        return m.reply('《✧》 Error: Uno de los usuarios no existe en la base de datos.')

      const solicitanteChars = solicitanteGlobal.characters || []
      const destinatarioChars = destinatarioGlobal.characters || []

      const tieneChar1 = solicitanteChars.some(c => c.name === intercambio.personaje1.name)
      const tieneChar2 = destinatarioChars.some(c => c.name === intercambio.personaje2.name)

      if (!tieneChar1 || !tieneChar2) {
         chatData.intercambios = chatData.intercambios.filter((i) => i !== intercambio)
         chatData.timeTrade = 0
         return m.reply('《✧》 El intercambio falló: uno de los personajes ya no está en el inventario de su dueño.')
      }

      solicitanteGlobal.characters = [
        ...solicitanteChars.filter((c) => c.name !== intercambio.personaje1.name),
        { ...intercambio.personaje2 } 
      ]

      destinatarioGlobal.characters = [
        ...destinatarioChars.filter((c) => c.name !== intercambio.personaje2.name),
        { ...intercambio.personaje1 } 
      ]

      chatData.intercambios = chatData.intercambios.filter((i) => i !== intercambio)
      chatData.timeTrade = 0

      const nameDest = destinatarioGlobal.name || userId.split('@')[0]
      const nameSol = solicitanteGlobal.name || intercambio.solicitante.split('@')[0]

      return client.sendMessage(chatId, { 
        text: `ꕥ *Intercambio Realizado (✿❛◡❛)*\n\n` +
             `✎ *${intercambio.personaje1.name}* ➔ *${nameDest}*\n` +
             `✎ *${intercambio.personaje2.name}* ➔ *${nameSol}*` 
      }, { quoted: m })
    }

    if (chatData.timeTrade && chatData.timeTrade - Date.now() > 0)
      return m.reply('《✧》 Ya hay un intercambio en curso en este grupo. Espera a que termine.')

    const partes = args.join(' ').split('/').map((s) => s.trim())

    if (partes.length !== 2)
      return m.reply(`✎ Uso: *${prefix}${command} Tu waifu / Waifu del otro*`)

    const [p1Nombre, p2Nombre] = partes
    const userGlobal = db.users[userId]
    const personaje1 = findCharacterByName(p1Nombre, userGlobal?.characters)

    if (!personaje1) return m.reply(`《✧》 No tienes a *${p1Nombre}* en tu harem.`)

    let personaje2UserId = null
    let personaje2 = null

    for (const [id, uData] of Object.entries(db.users)) {
      const found = findCharacterByName(p2Nombre, uData.characters)
      if (found) {
        personaje2UserId = id
        personaje2 = found
        break
      }
    }

    if (!personaje2) return m.reply(`《✧》 No se encontró al dueño de *${p2Nombre}*.`)
    if (personaje2UserId === userId) return m.reply(`《✧》 No puedes intercambiar contigo mismo.`)

    if (!chatData.intercambios) chatData.intercambios = []
    
    const nuevaSolicitud = {
      solicitante: userId,
      personaje1,
      personaje2,
      destinatario: personaje2UserId,
      expiracion: Date.now() + 60000,
    }

    chatData.intercambios.push(nuevaSolicitud)
    chatData.timeTrade = nuevaSolicitud.expiracion

    const name1 = userGlobal?.name || userId.split('@')[0]

    const solicitudMessage = `❀ *Solicitud de Intercambio* ❀\n\n` +
      `@${personaje2UserId.split('@')[0]}, *${name1}* quiere hacer un trato:\n\n` +
      `› Das: *${personaje2.name}*\n` +
      `› Recibes: *${personaje1.name}*\n\n` +
      `> ꕥ Escribe › *${prefix}accept* o *${prefix}aceptar*\n` +
      `> ⴵ Tienes 60 segundos.`

    await client.sendMessage(
      chatId,
      { text: solicitudMessage, mentions: [userId, personaje2UserId] },
      { quoted: m }
    )
  }
}
