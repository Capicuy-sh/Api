/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { characters, getDynamicRarity, getPrice } from '../../lib/characters.js';

export default {
    command: ['libres', 'freedom'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;

        try {
            if (!characters || characters.length === 0) return m.reply('❌ No hay personajes en la base de datos.');

            const yaReclamados = new Set();
            Object.values(db.users).forEach(u => {
                if (u.characters) {
                    u.characters.forEach(c => yaReclamados.add(c.name));
                }
            });

            const libres = characters.filter(p => !yaReclamados.has(p.name));

            if (libres.length === 0) {
                return m.reply('《✧》 ¡Increíble! No queda ningún personaje libre en el sistema.');
            }

            const itemsPerPage = 15;
            const totalPages = Math.ceil(libres.length / itemsPerPage);
            const page = Math.max(1, parseInt(args[0]) || 1);

            if (page > totalPages) {
                return m.reply(`ꕥ La página ${page} no existe. Total de páginas: ${totalPages}`);
            }

            const startIndex = (page - 1) * itemsPerPage;
            const paginatedLibres = libres.slice(startIndex, startIndex + itemsPerPage);

            const stars = {
                "común": "☆",
                "poco común": "★",
                "algo raro": "★☆",
                "raro": "★★",
                "muy raro": "★★☆",
                "leyenda": "★★★",
                "mitico": "★★★☆",
                "unico": "★★★★"
            };

            let message = `*✩ Personajes Libres (✿❛◡❛)*\n`;
            message += `*❒ Disponibles:* ${libres.length}\n`;
            message += `*❒ Total Base:* ${characters.length}\n\n`;

            message += paginatedLibres.map((p, i) => {
                const globalIndex = startIndex + i + 1;
               
                const votosActuales = db.gachaVotes?.[p.name] ?? (p.votes ?? 0);
                const rarezaDinamica = getDynamicRarity({ ...p, votes: votosActuales });
                const precioDinamico = getPrice(rarezaDinamica);
                const icono = stars[rarezaDinamica] || "⭐";

                return `*${globalIndex}.* ${p.name} ${icono}\n   _Anime: ${p.source}_\n   _Valor: $${precioDinamico.toLocaleString()}_ • _Votos: ${votosActuales}_`;
            }).join('\n\n');

            message += `\n\n> ⌦ Página *${page}* de *${totalPages}*`;
            message += `\n> 💡 Usa \`${prefix}${command} [página]\` para navegar.`;

            await client.sendMessage(chatId, { text: message }, { quoted: m });

        } catch (error) {
            console.error(error);
            await m.reply('❌ Error al obtener la lista de personajes libres.');
        }
    }
};
