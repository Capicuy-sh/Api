/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { resolveLidToRealJid } from "../../lib/utils.js"

global.give = global.give || {};

function formatDate(timestamp) {
    const date = new Date(timestamp)
    const daysOfWeek = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
    const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
    return `${daysOfWeek[date.getDay()]}, ${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`
}

export default {
    command: ['givewaifu', 'regalar', 'transferir', 'confirmar'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data
        const chatId = m.chat
        const senderId = m.sender

        if (command === 'confirmar') {
            const confirmacion = global.give[chatId];

            if (!confirmacion || !confirmacion.active) return; 

            const quotedId = m.quoted?.key?.id || m.quoted?.id || m.quoted?.stanzaId;
            if (quotedId !== confirmacion.msgId) return; 
            if (m.sender !== confirmacion.owner) return m.reply('「✎」Solo el que inició el proceso puede confirmar.');

            clearTimeout(confirmacion.timeout);

            const fromUser = db.users[senderId];
            const toUser = db.users[confirmacion.targetJid];

            try {
                if (confirmacion.type === 'all') {
                    const charCount = fromUser.characters.length;
                    fromUser.characters.forEach((c) => {
                        const updatedChar = { ...c, user: confirmacion.targetJid, claim: formatDate(Date.now()) }
                        toUser.characters.push(updatedChar)
                        toUser.characterCount++
                        toUser.totalRwcoins += c.value || 0
                    })
                    fromUser.characters = [];
                    fromUser.characterCount = 0;
                    fromUser.totalRwcoins = 0;

                    delete global.give[chatId];
                    return m.reply(`ꕥ *Transferencia Exitosa:* Has regalado todo tu harén (*${charCount}* personajes) a *${toUser.name || confirmacion.targetJid.split('@')[0]}*.`);
                } else {
                    const char = confirmacion.character;
                    const charIndex = fromUser.characters.findIndex(c => c.name === char.name);
                    
                    if (charIndex === -1) return m.reply('《✧》 El personaje ya no está en tu inventario.');

                    const giftChar = { ...char, user: confirmacion.targetJid, claim: formatDate(Date.now()) };
                    toUser.characters.push(giftChar);
                    toUser.characterCount++;
                    toUser.totalRwcoins += (giftChar.value || 0);

                    fromUser.characters.splice(charIndex, 1);
                    fromUser.characterCount--;
                    fromUser.totalRwcoins -= (giftChar.value || 0);

                    delete global.give[chatId];
                    return m.reply(`ꕥ *Regalo Exitoso:* *${giftChar.name}* ha sido transferido.`);
                }
            } catch (error) {
                delete global.give[chatId];
                return m.reply(`❌ *Error:* ${error.message}`);
            }
        }

        const mentioned = m.mentionedJid
        const who2 = mentioned.length > 0 ? mentioned[0] : m.quoted ? m.quoted.sender : false
        
        if (!who2) {
            return m.reply(`*ꕥ Guía de Uso del Comando:*\n\n` +
                `✎ *Regalar uno:* ${prefix}${command} @usuario _Nombre_\n` +
                `✎ *Regalar todo:* ${prefix}${command} @usuario all\n\n` +
                `> _Nota: Ambos casos requieren responder al mensaje del bot con ${prefix}confirmar_`);
        }
        
        const mentionedJid = await resolveLidToRealJid(who2, client, m.chat);
        if (mentionedJid === senderId) return m.reply('✎ No puedes regalarte personajes a ti mismo.');

        const fromUser = db.users[senderId];
        const toUser = db.users[mentionedJid];

        if (!fromUser?.characters?.length) return m.reply('《✧》 No tienes personajes en tu inventario.');
        if (!toUser) return m.reply('《✧》 El usuario no está registrado.');
        
        if (!toUser.characters) toUser.characters = [];
        toUser.characterCount = toUser.characterCount || 0;
        toUser.totalRwcoins = toUser.totalRwcoins || 0;

        const input = text.replace(new RegExp(`@${who2.split('@')[0]}`, 'g'), '').trim().toLowerCase();

        if (input === 'all') {
            const txt = `⚠️ *ADVERTENCIA DE SEGURIDAD*\n\nEstás a punto de regalar *TODO tu harem* (${fromUser.characters.length} personajes).\n\n_Para confirmar, responde a este mensaje con:_\n> *${prefix}confirmar*`;
            const sentMsg = await client.sendMessage(chatId, { text: txt }, { quoted: m });

            global.give[chatId] = {
                active: true,
                type: 'all',
                owner: senderId,
                targetJid: mentionedJid,
                msgId: sentMsg.key.id,
                timeout: setTimeout(() => {
                    if (global.give[chatId]) {
                        client.sendMessage(chatId, { text: `*Tiempo agotado:* El proceso de transferencia ha expirado.` }, { quoted: sentMsg });
                        delete global.give[chatId];
                    }
                }, 60000) 
            };
        } 
        else if (input.length > 0) {
            const char = fromUser.characters.find(c => c.name.toLowerCase() === input);
            if (!char) return m.reply(`《✧》 No tienes el personaje *${input}* en tu inventario.`);

            const txt = `ꕥ *CONFIRMACIÓN DE REGALO*\n\n¿Deseas transferir a *${char.name}*?\n\n_Para confirmar, responde a este mensaje con:_\n> *${prefix}confirmar*`;
            const sentMsg = await client.sendMessage(chatId, { text: txt }, { quoted: m });

            global.give[chatId] = {
                active: true,
                type: 'single',
                character: char,
                owner: senderId,
                targetJid: mentionedJid,
                msgId: sentMsg.key.id,
                timeout: setTimeout(() => {
                    if (global.give[chatId]) {
                        delete global.give[chatId];
                    }
                }, 60000)
            };
        } else {
            return m.reply(`✎ Escribe el nombre del personaje o *all* después de la mención.`);
        }
    }
};
