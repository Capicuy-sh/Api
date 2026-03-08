/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs';
import path from 'path';

global.delbot = global.delbot || {};

export default {
    command: ['delbot', 'si'],
    category: 'owner',
    isOwner: true,
    run: async (client, m, args, command, text, prefix) => {
        const chatId = m.chat;
        const subsPath = path.join(process.cwd(), 'Sessions', 'Subs');

        if (command === 'si') {
            const confirmacion = global.delbot[chatId];

            if (!confirmacion || !confirmacion.active) return; 

            const quotedId = m.quoted?.key?.id || m.quoted?.id || m.quoted?.stanzaId;
            if (quotedId !== confirmacion.msgId) return; 
            if (m.sender !== confirmacion.owner) return m.reply('「✎」Solo el que inició el proceso de borrado puede confirmar.');

            clearTimeout(confirmacion.timeout);

            const { key } = await client.sendMessage(chatId, { text: `Procesando borrado definitivo de *${confirmacion.target}*...` }, { quoted: m });

            try {
                const target = confirmacion.target;
                const targetPath = path.join(subsPath, target);

                if (global.conns && global.conns[target]) {
                    try {
                        global.conns[target].ws.close(); 
                        global.conns[target].ev.removeAllListeners();
                        delete global.conns[target];
                    } catch (err) { 
                        console.error('Error al detener socket:', err); 
                    }
                }

                if (fs.existsSync(targetPath)) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    fs.rmSync(targetPath, { recursive: true, force: true });
                }

                delete global.delbot[chatId];
                return client.sendMessage(chatId, { text: `*Sesión Eliminada:* La sesión de *${target}* ha sido desconectada y sus archivos borrados con éxito.`, edit: key });

            } catch (error) {
                delete global.delbot[chatId];
                return client.sendMessage(chatId, { text: `❌ *Error:* ${error.message}`, edit: key });
            }
        }

        if (command === 'delbot') {
            const target = args[0]?.replace(/[^0-9]/g, '');
            if (!target) return m.reply(`*⚠️ Uso correcto:* \n> ${prefix}delbot _5491122334455_`);

            const targetPath = path.join(subsPath, target);
            if (!fs.existsSync(targetPath) && (!global.conns || !global.conns[target])) {
                return m.reply(`ꕥ No se encontró rastro de la sesión *${target}*.`);
            }

            const txt = `⚠️ *ADVERTENCIA DE SEGURIDAD*\n\nEstás a punto de eliminar la sesión: *${target}*.\n\nEsto cerrará el bot y borrará todos sus datos.\n\n_Para confirmar, responde a este mensaje con:_\n> *${prefix}si*`;
            const sentMsg = await client.sendMessage(chatId, { text: txt }, { quoted: m });

            global.delbot[chatId] = {
                active: true,
                owner: m.sender,
                target: target,
                msgId: sentMsg.key.id,
                timeout: setTimeout(() => {
                    if (global.delbot[chatId]) {
                        client.sendMessage(chatId, { text: `*Tiempo agotado:* El proceso de borrado para *${target}* ha expirado.` }, { quoted: sentMsg });
                        delete global.delbot[chatId];
                    }
                }, 60000) 
            };
        }
    }
};
