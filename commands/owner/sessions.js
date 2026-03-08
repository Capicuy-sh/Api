/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO

El comando funciona leyendo los archivos de las  carpetas en /Sessions/Subs y la compara con las llaves en RAM para identificar las carpetas basura

con AUDIT solo ves cuantas sesiones "vivas" y "muertas" hay
con PURGE solo borra las lowkey de las sesiones "vivas" (exactamente lo mismo que el comando #clear)
con CLEAN eliminas las sesiones "muertas" para ahorrar recursos del host (CPU, RAM y ROM)
*/

import fs from 'fs';
import path from 'path';

export default {
    command: ['sessions'],
    category: 'owner',
    isOwner: true,
    run: async (client, m) => {
        const arg = m.text.split(' ')[1]?.toLowerCase();
        const subsPath = path.join(process.cwd(), 'Sessions', 'Subs');

        if (!['audit', 'clean', 'purge'].includes(arg)) {
            return m.reply('*⚠️ Uso correcto:* \n> sessions *_audit_*\n> sessions *_clean_*\n> sessions *_purge_*');
        }

        const { key } = await client.sendMessage(m.chat, { text: `⏳ Procesando: *${arg.toUpperCase()}*...` }, { quoted: m });

        try {
            if (!fs.existsSync(subsPath)) {
                return client.sendMessage(m.chat, { text: '❌ Carpeta /Subs no encontrada.', edit: key });
            }

            const folders = fs.readdirSync(subsPath).filter(f => {
                try {
                    return fs.statSync(path.join(subsPath, f)).isDirectory();
                } catch { return false; }
            });

            let activeNumbers = [];
            if (global.conns) {
                Object.values(global.conns).forEach(conn => {
                    const id = conn?.user?.id || conn?.jid;
                    if (id) activeNumbers.push(id.split(/[:@]/)[0]);
                });
            }

            const inactivas = folders.filter(f => !activeNumbers.includes(f));
            const activas = folders.filter(f => activeNumbers.includes(f));

            if (arg === 'audit') {
                let txt = `*REPORTE DE SESIONES*\n\n`;
                txt += `*Activas (RAM):* ${activas.length}\n`;
                txt += `*Muertas (Disco):* ${inactivas.length}\n`;
                txt += `*Total Carpetas:* ${folders.length}\n\n`;
                if (inactivas.length > 0) txt += `⚠️ Use *#sessions _clean_* para borrar las sesiones "muertas" o *#sessions _purge_* para borrar la caché de las sesiones "vivas".`;
                return client.sendMessage(m.chat, { text: txt, edit: key });
            }

            if (arg === 'clean') {
                if (inactivas.length === 0) {
                    return client.sendMessage(m.chat, { text: '✨ No hay sesiones muertas para borrar.', edit: key });
                }
                
                inactivas.forEach(f => {
                    fs.rmSync(path.join(subsPath, f), { recursive: true, force: true });
                });
                
                return client.sendMessage(m.chat, { text: `Se eliminaron *${inactivas.length}* carpetas muertas.`, edit: key });
            }

            if (arg === 'purge') {
                let archivosBorrados = 0;
                activas.forEach(folder => {
                    const dir = path.join(subsPath, folder);
                    const files = fs.readdirSync(dir);
                    files.forEach(file => {
                        if (file !== 'creds.json') {
                            fs.rmSync(path.join(dir, file), { recursive: true, force: true });
                            archivosBorrados++;
                        }
                    });
                });
                
                return client.sendMessage(m.chat, { 
                    text: `*PURGA COMPLETADA*\n\nSe limpiaron *${activas.length}* sesiones vivas.\nArchivos eliminados: ${archivosBorrados}`, 
                    edit: key 
                });
            }

        } catch (error) {
            await client.sendMessage(m.chat, { text: `❌ *Error:* ${error.message}`, edit: key });
        }
    }
};
