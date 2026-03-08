/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs';
import axios from 'axios';

const ownerNumber = '59169082575'; 
const devNumbers = ['5491140642242'];   
const reportGroup = '120363423022924061@g.us'; 
const allDevs = [`${ownerNumber}@s.whatsapp.net`, `${devNumbers[0]}@s.whatsapp.net`, reportGroup];

export default {
    command: ['report', 'sug', 'devs'],
    category: 'utils',
    run: async (client, m, args, command, text, prefix) => {
        try {
              if (command === 'devs') {
                const list = [];
                
                list.push({
                    displayName: "Creador",
                    vcard: `BEGIN:VCARD\nVERSION:3.0\nN:;Creador;;;\nFN:Creador\nitem1.TEL;waid=${ownerNumber}:${ownerNumber}\nitem1.X-ABLabel:Celular\nEND:VCARD`
                });

                for (let num of devNumbers) {
                    list.push({
                        displayName: "Desarrollador",
                        vcard: `BEGIN:VCARD\nVERSION:3.0\nN:;Desarrollador;;;\nFN:Desarrollador\nitem1.TEL;waid=${num}:${num}\nitem1.X-ABLabel:Celular\nEND:VCARD`
                    });
                }

                return client.sendMessage(m.chat, {
                    contacts: {
                        displayName: "Equipo de Desarrollo",
                        contacts: list
                    }
                }, { quoted: m });
            }

            if (!text) {
                return m.reply(`*¡Faltan datos!*\nUso: ${prefix + command} <tu mensaje>`);
            }

            const isReport = command === 'report';
            const titulo = isReport ? "Reporte de error:" : "Sugerencia de mejora/contenido:";
            const accion = isReport ? "Reportado" : "Sugerido";

            const mensajeDev = `*_${titulo}_*\n` +
                               `*_${accion} por:_* ${m.pushName || 'Usuario'}\n` +
                               `*_Contacto:_* wa.me/${m.sender.split('@')[0]}\n` +
                               `\n*_Mensaje:_*\n ${text}`;

            for (let jid of allDevs) {
                await client.sendMessage(jid, { 
                    text: mensajeDev,
                    mentions: [m.sender] 
                });
            }

            const confirmacion = isReport 
                ? "Reporte enviado.\nMuchas gracias." 
                : "Sugerencia enviada.\nMuchas gracias.";

            await m.reply(confirmacion);

        } catch (error) {
            console.error(error);
            await m.reply("Hubo un error al procesar el comando.");
        }
    }
};
