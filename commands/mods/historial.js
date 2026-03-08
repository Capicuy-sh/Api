import fs from 'fs';
import path from 'path';

export default {
    command: ['historial', 'history'],
    category: 'info',
    run: async (client, m, args, command, text, prefix) => {
        // Obtener al usuario (mención, respuesta o el propio usuario)
        const who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : m.sender;
        
        // Determinar la categoría (gacha, trabajo, juego)
        // Se puede usar: #historial @user gacha o #historial gacha (si respondes un mensaje)
        const findCat = args.find(arg => ['gacha', 'trabajo', 'juego', 'trabajos', 'juegos'].includes(arg.toLowerCase()));
        let categoria = findCat ? findCat.toLowerCase() : null;

        // Normalización de categorías (por si escriben "juegos" en vez de "juego")
        if (categoria === 'trabajos') categoria = 'trabajo';
        if (categoria === 'juegos') categoria = 'juego';

        if (!categoria) {
            return m.reply(`📑 *MENÚ DE HISTORIAL*\n\n✎ Por favor, especifica una categoría:\n\n*${prefix}${command}* @user gacha\n*${prefix}${command}* @user trabajo\n*${prefix}${command}* @user juego\n\n> _Máximo 50 registros por categoría._`);
        }

        const filePath = path.resolve(`./database/historiales/${who.split('@')[0]}.json`);

        // Verificar si el archivo existe
        if (!fs.existsSync(filePath)) {
            return m.reply(`《✧》 El usuario @${who.split('@')[0]} no tiene un historial creado aún.`, null, { mentions: [who] });
        }

        let data;
        try {
            data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        } catch (e) {
            return m.reply(`⚠︎ Error al leer el archivo de historial.`);
        }

        const lista = data[categoria] || [];

        if (lista.length === 0) {
            return m.reply(`《✧》 No hay movimientos registrados en la categoría *${categoria}* para este usuario.`);
        }

        // Construcción del mensaje
        let txt = `📜 *HISTORIAL: ${categoria.toUpperCase()}*\n`;
        txt += `👤 *Usuario:* @${who.split('@')[0]}\n`;
        txt += `🔢 *Registros:* ${lista.length}/50\n`;
        txt += `━━━━━━━━━━━━━━━━━━━━\n\n`;

        lista.forEach((item, i) => {
            // El formato es: 1. [Fecha] -> Detalle
            txt += `*${i + 1}.* 🕒 _${item.fecha}_\n ➜ ${item.detalle}\n\n`;
        });

        txt += `━━━━━━━━━━━━━━━━━━━━\n> Mostrando actividad más reciente primero.`;

        return client.sendMessage(m.chat, { text: txt, mentions: [who] }, { quoted: m });
    }
}
