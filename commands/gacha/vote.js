/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { characters, getDynamicRarity } from '../../lib/characters.js';
import { objetos } from '../../lib/objects.js';

export default {
    command: ['vote', 'votar'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const userId = m.sender;
        const user = db.users[userId];
        const now = Date.now();

        if (!db.gachaVotes) db.gachaVotes = {};
        if (!db.gachaCooldowns) db.gachaCooldowns = {};

        const nombreInput = text || args.join(' ');
        if (!nombreInput) {
            return m.reply(`《✧》 Uso correcto: *${prefix}${command} <nombre del personaje>*\nEjemplo: *${prefix}${command} Miku*`);
        }

        const query = nombreInput.trim();
        const character = characters.find(c => c.name.toLowerCase() === query.toLowerCase());

        if (!character) return m.reply(`《✧》 No encontré a "${query}" en la base de datos.`);

        let votosActuales = (db.gachaVotes[character.name] !== undefined) 
            ? db.gachaVotes[character.name] 
            : (character.votes || 0);

        const rarezaActual = getDynamicRarity({ ...character, votes: votosActuales }).toLowerCase();

        if (rarezaActual === 'mitico' || rarezaActual === 'unico' || votosActuales >= 1000) {
            return m.reply(`《✧》 *${character.name}* ya alcanzó el rango máximo.`);
        }

        const lastCharVote = db.gachaCooldowns[character.name] || 0;
        const cooldownTime = 60 * 60000; 

        if (now - lastCharVote < cooldownTime) {
            const restante = lastCharVote + cooldownTime - now;
            const mins = Math.floor(restante / 60000);
            const secs = Math.floor((restante % 60000) / 1000);
            return m.reply(`ⴵ *${character.name}* ya recibió un voto recientemente. Espera *${mins}m ${secs}s*.`);
        }

        const itemInfo = objetos.find(o => o.id === 'ticket_voto');
        const ticket = user.inventory.find(item => item.name === itemInfo.name);

        if (!ticket || ticket.quantity <= 0) {
            return m.reply(`《✧》 No tienes *Tickets de Voto*.`);
        }

        db.gachaVotes[character.name] = votosActuales + 1;
        db.gachaCooldowns[character.name] = now;
        ticket.quantity -= 1;

        const totalVotos = db.gachaVotes[character.name];
        const nuevaRareza = getDynamicRarity({ ...character, votes: totalVotos });

        const escalas = [
            { nombre: "común", min: 0 },
            { nombre: "poco común", min: 25 },
            { nombre: "algo raro", min: 60 },
            { nombre: "raro", min: 100 },
            { nombre: "muy raro", min: 150 },
            { nombre: "leyenda", min: 500 },
            { nombre: "mitico", min: 1000 }
        ];

        const stars = {
            "común": "☆", "poco común": "★", "algo raro": "★☆",
            "raro": "★★", "muy raro": "★★☆", "leyenda": "★★★", "mitico": "★★★☆", "unico": "★★★★"
        };

        const currentIndex = escalas.findIndex(e => e.nombre === nuevaRareza.toLowerCase());
        const proximaEscala = escalas[currentIndex + 1];

        let metaMsg = "";
        if (nuevaRareza.toLowerCase() === 'mitico' || !proximaEscala) {
            metaMsg = `\n亗 ¡Rango máximo alcanzado!`;
        } else {
            const starMeta = stars[proximaEscala.nombre] || "⭐";
            metaMsg = `\n✥ Siguiente rango: *${starMeta}* (*${totalVotos}/${proximaEscala.min}*)`;
        }

        let message = `*───〔 SISTEMA DE VOTOS 〕───*\n\n`;
        message += `ⴵ ¡Has usado 1 *Ticket de Voto*!\n`;
        message += `✎ Personaje: *${character.name}*\n\n`;
        message += `亗 Votos totales: *${totalVotos}*\n`;
        message += `ꕥ Rango actual: *${stars[nuevaRareza.toLowerCase()] || '⭐'}*`;
        message += `\n${metaMsg}\n`;
        message += `\n> ⴵ Te quedan: *${ticket.quantity} Tickets*`;

        await m.reply(message);
    }
};