/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { getPrice, getDynamicRarity } from '../../lib/characters.js';
import { easter } from '../../lib/easter_eggs.js';

export default {
  command: ['charboard', 'chartop', 'topchar', 'ctop', 'cboard'],
  category: 'gacha',
  use: '[página]',
  run: async (client, m, args) => {
    const db = global.db.data;
    const chatId = m.chat;
    const chatData = db.chats[chatId] || {};

    if (chatData.adminonly || !chatData.gacha)
      return m.reply(`✎ Estos comandos están desactivados en este grupo.`);

    const usersGlobal = Object.entries(db.users || {})
      .filter(([_, u]) => (u.characters?.length || 0) > 0 || (u.vault?.length || 0) > 0)
      .map(([id, u]) => {
        const todoElHarem = [...(u.characters || []), ...(u.vault || [])];

        const valorReal = todoElHarem.reduce((acc, char) => {

          if (char.acquiredValue) return acc + char.acquiredValue;

          const isEaster = easter.some(e => e.id === char.id || e.nombre === char.name);
          
          let rarity;
          if (isEaster) {
            rarity = "unico";
          } else {
            rarity = getDynamicRarity(char);
          }

          return acc + getPrice(rarity);
        }, 0);

        return {
          userId: id,
          name: u.name || id.split('@')[0],
          charCount: todoElHarem.length,
          totalValue: valorReal
        };
      });

    if (usersGlobal.length === 0)
      return m.reply('ꕥ No hay coleccionistas registrados en el sistema.');

    const sorted = usersGlobal.sort((a, b) => b.totalValue - a.totalValue);

    const page = parseInt(args[0]) || 1;
    const pageSize = 10;
    const totalPages = Math.ceil(sorted.length / pageSize);

    if (page < 1 || (totalPages > 0 && page > totalPages))
      return m.reply(`ꕥ La página *${page}* no existe. Hay un total de *${totalPages}* páginas.`);

    const startIndex = (page - 1) * pageSize;
    const list = sorted.slice(startIndex, startIndex + pageSize);

    let message = `*───〔 TOP COLECCIONISTAS 〕───*\n\n`;

    message += list.map((u, i) => {
      const position = startIndex + i + 1;
      let medal = '✩';
      if (position === 1) medal = '🥇';
      if (position === 2) medal = '🥈';
      if (position === 3) medal = '🥉';

      return `${medal} *${position}. ${u.name}*\n     ╰─ ⛁ Valor Total: *$${u.totalValue.toLocaleString()}*\n     ╰─ ꕥ Personajes: *${u.charCount}*`;
    }).join('\n\n');

    message += `\n\n> ⌦ Página *${page}* de *${totalPages}*`;

    const nextPrefix = m.prefix || '.';
    if (page < totalPages) {
        message += `\n> Para ver más usa: *${nextPrefix}ctop ${page + 1}*`;
    }

    await client.sendMessage(chatId, { 
      text: message.trim(),
      mentions: list.map(u => u.userId) 
    }, { quoted: m });
  }
};
