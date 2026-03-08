/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';
const clean = (str) => str.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

export default {
    command: ['gachalist', 'glist'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const chatData = db.chats[chatId] || {};

        if (chatData.adminonly || !chatData.gacha)
            return m.reply(`✎ Estos comandos están desactivados en este grupo.`);

        const availableTypes = [...new Set(characters.map(c => c.type.toLowerCase()))];

        if (!args[0]) {
            const typesMsg = availableTypes.join('|');
            return m.reply(`《✧》 Uso correcto: *${prefix}${command} <categoría|all|serie> [página]*\nEjemplos:\n• *${prefix}${command} manga 1*\n• *${prefix}${command} all 1*\n• *${prefix}${command} Dragon Ball 1*\n\nCategorías detectadas:\n*${typesMsg}*\n\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`);
        }

        let page = 1;
        if (args.length > 1 && !isNaN(args[args.length - 1])) {
            page = Math.max(1, parseInt(args.pop()));
        }

        const query = args.join(' ').toLowerCase().trim();

        const dueñosMap = {};
        Object.entries(db.users).forEach(([id, user]) => {
            if (user.characters && Array.isArray(user.characters)) {
                user.characters.forEach(char => {
                    dueñosMap[char.name] = user.name || `@${id.split('@')[0]}`;
                });
            }
        });

        const isFilterByType = availableTypes.includes(query) || query === 'all';

        let filteredCharacters = characters.filter(c => {
            if (query === 'all') return true;
            if (availableTypes.includes(query)) return c.type.toLowerCase() === query;
            return c.source.toLowerCase().includes(query) || c.name.toLowerCase().includes(query);
        });

        if (filteredCharacters.length === 0) 
            return m.reply(`《✧》 No encontré resultados para: "${query}"\nTipos disponibles: *${availableTypes.join(', ')}*`);

        const stats = filteredCharacters.reduce((acc, char) => {
            const source = char.source;
            if (!acc[source]) acc[source] = { total: 0, reclamados: 0, type: char.type };
            acc[source].total++;
            if (dueñosMap[char.name]) acc[source].reclamados++;
            return acc;
        }, {});

        const sortedSources = Object.keys(stats).sort();
        const totalEnFiltro = filteredCharacters.length;
        const reclamadosEnFiltro = filteredCharacters.filter(c => dueñosMap[c.name]).length;

        const stars = {
            "comun": "☆", 
            "poco comun": "★", 
            "algo raro": "★☆",
            "raro": "★★", 
            "muy raro": "★★☆", 
            "leyenda": "★★★", 
            "legendario": "★★★",
            "mitico": "★★★☆", 
            "unico": "★★★★",
            "easter": "亗",
        };

        const typeIcons = {
            "juego": "亗", "anime": "✥", "manga": "✎", "serie": "ꕥ", "pelicula": "❂", "evento": "ⴵ", "manhwa": "✎", "web": "❀",
        };

        let message = `*───〔 LISTA ${query.toUpperCase()} 〕───*\n`;
        message += `- Series: *${sortedSources.length}*\n`;
        message += `- Personajes: *${totalEnFiltro}*\n`;
        message += `- Reclamados: *${reclamadosEnFiltro}*\n`;
        message += `-  Disponibles: *${totalEnFiltro - reclamadosEnFiltro}*\n`;
        message += `────────────────\n`;

        if (sortedSources.length === 1 || (!isFilterByType && query !== 'all')) {
            const perPage = 15;
            const totalPages = Math.ceil(totalEnFiltro / perPage);
            if (page > totalPages) return m.reply(`《✧》 Página inexistente. Máximo: *${totalPages}*.`);

            const currentItems = filteredCharacters.slice((page - 1) * perPage, page * perPage);
            const titulo = sortedSources.length === 1 ? sortedSources[0] : `Resultados: ${query}`;

            message += `*${titulo.toUpperCase()}*\n──────────────────────\n`;

            currentItems.forEach(c => {
                const dueño = dueñosMap[c.name] ? `✥ ${dueñosMap[c.name]}` : '_Disponible_';
                const votos = db.gachaVotes?.[c.name] ?? (c.votes ?? 0);
                const rarezaAct = getDynamicRarity({ ...c, votes: votos });
                const precio = getPrice(rarezaAct); 
                
                const rarezaLimpia = clean(rarezaAct);

                message += `${stars[rarezaLimpia] || '⭐'} *${c.name}* [${typeIcons[c.type.toLowerCase()] || '•'}]\n`;
                message += `   ↳ Valor: $${precio.toLocaleString()} • ${dueño}\n\n`;
            });

            message += `➮ Página *${page}* de *${totalPages}*`;
        } else {
            const perPage = 10;
            const totalPages = Math.ceil(sortedSources.length / perPage);
            if (page > totalPages) return m.reply(`《✧》 Página inexistente. Máximo: *${totalPages}*.`);

            const currentSources = sortedSources.slice((page - 1) * perPage, page * perPage);

            message += `*❒ LISTADO DE SERIES:* \n\n`;
            message += currentSources.map(serie => {
                const data = stats[serie];
                const porc = Math.floor((data.reclamados / data.total) * 100);
                return `${typeIcons[data.type.toLowerCase()] || '•'} *${serie}*\n   ↳ [${data.reclamados}/${data.total}] • ${porc}% reclamado`;
            }).join('\n\n');

            message += `\n\n➮ Página *${page}* de *${totalPages}*`;
        }

        message += `\n\n> Filtros: ${availableTypes.join(', ')}, all.`;

        await client.sendMessage(chatId, { 
            text: message, 
            mentions: [...message.matchAll(/@(\d+)/g)].map(v => v[1] + '@s.whatsapp.net') 
        }, { quoted: m });
    },
};
