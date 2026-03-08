import { objetos } from '../../lib/objects.js';
import { characters, getDynamicRarity, getPrice } from '../../lib/characters.js';

export default {
    command: ['tdaily'],
    category: 'rpg',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
        const botSettings = db.settings[botId] || {};
        const monedas = botSettings.currency || 'Coins';
        const chatData = db.chats[chatId] || {};

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.');
        if (chatData.adminonly || !chatData.rpg) return m.reply(`✎ Estos comandos están desactivados en este grupo.`);

        const user = db.users[m.sender];
        if (!user.dailyStreak) user.dailyStreak = 0;
        if (!user.lastDaily) user.lastDaily = 0;

        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;
        const twoDays = oneDay * 2;
        const timeSinceLast = now - user.lastDaily;

        if (timeSinceLast < oneDay) {
            const tiempoRestante = msToTime(oneDay - timeSinceLast);
            return m.reply(`✎ Debes esperar *${tiempoRestante}* para volver a reclamar tu 𝖱𝖾𝖼𝗈𝗆𝗉𝖾𝗇𝗌𝖺 𝖣𝗂𝖺𝗋𝗂𝖺.`);
        }

        let perdioRacha = false;
        if (timeSinceLast > twoDays && user.dailyStreak > 0) {
            perdioRacha = true;
            user.dailyStreak = 0;
        }

        user.dailyStreak += 1;
        user.lastDaily = now;

        const itemData = objetos.find(o => o.id === 'ticket_voto');
        const ticketsHoy = 5 + (user.dailyStreak - 1);

        if (!user.inventory) user.inventory = [];
        let ticketItem = user.inventory.find(item => item.name === itemData.name);

        if (ticketItem) {
            ticketItem.quantity += ticketsHoy;
        } else {
            user.inventory.push({ name: itemData.name, quantity: ticketsHoy });
        }

        const recompensaBase = calcularRecompensaDiaria(user.dailyStreak);
        const recompensaExp = Math.floor(Math.random() * 5000) + (user.dailyStreak * 500);
        user.coins = (user.coins || 0) + recompensaBase;
        user.exp = (user.exp || 0) + recompensaExp;

        let personajeRegalo = null;
        if (Math.random() < 0.10) {
        //if (Math.random() < 0.05) { 
            const yaReclamados = new Set();
            Object.values(db.users).forEach(u => {
                if (u.characters) u.characters.forEach(c => yaReclamados.add(c.name));
            });

            const disponibles = characters.filter(c => {
                const rar = getDynamicRarity(c).toLowerCase();
                return (rar === 'comun' || rar === 'poco comun') && !yaReclamados.has(c.name);
            });

            if (disponibles.length > 0) {
                const elegido = disponibles[Math.floor(Math.random() * disponibles.length)];
                personajeRegalo = {
                    name: elegido.name,
                    source: elegido.source,
                    rarity: getDynamicRarity(elegido),
                    acquiredValue: 0,
                    claimDate: new Date().toLocaleDateString('es-ES')
                };
                if (!user.characters) user.characters = [];
                user.characters.push(personajeRegalo);
                user.characterCount = (user.characterCount || 0) + 1;
            }
        }

        const avisoRacha = perdioRacha ? '\n\n> ⚠ *¡Perdiste tu racha por inactividad!*' : '';
        const avisoRegalo = personajeRegalo 
            ? `\n\n ❀ ¡RECOMPENSA BONUS!\n\n> Has obtenido a: *${personajeRegalo.name}* (${personajeRegalo.rarity.toUpperCase()})` 
            : '';

        let info = `☆ 𝖱𝖾𝖼𝗈𝗆𝗉𝖾𝗇𝗌𝖺 𝖣𝗂𝖺𝗋𝗂𝖺\n\n`;
        info += `> ✿ *Días en racha ›* ${user.dailyStreak}\n`;
        info += `> ✿ *Exp ›* +${recompensaExp.toLocaleString()}\n`;
        info += `> ✿ *Tickets de Voto ›* +${ticketsHoy}\n`;
        info += `> ⛁ *${monedas} ›* $${recompensaBase.toLocaleString()}\n\n`;
        info += `> ◈ *Mañana ›* $${calcularRecompensaDiaria(user.dailyStreak + 1).toLocaleString()}${avisoRacha}${avisoRegalo}`;

        await client.sendMessage(chatId, { text: info.trim() }, { quoted: m });
    }
};

function calcularRecompensaDiaria(dia) {
    const base = 25000;
    const incremento = 5000;
    const maximo = 9130000;
    return Math.min(base + (dia - 1) * incremento, maximo);
}

function msToTime(duration) {
    let seconds = Math.floor((duration / 1000) % 60),
        minutes = Math.floor((duration / (1000 * 60)) % 60),
        hours = Math.floor((duration / (1000 * 60 * 60)) % 24);
    return `${hours}h ${minutes}m ${seconds}s`;
}
