/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import moment from 'moment-timezone'
import path from 'path'
import fs from 'fs'

export default {
  command: ['menutester'],
  category: 'tester',
  isMaintenance: true, 
  run: async (client, m, args, command, text, prefix) => {
    try {

// LLAVES

      const llavesPermitidas = ['test'];
      const llaveIntroducida = args[0]?.toLowerCase();

//────────────────

      if (!args[0]) {
        return m.reply(`ꕤ El comando *${command}* no existe.\n✎ Usa *${prefix}help* para ver la lista de comandos disponibles.`);
      }

      if (!llavesPermitidas.includes(llaveIntroducida)) {
        return m.reply(`✕ La contraseña introducida para el comando *${command}* es incorrecta.`);
      }

      const comandosPath = path.resolve(process.cwd(), "lib/system/coman2.js");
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
      const botname = botSettings.namebot || 'SophiaBot'
      const botname2 = botSettings.namebot2 || 'Sophia-Wa'
      const botname3 = botSettings.namebot3 || 'Sophia - Wa - Bot'
      const banner = botSettings.banner || ''
      const owner = botSettings.owner || ''
      const canalid = botSettings.id || ''
      const canalname = botSettings.nameid || ''

      const isOficialBot = botId === client.user.id.split(':')[0] + '@s.whatsapp.net'
      const botType = isOficialBot ? 'Owner' : 'Sub Bot'
      const users = Object.keys(global.db?.data?.users || {}).length

      const upTimeMs = process.uptime() * 1000 
      const time = formatearMs(upTimeMs)
      const userName = global.db?.data?.users?.[m.sender]?.name || m.pushName || 'Usuario'

      let menu = `*┏━ ❀ ${botname2} ❀ ━⊜*
┃⋄ ❀ *Fecha* : ${tiempo}
┃⋄ ❀ *Versión* : *${version}*
┃⋄ ❀ *Tipo* : ${botType}
┃⋄ ❀ *Usuarios* : ${users.toLocaleString()}
┃⋄ ❀ *Uptime* : ${time}
┗━━◘\n> ¡Aгіgᥲ𝗍᥆ *${userName}*-sᥱᥒ⍴ᥲі!\n> 𝖬ᥱ llᥲm᥆ *${botname}*\n
> .꒷❀.𖦹˙ Acceso Concedido
> Usa ${prefix}menuowner para ver los comando owner\n\n`

      const categoriasDetectadas = [];
      commandsFile.forEach(c => {
        const cat = c.category?.toLowerCase();
        if (cat && !categoriasDetectadas.includes(cat)) {
          categoriasDetectadas.push(cat);
        }
      });

      categoriasDetectadas.sort().forEach(cat => {
        menu += `\n\n .  . ︵ *${cat.toUpperCase()}*.  ◌Ⳋ𝅄\n`;
        const comandosDeEstaCat = commandsFile.filter(c => c.category?.toLowerCase() === cat);

        comandosDeEstaCat.forEach(cmd => {
          const aliases = Array.isArray(cmd.alias) 
            ? cmd.alias.map(a => `${prefix}${a.startsWith('/') ? a.slice(1) : a}`).join(' › ')
            : `${prefix}${cmd.name || cmd.command?.[0] || 'unknown'}`

          menu += `.꒷❀.𖦹˙ ${aliases} ${cmd.uso ? `+ ${cmd.uso}` : ''}\n> ${cmd.desc || ''}\n`;
        });
      });

      menu += `\n\n> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`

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
            body: `❀⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm❀`, 
            thumbnailUrl: banner, 
            mediaType: 1, 
            renderLargerThumbnail: true 
          } 
        }
      }

      if (banner && (banner.endsWith('.mp4') || banner.endsWith('.gif') || banner.endsWith('.webm'))) {
        await client.sendMessage(m.chat, { video: { url: banner }, gifPlayback: true, caption: menu, ...sendOptions }, { quoted: m })
      } else {
        await client.sendMessage(m.chat, { text: menu, ...sendOptions }, { quoted: m })
      }

    } catch (err) {
      console.error("Error en el menú Sophia:", err);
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
