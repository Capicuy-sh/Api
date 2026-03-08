/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import path from 'path'

export default {
  command: ['resetcode'],
  category: 'owner',
  isOwner: true,
  run: async (client, m, { conn, args }) => {
    
    let who = m.mentionedJid && m.mentionedJid[0] 
      ? m.mentionedJid[0] 
      : m.quoted 
        ? m.quoted.sender 
        : m.sender;

    if (!global.db.data.users[who]) {
      return client.reply(m.chat, 'ꕥ El usuario no está registrado en la base de datos.', m);
    }

    global.db.data.users[who].Subs = 0;

    const name = await client.getName(who);
    
    return client.reply(
      m.chat, 
      `ꕤ *Reset Exitoso*\n\nEl temporizador de vinculación para *${name}* ha sido eliminado. Ya puede solicitar un nuevo código.`, 
      m
    );
  }
};
