/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs';
import axios from 'axios';

export default {
    command: ['brat', 'bratv'],
    category: 'utils',
    run: async (client, m, args, command, text, prefix) => {
        try {
            if (!text) return m.reply(`*⚠️ USO CORRECTO*\n\nEscribe el texto que desees.\n*Ejemplo:* ${prefix}${command} Tu mamá en tanga`);

            let user = globalThis.db.data.users[m.sender];
            const name = user?.name || m.pushName || 'User';
let text1 = user?.metadatos2 || `${name}`;
let text2 = user?.metadatos || `
❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`;

            const isAnimated = command.toLowerCase() === 'bratv';
            const endpoint = isAnimated ? 'brat-animated' : 'brat';
            const url = `https://skyzxu-brat.hf.space/${endpoint}?text=${encodeURIComponent(text)}`;

            const response = await axios.get(url, { responseType: 'arraybuffer' });
            const buffer = Buffer.from(response.data, 'binary');

            if (isAnimated) {
                let encmedia = await client.sendVideoAsSticker(m.chat, buffer, m, { 
                    packname: text1, 
                    author: text2 
                });
                if (encmedia && fs.existsSync(encmedia)) await fs.unlinkSync(encmedia);
            } else {
                let encmedia = await client.sendImageAsSticker(m.chat, buffer, m, { 
                    packname: text1, 
                    author: text2 
                });
                if (encmedia && fs.existsSync(encmedia)) await fs.unlinkSync(encmedia);
            }

        } catch (e) {
            console.error(e);
            m.reply(`❌ Error: No se pudo generar el sticker.`);
        }
    }
};
