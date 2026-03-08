/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['prefix'],
  category: 'socket',
  run: async (client, m, args) => {
    const ownerBotId = client.user.id.split(':')[0] + '@s.whatsapp.net'

    global.db = global.db || { data: { settings: {}, chats: {} } }
    global.db.data.settings = global.db.data.settings || {}

    let targetArg = null
    if (args && args.length > 0) {
      const possible = String(args[0]).replace(/\s+/g, '')
      if (/^\d{8,15}$/.test(possible) || /@s\.whatsapp\.net$/.test(possible)) {
        targetArg = possible
        args = args.slice(1)
      }
    }

    let targetBotId = ownerBotId
    if (targetArg) {
      const normalized = targetArg.includes('@') ? targetArg : `${targetArg}@s.whatsapp.net`
      const isGlobalOwner = (global.owner || []).map(n => n + '@s.whatsapp.net').includes(m.sender)
      if (!isGlobalOwner) {
        return m.reply('✘ Solo el owner global puede cambiar el prefijo de otros sockets.')
      }
      targetBotId = normalized
    } else {
      try {
        const chatData = global.db && global.db.data && global.db.data.chats ? global.db.data.chats[m.chat] : null
        if (chatData && chatData.primaryBot) {
        }
      } catch {}
    }

    global.db.data.settings[targetBotId] = global.db.data.settings[targetBotId] || {}
    const config = global.db.data.settings[targetBotId]

    const isOwnerSocketOrGlobal = [ownerBotId, ...(global.owner || []).map((number) => number + '@s.whatsapp.net')].includes(m.sender)
    if (!isOwnerSocketOrGlobal && m.sender !== owner) return m.reply(mess.socket)

    const value = (args || []).join(' ').trim()
    if (!value) {
      return m.reply('✎ Envía el nuevo prefijo o prefijos para el socket.\n\n> Default: `/` `#`\n> ──────────────\n> Math: `+` `-` `~` `×` `÷` `=` `π` `√` `%`\n> ──────────────\n> Money: `€` `£` `¥` `$` `₽` `¢`\n> ──────────────\n> Unicode: `¤` `●` `□` `■` `☆` `♤` `♡` `◇` `♧`\n> ──────────────\n> Others: `¿` `?` `,` `.` `¡` `!` `^` `&` `<` `:` `;` `°` `)` `]` `}`')
    }

    const allowedChars = /^[\/\.~?,#!^%&<+\-×÷=:;°)\]}¡¿€£¥$¤₽●□■☆♤♡◇♧π√¢]+$/
    if (!allowedChars.test(value)) {
      return m.reply('《✧》 Elija un prefijo válido.\n\n> Default: `/` `#`\n> ──────────────\n> Math: `+` `-` `~` `×` `÷` `=` `π` `√` `%`\n> ──────────────\n> Money: `€` `£` `¥` `$` `₽` `¢`\n> ──────────────\n> Unicode: `¤` `●` `□` `■` `☆` `♤` `♡` `◇` `♧`\n> ──────────────\n> Others: `¿` `?` `,` `.` `¡` `!` `^` `&` `<` `:` `;` `°` `)` `]` `}`')
    }


    const prefijos = [...value].map(c => c)
    config.prefijo = prefijos

    try {
      if (typeof globalThis !== 'undefined') {
      }
    } catch {}

    if (targetBotId === ownerBotId) {
      return m.reply(`✿ Se cambiaron los prefijos del socket actual a *${value}*`)
    } else {
      return m.reply(`✿ Se cambiaron los prefijos del socket ${targetBotId} a *${value}*`)
    }
  },
};