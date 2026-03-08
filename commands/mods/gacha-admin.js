/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { characters, getDynamicRarity, getPrice } from '../../lib/characters.js';
import { resolveLidToRealJid } from "../../lib/utils.js";

const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
};

export default {
  command: ['addwaifu', 'delwaifu', 'release', 'delharem', 'delwtop', 'resetgacha', 'resetwtop'],
  category: 'mod',
  isOwner: true,
  run: async (client, m, args, command, text, prefix) => {
    try {
      const db = global.db.data;
      const chatId = m.chat;

      let who2 = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : null;

      const noTargetCmds = ['release', 'delwtop', 'resetgacha', 'resetwtop'];
      
      if (!who2 && !noTargetCmds.includes(command)) {
        return m.reply(`《✧》 Debes mencionar a un usuario o responder a un mensaje para usar *${prefix}${command}*.`);
      }

      let who = who2 ? await resolveLidToRealJid(who2, client, m.chat) : null;
      let mensaje = '';

      switch (command) {
        case 'addwaifu': {
          const charNameInput = text.replace(/@\d+/g, '').trim();
          if (!charNameInput) return m.reply(`「✎」 Indica el nombre del personaje.`);

          const character = characters.find(c => c.name.toLowerCase().includes(charNameInput.toLowerCase()));
          if (!character) return m.reply(`ꕥ No encontré a "${charNameInput}" en la base de datos.`);

          const currentOwner = Object.keys(db.users).find(id => 
            db.users[id].characters?.some(c => c.name.toLowerCase() === character.name.toLowerCase())
          );
          if (currentOwner) return m.reply(`⚠ Ya le pertenece a @${currentOwner.split('@')[0]}`, null, { mentions: [currentOwner] });

          const user = db.users[who];
          if (!user.characters) user.characters = [];

          const votosActuales = db.gachaVotes?.[character.name] ?? (character.votes ?? 0);
          const rarezaAct = getDynamicRarity({ ...character, votes: votosActuales });
          const precioAct = getPrice(rarezaAct);

          user.characters.push({ 
            name: character.name,
            source: character.source,
            rarity: rarezaAct,
            acquiredValue: precioAct,
            claimDate: formatDate(Date.now()) 
          });

          user.characterCount = (user.characterCount || 0) + 1;
          mensaje = `❀ *${character.name}* (${rarezaAct.toUpperCase()}) añadida al harem de *@${who.split('@')[0]}*.`;
          break;
        }

        case 'delwaifu': {
          const charNameInput = text.replace(/@\d+/g, '').trim();
          const user = db.users[who];
          if (!user || !user.characters || user.characters.length === 0) return m.reply(`《✧》 El usuario no tiene personajes.`);

          const index = user.characters.findIndex(c => c.name.toLowerCase().includes(charNameInput.toLowerCase()));
          if (index === -1) return m.reply(`ꕥ El usuario no tiene a ese personaje.`);

          const removed = user.characters.splice(index, 1);
          user.characterCount = Math.max(0, (user.characterCount || 1) - 1);
          mensaje = `ꕥ Eliminada *${removed[0].name}* de *@${who.split('@')[0]}*.`;
          break;
        }

        case 'release': {
          const charNameInput = text.trim();
          if (!charNameInput) return m.reply(`「✎」 ¿Qué personaje quieres liberar?`);

          let foundOwner = null;
          let charNameReal = "";

          for (const id in db.users) {
            const charIndex = db.users[id].characters?.findIndex(c => c.name.toLowerCase().includes(charNameInput.toLowerCase()));
            if (charIndex !== -1 && charIndex !== undefined) {
              charNameReal = db.users[id].characters[charIndex].name;
              db.users[id].characters.splice(charIndex, 1);
              db.users[id].characterCount = Math.max(0, (db.users[id].characterCount || 1) - 1);
              foundOwner = id;
              break;
            }
          }
          if (!foundOwner) return m.reply(`ꕥ No se encontró dueño para "${charNameInput}".`);
          mensaje = `🕊️ *${charNameReal}* ha sido liberada globalmente. Ex-dueño: *@${foundOwner.split('@')[0]}*.`;
          who = foundOwner; 
          break;
        }

        case 'delharem': {
          const user = db.users[who];
          const total = user.characters?.length || 0;
          user.characters = [];
          user.characterCount = 0;
          mensaje = `ꕥ Se ha vaciado el harem de *@${who.split('@')[0]}* (${total} personajes eliminados).`;
          break;
        }

        case 'delwtop': {
          const indexTop = parseInt(args[0]);
          if (isNaN(indexTop) || indexTop < 1) return m.reply(`「✎」 Indica la posición del Top que quieres resetear. Ejemplo: \`${prefix}delwtop 1\``);

          const sortedUsers = Object.entries(db.users)
            .filter(([_, u]) => (u.characters?.length || 0) > 0)
            .sort((a, b) => (b[1].characters?.length || 0) - (a[1].characters?.length || 0));

          const targetEntry = sortedUsers[indexTop - 1]; 

          if (!targetEntry) return m.reply(`ꕥ No hay nadie en la posición *#${indexTop}* del Top Waifus.`);

          const targetId = targetEntry[0];
          const targetData = targetEntry[1];
          const totalRem = targetData.characters.length;

          targetData.characters = [];
          targetData.characterCount = 0;

          mensaje = `ꕥ El harem de *@${targetId.split('@')[0]}* (Top #${indexTop}) ha sido eliminado (${totalRem} personajes).`;
          who = targetId;
          break;
        }

        case 'resetgacha': {
          for (const id in db.users) {
            db.users[id].characters = [];
            db.users[id].characterCount = 0;
          }
          db.gachaVotes = {};
          db.gachaCooldowns = {};
          
          mensaje = `亗 *RESET GACHA* 亗\n\n• Todos los personajes han sido liberados.\n• Los votos han vuelto a 0.\n• Todas las rarezas han sido restauradas a su estado original.`;
          break;
        }

        case 'resetwtop': {
          let totalLiberadas = 0;
          for (const id in db.users) {
            if (db.users[id].characters?.length) {
              totalLiberadas += db.users[id].characters.length;
              db.users[id].characters = [];
              db.users[id].characterCount = 0;
            }
          }
          mensaje = `🕊️ *RESET TOP WAIFUS*\n\nSe han liberado todas las waifus (${totalLiberadas} personajes)`;
          break;
        }
      }

      await client.sendMessage(chatId, { 
        text: mensaje, 
        mentions: who ? [who] : [] 
      }, { quoted: m });

    } catch (e) {
      m.reply(`ꕥ Error interno: ${e.message}`);
    }
  }
}
