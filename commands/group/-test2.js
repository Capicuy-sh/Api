import { resolveLidToRealJid } from "../../lib/utils.js";
import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';
import { easter } from '../../lib/easter_eggs.js';

const msToTime = (ms) => {
    if (ms <= 0) return "Ahora mismo";
    const sec = Math.floor(ms / 1000);
    const min = Math.floor(sec / 60);
    const hour = Math.floor(min / 60);
    const day = Math.floor(hour / 24);
    return `${day}d ${hour % 24}h ${min % 60}m ${sec % 60}s`;
};

export default {
    command: ['info', 'user'],
    category: 'stats',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const now = Date.now();
        const INACTIVE_LIMIT = 24 * 60 * 60 * 1000; // 24 Horas

        // --- 1. DETECTAR ADMIN Y ARGUMENTOS ---
        const groupMetadata = m.isGroup ? await client.groupMetadata(chatId) : {};
        const userAdmin = groupMetadata.participants?.find(p => p.id === m.sender);
        const isAdmin = userAdmin?.admin === 'admin' || userAdmin?.admin === 'superadmin' || m.sender === m.chat.split('-')[0] + '@s.whatsapp.net';

        const subCommand = args[0] ? args[0].toLowerCase() : null;
        const mentioned = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : (m.quoted ? m.quoted.sender : null);

        // --- 2. LÓGICA EXCLUSIVA DE ADMIN (view, inactivos, clear) ---
        const adminCommands = ['view', 'inactivos', 'clear'];
        
        if (isAdmin && adminCommands.includes(subCommand)) {
            const chatUsers = db.chats[chatId]?.users || {};
            let list = [];
            let totalClaimsDel = 0;
            let totalCoinsDel = 0;
            let count = 0;

            // CASO A: info clear @mención (Borrado forzado)
            if (subCommand === 'clear' && mentioned) {
                delete db.users[mentioned];
                if (db.chats[chatId].users[mentioned]) delete db.chats[chatId].users[mentioned];
                return m.reply(`🗑 Se ha borrado toda la información de @${mentioned.split('@')[0]} permanentemente.`, null, { mentions: [mentioned] });
            }

            // CASO B: Listar o limpiar masivamente
            for (const jid in chatUsers) {
                const uData = db.users[jid];
                const lastActive = uData?.lastDaily || 0; 
                const diff = now - lastActive;
                const isInactive = diff > INACTIVE_LIMIT;

                if (subCommand === 'view' || (subCommand === 'inactivos' && isInactive) || (subCommand === 'clear' && isInactive)) {
                    if (subCommand === 'clear') {
                        totalClaimsDel += uData?.characters?.length || 0;
                        totalCoinsDel += (uData?.coins || 0) + (uData?.bank || 0);
                        delete db.users[jid];
                        delete db.chats[chatId].users[jid];
                        count++;
                    } else {
                        const name = uData?.name || jid.split('@')[0];
                        list.push(`• ${name} -> hace ${msToTime(diff)}`);
                    }
                }
            }

            if (subCommand === 'clear') {
                return m.reply(`♻ *LIMPIEZA COMPLETADA*\n\n> Usuarios eliminados: ${count}\n> Claims liberadas: ${totalClaimsDel}\n> Monedas borradas: $${totalCoinsDel.toLocaleString()}`);
            }

            if (list.length === 0) return m.reply(`ꕥ No hay usuarios que coincidan con la búsqueda.`);
            
            const header = subCommand === 'view' ? 'VISTAS GENERALES' : 'USUARIOS INACTIVOS (+24H)';
            return m.reply(`*✰ ${header} ✰*\n\n${list.join('\n')}`);
        }

        // --- 3. LÓGICA DE INFO PERSONAL / TARGET (Si no es comando admin o no es admin) ---
        const targetId = mentioned || m.sender;
        const user = db.users[targetId];

        if (!user) return m.reply("ꕥ El usuario no tiene datos en la base de datos.");

        const allChars = [...characters, ...easter];
        const harem = user.characters || [];
        const rarityCounts = {};
        let valorHarem = 0;

        harem.forEach(c => {
            const cData = allChars.find(char => char.name === c.name) || c;
            const votes = db.gachaVotes?.[c.name] || 0;
            const rar = getDynamicRarity({ ...cData, votes }).toLowerCase();
            rarityCounts[rar] = (rarityCounts[rar] || 0) + 1;
            valorHarem += getPrice(rar);
        });

        // Rankings
        const allUsers = Object.entries(db.users);
        const puestoBal = allUsers.sort((a, b) => (b[1].coins + (b[1].bank || 0)) - (a[1].coins + (a[1].bank || 0))).findIndex(u => u[0] === targetId) + 1;
        const puestoChar = allUsers.sort((a, b) => (b[1].characters?.length || 0) - (a[1].characters?.length || 0)).findIndex(u => u[0] === targetId) + 1;

        const balTotal = (user.coins || 0) + (user.bank || 0);
        const connection = user.lastDaily ? msToTime(now - user.lastDaily) : "Desconocido";

        let infoMsg = `*───〔 INFO DE USUARIO 〕───*\n\n`;
        infoMsg += `*Nombre ›* ${user.name || 'Sin nombre'}\n`;
        infoMsg += `*Últ. Conexión ›* ${connection}\n`;
        infoMsg += `*Nivel ›* ${user.level || 0} (${user.exp || 0} exp)\n`;
        infoMsg += `*Comandos ›* ${user.usedcommands || 0}\n\n`;

        infoMsg += `*ECONOMÍA*\n`;
        infoMsg += `> ⛁ *Billetera ›* $${(user.coins || 0).toLocaleString()}\n`;
        infoMsg += `> ⛁ *Banco ›* $${(user.bank || 0).toLocaleString()}\n`;
        infoMsg += `> ⛁ *Total ›* $${balTotal.toLocaleString()}\n`;
        infoMsg += `> *Top Bal ›* #${puestoBal}\n\n`;

        infoMsg += `*❀ HAREM GACHA*\n`;
        infoMsg += `> ✿ *Tamaño ›* ${harem.length}\n`;
        infoMsg += `> *Valor ›* $${valorHarem.toLocaleString()}\n`;
        infoMsg += `> *Top Harem ›* #${puestoChar}\n\n`;

        infoMsg += `*Rarezas:*\n`;
        const order = ['comun', 'poco comun', 'algo raro', 'raro', 'muy raro', 'leyenda', 'mítico', 'único'];
        order.forEach(r => {
            if (rarityCounts[r]) {
                infoMsg += `> • ${r.charAt(0).toUpperCase() + r.slice(1)}: ${rarityCounts[r]}\n`;
            }
        });

        return client.sendMessage(chatId, { text: infoMsg }, { quoted: m });
    }
};
