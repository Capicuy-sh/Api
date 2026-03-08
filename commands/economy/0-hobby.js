/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['setpasatiempo', 'sethobby', 'delpasatiempo', 'delhobby'],
  category: 'rpg',
  run: async (client, m, args, command, text, prefix) => {
    const user = global.db.data.users[m.sender]
    const input = args.join(' ').trim()

    if (command === 'delpasatiempo' || command === 'delhobby') {
      if (!user.pasatiempo || user.pasatiempo === 'No definido') {
        return m.reply('《✧》 No tienes ningún pasatiempo establecido.')
      }
      user.pasatiempo = 'No definido'
      return m.reply(`✎ Se ha eliminado tu pasatiempo.`)
    }

    const pasatiemposDisponibles = [
      '📚 Leer', '✍️ Escribir', '🎤 Cantar', '💃 Bailar', '🎮 Jugar', 
      '🎨 Dibujar', '🍳 Cocinar', '✈️ Viajar', '🏊 Nadar', '📸 Fotografía',
      '🎧 Escuchar música', '🏀 Deportes', '🎬 Ver películas', '🌿 Jardinería',
      '🧵 Manualidades', '🎲 Juegos de mesa', '🏋️‍♂️ Gimnasio', '🚴 Ciclismo',
      '🎯 Tiro con arco', '🍵 Ceremonia del té', '🧘‍♂️ Meditación', '🎪 Malabares',
      '🛠️ Bricolaje', '🎹 Tocar instrumentos', '🐶 Cuidar mascotas', '🌌 Astronomía',
      '♟️ Ajedrez', '🍷 Catación de vinos', '🛍️ Compras', '🏕️ Acampar',
      '🎣 Pescar', '📱 Tecnología', '🎭 Teatro', '🍽️ Gastronomía', '🏺 Coleccionar',
      '✂️ Costura', '🧁 Repostería', '📝 Blogging', '🚗 Automóviles', '🧩 Rompecabezas',
      '🎳 Bolos', '🏄 Surf', '⛷️ Esquí', '🎿 Snowboard', '🤿 Buceo', '🏹 Tiro al blanco',
      '🧭 Orientación', '🏇 Equitación', '🎨 Pintura', '📊 Invertir', '🌡️ Meteorología',
      '🔍 Investigar', '💄 Maquillaje', '💇‍♂️ Peluquería', '🛌 Dormir', '🍺 Cervecería',
      '🪓 Carpintería', '🧪 Experimentos', '📻 Radioafición', '🗺️ Geografía', '💎 Joyería',
      'Otro 🌟'
    ]

    if (!input) {
      let lista = '🎯 *Elige un pasatiempo:*\n\n'
      pasatiemposDisponibles.forEach((p, i) => {
        lista += `${i + 1}) ${p}\n`
      })
      lista += `\n*Ejemplos:*\n${prefix + command} 1\n${prefix + command} Leer\n${prefix + command} Programar _(Personalizado)_`
      return m.reply(lista)
    }

    let seleccionado = ''

    if (/^\d+$/.test(input)) {
      const index = parseInt(input) - 1
      if (index >= 0 && index < pasatiemposDisponibles.length) {
        seleccionado = pasatiemposDisponibles[index]
        
        if (seleccionado === 'Otro 🌟') {
           return m.reply(`🌟 Para usar un pasatiempo personalizado, escribe el nombre directamente.\nEjemplo: *${prefix + command} Programar*`)
        }
      } else {
        return m.reply(`《✧》 Número inválido. Selecciona entre 1 y ${pasatiemposDisponibles.length}`)
      }
    } 
    else {
      const inputLimpio = input.toLowerCase().trim()

      const encontrado = pasatiemposDisponibles.find(p => 
        p.toLowerCase().includes(inputLimpio.replace(/[^\w\s]/g, ''))
      )

      if (encontrado && encontrado !== 'Otro 🌟') {
        seleccionado = encontrado
      } else {
        seleccionado = `🌟 ${input.charAt(0).toUpperCase() + input.slice(1)}`
      }
    }

    if (user.pasatiempo === seleccionado) {
      return m.reply(`《✧》 Ya tienes establecido este pasatiempo: *${user.pasatiempo}*`)
    }

    user.pasatiempo = seleccionado
    return m.reply(`✐ Se ha establecido tu pasatiempo:\n> *${user.pasatiempo}*`)
  }
}
