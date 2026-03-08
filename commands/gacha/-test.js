import { resolveLidToRealJid } from "../../lib/utils.js"

const msToTime = (ms) => {
    const s = Math.floor((ms / 1000) % 60);
    const m = Math.floor((ms / (1000 * 60)) % 60);
    const h = Math.floor((ms / (1000 * 60 * 60)) % 24);
    return `${h}h ${m}m ${s}s`;
};

export default {
    //command: ['robwaifu', 'robar'],
    command: ['rwtest'],
    category: 'gacha',
    isOwner: true,
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const thiefId = m.sender;

        const thiefGlobal = db.users[thiefId];
        const chat = db.chats[chatId];

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.');
        if (chat.adminonly || !chat.gacha) return m.reply(`✎ El sistema Gacha está desactivado aquí.`);

        // 1. Identificar víctima
        const mentioned = m.mentionedJid;
        const victimIdRaw = mentioned.length > 0 ? mentioned[0] : m.quoted ? m.quoted.sender : false;
        
        if (!victimIdRaw || victimIdRaw === thiefId) {
            return m.reply(`*⚠️ Uso correcto:* \n> ${prefix}robar @usuario _Nombre_`);
        }

        const victimId = await resolveLidToRealJid(victimIdRaw, client, m.chat);
        const victimGlobal = db.users[victimId];

        if (!victimGlobal || !victimGlobal.characters?.length) {
            return m.reply('《✧》 La víctima no tiene personajes.');
        }

        // 2. Cooldown de 12 horas para el ladrón
        const now = Date.now();
        const cooldown = 12 * 60 * 60000; 
        if (now - (thiefGlobal.lastRob || 0) < cooldown) {
            const restante = cooldown - (now - thiefGlobal.lastRob);
            return m.reply(`ꕥ Debes esperar *${msToTime(restante)}* para intentar otro robo.`);
        }

        // 3. Buscar personaje en el inventario de la víctima
        const charName = text.replace(new RegExp(`@${victimIdRaw.split('@')[0]}`, 'g'), '').trim().toLowerCase();
        if (!charName) return m.reply(`✎ Indica el nombre del personaje después de la mención.`);

        const charIndex = victimGlobal.characters.findIndex(c => c.name.toLowerCase() === charName);
        if (charIndex === -1) return m.reply(`《✧》 El usuario no tiene a *${charName}*.`);

        const char = victimGlobal.characters[charIndex];

        // 4. Lógica de dificultad basada en Rarity Factor y Tamaño del Harén de la víctima
        // Factores: común: 0.5, poco común: 0.75, algo raro: 1.25, raro: 2.0, muy raro: 3.0, leyenda: 4.5
        const rarityFactors = {
            "común": 0.5, "poco común": 0.75, "algo raro": 1.25,
            "raro": 2.0, "muy raro": 3.0, "leyenda": 4.5
        };

        const factor = rarityFactors[char.rarity.toLowerCase()] || 0.5;
        const victimHaremSize = victimGlobal.characters.length;

        /**
         * LÓGICA: 
         * A mayor factor (rarityFactor), menor probabilidad base.
         * A mayor harén de la víctima, mayor es la penalización a la probabilidad.
         */
        let baseChance = (25 / factor); // Probabilidad base según rareza
        
        // Penalización por tamaño del harén de la víctima:
        // Por cada 10 personajes que tenga la víctima, la dificultad aumenta reduciendo la probabilidad.
        const difficultyMultiplier = 1 + (victimHaremSize / 50); 
        
        let finalChance = baseChance / difficultyMultiplier;

        // Capar probabilidad mínima al 0.5% para Leyendas en harenes masivos
        finalChance = Math.max(0.5, Math.min(50, finalChance));

        thiefGlobal.lastRob = now;

        // 5. Intento de robo
        const random = Math.random() * 100;

        if (random < finalChance) {
            // ÉXITO
            if (!thiefGlobal.characters) thiefGlobal.characters = [];
            
            thiefGlobal.characters.push({ ...char });
            thiefGlobal.characterCount = (thiefGlobal.characterCount || 0) + 1;
            thiefGlobal.totalRwcoins = (thiefGlobal.totalRwcoins || 0) + (char.acquiredValue || 0);

            victimGlobal.characters.splice(charIndex, 1);
            victimGlobal.characterCount = Math.max(0, victimGlobal.characterCount - 1);
            victimGlobal.totalRwcoins = Math.max(0, victimGlobal.totalRwcoins - (char.acquiredValue || 0));

            return client.sendMessage(chatId, { 
                text: `✥ *¡ROBO EXITOSO!* ✥\n\nHas logrado burlar la seguridad del harén de @${victimId.split('@')[0]} y te llevaste a *${char.name}*.\n\n> *Dificultad superada:* ${finalChance.toFixed(2)}% de éxito.`, 
                mentions: [victimId] 
            }, { quoted: m });
        } else {
            // FRACASO
            return m.reply(`ꕥ *¡FALLASTE!* ꕥ\n\nEl harén de la víctima es demasiado seguro para tus habilidades. *${char.name}* sigue en su inventario.\n\n> *Probabilidad de éxito:* ${finalChance.toFixed(2)}%`);
        }
    }
};
