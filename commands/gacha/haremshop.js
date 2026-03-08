import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';

function obtenerTiempoRestante(expira) {
    const ahora = Date.now();
    const diferencia = expira - ahora;
    if (diferencia <= 0) return 'Expirado';
    const h = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diferencia / (1000 * 60)) % 60);
    const d = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    return `${d}d ${h}h ${m}m`;
}

export default {
    command: ['charshop', 'cshop', 'buychar', 'buyc'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const userId = m.sender;
        const chatConfig = db.chats[chatId];
        const cmd = command.toLowerCase();

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.');
        if (chatConfig.adminonly || !chatConfig.gacha) return m.reply(`✎ El sistema Gacha está desactivado aquí.`);

        // --- LÓGICA: TIENDA (haremshop / wshop) ---
        if (['charshop', 'cshop'].includes(cmd)) {
            const personajesEnVenta = [];
            
            for (const [uid, userChatData] of Object.entries(chatConfig.users || {})) {
                if (userChatData.personajesEnVenta) {
                    userChatData.personajesEnVenta.forEach(p => {
                        personajesEnVenta.push({ ...p, vendedor: uid });
                    });
                }
            }

            if (personajesEnVenta.length === 0) return m.reply('ꕥ No hay personajes en venta en este grupo actualmente.');

            const page = parseInt(args[0]) || 1;
            const perPage = 6;
            const totalPages = Math.ceil(personajesEnVenta.length / perPage);
            if (page < 1 || page > totalPages) return m.reply(`《✧》 Página inexistente. Total: ${totalPages}`);

            const lista = personajesEnVenta.slice((page - 1) * perPage, page * perPage);
            const stars = { "común": "☆", "poco común": "★", "algo raro": "★☆", "raro": "★★", "muy raro": "★★☆", "leyenda": "★★★" };

            let txt = `*─〔 MERCADO GACHA 〕─*\n\n`;

            lista.forEach((p) => {
                const vendNombre = db.users[p.vendedor]?.name || p.vendedor.split('@')[0];
                const tiempo = obtenerTiempoRestante(p.expira);
                
                const votos = db.gachaVotes?.[p.name] || 0;
                const charData = characters.find(c => c.name === p.name) || p;
                const rarezaAct = getDynamicRarity({ ...charData, votes: votos });
                const iconoRareza = stars[rarezaAct.toLowerCase()] || "⭐";

                txt += `> ꕥ *${p.name}*\n`;
                txt += `> ❂ Rareza › *${iconoRareza} ${rarezaAct.toUpperCase()}*\n`;
                txt += `> ⛁ Precio › *$${p.precio.toLocaleString()}*\n`;
                txt += `> ✥ Vendedor › *${vendNombre}*\n`;
                txt += `> ❀ Expira › *${tiempo}*\n\n`;
            });

            txt += `> ⌦ Página *${page}* de *${totalPages}*\n`;
            txt += `> ⴵ Usa *${prefix}buychar [nombre]* para comprar.`;

            return m.reply(txt);
        }

        // --- LÓGICA: COMPRAR (buychar / buyc) ---
        if (['buychar', 'buyc'].includes(cmd)) {
            const query = args.join(' ').trim().toLowerCase();
            if (!query) return m.reply(`✎ ¿Qué personaje deseas comprar? Ejemplo: *${prefix}buychar Miku*`);

            let foundChar = null;
            let vendedorId = null;
            let charIndex = -1;

            for (const [uid, userChatData] of Object.entries(chatConfig.users || {})) {
                if (userChatData.personajesEnVenta) {
                    const idx = userChatData.personajesEnVenta.findIndex(p => p.name.toLowerCase() === query);
                    if (idx !== -1) {
                        foundChar = userChatData.personajesEnVenta[idx];
                        vendedorId = uid;
                        charIndex = idx;
                        break;
                    }
                }
            }

            if (!foundChar) return m.reply(`《✧》 No encontré a *${query}* en venta.`);
            if (vendedorId === userId) return m.reply(`《✧》 No puedes comprar tu propio personaje.`);

            const comprador = db.users[userId];
            const vendedor = db.users[vendedorId];

            if ((comprador.coins || 0) < foundChar.precio) {
                return m.reply(`ꕥ Monedas insuficientes. Necesitas *$${foundChar.precio.toLocaleString()}*.`);
            }

            // Transacción
            comprador.coins -= foundChar.precio;
            vendedor.coins = (vendedor.coins || 0) + foundChar.precio;

            if (!comprador.characters) comprador.characters = [];
            const { precio, expira, vendedor: _, ...datosPersonaje } = foundChar;
            comprador.characters.push(datosPersonaje);

            chatConfig.users[vendedorId].personajesEnVenta.splice(charIndex, 1);

            comprador.characterCount = (comprador.characterCount || 0) + 1;
            vendedor.characterCount = Math.max(0, (vendedor.characterCount || 0) - 1);

            return m.reply(`¡${foundChar.name} ahora es de *${m.pushName}*!\n> *$${foundChar.precio.toLocaleString()}* enviados a *${vendedor.name || 'vendedor'}*.`);
        }
    }
};
