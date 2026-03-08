/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs'

export default {
    command: ['jokedel'],
    isOwner: true,
    category: 'bromas',
    run: async (client, m) => {
        const filePath = './jokes.json'

        if (!fs.existsSync(filePath)) return m.reply('ꕥ No hay archivo de chistes.')

        const text = m.text.split(' ').slice(1).join(' ').trim()
        const index = parseInt(text) - 1

        let jokes = JSON.parse(fs.readFileSync(filePath, 'utf-8'))

        if (isNaN(index) || index < 0 || index >= jokes.length) {
            return m.reply(`ꕥ Número de índice inválido. Usa un número del 1 al ${jokes.length}`)
        }

        const deleted = jokes.splice(index, 1)
        fs.writeFileSync(filePath, JSON.stringify(jokes, null, 2))

        await m.reply(`✥ Se eliminó correctamente el chiste de: <${deleted[0].user}>`)
    }
}
