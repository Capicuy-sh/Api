import { resolveLidToRealJid } from "../../lib/utils.js";
import { objetos, getMaxSlots, calculateSlotsUsed } from '../../lib/objects.js';

export default {
    command: ['inventory', 'inv', 'inventario'],
    category: 'rpg',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
        const currency = db.settings[botId]?.currency || 'Coins';

        const mentioned = m.mentionedJid;
        const who = mentioned && mentioned.length > 0 ? mentioned[0] : (m.quoted ? m.quoted.sender : m.sender);
        const userId = await resolveLidToRealJid(who, client, m.chat);

        const user = db.users[userId];
        if (!user) return m.reply(`《✧》 El usuario no está registrado.`);

        const name = user.name || userId.split('@')[0];
        const ahora = Date.now();
        const userInv = user.inventory || [];

        // Cálculo de Slots usados (basado en stacks reales)
        let slotsUsados = 0;
        userInv.forEach(itemUser => {
            const data = objetos.find(o => o.name === itemUser.name);
            slotsUsados += calculateSlotsUsed(data, itemUser.quantity);
        });

        const slotsMaximos = getMaxSlots(user);
        const isOwnerVip = user.ownerVip; 

        let rango = 'Normal';
        if (isOwnerVip) rango = 'OWNER VIP';
        else if (user.ultraVip > ahora) rango = 'UltraVIP';
        else if (user.superVip > ahora) rango = 'SuperVIP';
        else if (user.vip > ahora) rango = 'VIP';

        let txt = `*──〔 ${name.toUpperCase()} 〕──*\n\n`;

        txt += `ꕥ *ESTADO DE CARGA*\n`;
        txt += `> Rango › *${rango}*\n`;

        if (isOwnerVip) {
            txt += `> Slots › *${slotsUsados} / ∞ Infinito*\n`;
            txt += `> [▰▰▰▰▰▰▰▰▰▰] (0%)\n`;
        } else {
            const porcentaje = Math.min(100, (slotsUsados / slotsMaximos) * 100);
            const progress = Math.round(porcentaje / 10);
            txt += `> Slots › *${slotsUsados} / ${slotsMaximos}* (${porcentaje.toFixed(1)}%)\n`;
            txt += `> [${'▰'.repeat(progress)}${'▱'.repeat(10 - progress)}]\n`;
            if (slotsUsados >= slotsMaximos) txt += `> ⚠️ *¡Mochila sin espacio!*\n`;
        }
        txt += `\n`;

        txt += `ꕥ *RECURSOS*\n`;
        txt += `> ${currency} › *$${(user.coins || 0).toLocaleString()}*\n`;
        txt += `> Nivel › *${user.level || 0}*\n`;

        // Tickets de Voto con ocupación de slots
        const itemTicket = objetos.find(o => o.id === 'ticket_voto');
        const countTickets = userInv.find(i => i.name === itemTicket.name)?.quantity || 0;
        const slotsTickets = calculateSlotsUsed(itemTicket, countTickets);
        txt += `> Tickets de Voto › *${countTickets.toLocaleString()} (${slotsTickets})*\n\n`;

        // CATEGORÍA REGALOS (Solo si tiene rareza owner_gift)
        const regalos = userInv.filter(itemUser => {
            const data = objetos.find(o => o.name === itemUser.name);
            return data && (data.rarity === 'owner_gift' || data.rarity === 'owner_ggift');
        });

        if (regalos.length > 0) {
            txt += `ꕥ *REGALOS ESPECIALES*\n`;
            regalos.forEach(r => {
                txt += `> 亗 *${r.name}* (x${r.quantity})\n`;
            });
            txt += `\n`;
        }

        txt += `ꕥ *MOCHILA*\n`;
        // Filtramos para NO mostrar en la mochila general ni los tickets ni los regalos (que ya tienen sección propia)
        const itemsMochila = userInv.filter(item => {
            const data = objetos.find(o => o.name === item.name);
            const esRegalo = data && (data.rarity === 'owner_gift' || data.rarity === 'owner_ggift');
            return item.quantity > 0 && item.name !== itemTicket.name && !esRegalo;
        });

        if (itemsMochila.length > 0) {
            itemsMochila.forEach(itemUser => {
                const itemData = objetos.find(o => o.name === itemUser.name);
                const maxStack = itemData?.max_stack || 64; 
                const ocupaSlot = !itemData || itemData.slot !== 'no';
                const slotsQueOcupa = calculateSlotsUsed(itemData, itemUser.quantity);

                let icono = ocupaSlot ? '◈' : '✧';
                if (itemData) {
                    if (itemData.type === 'weapon') icono = '⚔';
                    else if (itemData.type === 'consumable') icono = 'ⴵ';
                    else if (itemData.type === 'storage') icono = '🎒';
                }

                txt += `> ${icono} *${itemUser.name}*\n`;
                txt += `  ╰ Cant. ${itemUser.quantity.toLocaleString()} / ${maxStack} [Slots: ${slotsQueOcupa}]\n`;
            });
        } else {
            txt += `> _Mochila vacía._\n`;
        }

        txt += `\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`;

        await client.sendMessage(m.chat, { text: txt, mentions: [userId] }, { quoted: m });
    }
};
