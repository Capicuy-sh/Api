/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['economyinfo', 'einfo'],
  isGroup: true,
  category: 'rpg',
  run: async (client, m) => {
    const db = global.db.data
    const chatId = m.chat
    const botId = client.user.id.split(':')[0] + "@s.whatsapp.net"
    const chatData = db.chats[chatId] || {}

    if (!m.isGroup) {
      return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.')
    }

    if (chatData.adminonly || !chatData.rpg)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)

    if (!db.users[m.sender]) {
       return m.reply(`《✧》 Aún no tienes datos en la economía. ¡Usa un comando para empezar!`)
    }

    const user = db.users[m.sender]
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    const DICE_VIP_COOLDOWN = 60 * 60 * 1000 
    const CRASH_COOLDOWN = 30 * 60 * 1000 

    let rangeName = 'Normal'
    let rangeTime = 0

    if (user.ultraVip > now) {
      rangeName = 'UltraVIP'
      rangeTime = user.ultraVip - now
    } else if (user.superVip > now) {
      rangeName = 'SuperVIP'
      rangeTime = user.superVip - now
    } else if (user.vip > now) {
      rangeName = 'VIP'
      rangeTime = user.vip - now
    }

    const cooldowns = {
      crime: Math.max(0, (user.crimeCooldown || 0) - now),
      mine: Math.max(0, (user.mineCooldown || 0) - now),
      ritual: Math.max(0, (user.ritualCooldown || 0) - now),
      work: Math.max(0, (user.workCooldown || 0) - now),
      slut: Math.max(0, (user.slutCooldown || 0) - now),
      steal: Math.max(0, (user.roboCooldown || 0) - now),
      ppt: Math.max(0, (user.pptCooldown || 0) - now),
      veterinario: Math.max(0, (user.veterinarioCooldown || 0) - now),
      sicario: Math.max(0, (user.sicarioCooldown || 0) - now),
      pilotogp: Math.max(0, (user.pgpCooldown || 0) - now),
      medico: Math.max(0, (user.medicoCooldown || 0) - now),
      forge: Math.max(0, (user.forgeCooldown || 0) - now),
      talar: Math.max(0, (user.cutCooldown || 0) - now),
      piloto: Math.max(0, (user.pilotoCooldown || 0) - now),
      chulo: Math.max(0, (user.chuloCooldown || 0) - now),
      explore: Math.max(0, (user.exploreCooldown || 0) - now),
      hunt: Math.max(0, (user.huntCooldown || 0) - now), 
      adventure: Math.max(0, (user.adventureCooldown || 0) - now), 
      dungeon: Math.max(0, (user.dungeonCooldown || 0) - now),    
      daily: Math.max(0, (user.lastDaily || 0) + oneDay - now),
      weekly: Math.max(0, (user.lastWeekly || 0) + 7 * oneDay - now),
      monthly: Math.max(0, (user.lastMonthly || 0) + 30 * oneDay - now),
      dicevip: Math.max(0, (user.lastdicevip || 0) + DICE_VIP_COOLDOWN - now),
      crash: Math.max(0, (user.lastcrash || 0) + CRASH_COOLDOWN - now)
    }

    const formatTime = (ms) => {
      if (ms <= 0) return 'Ahora'
      const totalSeconds = Math.floor(ms / 1000)
      const days = Math.floor(totalSeconds / 86400)
      const hours = Math.floor((totalSeconds % 86400) / 3600)
      const minutes = Math.floor((totalSeconds % 3600) / 60)
      const seconds = totalSeconds % 60

      const parts = []
      if (days > 0) parts.push(`${days}d`)
      if (hours > 0) parts.push(`${hours}h`)
      if (minutes > 0) parts.push(`${minutes}m`)
      if (seconds > 0) parts.push(`${seconds}s`)
      return parts.length ? parts.join(' ') : 'Ahora'
    }

    const coins = user.coins || 0
    const name = user.name || m.pushName || m.sender.split('@')[0]
    const currency = db.settings[botId]?.currency || 'Coins'
    
    const bonoEstado = user.bonusClaimed ? 'Reclamado' : 'No reclamado'

    const mensaje = `✿ Estado de: \`<${name}>\`

ⴵ Steal » *${formatTime(cooldowns.steal)}*
ⴵ Ppt » *${formatTime(cooldowns.ppt)}*
────────────────
ⴵ Work » *${formatTime(cooldowns.work)}*
ⴵ Slut » *${formatTime(cooldowns.slut)}*
ⴵ Crime » *${formatTime(cooldowns.crime)}*
ⴵ Mine » *${formatTime(cooldowns.mine)}*
ⴵ Ritual » *${formatTime(cooldowns.ritual)}*
ⴵ Veterinario » *${formatTime(cooldowns.veterinario)}*
ⴵ Sicario » *${formatTime(cooldowns.sicario)}*
ⴵ PilotoGP » *${formatTime(cooldowns.pilotogp)}*
ⴵ Médico » *${formatTime(cooldowns.medico)}*
ⴵ Forge » *${formatTime(cooldowns.forge)}*
ⴵ Talar » *${formatTime(cooldowns.talar)}*
ⴵ Piloto » *${formatTime(cooldowns.piloto)}*
ⴵ Chulo » *${formatTime(cooldowns.chulo)}*
ⴵ Explorar » *${formatTime(cooldowns.explore)}*
ⴵ Cazar » *${formatTime(cooldowns.hunt)}*
ⴵ Mazmorra » *${formatTime(cooldowns.dungeon)}*
ⴵ Aventura » *${formatTime(cooldowns.adventure)}*

ⴵ Daily » *${formatTime(cooldowns.daily)}*
ⴵ Weekly » *${formatTime(cooldowns.weekly)}*
ⴵ Monthly » *${formatTime(cooldowns.monthly)}*

❀ Bono » *${bonoEstado}*
────────────────
✥ Rango Premium » *${rangeName}*
ⴵ Tiempo restante » *${rangeName === 'Normal' ? '~' : formatTime(rangeTime)}*

ⴵ DadosVIP » *${formatTime(cooldowns.dicevip)}*
ⴵ Crash » *${formatTime(cooldowns.crash)}*
────────────────
⛁ Billetera » $${coins.toLocaleString()} ${currency}

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

    await client.sendMessage(chatId, {
      text: mensaje
    }, { quoted: m })
  }
};
