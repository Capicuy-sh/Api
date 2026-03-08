import { resolveLidToRealJid } from "../../lib/utils.js";
import { objetos } from "../../lib/objects.js";

export default {
    command: ['addinv', 'delinv', 'resetinv'],
    category: 'owner',
    isOwner: true,
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const cmd = command.toLowerCase();

        const mentioned = m.mentionedJid;
        const who = mentioned.length > 0 ? mentioned[0] : (m.quoted ? m.quoted.sender : null);

        if (!who) return m.reply(`《✧》 Menciona a un usuario o responde a su mensaje.`);

        const userId = await resolveLidToRealJid(who, client, m.chat);
        const user = db.users[userId];
        if (!user) return m.reply(`《✧》 El usuario no está registrado.`);

        if (cmd === 'resetinv') {
            user.inventory = [];
            // Opcional: inicializar con el objeto principal si se desea
            return m.reply(`🗑️ Inventario de @${userId.split('@')[0]} reseteado completamente.`, null, { mentions: [userId] });
        }

        const argsSinMencion = args.filter(a => !a.includes('@'));

        if (argsSinMencion.length < 2) {
            return m.reply(`《✧》 Uso incorrecto.\nEjemplo: *${prefix}${cmd} @user ticket_voto 5* o *${prefix}${cmd} @user Vale de Voto 5*`);
        }

        const inputCantidad = argsSinMencion.pop().toLowerCase(); 
        let inputNombre = argsSinMencion.join(' ').trim();

        const itemData = objetos.find(o => 
            o.id.toLowerCase() === inputNombre.toLowerCase() || 
            o.name.toLowerCase() === inputNombre.toLowerCase()
        );

        if (!itemData) {
            return m.reply(`《✧》 El objeto "${inputNombre}" no existe en la base de datos de objetos.`);
        }

        const nombreOficial = itemData.name;
        let itemEnInventario = user.inventory.find(i => i.name === nombreOficial);

        if (cmd === 'addinv') {
            const cantidad = parseInt(inputCantidad);
            if (isNaN(cantidad) || cantidad < 1) return m.reply('《✧》 Cantidad inválida.');

            if (itemEnInventario) {
                itemEnInventario.quantity += cantidad;
            } else {
                user.inventory.push({ 
                    name: nombreOficial, 
                    quantity: cantidad, 
                    type: itemData.type 
                });
            }
            return m.reply(`✎ Se añadieron *${cantidad}* de *${nombreOficial}* al inventario de @${userId.split('@')[0]}`, null, { mentions: [userId] });
        }

        if (cmd === 'delinv') {
            if (!itemEnInventario || itemEnInventario.quantity <= 0) {
                return m.reply(`《✧》 El usuario no posee *${nombreOficial}*.`);
            }

            if (inputCantidad === 'all') {
                itemEnInventario.quantity = 0;
            } else {
                const cantidad = parseInt(inputCantidad);
                if (isNaN(cantidad) || cantidad < 1) return m.reply('《✧》 Cantidad inválida.');
                if (cantidad > itemEnInventario.quantity) return m.reply(`《✧》 El usuario solo tiene ${itemEnInventario.quantity}.`);
                itemEnInventario.quantity -= cantidad;
            }
            return m.reply(`ꕥ Se removió *${inputCantidad === 'all' ? 'todo' : inputCantidad}* de *${nombreOficial}* de @${userId.split('@')[0]}`, null, { mentions: [userId] });
        }
    }
};
