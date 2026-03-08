/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
    command: ['pendientes', 'apendientes', 'padd', 'apadd', 'pdel', 'apdel'],
    category: 'utilidad',
    run: async (client, m, args, command) => {
        const db = global.db.data;
        const chatId = m.chat;
        const userId = m.sender;
        
        const isGroupMode = command.startsWith('a');
        
        if (isGroupMode) {
            if (!m.isGroup) return m.reply('「✎」Este comando solo puede ser usado en grupos.');
            
            const metadata = await client.groupMetadata(chatId).catch(() => ({}));
            const participants = metadata.participants || [];
            const userAdmin = participants.find(p => p.id === userId || p.jid === userId || p.phoneNumber === userId);
            const isAdmin = userAdmin?.admin || userAdmin?.isSuperAdmin;

            if (!isAdmin) return m.reply('「✎」Solo los administradores pueden gestionar la lista del grupo.');
        }

        if (isGroupMode) {
            if (!db.chats[chatId]) db.chats[chatId] = {};
            db.chats[chatId].pendientes = db.chats[chatId].pendientes || [];
        } else {
            if (!db.users[userId]) db.users[userId] = {};
            db.users[userId].pendientes = db.users[userId].pendientes || [];
        }

        const list = isGroupMode ? db.chats[chatId].pendientes : db.users[userId].pendientes;
        const typeLabel = isGroupMode ? 'ɢʀᴜᴘᴀʟ' : 'ᴘᴇʀsᴏɴᴀʟ';
        const cmdBase = command.replace(/^a/, ''); 

        if (cmdBase === 'pendientes') {
            if (list.length === 0) return m.reply(`「✿」La lista ${typeLabel} está vacía.`);
            
            let txt = `┏━━〔 *ʟɪsᴛᴀ ${typeLabel}* 〕━━┓\n┃\n`;
            list.forEach((item, i) => {
                txt += `*${i + 1}-* ${item}\n`;
            });
            txt += `┃\n┗━━━━━━━━━━━━━━━━┛\n\n_Usa #${command.replace('pendientes', 'pdel')} <número> para eliminar._`;
            return m.reply(txt);
        }

        if (cmdBase === 'padd') {
            const textToAdd = args.join(' ');
            if (!textToAdd) return m.reply(`「✎」Escribe lo que deseas agregar.\nEj: #${command} Comprar pan`);
            
            list.push(textToAdd);
            return m.reply(`「✓」Agregado a la lista ${typeLabel}.`);
        }

        if (cmdBase === 'pdel') {
            const index = parseInt(args[0]) - 1;
            if (isNaN(index) || !list[index]) return m.reply(`「✎」Ingresa un número válido de la lista.\nEj: #${command} 1`);
            
            const removed = list.splice(index, 1);
            return m.reply(`「✓」Eliminado "${removed}" de la lista ${typeLabel}.`);
        }
    }
}
