import chalk from 'chalk'

export const cmd = {
  name: 'banuser',
  category: 'owner',
  isOwner: true, // Solo tú puedes usarlo
  run: async (client, m, args, command, text, prefix) => {
    // 1. Obtener al usuario a banear (por mención, respuesta o texto)
    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : null

    if (!who) return m.reply(`ꕤ Etiqueta o responde al mensaje del usuario que deseas banear.`)

    // 2. Sistema de confirmación
    if (!args[1] || args[1] !== 'confirmar') {
      return m.reply(`⚠️ *CONFIRMACIÓN REQUERIDA*\n\n¿Estás seguro de banear a @${who.split('@')[0]}?\n\nPara proceder, escribe:\n*${prefix}${command}* @${who.split('@')[0]} *confirmar*`, null, { mentions: [who] })
    }

    // 3. Aplicar el baneo en la base de datos
    try {
      // Aseguramos que el usuario exista en la DB antes de modificarlo
      if (!global.db.data.chats[m.chat].users[who]) {
         global.db.data.chats[m.chat].users[who] = { banned: false }
      }

      global.db.data.chats[m.chat].users[who].banned = true
      
      return m.reply(`✅ El usuario @${who.split('@')[0]} ha sido vetado correctamente. Ya no podrá usar el bot.`, null, { mentions: [who] })
    } catch (e) {
      console.error(chalk.red(`[ BAN ERROR ] →`), e)
      return m.reply('🌱 Hubo un error al intentar banear al usuario.')
    }
  }
}

export default cmd
