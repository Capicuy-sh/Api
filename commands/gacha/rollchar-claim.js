/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/ 


import { getRandomCharacter, getPrice, characters, getDynamicRarity } from '../../lib/characters.js';
import axios from 'axios';
import * as cheerio from 'cheerio';

const clean = (str) => str.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const obtenerImagenHD = async (query) => {
    try {
        const searchUrl = `https://www.bing.com/images/search?q=${encodeURIComponent(query + ' official art hd')}&first=1`;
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

const msToTime = (ms) => {
    const s = Math.floor((ms / 1000) % 60);
    const m = Math.floor((ms / (1000 * 60)) % 60);
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
};

const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
};

export default {
    command: ['rc', 'rollchar', 'c', 'claim'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const userId = m.sender;
        const userGlobal = db.users[userId];
        const chat = db.chats[chatId];
        const now = Date.now();
        const cmd = command.toLowerCase();

        if (!m.isGroup) return m.reply('ꕥ Este comando solo puede ser utilizado en *Grupos*.');
        if (chat.adminonly || !chat.gacha) return m.reply(`✎ El sistema Gacha está desactivado aquí.`);

        // --- LÓGICA DE ROLL ---
        if (['rc', 'rollchar'].includes(cmd)) {
            const restante = (userGlobal.rwCooldown || 0) - now;
            if (restante > 0) return m.reply(`ꕥ Espera *${msToTime(restante)}*.`);

            const yaReclamados = new Set();
            Object.values(db.users).forEach(u => {
                if (u.characters) u.characters.forEach(c => yaReclamados.add(c.name));
            });
            chat.personajesReservados = (chat.personajesReservados || []).filter(p => now < p.expiresAt);
            const yaReservados = new Set(chat.personajesReservados.map(p => p.name));

            const baseLibre = characters.filter(c => !yaReclamados.has(c.name) && !yaReservados.has(c.name));
            const totalLibres = baseLibre.length;

            if (totalLibres === 0) return m.reply('《✧》 ¡Todos los personajes ya han sido reclamados!');

            const rarityFactors = {
                "comun": 0.5, "poco comun": 0.75, "algo raro": 1.25,
                "raro": 2.0, "muy raro": 3.0, "leyenda": 4.5, "mitico": 18.0, "unico": 100000.0, "legendario": 4.5
            };

            let weightedList = baseLibre.map(char => {
                const votos = db.gachaVotes?.[char.name] ?? (char.votes ?? 0);
                const realRarity = getDynamicRarity({ ...char, votes: votos });
                const rarityClean = clean(realRarity);
                const factor = rarityFactors[rarityClean] || 0.5;

                return {
                    char: { 
                        ...char, 
                        rarity: realRarity, 
                        cleanRarity: rarityClean,
                        price: getPrice(realRarity) 
                    },
                    weight: 1 / (totalLibres * factor)
                };
            });

            const totalWeight = weightedList.reduce((sum, item) => sum + item.weight, 0);
            let random = Math.random() * totalWeight;
            let personajeSeleccionado = null;

            for (const item of weightedList) {
                random -= item.weight;
                if (random <= 0) {
                    personajeSeleccionado = item.char;
                    break;
                }
            }

            if (!personajeSeleccionado) personajeSeleccionado = weightedList[0].char;

            const imagenUrl = await obtenerImagenHD(`${personajeSeleccionado.name} ${personajeSeleccionado.source}`);
            userGlobal.rwCooldown = now + 15 * 60000; 

            const stars = { 
                "comun": "☆", 
                "poco comun": "★", 
                "algo raro": "★☆",
                "raro": "★★",
                "muy raro": "★★☆", 
                "leyenda": "★★★", 
                "legendario": "★★★",
                "mitico": "★★★☆", 
                "unico": "★★★★", 
                "easter": "亗"
            };

            const icono = stars[personajeSeleccionado.cleanRarity] || "⭐";

            let mensaje = `➩ Nombre › *${personajeSeleccionado.name}*\n`;
            mensaje += `⚥ Género › *${personajeSeleccionado.gender}*\n`;
            mensaje += `⛁ Valor › *$${personajeSeleccionado.price.toLocaleString()}*\n`;
            mensaje += `❂ Rareza › *${icono} ${personajeSeleccionado.rarity.toUpperCase()}*\n`;
            mensaje += `❖ Fuente › *${personajeSeleccionado.source}*\n\n`;
            mensaje += `> Responde con *${prefix}c* para reclamar.`;

            const sent = await client.sendMessage(chatId, 
                imagenUrl ? { image: { url: imagenUrl }, caption: mensaje } : { text: mensaje }, 
                { quoted: m }
            );

            chat.personajesReservados.push({
                ...personajeSeleccionado,
                msgId: sent.key.id, 
                reservedBy: userId,
                reservedUntil: now + 45000,
                expiresAt: now + 120000  
            });
        }

        // --- LÓGICA DE CLAIM ---
        if (['c', 'claim'].includes(cmd)) {
            if (!m.quoted) return m.reply(`✎ Responde al mensaje del personaje.`);
            const quotedId = m.quoted.id || m.quoted.key?.id;

            const resIndex = (chat.personajesReservados || []).findIndex(p => p.msgId === quotedId);
            const personaje = chat.personajesReservados[resIndex];

            if (!personaje || now > personaje.expiresAt) return m.reply(`《✧》 El personaje ya no está disponible.`);

            if (now < personaje.reservedUntil && personaje.reservedBy !== userId) {
                const segundos = Math.ceil((personaje.reservedUntil - now) / 1000);
                return m.reply(`✎ Reservado. Espera ${segundos}s para intentar robarlo.`);
            }

            if ((userGlobal.coins || 0) < personaje.price) {
                return m.reply(`ꕥ Necesitas *$${personaje.price.toLocaleString()}*.`);
            }

            userGlobal.characters.push({ 
                name: personaje.name,
                source: personaje.source,
                rarity: personaje.rarity,
                acquiredValue: personaje.price, 
                claimDate: formatDate(now) 
            });

            userGlobal.coins -= personaje.price;
            userGlobal.characterCount = (userGlobal.characterCount || 0) + 1;
            chat.personajesReservados.splice(resIndex, 1);

            return m.reply(`¡${personaje.name} reclamada con éxito por *${m.pushName || 'usuario'}*!`);
        }
    }
};