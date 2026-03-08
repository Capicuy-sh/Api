/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['resetcooldown', 'resettimers', 'resettimer'],
  isOwner: true,
  category: 'rpg',
  run: async (client, m, args, command) => {
    const db = global.db.data
    const chatId = m.chat

    let who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.sender

    if (!db.users[who]) {
      return m.reply(`《✧》 El usuario no tiene datos en la economía.`)
    }

    const user = db.users[who]
    const name = user.name || who.split('@')[0]

    const timerKeys = {
      'steal': ['roboCooldown'],
      'ppt': ['pptCooldown'],
      'work': ['workCooldown'],
      'slut': ['slutCooldown'],
      'crime': ['crimeCooldown'],
      'mine': ['mineCooldown'],
      'ritual': ['ritualCooldown'],
      'veterinario': ['veterinarioCooldown'],
      'sicario': ['sicarioCooldown'],
      'pilotogp': ['pgpCooldown'],
      'medico': ['medicoCooldown'],
      'forge': ['forgeCooldown'],
      'talar': ['cutCooldown'],
      'piloto': ['pilotoCooldown'],
      'chulo': ['chuloCooldown'],
      'explorar': ['exploreCooldown'],
      'cazar': ['huntCooldown'],
      'mazmorra': ['dungeonCooldown'],
      'aventura': ['adventureCooldown'],
      'daily': ['lastDaily'],
      'weekly': ['lastWeekly'],
      'monthly': ['lastMonthly'],
      'dicevip': ['lastdicevip'],
      'crash': ['lastcrash'],
      'roll': ['rwCooldown'],
      'claim': ['buyCooldown'],
      'vote': ['voteCooldown']
    }

    // --- VARIANTE: RESETEO INDIVIDUAL (#resettimer <nombre>) ---
    if (command === 'resettimer') {
      const type = args[0]?.toLowerCase()
      if (!type || !timerKeys[type]) {
        return m.reply(`*⚠️ Especifica un timer válido:*\n\n${Object.keys(timerKeys).join(', ')}`)
      }

      timerKeys[type].forEach(key => user[key] = 0)
      return m.reply(`ꕥ Se ha reiniciado el timer *${type.toUpperCase()}* para @${who.split('@')[0]}`, null, { mentions: [who] })
    }

    user.lastDaily = 0
    user.lastWeekly = 0
    user.lastMonthly = 0
    user.lastdicevip = 0
    user.lastcrash = 0
    user.roboCooldown = 0 
    user.pptCooldown = 0 
    user.workCooldown = 0
    user.slutCooldown = 0
    user.crimeCooldown = 0
    user.mineCooldown = 0
    user.ritualCooldown = 0
    user.veterinarioCooldown = 0
    user.sicarioCooldown = 0
    user.pgpCooldown = 0
    user.medicoCooldown = 0
    user.forgeCooldown = 0
    user.cutCooldown = 0
    user.pilotoCooldown = 0
    user.chuloCooldown = 0
    user.exploreCooldown = 0
    user.huntCooldown = 0
    user.dungeonCooldown = 0
    user.adventureCooldown = 0

    user.rwCooldown = 0
    user.buyCooldown = 0
    user.voteCooldown = 0

    const mensaje = `*ⴵ Todos los Timers Reiniciados*\n\n` +
      `Se han restablecido los tiempos globales para:\n` +
      `@${who.split('@')[0]}\n\n` +
      `• *Einfo:* RPG, Comandos, Premium y Crash.\n` +
      `• *Ginfo:* Roll, Claim y Vote.\n\n` +
      `> ¡El usuario ya no tiene esperas activas!`

    await client.sendMessage(chatId, {
      text: mensaje,
      mentions: [who]
    }, { quoted: m })
  }
}
