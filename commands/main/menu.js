/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import moment from 'moment-timezone'
import path from 'path'
import fs from 'fs'

export default {
  command: ['menu', 'menú', 'help'],
  category: 'main',
  run: async (client, m, args, command, text, prefix) => {
    try {
      const comandosPath = path.resolve(process.cwd(), "lib/system/comandos.js");
      let commandsFile = [];
      if (fs.existsSync(comandosPath)) {
        const mod = await import(`file://${comandosPath}?update=${Date.now()}`);
        commandsFile = mod.commands || [];
      }

      const now = new Date()
      const colombianTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Bogota' }))
      const tiempo = colombianTime
        .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        .replace(/,/g, '')
      const version = global.vs || global.version || 'V1.3.10.7'

      const botId = client?.user?.id.split(':')[0] + '@s.whatsapp.net'
      const botSettings = global.db?.data?.settings?.[botId] || {}

      
      if (botSettings.banner && botSettings.banner.includes('uguu.se')) {
  botSettings.banner = 'https://files.catbox.moe/afw56p.jpg'
      }
      

      const botname = botSettings.namebot || 'SophiaBot'
      const botname2 = botSettings.namebot2 || 'Sophia-Wa'
      const botname3 = botSettings.namebot3 || 'Sophia - Wa - Bot'
      const banner = botSettings.banner || ''
      const bannerUrl = banner ? `${banner}${banner.includes('?') ? '&' : '?'}v=${Date.now()}` : banner
      const owner = botSettings.owner || ''
      const canalid = botSettings.id || ''
      const canalname = botSettings.nameid || ''

      const isOficialBot = botId === client.user.id.split(':')[0] + '@s.whatsapp.net'
      const botType = isOficialBot ? 'Owner' : 'Sub Bot'
      const users = Object.keys(global.db?.data?.users || {}).length
      
      const upTimeMs = process.uptime() * 1000 
      const time = formatearMs(upTimeMs)
      const userName = global.db?.data?.users?.[m.sender]?.name || m.pushName || 'Usuario'

      const categoryArg = args[0]?.toLowerCase();

      let menu = `*┏━ ❀ ${botname2} ❀ ━⊜*
┃⋄ ❀ *Fecha* : ${tiempo}
┃⋄ ❀ *Versión* : *${version}*
┃⋄ ❀ *Tipo* : ${botType}
┃⋄ ❀ *Usuarios* : ${users.toLocaleString()}
┃⋄ ❀ *Uptime* : ${time}
┗━━◘\n> ¡Aгіgᥲ𝗍᥆ *${userName}*-sᥱᥒ⍴ᥲі!\n> 𝖬ᥱ llᥲm᥆ *${botname}*\n
> .꒷❀.𖦹˙ ${prefix}menu › ${prefix}menú › ${prefix}help\n\n> Para ver los detalles de la versión usar el comando\n> .꒷❀.𖦹˙ *${prefix}version*\n\n`
      const categoriasDetectadas = [];
      commandsFile.forEach(c => {
        const cat = c.category?.toLowerCase();
        if (cat && !categoriasDetectadas.includes(cat)) {
          categoriasDetectadas.push(cat);
        }
      });

      let categoriasAMostrar = categoriasDetectadas;
      if (categoryArg && categoriasDetectadas.includes(categoryArg)) {
        categoriasAMostrar = [categoryArg];
      }

      if (!categoryArg) {
        menu += `> El menú es seccionable y puedes recortarlo a solo la categoría necesaria
> *Ejemplo:* ${prefix}${command} gacha

*╭━━〔 ❀ CATEGORIAS ❀ 〕━━*\n`
        
        categoriasDetectadas.forEach(cat => {
          menu += `*┃* ❀ ${prefix}${command} *${cat}*\n`
        })
        
        menu += `*╰━━━━━━━━━━━━━━━*\n`

        menu += `\n 乂 *ʟɪsᴛᴀ ᴅᴇ ᴄᴏᴍᴀɴᴅᴏs* 乂
──────────────────────`
      } else if (!categoriasDetectadas.includes(categoryArg)) {

        menu += `✎ La categoría *${categoryArg}* no existe. Mostrando todo el menú:\n\n`;
      }

      categoriasAMostrar.forEach(cat => {
        menu += `\n\n .  . ︵ *${cat.toUpperCase()}*.  ◌Ⳋ𝅄\n`;
        const comandosDeEstaCat = commandsFile.filter(c => c.category?.toLowerCase() === cat);
        
        comandosDeEstaCat.forEach(cmd => {
          const aliases = Array.isArray(cmd.alias) 
            ? cmd.alias.map(a => `${prefix}${a.startsWith('/') ? a.slice(1) : a}`).join(' › ')
            : `${prefix}${cmd.name}`

          menu += `.꒷❀.𖦹˙ ${aliases} ${cmd.uso ? `+ ${cmd.uso}` : ''}\n> ${cmd.desc || ''}\n`;
        });
      });

      menu += `\n\n> ❀​Mαʂԋα ɯα Ⴆσƚ❀ powered 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗`

      const commonContext = {
        mentionedJid: [owner],
        isForwarded: true,
        forwardedNewsletterMessageInfo: {
          newsletterJid: canalid,
          serverMessageId: '0',
          newsletterName: canalname
        }
      }

      const sendOptions = {
        contextInfo: { 
          ...commonContext, 
          externalAdReply: { 
            title: botname3, 
            body: `❀​powered❀ 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗`, 
            thumbnailUrl: bannerUrl, 
            mediaType: 1, 
            renderLargerThumbnail: true 
          } 
        }
      }

      if (banner && (banner.endsWith('.mp4') || banner.endsWith('.gif') || banner.endsWith('.webm'))) {
        await client.sendMessage(m.chat, { video: { url: bannerUrl }, gifPlayback: true, caption: menu, ...sendOptions }, { quoted: m })
      } else {
        await client.sendMessage(m.chat, { text: menu, ...sendOptions }, { quoted: m })
      }

    } catch (err) {
      console.error("Error en el menú Mαʂԋα:", err);
    }
  },
};

function formatearMs(ms) {
  const segundos = Math.floor(ms / 1000)
  const minutos = Math.floor(segundos / 60)
  const horas = Math.floor(minutos / 60)
  const dias = Math.floor(horas / 24)
  return [dias && `${dias}d`, `${horas % 24}h`, `${minutos % 60}m`, `${segundos % 60}s`].filter(Boolean).join(" ")
}