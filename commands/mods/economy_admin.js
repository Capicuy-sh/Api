/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
  command: [
    'addcoin', 'addbank', 'delcoin', 'delbank', 'resetcoin', 'resetbank', 'resetbal', 
    'addxp', 'addlvl', 'delxp', 'dellvl', 
    'addvip', 'addsupervip', 'addultravip', 'delprem',
    'addownervip', 'delownervip'
  ],
  category: 'mod',
  isModeration: true,
  isOwner: true,
  run: async (client, m, args, command, text, prefix) => { 
    try {
      const db = global.db.data
      const chatId = m.chat

      const botId = client.user.id.split(':')[0] + "@s.whatsapp.net"
      const botSettings = db.settings?.[botId] || {}
      const monedas = botSettings.currency || 'Coins'

      let who2 = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : null

      if (!who2) return m.reply(`《✧》 Debes mencionar a un usuario o responder a un mensaje para usar *${prefix}${command}*.`)

      const who = await resolveLidToRealJid(who2, client, m.chat);

      if (!db.users || !db.users[who])
        return m.reply(`《✧》 El usuario no está registrado en la base de datos del bot.`)

      const user = db.users[who]
      const now = Date.now()
      const formatV = (v) => `$${(v || 0).toLocaleString()}`

      const isOwnerVipCmd = ['addownervip', 'delownervip'].includes(command)
      const isResetCmd = command.includes('reset') || command === 'delprem'
      
      const cantidadStr = args.find(arg => /^\d+$/.test(arg))
      const cantidad = parseInt(cantidadStr)
      const unidad = args.find(arg => ['h', 'd', 's', 'm'].includes(arg?.toLowerCase()))

      let mensaje = ''
      const far = "$" 

      if (!isResetCmd && !isOwnerVipCmd) {
          if (isNaN(cantidad) || cantidad <= 0) {
              return m.reply(`《✧》 Ingresa una cantidad válida. Ejemplo: \`${prefix}${command} 5 @user\``)
          }
      }

      switch (command) {
        case 'addcoin':
          user.coins = (user.coins || 0) + cantidad
          mensaje = `Se han añadido *${far}${cantidad.toLocaleString()} ${monedas}* a la cartera de *@${who.split('@')[0]}*.`
          break

        case 'addbank':
          user.bank = (user.bank || 0) + cantidad
          mensaje = `Se han depositado *${far}${cantidad.toLocaleString()} ${monedas}* en el banco de *@${who.split('@')[0]}*.`
          break

        case 'delcoin':
          user.coins = (user.coins || 0) - cantidad
          mensaje = `Se han retirado *${far}${cantidad.toLocaleString()} ${monedas}* de la cartera de *@${who.split('@')[0]}*.`
          break

        case 'delbank':
          user.bank = (user.bank || 0) - cantidad 
          mensaje = `Se han retirado *${far}${cantidad.toLocaleString()} ${monedas}* del banco de *@${who.split('@')[0]}*.`
          break

        case 'addxp':
          user.exp = (user.exp || 0) + cantidad
          mensaje = `Se han añadido *${cantidad.toLocaleString()}* de XP a *@${who.split('@')[0]}*.`
          break

        case 'delxp':
          user.exp = (user.exp || 0) - cantidad
          mensaje = `Se han quitado *${cantidad.toLocaleString()}* de XP a *@${who.split('@')[0]}*.`
          break

        case 'addlvl':
          user.level = (user.level || 0) + cantidad
          mensaje = `Se han subido *${cantidad}* niveles a *@${who.split('@')[0]}*.`
          break

        case 'dellvl':
          user.level = (user.level || 0) - cantidad
          mensaje = `Se han bajado *${cantidad}* niveles a *@${who.split('@')[0]}*.`
          break

        case 'resetcoin':
          user.coins = 0
          mensaje = `La cartera de *@${who.split('@')[0]}* ha sido reiniciada a 0.`
          break

        case 'resetbank':
          user.bank = 0
          mensaje = `El banco de *@${who.split('@')[0]}* ha sido reiniciado a 0.`
          break

        case 'resetbal':
          const oldCoins = user.coins || 0
          const oldBank = user.bank || 0
          const oldTotal = oldCoins + oldBank
          
          user.coins = 0
          user.bank = 0
          
          mensaje = `「 ✿ *Balance Reiniciado* ✿ 」
◢ *@${who.split('@')[0]}* ◤

⛀ *Billetera Borrada ›* ${formatV(oldCoins)} ${monedas}
⚿ *Banco Borrado ›* ${formatV(oldBank)} ${monedas}
⛁ *Total Eliminado ›* ${formatV(oldTotal)} ${monedas}

> _Todo el balance ha sido establecido en 0 con éxito._`
          break

        case 'addownervip':
          user.ownerVip = 4070908800000 
          mensaje = `亗 *RANGO DEFINITIVO*\n\n> *Usuario:* @${who.split('@')[0]}\n> *Rango:* OWNER VIP\n> *Tiempo:* ∞ (Infinito)\n\n_El usuario ahora posee privilegios permanentes._`
          break

        case 'delownervip':
          user.ownerVip = 0
          mensaje = `《✧》 Se ha removido el rango **OWNER VIP** de *@${who.split('@')[0]}* correctamente.`
          break

        case 'addvip':
        case 'addsupervip':
        case 'addultravip':
          if (!unidad) return m.reply(`《✧》 Especifica la unidad de tiempo (*h, d, s, m*). Ejemplo: \`${prefix}${command} 1 d @user\``)
          const durations = { h: 3600000, d: 86400000, s: 604800000, m: 2592000000 }
          const dbKey = command === 'addvip' ? 'vip' : command === 'addsupervip' ? 'superVip' : 'ultraVip'
          const label = command.replace('add', '').toUpperCase()
          let currentLimit = (user[dbKey] && user[dbKey] > now) ? user[dbKey] : now
          user[dbKey] = currentLimit + (durations[unidad.toLowerCase()] * cantidad)
          mensaje = `亗 *RANGO ASIGNADO*\n\n> *Usuario:* @${who.split('@')[0]}\n> *Rango:* ${label}\n> *Tiempo:* ${cantidad}${unidad}\n\n_Suscripción actualizada correctamente._`
          break

        case 'delprem':
          user.vip = 0
          user.superVip = 0
          user.ultraVip = 0
          user.ownerVip = 0
          mensaje = `《✧》 Se han eliminado todos los privilegios VIP de *@${who.split('@')[0]}*. Ahora es un usuario normal.`
          break
      }

      await client.sendMessage(chatId, { 
        text: mensaje, 
        mentions: [who] 
      }, { quoted: m })

    } catch (e) {
      console.error(e)
      m.reply(`ꕥ Error: ${e.message}`)
    }
  }
}
