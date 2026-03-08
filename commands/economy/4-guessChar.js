/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { characters, getDynamicRarity, getPrice } from '../../lib/characters.js';
import axios from 'axios';
import * as cheerio from 'cheerio';

global.guess = global.guess || {};

const obtenerImagenHD = async (query) => {
    try {
        const searchUrl = `https://www.bing.com/images/search?q=${encodeURIComponent(query + ' official art hd icon')}&first=1`;
        const { data } = await axios.get(searchUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36' }
        });
        const $ = cheerio.load(data);
        const links = $('.iusc');
        if (links.length > 0) {
            const metadata = $(links[0]).attr('m'); 
            if (metadata) return JSON.parse(metadata).murl;
        }
        return null;
    } catch { return null; }
};

export default {
    command: ['guess', 'char'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const userId = m.sender;
        const user = db.users[userId];
        const now = Date.now();

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.');

        if (command === 'char') {
            const game = global.guess[chatId];
            if (!game || !game.active) return;
            
            const quotedId = m.quoted?.id || m.quoted?.stanzaId || m.quoted?.key?.id;
            if (quotedId !== game.msgId) return; 

            if (userId !== game.player) {
                return m.reply(`「❌」Solo el que inició el desafío puede responder.`);
            }

            const respuesta = (text || '').toLowerCase().trim();
            const nombreCorrecto = game.name.toLowerCase().trim();

            if (respuesta === nombreCorrecto) {
                const totalWin = Math.floor(game.value * game.multiplier);
                user.coins = (user.coins || 0) + totalWin;

                clearTimeout(game.timeout);
                const nameWin = game.name;
                delete global.guess[chatId];

                return m.reply(`「❀」¡CORRECTO!\n\n> *Personaje ›* ${nameWin}\n> *Rareza ›* ${game.charRarity.toUpperCase()}\n> *Ganaste ›* $${totalWin.toLocaleString()} (x${game.multiplier})`);
            } else {
                game.attempts++;
                if (game.attempts >= game.maxAttempts) {
                    const nameLost = game.name;
                    clearTimeout(game.timeout);
                    delete global.guess[chatId];
                    return m.reply(`「❌」Te quedaste sin intentos. El personaje era: *${nameLost}*`);
                }
                return m.reply(`「✎」Incorrecto. Te quedan *${game.maxAttempts - game.attempts}* intentos.`);
            }
        }

        if (command === 'guess') {
            if (global.guess[chatId]) return m.reply('ꕥ Ya hay un desafío activo en este grupo.');

            if (!characters || characters.length === 0) return m.reply('Error: No hay personajes cargados.');

            const personaje = characters[Math.floor(Math.random() * characters.length)];
            
            const votos = db.gachaVotes?.[personaje.name] ?? (personaje.votes ?? 0);
            const realRarity = getDynamicRarity({ ...personaje, votes: votos });
            const valorBase = getPrice(realRarity);

            const img = await obtenerImagenHD(`${personaje.name} ${personaje.source}`);
            if (!img) return m.reply('No se pudo obtener una imagen de Google/Bing. Intenta de nuevo.');

            let rangeName = 'Normal', multiplier = 1, maxAttempts = 3, timeLimit = 60000;
            const isUltra = user.ultraVip > now;
            const isSuper = user.superVip > now;
            const isVip = user.vip > now;

            if (isUltra) {
                rangeName = 'UltraVIP'; multiplier = 4; maxAttempts = 6; timeLimit = 120000;
            } else if (isSuper) {
                rangeName = 'SuperVIP'; multiplier = 3; maxAttempts = 5; timeLimit = 120000;
            } else if (isVip) {
                rangeName = 'VIP'; multiplier = 2; maxAttempts = 4; timeLimit = 120000;
            }

            let hints = `> ❖ *Fuente ›* ${personaje.source}\n`;
            if (isSuper || isUltra) hints += `> ❖ *Longitud ›* ${personaje.name.length} letras\n`;
            if (isUltra) hints += `> ❖ *Inicial ›* "${personaje.name.charAt(0).toUpperCase()}"\n`;

            const caption = `「✩」ADIVINA EL PERSONAJE\n\n` +
                            hints +
                            `> ⛁ *Premio ›* $${(valorBase * multiplier).toLocaleString()}\n` +
                            `> ⚖ *Rango ›* ${rangeName}\n\n` +
                            `_✐ Responde a este mensaje con: *${prefix}char [nombre]*_`;

            const sentMsg = await client.sendMessage(chatId, { image: { url: img }, caption }, { quoted: m });

            global.guess[chatId] = {
                active: true,
                player: userId,
                name: personaje.name,
                charRarity: realRarity,
                value: valorBase,
                multiplier: multiplier,
                range: rangeName,
                attempts: 0,
                maxAttempts: maxAttempts,
                msgId: sentMsg.key.id,
                timeout: setTimeout(() => {
                    if (global.guess[chatId]) {
                        client.sendMessage(chatId, { text: `「✿」Tiempo agotado. Era: *${personaje.name}*` }, { quoted: sentMsg });
                        delete global.guess[chatId];
                    }
                }, timeLimit)
            };
        }
    }
};
