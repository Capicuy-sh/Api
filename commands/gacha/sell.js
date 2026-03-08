export default {
    command: ['sell', 'vender', 'removesell', 'removerventa'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const userId = m.sender;
        const userGlobal = db.users[userId];
        const chatData = db.chats[chatId];

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.');
        if (chatData.adminonly || !chatData.gacha) return m.reply(`✎ El sistema Gacha está desactivado aquí.`);

        if (!userGlobal.characters) userGlobal.characters = [];
        if (!chatData.users) chatData.users = {};
        if (!chatData.users[userId]) chatData.users[userId] = { personajesEnVenta: [] };
        
        const userChatData = chatData.users[userId];
        const cmd = command.toLowerCase();

        if (['removesell', 'removerventa'].includes(cmd)) {
            const characterName = args.join(' ')?.trim()?.toLowerCase();
            if (!characterName) return m.reply(`✎ Especifica el nombre. Ejemplo: *${prefix}${command} Miku*`);

            if (!userChatData.personajesEnVenta?.length) 
                return m.reply('《✧》 No tienes personajes en venta en este grupo.');

            const index = userChatData.personajesEnVenta.findIndex(p => p.name.toLowerCase() === characterName);
            if (index === -1) return m.reply(`《✧》 No encontré a *${characterName}* en tus ventas.`);

            const devuelto = userChatData.personajesEnVenta.splice(index, 1)[0];
            
            const { precio, expira, vendedor, ...datosBase } = devuelto;
            userGlobal.characters.push(datosBase);

            return m.reply(`✎ *${devuelto.name}* ha sido retirado de la venta y devuelto a tu harem.`);
        }

        if (['sell', 'vender'].includes(cmd)) {
            const precioCoins = parseInt(args[0]);
            const personajeNombre = args.slice(1).join(' ').trim().toLowerCase();

            if (isNaN(precioCoins) || !personajeNombre) {
                return m.reply(`✎ Uso correcto:\n*${prefix}${command} [precio] [nombre]*\nEjemplo: *${prefix}${command} 50000 Mao Mao*`);
            }

            const charIndex = userGlobal.characters.findIndex(c => c.name.toLowerCase() === personajeNombre);
            if (charIndex === -1) return m.reply(`《✧》 No tienes a *${personajeNombre}* en tu harem.`);

            if (precioCoins < 100) return m.reply(`《✧》 El precio mínimo es de *$100*.`);
            if (precioCoins > 666666666666666) return m.reply(`《✧》 El precio máximo es de $666,666,666,666,666*.`);

            const character = userGlobal.characters[charIndex];
            
            const tiempoExpira = 3 * 24 * 60 * 60 * 1000; 
            const nuevaVenta = {
                ...character,
                precio: precioCoins,
                vendedor: userId,
                expira: Date.now() + tiempoExpira
            };

            if (!userChatData.personajesEnVenta) userChatData.personajesEnVenta = [];
            userChatData.personajesEnVenta.push(nuevaVenta);
            userGlobal.characters.splice(charIndex, 1); 

            const txt = `*─〔 MERCADO GACHA 〕─*\n\n` +
                `➩ *Personaje ›* ${character.name}\n` +
                `⛁ *Precio ›* $${precioCoins.toLocaleString()}\n` +
                `✥ *Vendedor ›* @${userId.split('@')[0]}\n` +
                `❖ *Estado ›* En venta (3 días)\n\n` +
                `> _Nota: Usa *${prefix}buy ${character.name}* para comprarlo._\n` +
                `> _Si quieres retirarlo, usa *${prefix}removesell ${character.name}*_`;

            await client.sendMessage(chatId, { text: txt, mentions: [userId] }, { quoted: m });
        }
    }
};
