/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';
import { easter } from '../../lib/easter_eggs.js';
import { resolveLidToRealJid } from "../../lib/utils.js";

const clean = (str) => str.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") 
    .replace(/[^a-z0-9\s]/g, "")    
    .trim();

export default {
    command: ['harem', 'chars', 'characters'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const mentioned = m.mentionedJid;

        const who2 = mentioned.length > 0 ? mentioned[0] : (m.quoted ? m.quoted.sender : m.sender);
        const userId = await resolveLidToRealJid(who2, client, m.chat);

        const userGlobal = db.users[userId];
        const name = userGlobal?.name || m.pushName || userId.split('@')[0];
        const chatConfig = db.chats[chatId] || {};

        if (chatConfig.adminonly || !chatConfig.gacha)
            return m.reply(`✎ Estos comandos están desactivados en este grupo.`);

        if (!userGlobal?.characters?.length) {
            return m.reply(userId === m.sender ? `ꕥ No tienes personajes.` : `ꕥ *${name}* no tiene personajes.`);
        }

        const allChars = [...characters, ...easter];

        let userCharacters = userGlobal.characters.map(char => {
            const votos = db.gachaVotes?.[char.name] || 0;
            const charData = allChars.find(c => c.name === char.name) || char;
            const realRarity = getDynamicRarity({ ...charData, votes: votos });
            const currentPrice = getPrice(realRarity); 
            
            return { 
                ...char, 
                currentRarity: realRarity, 
                cleanRarity: clean(realRarity),
                price: currentPrice
            };
        });

        let filterRarity = null;
        let pageInput = args[0];

        if (args.length > 0) {
            const inputFull = clean(args.join(' '));
            const availableRarities = [...new Set(userCharacters.map(c => c.cleanRarity))];
            const found = availableRarities.find(r => inputFull.startsWith(r));

            if (found) {
                filterRarity = found;
                const wordsInRarity = found.split(/\s+/).length;
                pageInput = args[wordsInRarity];
            }
        }

        if (filterRarity) {
            userCharacters = userCharacters.filter(char => char.cleanRarity === filterRarity);
        }

        if (userCharacters.length === 0 && filterRarity) {
            return m.reply(`ꕥ No tienes personajes con esa rareza.`);
        }

        const total = userCharacters.length;
        const perPage = 15;
        const page = Math.max(1, parseInt(pageInput) || 1);
        const pages = Math.ceil(total / perPage);

        if (page > pages) return m.reply(`ꕥ Página inválida. Solo hay *${pages}* páginas.`);

        const start = (page - 1) * perPage;
        const end = Math.min(start + perPage, total);
        const charactersOnPage = userCharacters.slice(start, end);

        const totalValue = userCharacters.reduce((acc, char) => acc + char.price, 0);

        let message = `❀ *HAREM DE ${name.toUpperCase()}* ❀\n`;
        if (filterRarity) message += `> Filtro: *${filterRarity.toUpperCase()}*\n`;
        message += `> Personajes: *${total}*\n`;
        message += `> Valor de esta sección: *$${totalValue.toLocaleString()}*\n\n`;

        charactersOnPage.forEach((char, i) => {
            const decor = char.cleanRarity === 'easter' ? '亗' : '✩';
            message += `${decor} ${start + i + 1}. *${char.name}* ($${char.price.toLocaleString()})\n`;
        });

        message += `\n────────────────`;
        message += `\n✎ *Rarezas:*`;
        message += `\n> comun | poco comun | algo raro | raro | muy raro | leyenda | mitico`;
        message += `\n➮ Página *${page}* de *${pages}*`;
        message += `\n\n> Ejemplo: *${prefix}${command} ${filterRarity || '<rareza>'} 2*`;

        await client.sendMessage(chatId, { text: message }, { quoted: m });
    }
};
