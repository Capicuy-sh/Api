import { objetos } from '../../lib/objects.js';

export default {
    command: ['objetos'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        
        if (objetos.length === 0) return m.reply(`《 ✕ 》 No hay objetos cargados en la base de datos.`);

        // Agrupamos los objetos por categoría (type)
        const categorias = {};
        objetos.forEach(obj => {
            if (!categorias[obj.type]) {
                categorias[obj.type] = [];
            }
            categorias[obj.type].push(obj);
        });

        let info = `*───〔 𝖡𝖠𝖲𝖤 𝖣𝖤 𝖮𝖡𝖩𝖤𝖳𝖮𝖲 〕───*\n\n`;

        // Iteramos sobre cada categoría
        for (const [tipo, items] of Object.entries(categorias)) {
            const emojiTipo = tipo === 'weapon' ? '⚔' : (tipo === 'consumable' ? '🎒' : '📦');
            info += `*${emojiTipo} CATEGORÍA: ${tipo.toUpperCase()}*\n`;
            info += `*────────────────* \n`;

            items.forEach(item => {
                info += `亗 *${item.name}*\n`;
                
                // Leemos todas las variables de forma dinámica
                // Excluimos name y type porque ya están en el encabezado
                Object.entries(item).forEach(([key, value]) => {
                    if (key === 'name' || key === 'type') return;

                    // Formateamos la clave: 'rarity' -> 'Rarity', 'edge' -> 'Edge'
                    const label = key.charAt(0).toUpperCase() + key.slice(1);
                    
                    // Si el valor es numérico, le ponemos formato de miles
                    const displayValue = typeof value === 'number' ? value.toLocaleString() : value;
                    
                    info += `   ╰─ ${label}: *${displayValue}*\n`;
                });
                info += `\n`;
            });
            info += `\n`;
        }

        info += `> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - 𝖣𝖺𝗍𝖺𝖻𝖺𝗌𝖾❀`;

        // Enviamos el mensaje (puedes usar m.reply o client.sendMessage)
        await client.sendMessage(m.chat, { text: info.trim() }, { quoted: m });
    }
};
