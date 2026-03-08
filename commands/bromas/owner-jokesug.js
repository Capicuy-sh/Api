/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs'

export default {
    command: ['chistesug', 'jokesug'],
    isOwner: true,
    category: 'bromas',
    run: async (client, m) => {
        const filePath = './jokes.json'
        
        if (!fs.existsSync(filePath)) return m.reply('ꕥ No hay chistes sugeridos por el momento.')
        
        const jokes = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
        if (jokes.length === 0) return m.reply('ꕥ La lista de chistes está vacía.')
        
        let report = `☆ *LISTA DE CHISTES SUGERIDOS*\n\n`
        
        jokes.forEach((joke, index) => {
            report += `${index + 1}. Chiste de <${joke.user}>:\n${joke.content}\n\n`
        })
        
        report += `> Para eliminar usa: #jokedel <número>`
        await m.reply(report)
    }
}
