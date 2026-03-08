/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs'

export default {
    command: ['chiste', 'joke'],
    isMaintenance: true,
    category: 'bromas',
    run: async (client, m, args, command, text, prefix) => {
        const body = m.body || (m.msg && m.msg.text) || '';
        const usedPrefix = body.charAt(0) || prefix || '#'; 
        const query = args[0]?.toLowerCase();

        const filePath = './jokes2.json'

        if (!fs.existsSync(filePath)) {
            return m.reply(`ꕥ El archivo de chistes no existe. Crea *jokes2.json* primero.`)
        }

        let chistes;
        try {
            chistes = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
        } catch (e) {
            return m.reply(`ꕥ Error al leer el archivo *jokes2.json*. Asegúrate de que el JSON esté bien formado.`)
        }

        const categorias = Object.keys(chistes);

        if (!query) {
            let menu = `*Categorías de Chistes*\n`;
            menu += `\n- ${usedPrefix}${command} *random*\n\n`;
            categorias.forEach(cat => {
                menu += `- ${usedPrefix}${command} *${cat}*\n`;
            });
            menu += `\n> _Usa el comando seguido de una categoría para reír un poco_\n> Ejemplo: *${usedPrefix}${command}* _random_`;
            return m.reply(menu);
        }

        if (query === 'random') {
            const catAleatoria = categorias[Math.floor(Math.random() * categorias.length)];
            const lista = chistes[catAleatoria];
            const chisteFinal = lista[Math.floor(Math.random() * lista.length)];
            return m.reply(`*【 CHISTE RANDOM 】*\n\n${chisteFinal}\n\n\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`);
        }

        if (chistes[query]) {
            const lista = chistes[query];
            const chisteFinal = lista[Math.floor(Math.random() * lista.length)];
            return m.reply(`*【 CHISTE (${query.toUpperCase()}) 】*\n\n${chisteFinal}\n\n\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`);
        } else {
            return m.reply(`ꕥ La categoría *"${query}"* no existe.\nUsa *${usedPrefix}${command}* para ver la lista.`);
        }
    }
}
