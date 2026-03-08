/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { writeFileSync } from 'fs'
import path from 'path' 
import chalk from 'chalk'

export default {
  command: ['restart'],
  category: 'mod',
  isModeration: true,
  run: async (client, m) => {
    try {
      const chatID = m.chat; 
      const filePath = path.join(process.cwd(), 'restart_flag.txt');

      writeFileSync(filePath, chatID); 

      await client.sendMessage(m.chat, { text: `❀ *Ɗҽʂƚιɳყ Ⴆσƚ-MD❀:* \`\`\`Reiniciando.\`\`\`\n> *Por favor espere un momento...*` }, { quoted: m });

      console.log(chalk.greenBright(`✅ Reiniciando el bot.`))

      setTimeout(() => {
        process.exit(0);
      }, 3000);

    } catch (error) {
      console.error('Error en comando restart:', error);
      await m.reply('❌ Ocurrió un error al intentar crear el archivo de reinicio.');
    }
  },
};
