import { resolveLidToRealJid } from "../../lib/utils.js";

export default {
    command: ['addticket', 'delticket'],
    category: 'owner',
    isOwner: true,
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const cmd = command.toLowerCase();

        const mentioned = m.mentionedJid;
        const who = mentioned.length > 0 ? mentioned[0] : (m.quoted ? m.quoted.sender : args[0]?.includes('@') ? args[0] : null);
        
        if (!who) return m.reply(`《✧》 Menciona a un usuario o responde a su mensaje.\nEjemplo: *${prefix}${command} @user 5*`);
        
        const userId = await resolveLidToRealJid(who, client, m.chat);
        const user = db.users[userId];
        
        if (!user) return m.reply(`《✧》 El usuario no está registrado en la base de datos.`);

        // 2. Determinar la cantidad (siempre el último argumento o el segundo si hay mención)
        const amount = parseInt(args.find(a => !isNaN(a) && !a.includes('@')));
        
        if (isNaN(amount) || amount < 1) {
            return m.reply(`《✧》 Por favor, ingresa una cantidad válida mayor a 0.`);
        }

        let ticket = user.inventory.find(item => item.name === 'Vale de Voto');
        if (!ticket) {
            ticket = { name: 'Vale de Voto', quantity: 0, type: 'consumable' };
            user.inventory.push(ticket);
        }

        if (cmd === 'addticket') {
            ticket.quantity += amount;
            const txt = `ⴵ *TICKETS AÑADIDOS*\n\n` +
                        `> Usuario › @${userId.split('@')[0]}\n` +
                        `> Cantidad › +${amount} Ticket de Voto\n` +
                        `> Total actual › ${ticket.quantity}`;
            
            await client.sendMessage(m.chat, { text: txt, mentions: [userId] }, { quoted: m });
        } 
        
        else if (cmd === 'delticket') {
            if (ticket.quantity < amount) {
                return m.reply(`《✧》 El usuario solo tiene ${ticket.quantity} tickets. No puedes quitarle ${amount}.`);
            }
            
            ticket.quantity -= amount;
            const txt = `ⴵ *TICKETS REMOVIDOS*\n\n` +
                        `> Usuario › @${userId.split('@')[0]}\n` +
                        `> Cantidad › -${amount} Ticket de Voto\n` +
                        `> Total restante › ${ticket.quantity}`;
            
            await client.sendMessage(m.chat, { text: txt, mentions: [userId] }, { quoted: m });
        }
    }
};
