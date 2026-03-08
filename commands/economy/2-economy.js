/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { resolveLidToRealJid } from "../../lib/utils.js"

export default {
    command: ['bal', 'balance', 'd', 'dep', 'with', 'withdraw', 'pay', 'transferir'],
   // isModeration: true,
    category: 'rpg',
    run: async (client, m, { prefix }) => {
        const db = global.db.data
        const user = db.users[m.sender]
        const idBot = client.user.id.split(':')[0] + '@s.whatsapp.net'
        const settings = db.settings[idBot] || {}
        const monedas = settings.currency || 'Coins'
        const chatData = db.chats[m.chat] || {}

        const args = m.text.trim().split(/ +/).slice(1)
        const command = m.command 

        if (!chatData.rpg) return

        // BALANCE
        if (['bal', 'balance'].includes(command)) {
            const mentioned = m.mentionedJid || []
            const whoRaw = mentioned[0] || (m.quoted ? m.quoted.sender : m.sender)

            let who = await resolveLidToRealJid(whoRaw, client, m.chat).catch(() => whoRaw)
            const target = db.users[who]
            if (!target) return m.reply(`「✎」 El usuario no está registrado.`)

            const total = (target.coins || 0) + (target.bank || 0)
            const formatV = (v) => `$${(v || 0).toLocaleString()}`

            const respuestaBal = `「 ✿ *Estado de Cuenta* ✿ 」
◢ ${target.name || 'Usuario'} ◤

⛀ *Billetera ›* ${formatV(target.coins)} ${monedas}
⚿ *Banco ›* ${formatV(target.bank)} ${monedas}
⛁ *Total ›* ${formatV(total)} ${monedas}
───────────────
*₽* Préstamo › *Próximamente...*
*₿* Invertido › *Próximamente...*

> _Para proteger tu dinero, ¡Depósitalo en el banco usando #dep + <valor|all>!_`

            return m.reply(respuestaBal)
        }

        // DEPOSIT
        if (['d', 'dep', 'deposit'].includes(command)) {
            if (!args[0]) return m.reply(`《✧》 Uso: *${prefix}${command} <cantidad|all>*`)
            
            let amount = (args[0].toLowerCase() === 'all') 
                ? Math.floor(user.coins || 0) 
                : parseInt(args[0])

            if (isNaN(amount) || amount <= 0) return m.reply('✎ Cantidad inválida.')
            if ((user.coins || 0) < amount) return m.reply('✎ No tienes suficiente en tu billetera.')

            user.coins -= amount
            user.bank = (user.bank || 0) + amount
            return m.reply(`Has depositado *$${amount.toLocaleString()}* en tu Banco.`)
        }

        // WITHDRAW
        if (['with', 'withdraw'].includes(command)) {
            if (!args[0]) return m.reply(`《✧》 Uso: *${prefix}${command} <cantidad|all>*`)
            
            let amount = (args[0].toLowerCase() === 'all') 
                ? Math.floor(user.bank || 0) 
                : parseInt(args[0])

            if (isNaN(amount) || amount <= 0) return m.reply('✎ Cantidad inválida.')
            if ((user.bank || 0) < amount) return m.reply('✎ No tienes suficiente dinero en tu Banco.')

            user.bank -= amount
            user.coins = (user.coins || 0) + amount
            return m.reply(`Has retirado *$${amount.toLocaleString()}* a tu billetera.`)
        }

        // PAY
        if (['pay', 'transferir'].includes(command)) {
            const mentioned = m.mentionedJid || []
            const receiverRaw = mentioned[0] || (m.quoted ? m.quoted.sender : null)

            if (!receiverRaw) return m.reply(`《✧》 Uso: *${prefix}${command} <cantidad> @mención*`)

            let who = await resolveLidToRealJid(receiverRaw, client, m.chat).catch(() => receiverRaw)
            if (who === m.sender) return m.reply(`✎ No puedes pagarte a ti mismo.`)

            const target = db.users[who]
            if (!target) return m.reply(`✎ El destinatario no existe en mi base de datos.`)

            const amountArg = args.find(a => a.toLowerCase() === 'all' || (!isNaN(parseInt(a)) && !a.includes('@')))
            
            let amount = (amountArg?.toLowerCase() === 'all') 
                ? Math.floor(user.bank || 0) 
                : parseInt(amountArg)

            if (isNaN(amount) || amount <= 0) return m.reply(`✎ Cantidad inválida.`)
            if ((user.bank || 0) < amount) return m.reply(`✎ Saldo insuficiente en tu *Banco*.`)

            user.bank -= amount
            target.bank = (target.bank || 0) + amount

            const textoPago = `「 ✿ *Pago Exitoso* ✿ 」

✎ Has enviado: *$${amount.toLocaleString()} ${monedas}*
♛ Destinatario: *@${who.split('@')[0]}*

> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

            return client.sendMessage(m.chat, {
                text: textoPago,
                mentions: [who, m.sender]
            }, { quoted: m })
        }
    }
}
