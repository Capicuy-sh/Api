/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs';
import path from 'path';

export default {
  command: ['errorbot', 'badmac'],
  category: 'system',
  isOwner: true,
  run: async (client, m, { prefix }) => {
    if (!global.lastBadMAC) {
      return m.reply('No se han detectado errores *Bad MAC* desde el último reinicio de los subbots.');
    }

    const { folder, time, jid, fullPath } = global.lastBadMAC;
    
    const sessionPath = path.join(process.cwd(), 'Sessions', 'Subs', folder);

    const exists = fs.existsSync(sessionPath);

    let report = `*DETECTOR DE SESIÓN CORRUPTA*\n\n`;
    report += `*Nombre del Bot:* ${jid}\n`;
    report += `*Hora del Fallo:* ${time}\n`;
    report += `*Folder ID:* \`${folder}\`\n`;
    report += `*Ruta:* \`./Sessions/Subs/${folder}\`\n`;

    await client.sendMessage(m.chat, { text: report }, { quoted: m });
  }
};
