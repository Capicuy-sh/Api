import fs from 'fs';

export default {
command: ['sticker', 's'],
category: 'utils',
run: async (client, m) => {

try {
let media
const quoted = m.quoted ? m.quoted : m
const mime = (quoted.msg || quoted).mimetype || ''
const d = new Date(new Date + 3600000)
const locale = 'es-ES'
const dias = d.toLocaleDateString(locale, {weekday: 'long'})
const fecha = d.toLocaleDateString(locale, {day: '2-digit', month: '2-digit', year: 'numeric'})

let user = globalThis.db.data.users[m.sender];
const name = user.name;
let text1 = user.metadatos2 || `${name}`;
let text2 = user.metadatos || `
❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`;

if (/image/.test(mime)) {
media = await quoted.download()  
let encmedia = await client.sendImageAsSticker(m.chat, media, m, { packname: text1, author: text2})
await fs.unlinkSync(encmedia)  
} else if (/video/.test(mime)) {
if ((quoted.msg || quoted).seconds > 20) {
return m.reply('ꕥ El video no puede durar las de 20 segundos')
}
media = await quoted.download()

let encmedia = await client.sendVideoAsSticker(m.chat, media, m, { packname: text1, author: text2})
await new Promise((resolve) => setTimeout(resolve, 2000))
await fs.unlinkSync(encmedia)  
} else {
return client.reply(m.chat, '✐ Por favor, envia una imagen o video para hacer un sticker.', m);
}
} catch (e) {
m.reply(msgglobal + e)
}}
};