import { objetos, calculateSlotsUsed } from '../../lib/objects.js';

export default {
    command: ['item'],
    category: 'rpg',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const user = db.users[m.sender];

        if (!args[0] || !args[1]) {
            return m.reply(`*Uso correcto:*\n> *${prefix + command} ver <item>*\n> *${prefix + command} del <item> <cantidad/all>*`);
        }

        const accion = args[0].toLowerCase();
        const query = args.slice(1).join(' ').toLowerCase();

        let itemInput = query;
        let cantidadParaDel = args[args.length - 1];

        if (accion === 'del' && args.length > 2) {
            itemInput = args.slice(1, -1).join(' ').toLowerCase();
        }

        const itemEnInv = (user.inventory || []).find(i => 
            i.name.toLowerCase().includes(itemInput) || 
            (objetos.find(obj => obj.id === itemInput) && objetos.find(obj => obj.id === itemInput).name === i.name)
        );

        if (!itemEnInv) return m.reply(`《 ✕ 》 No tienes ese objeto en tu inventario.`);

        const data = objetos.find(o => o.name === itemEnInv.name);

        if (accion === 'ver') {
            let info = `*──〔 DETALLES DEL ITEM 〕──*\n\n`;

            info += `✎ *Nombre:* ${data.name}\n`;
            info += `✎ *Id:* ${data.id}\n`;

            info += `✎ *Tipo de objeto:* ${data.type}\n`;

            info += `✎ *Descripción:* ${data.description || 'Sin descripción'}\n`;

            info += `ꕥ *Rareza:* ${data.rarity}\n`;

            if (data.price) info += `✥ *Valor en tienda:* $${data.price.toLocaleString()}\n`;

            if (data.special) {
                const lvl = data.special_lvl !== undefined ? data.special_lvl : '';
                info += `\n亗 *${data.special}:* ${lvl.toLocaleString()}\n`;
            }

            if (data.bonus) info += `亗 *Bonus:* ${data.bonus}\n`;

            const stacks = calculateSlotsUsed(data, itemEnInv.quantity);

            if (data.max_stock) info += `✥ *Stock global:* ${data.max_stock.toLocaleString()}\n`;


            if (data.durability) info += `\nⴵ *Durabilidad:* ${data.durability}\n`;

            info += `❀ *En Inventario:* ${itemEnInv.quantity.toLocaleString()} [Stacks: ${stacks}]\n`;

            info += `\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`;

            return m.reply(info.trim());
        }

        if (accion === 'del') {
            if (!cantidadParaDel) return m.reply(`Indica la cantidad a eliminar o usa 'all'.`);

            let cantidadAEliminar;
            if (cantidadParaDel.toLowerCase() === 'all') {
                cantidadAEliminar = itemEnInv.quantity;
            } else {
                cantidadAEliminar = parseInt(cantidadParaDel);
                if (isNaN(cantidadAEliminar) || cantidadAEliminar <= 0) {
                    return m.reply(`Cantidad inválida. Uso: *${prefix + command} del ${itemInput} <cantidad/all>*`);
                }
                if (cantidadAEliminar > itemEnInv.quantity) return m.reply(`No tienes suficientes unidades. Posees: ${itemEnInv.quantity}`);
            }

            itemEnInv.quantity -= cantidadAEliminar;

            if (itemEnInv.quantity <= 0) {
                user.inventory = user.inventory.filter(i => i.name !== itemEnInv.name);
            }

            return m.reply(`🗑️ Has eliminado *${cantidadAEliminar.toLocaleString()}* unidad(es) de *${itemEnInv.name}* de tu inventario.`);
        }

        return m.reply(`Acción no válida. Usa *ver* o *del*.`);
    }
};
