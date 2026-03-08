export default {
  command: ['fools', 'fgift'],
  isGroup: true,
  category: 'economy',
  run: async (client, m) => {
    const db = global.db.data
    const userId = m.sender
    const user = db.users[userId]
    const chatData = db.chats[m.chat] || {}

    if (!m.isGroup) {
      return m.reply(`🤡 Este comando solo puede ser utilizado en *Grupos*.`)
    }

    if (chatData.adminonly || !chatData.rpg) {
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`)
    }

    const now = new Date()
    const dia = now.getDate()
    const mes = now.getMonth() 

    const esInocentes = (mes === 11 && dia === 28) || (mes === 3 && dia === 1)

    if (!esInocentes) {
      return m.reply(`🤡 Las bromas solo se hacen el *28 de diciembre* y el *1 de Abril*. ¡Hoy no puedes engañar a nadie!`)
    }

    if (user.lastInocenteClaim === dia) {
      return m.reply(`🃏 Ya caíste en la broma de hoy. ¡Vuelve el próximo año para más caos!`)
    }

    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net'
    const currency = db.settings[botId]?.currency || 'coins'

    const robosFicticios = [
      { msg: "⚠️ ¡ERROR CRÍTICO! Tu cuenta ha sido hackeada.", cantidad: "-1,500,000" },
      { msg: "💸 ¡Ops! Se te cayó la billetera en una alcantarilla." },
      { msg: "📉 El mercado de criptomonedas colapsó y perdiste todo.", cantidad: "-9,999,999" },
      { msg: "👮 Has sido multado por exceso de facha.", cantidad: "-500,000" }
    ]
    const broma = robosFicticios[Math.floor(Math.random() * robosFicticios.length)]

    const recompensaReal = 10000000 // 10 Millones
    const xpReal = 5000

    user.coins = (user.coins || 0) + recompensaReal
    user.exp = (user.exp || 0) + xpReal
    user.lastInocenteClaim = dia 

    const mensajeBroma = `⚠️ *¡ALERTA DE SISTEMA!* ⚠️\n\n` +
      `❌ ${broma.msg}\n\n` +
      `> ⛁ *${currency.toUpperCase()} ›* ${broma.cantidad}\n` +
      `> ⚡ *XP ›* -2,500\n\n` +
      `🤡 *ESTADO:* TU CUENTA HA SIDO VACIADA.`

    await client.sendMessage(m.chat, { text: mensajeBroma }, { quoted: m })
  }
}
