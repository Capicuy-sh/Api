/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
 //  command: ['pendientes', 'padd', 'premove'],
  category: 'group',
  isModeration: true,
  run: async (client, m, args, command, text, prefix) => {
    const db = global.db.data
    const botId = client.user.id.split(':')[0] + "@s.whatsapp.net"
    
    if (!db.settings[botId].pendientes) {
      db.settings[botId].pendientes = []
    }

    const lista = db.settings[botId].pendientes

    switch (command) {
      case 'pendientes':
        if (lista.length === 0) return m.reply(`《✧》 No hay tareas pendientes en la lista.`)
        
        let txt = `ꕥ *Lista de Pendientes*\n\n`
        lista.forEach((item, i) => {
          txt += `${i + 1}. ${item}\n`
        })
        txt += `\n> Use *${prefix}premove _<número>_* para eliminar.`
        
        await m.reply(txt)
        break

      case 'padd':
        if (!text) return m.reply(`《✧》 Escribe la tarea que deseas agregar.\nEjemplo: *${prefix}padd comprr fideos*`)
        
        lista.push(text)
        await m.reply(`✎ Agregado a la lista de pendientes.`)
        break

      case 'premove':
        if (!text || isNaN(text)) return m.reply(`《✧》 Indica el número de la tarea que deseas eliminar.\nEjemplo: *${prefix}premove 4*`)
        
        const index = parseInt(text) - 1
        if (index < 0 || index >= lista.length) return m.reply(`《✧》 El número indicado no existe en la lista.`)
        
        const eliminado = lista.splice(index, 1)
        await m.reply(`✥ Se ha eliminado: "${eliminado}"`)
        break
    }
  }
}
