/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs'

export default {
    command: ['sugchiste', 'sugjoke'],
    category: 'bromas',
    run: async (client, m, args, command, text, prefix) => {
        const body = m.body || (m.msg && m.msg.text) || '';
        const usedPrefix = body.charAt(0) || prefix || '#'; 

        const chisteTexto = m.text.split(' ').slice(1).join(' ').trim()

        if (!chisteTexto) {
            return m.reply(`ꕥ Por favor, escribe el chiste que quieres sugerir.\nEjemplo: *${usedPrefix}${command}* ¿Qué hace una abeja en el gimnasio? ¡Zumba!`)
        }

        const filePath = './jokes.json'
        let jokes = []

        if (fs.existsSync(filePath)) {
            try {
                jokes = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
            } catch (e) {
                jokes = []
            }
        }

        const newJoke = {
            user: m.pushName || m.sender.split('@')[0],
            content: chisteTexto,
            date: new Date().toLocaleString()
        }

        jokes.push(newJoke)
        fs.writeFileSync(filePath, JSON.stringify(jokes, null, 2))

        const info = `*Chiste Sugerido:*\n${chisteTexto}\n\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`
        await m.reply(info)
    }
}
