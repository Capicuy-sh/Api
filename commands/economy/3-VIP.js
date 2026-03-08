/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['vip', 'supervip', 'ultravip'],
  category: 'rpg',
  run: async (client, m, args, command, text, prefix) => {
    try {
      const db = global.db.data
      const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
      const monedasLabel = db.settings[botId]?.currency || 'Coins'
      const user = db.users[m.sender]

    if (!m.isGroup) {
      return client.reply(m.chat, 'ꕥ Este comando solo puede ser utilizado en *Grupos*.', m)
    }

      const precios = {
        vip: { h: 3000, d: 15000, s: 40000, m: 90000 },
        supervip: { h: 90000, d: 450000, s: 2000000, m: 5000000 },
        ultravip: { h: 5000000, d: 25000000, s: 75000000, m: 225000000 }
      }

      const type = command.toLowerCase()
      const label = type.toUpperCase()

      if (!args[0] || isNaN(args[0]) || !args[1]) {
        return m.reply(
          `✥ *TIENDA DE RANGOS ${label}*\n\n` +
          `Uso: *${prefix + command} + _<cantidad>_ + _<h/d/s/m>_*\n` +
          `Ejemplo: *${prefix + command} 1 d*\n\n` +
          `*Precios de suscripción ${label}:*\n` +
          `> 1 Hora (h) › $${precios[type].h.toLocaleString()}\n` +
          `> 1 Día (d) › $${precios[type].d.toLocaleString()}\n` +
          `> 1 Semana (s) › $${precios[type].s.toLocaleString()}\n` +
          `> 1 Mes (m) › $${precios[type].m.toLocaleString()}`
        )
      }

      const cantidad = Math.max(1, parseInt(args[0]))
      const unidad = args[1].toLowerCase()

      if (!precios[type][unidad]) {
        return m.reply('✎ Unidad inválida. Usa: *h, d, s, m*')
      }

      const costoTotal = precios[type][unidad] * cantidad
      const now = Date.now()

      const durations = {
        h: cantidad * 3600000,
        d: cantidad * 86400000,
        s: cantidad * 604800000,
        m: cantidad * 2592000000
      }

      if ((user.coins || 0) < costoTotal) {
        return m.reply(`ꕥ No tienes suficientes *${monedasLabel}*.\nNecesitas: *$${costoTotal.toLocaleString()}*`)
      }

      user.coins -= costoTotal

      const dbKey = type === 'vip' ? 'vip' : type === 'supervip' ? 'superVip' : 'ultraVip'
      
      let currentLimit = (user[dbKey] && user[dbKey] > now) ? user[dbKey] : now
      
      user[dbKey] = currentLimit + durations[unidad]

      const expiraMs = user[dbKey] - now

      await m.reply(
        `❀ *COMPRA EXITOSA*\n\n` +
        `> 亗 *Rango adquirido:* ${label}\n` +
        `> ⴵ *Tiempo añadido:* ${cantidad}${unidad}\n` +
        `> ✥ *Costo total:* $${costoTotal.toLocaleString()} ${monedasLabel}\n\n` +
        `*Tu suscripción expira en:* ${formatTime(expiraMs)}`
      )

    } catch (e) {
      console.error('Error en comando VIP:', e)
      m.reply('ꕥ Hubo un error al procesar tu compra.')
    }
  }
}

function formatTime(ms) {
  if (ms <= 0) return "1m"
  const d = Math.floor(ms / 86400000)
  const h = Math.floor((ms % 86400000) / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  let res = []
  if (d) res.push(`${d}d`)
  if (h) res.push(`${h}h`)
  if (m) res.push(`${m}m`)
  return res.join(' ') || '1m'
}
