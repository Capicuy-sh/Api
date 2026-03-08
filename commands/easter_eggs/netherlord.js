import { easter, getPrice } from '../../lib/easter_eggs.js';
import { objetos } from '../../lib/objects.js';

export default {
    //command: ['netherlord'],
    category: 'easter egg',
    isOwner: true,
    run: async (client, m) => {
        const db = global.db.data;
        const userId = m.sender;
        const userGlobal = db.users[userId];

        // Inicializar almacenamiento global si no existe
        if (!db.easter_unlocked) db.easter_unlocked = {};
        // Inicializar lista de usuarios que ya reclamaron su premio de consolación
        if (!db.easter_unlocked_claimed) db.easter_unlocked_claimed = {};

        // 1. Buscamos al Staff
        const char = easter.find(c => c.id === "netherlord");
        if (!char) return;

        // 2. Formato de Contacto (Siempre disponible)
        const vcard = 'BEGIN:VCARD\n' +
                    'VERSION:3.0\n' +
                    `FN:${char.nombre}\n` +
                    `ORG:${char.puesto};\n` +
                    `TEL;type=CELL;type=VOICE;waid=${char.numero}:${char.numero}\n` +
                    'END:VCARD';

        // 3. LÓGICA DE RECOMPENSA SECUNDARIA (Si ya fue desbloqueado globalmente)
        if (db.easter_unlocked[char.id]) {
            const winnerId = db.easter_unlocked[char.id].by;
            
            // Verificar si el usuario actual ya reclamó su recompensa de consolación
            if (!db.easter_unlocked_claimed[char.id]) db.easter_unlocked_claimed[char.id] = [];
            
            if (db.easter_unlocked_claimed[char.id].includes(userId)) {
                return m.reply(`ꕥ Ya has recibido tus beneficios por este Easter Egg anteriormente.`);
            }

            // Entregar 500M coins (Consolación)
            userGlobal.coins = (userGlobal.coins || 0) + 500000000;
            db.easter_unlocked_claimed[char.id].push(userId);

            // Enviar contacto y aviso
            await client.sendMessage(m.chat, { 
                contacts: { displayName: char.nombre, contacts: [{ vcard }] } 
            }, { quoted: m });

            return m.reply(`⚠️ Este Easter Egg ya fue reclamado originalmente por @${winnerId.split('@')[0]}.\n\n*RECOMPENSA DE CONSOLACIÓN:* \n• 500,000,000 Coins\n\n_Has recibido el contacto del Staff y un bono menor._`, null, { mentions: [winnerId] });
        }

        // --- 4. LÓGICA PARA EL PRIMER GANADOR (500,000M) ---
        
        const ticketItem = objetos.find(o => o.id === 'ticket_voto');
        const valorHarem = getPrice(char.rarity);

        // Registrar desbloqueo global y añadir al ganador a la lista de reclamados
        db.easter_unlocked[char.id] = { by: userId, date: new Date().toLocaleString() };
        if (!db.easter_unlocked_claimed[char.id]) db.easter_unlocked_claimed[char.id] = [];
        db.easter_unlocked_claimed[char.id].push(userId);

        // A. Agregar al Harem
        userGlobal.characters.push({
            id: char.id,
            nombre: char.nombre,
            puesto: char.puesto,
            rarity: char.rarity || "unico"
        });

        // B. Entregar 500,000M coins
        userGlobal.coins = (userGlobal.coins || 0) + 500000000000;

        // C. Entregar 100 Tickets
        if (ticketItem) {
            if (!userGlobal.inventory) userGlobal.inventory = [];
            const userTicket = userGlobal.inventory.find(i => i.name === ticketItem.name);
            if (userTicket) userTicket.quantity += 100;
            else userGlobal.inventory.push({ name: ticketItem.name, quantity: 100 });
        }

        // 5. Mensaje de Gran Premio
        let info = `*🎊 ¡ERES EL PRIMER DESCUBRIDOR GLOBAL! 🎊*\n\n`;
        info += `> *Personaje Único:* ${char.nombre}\n`;
        info += `> *Valor Harem:* $${valorHarem.toLocaleString()}\n\n`;
        info += `*RECOMPENSA EASTER EGG:* \n`;
        info += `• 500,000,000,000 Coins\n`;
        info += `• 100 ${ticketItem ? ticketItem.name : 'Tickets'}\n\n`;
        info += `_El staff se ha unido a tu harem y el contacto ha sido revelado._`;

        await client.sendMessage(m.chat, { 
            contacts: { displayName: char.nombre, contacts: [{ vcard }] } 
        }, { quoted: m });

        await client.sendMessage(m.chat, { text: info }, { quoted: m });
    }
};
