/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
    command: ['del', 'delete'],
    isAdmin: true,
    botAdmin: true,
    category: 'grupo',
    run: async (client, m, args, command, text, prefix) => {
        const body = m.body || (m.msg && m.msg.text) || '';
        const usedPrefix = body.charAt(0) || prefix || '#';

        if (!m.quoted) {
            return m.reply(`ꕥ Responde al mensaje que deseas eliminar usando: *${usedPrefix}${command}*`);
        }

        try {
            const key = {
                remoteJid: m.chat,
                fromMe: m.quoted.fromMe,
                id: m.quoted.id,
                participant: m.quoted.sender
            };

            await client.sendMessage(m.chat, { delete: key });

        } catch (e) {
            console.error("Error al eliminar:", e);
            await m.reply('ꕥ Error: No se pudo borrar el mensaje. Asegúrate de que soy administrador.');
        }
    }
}
