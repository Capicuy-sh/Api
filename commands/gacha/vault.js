/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';

export default {
    command: ['cvault'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const userId = m.sender;
        const user = db.users[userId];
        const now = Date.now();
        
        const COSTO_SEMANA = 10000000;
        const UNA_SEMANA = 7 * 24 * 60 * 60 * 1000;
        const ITEMS_POR_PAGINA = 10;

        const limits = {
            ownerVip: Infinity,
            ultraVip: 60,
            superVip: 25,
            vip: 10
        };

        let userRange = null;
        if (user.ownerVip) userRange = 'ownerVip';
        else if (user.ultraVip > now) userRange = 'ultraVip';
        else if (user.superVip > now) userRange = 'superVip';
        else if (user.vip > now) userRange = 'vip';

        if (!userRange) return m.reply(`《 ✕ 》 La Bóveda es exclusiva para usuarios VIP.`);

        const maxLimit = limits[userRange];
        const displayLimit = maxLimit === Infinity ? '∞' : maxLimit; 

        if (!user.vault) user.vault = [];
        if (!user.vaultExpiry) user.vaultExpiry = 0;

        if (args[0] === 'pagar' || args[0] === 'renovar') {
            if (user.coins < COSTO_SEMANA) return m.reply(`✕ No tienes suficientes Coins.`);
            user.coins -= COSTO_SEMANA;
            user.vaultExpiry = (user.vaultExpiry > now ? user.vaultExpiry : now) + UNA_SEMANA;
            return m.reply(`❂ *Bóveda Renovada*\nExpira el: *${new Date(user.vaultExpiry).toLocaleDateString()}*`);
        }

        const estaActiva = user.vaultExpiry > now;

        if (args[0] === 'in') {
            if (!estaActiva) return m.reply(`《 ✕ 》 Tu suscripción venció. Usa \`${prefix}${command} pagar\`.`);
            if (user.vault.length >= maxLimit) return m.reply(`✕ Límite alcanzado para tu rango (${displayLimit}).`);

            const charName = args.slice(1).join(' ').toLowerCase().trim();
            if (!charName) return m.reply(`✎ Uso: \`${prefix}${command} in <nombre>\``);

            const charIndex = user.characters.findIndex(c => c.name.toLowerCase() === charName);
            if (charIndex === -1) return m.reply(`✕ No tienes a ese personaje en tu inventario.`);

            const character = user.characters.splice(charIndex, 1)[0];
            user.vault.push(character);
            return m.reply(`亗 *${character.name}* ha sido asegurado con éxito.`);
        }

        if (args[0] === 'out') {
            if (!estaActiva) return m.reply(`《 ✕ 》 Tu suscripción venció.`);
            const outName = args.slice(1).join(' ').toLowerCase().trim();
            if (!outName) return m.reply(`✎ Uso: \`${prefix}${command} out <nombre>\``);

            const vIndex = user.vault.findIndex(c => c.name.toLowerCase() === outName);
            if (vIndex === -1) return m.reply(`✕ No encontré a ese personaje en la bóveda.`);
            
            const char = user.vault.splice(vIndex, 1)[0];
            if (!user.characters) user.characters = [];
            user.characters.push(char);
            return m.reply(`⬚ *${char.name}* ha vuelto a tu inventario.`);
        }

        const page = Math.max(1, parseInt(args[0]) || 1);
        const totalVault = user.vault.length;
        
        const valorTotalBoveda = user.vault.reduce((acc, char) => {
            const votos = db.gachaVotes?.[char.name] || 0;
            const charData = characters.find(c => c.name === char.name) || char;
            const rarezaAct = getDynamicRarity({ ...charData, votes: votos });
            return acc + getPrice(rarezaAct);
        }, 0);

        const pages = Math.ceil(totalVault / ITEMS_POR_PAGINA) || 1;
        if (page > pages) return m.reply(`ꕥ Página inválida. Hay un total de *${pages}* páginas.`);

        const start = (page - 1) * ITEMS_POR_PAGINA;
        const end = Math.min(start + ITEMS_POR_PAGINA, totalVault);
        const charactersOnPage = user.vault.slice(start, end);

        let info = `❀ *BÓVEDA DE ${m.pushName?.toUpperCase() || 'USUARIO'}* ❀\n`;
        info += `> Total personajes: *${totalVault}*\n`;
        info += `> Límite: *${totalVault} / ${displayLimit}*\n`;
        info += `> Valor de Bóveda: *$${valorTotalBoveda.toLocaleString()}*\n`;
        info += `> Estado: *${estaActiva ? 'Activa' : 'Vencida'}*\n\n`;

        if (totalVault === 0) {
            info += `_La bóveda está vacía._\n`;
        } else {
            charactersOnPage.forEach((char, i) => {
                const votos = db.gachaVotes?.[char.name] || 0;
                const charData = characters.find(c => c.name === char.name) || char;
                const rarezaAct = getDynamicRarity({ ...charData, votes: votos });
                const valorActual = getPrice(rarezaAct);

                info += `✩ ${start + i + 1}. *${char.name}* ($${valorActual.toLocaleString()})\n`;
            });
        }

        info += `\n➮ Página *${page}* de *${pages}*\n`;
        info += `> Usa *${prefix}${command} [página]* para ver más.\n`;
        info += `> Acciones: *in* / *out* / *pagar*`;

        return m.reply(info);
    }
};
