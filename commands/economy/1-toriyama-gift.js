/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['tgift', 'akiratoriyama', 'toribot'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🕊️ Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth()

    const esEventoToriyama = mes === 2 && [1, 2].includes(dia)

    if (!esEventoToriyama) {
      return m.reply(`🖋️ ¡Hola, soy Gokú! Vengo a avisarte que este homenaje solo está disponible los días *1 y 2 de marzo*, así que por favor regresa en esas fechas\n ¡Gracias por recordar al sensei *Toriyama Akira*!`)
    }

    if (user.lastToriyamaClaim === dia) {
      if (dia === 2) {
        return m.reply(`✨ "El cielo no es el límite". El homenaje ha finalizado. ¡Larga vida al legado de *Akira Toriyama*!`)
      }

      const mañana = new Date(now)
      mañana.setHours(24, 0, 0, 0) 
      const diff = mañana - now
      const horas = Math.floor(diff / (1000 * 60 * 60))
      const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      
      return m.reply(`🕊️ Ya has recibido tu tributo de hoy.\n\n⌛ *Vuelve en:* ${horas}h ${minutos}m\nMañana cerraremos el homenaje con un último recuerdo.`)
    }

    const curiosidades = [
      "Akira Toriyama nació el 5 de abril de 1955 en Nagoya, Japón.",
      "Comenzó a escribir y dibujar profesionalmente en 1978 con la obra 'Wonder Island'.",
      "Creó 'Dragon Ball' en 1984, inspirándose en la novela china 'Viaje al Oeste'.",
      "Antes de ser mangaka, trabajó en una agencia de publicidad diseñando carteles.",
      "Su obra favorita de Dragon Ball no es la de Z, sino la etapa inicial de Goku niño.",
      "Diseñó los personajes de videojuegos legendarios como 'Chrono Trigger' y 'Dragon Quest'.",
      "Conoció a Toyotaro a través de la revista V-Jump, cuando este dibujaba el fan-manga 'Dragon Ball AF'.",
      "Toriyama eligió a Toyotaro como su sucesor oficial por su estilo casi idéntico al suyo.",
      "El nombre de 'Gohan' significa 'arroz' en japonés.",
      "Odiaba dibujar las colas de los Saiyajin, por eso buscó excusas argumentales para cortárselas a todos.",
      "Creó a Freezer basándose en lo que él imaginaba que eran los monstruos de la burbuja inmobiliaria japonesa.",
      "Muchos de sus personajes tienen nombres de comida o ropa (Vegeta = Vegetal, Bulma = Bloomers/Bragas).",
      "Toriyama era muy tímido y rara vez aparecía en público o daba entrevistas en video.",
      "En sus obras solía representarse a sí mismo como un pequeño robot llamado 'Tori-bot'.",
      "Ganó el premio *Shogakukan Manga Award* en 1981 por 'Dr. Slump', su primer gran éxito.",
      "¿Sabías qué? Si *Akira Toriyama* no creaba *Dragon Ball* no tendríamos otros dos grandes del _shonen_, *Naruto* y *One Piece* fueron creados en inspiración de *DB*",
      "El fallecimiento de *Akira Toriyama* fué anunciado el 8 de Marzo de 2025, justo una semana después de su muerte.",
      "¡Hola, Soy *GOKU*! Este día se cumple un año más desde el fallecimiento de mi creador, realmente se lo extraña."
    ]

    const curiosidadAleatoria = curiosidades[Math.floor(Math.random() * curiosidades.length)]
    
    let coinsRecompensa = Math.floor(Math.random() * (5000000 - 2000000 + 1)) + 2000000
    let xpRecompensa = Math.floor(Math.random() * (4000 - 1500 + 1)) + 1500
    
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    user.coins = (user.coins || 0) + coinsRecompensa
    user.exp = (user.exp || 0) + xpRecompensa
    user.lastToriyamaClaim = dia 

    let titulo = dia === 1 ? 'HOMENAJE A AKIRA TORIYAMA' : 'RECUERDO DEL MAESTRO'
    let despedida = dia === 1 
      ? '¡Vuelve mañana para un último tributo!' 
      : 'Ayer se cumplió un año más de su partida. Su legado será eterno.'

    const mensaje = `✨ *${titulo}* 🕊️\n\n` +
      `*¿Sabías qué?*\n_${curiosidadAleatoria}_\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* +${coinsRecompensa.toLocaleString()}\n` +
      `> ⚡ *XP ›* +${xpRecompensa.toLocaleString()}\n\n` +
      `🖋️ _${despedida}_`

    await client.sendMessage(m.chat, { text: mensaje }, { quoted: m })
  }
}
