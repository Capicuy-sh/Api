/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO


import { uploadDatabase } from '../../lib/system/driveSync.js';
import path from 'path';
import fs from 'fs';

export default {
  command: ['backup'],
  category: 'owner',
  isOwner: true,
  run: async (client, m) => {
    let { key } = await m.reply('☁️ Iniciando respaldo en Drive...');

    try {
      const dbPath = path.join(process.cwd(), 'lib', 'stellar.db');
      
      if (!fs.existsSync(dbPath)) {
        return await client.sendMessage(m.chat, { 
          text: `❌ *Archivo no encontrado*\n\nEl bot buscó en:\n\`${dbPath}\`\n\nPor favor, verifica que la carpeta /lib/ y el archivo stellar.db existan.`, 
          edit: key 
        });
      }

      await client.sendMessage(m.chat, { text: '☁️ Archivo encontrado. Subiendo a Drive...', edit: key });

      const success = await uploadDatabase(dbPath);

      if (success) {
        await client.sendMessage(m.chat, { 
          text: '☁️ *Respaldo Exitoso*:\n\nLa base de datos se ha sincronizado correctamente.', 
          edit: key 
        });
      }
    } catch (err) {
      console.error(err);
      await client.sendMessage(m.chat, { 
        text: `❌ *Detalle del Error:*\n\n\`\`\`${err.message}\`\`\``, 
        edit: key 
      });
    }
  }
};
*/
