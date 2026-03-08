/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { characters, getPrice, getDynamicRarity } from '../../lib/characters.js';
import axios from 'axios';
import * as cheerio from 'cheerio';

export default {
    command: ['charinfo', 'cinfo'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const query = text || args.join(' ');

        if (!query) return m.reply(`《✧》 Ingresa el nombre del personaje.\nEjemplo: *${prefix}${command} mao mao*`);

        const queryLower = query.toLowerCase().trim();

        let personaje = characters.find(c => c.name.toLowerCase() === queryLower);

        if (!personaje) {
            personaje = characters.find(c => c.name.toLowerCase().includes(queryLower));
        }

        if (!personaje) {
            const sugerencia = characters.find(c => c.name.toLowerCase().startsWith(queryLower[0]));
            let errorMsg = `《✧》 No encontré al personaje "${query}".`;
            if (sugerencia) errorMsg += `\n\n¿Quisiste decir: *${sugerencia.name}*?`;
            return m.reply(errorMsg);
        }

        const votosTotales = db.gachaVotes?.[personaje.name] ?? (personaje.votes ?? 0);
        const rarezaActual = getDynamicRarity({ ...personaje, votes: votosTotales });
        const precioActual = getPrice(rarezaActual);

        let txt = `*─〔 INFO PERSONAJE 〕─*\n\n`;
        txt += `➩ *Nombre ›* ${personaje.name}\n`;
        txt += `✎ *Fuente ›* ${personaje.source}\n`;
        txt += `✎ *Tipo ›* ${personaje.type || 'Común'}\n`; 
        txt += `⚄ *Rareza ›* ${rarezaActual.toUpperCase()}\n`;
        txt += `亗 *Votos ›* ${votosTotales}\n`;
        txt += `⛁ *Valor ›* $${precioActual.toLocaleString()}\n`;
        txt += `❀ *Dueño ›*\n`;

        try {
            const searchUrl = `https://www.bing.com/images/search?q=${encodeURIComponent(personaje.name + ' ' + personaje.source + ' official art hd')}&first=1`;

            const { data } = await axios.get(searchUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36'
                }
            });

            const $ = cheerio.load(data);
            let resultImage = null;

            const links = $('.iusc');
            if (links.length > 0) {
                const randomIndex = Math.floor(Math.random() * Math.min(links.length, 5));
                const metadata = $(links[randomIndex]).attr('m');
                if (metadata) {
                    const parsed = JSON.parse(metadata);
                    resultImage = parsed.murl; 
                }
            }

            if (resultImage) {
                await client.sendMessage(m.chat, { 
                    image: { url: resultImage }, 
                    caption: txt 
                }, { quoted: m });
            } else {
                throw new Error("No se pudo extraer el enlace");
            }

        } catch (e) {
            try {
                const gData = await axios.get(`https://www.google.com/search?q=${encodeURIComponent(personaje.name + ' ' + personaje.source + ' anime art')}&tbm=isch`);
                const $g = cheerio.load(gData.data);
                const firstImg = $g('img').eq(1).attr('src');
                if (!firstImg) throw new Error();
                
                await client.sendMessage(m.chat, { 
                    image: { url: firstImg }, 
                    caption: txt + `\n\n> *Nota:* Imagen en baja resolución.` 
                }, { quoted: m });
            } catch (err) {
                await m.reply(txt + `\n\n> *error:* No se pudo obtener imagen.`);
            }
        }
    }
};
