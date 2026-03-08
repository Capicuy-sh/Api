/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fetch from 'node-fetch';
import { getDevice } from '@whiskeysockets/baileys';
import fs from 'fs';
import axios from 'axios';
import moment from 'moment-timezone';

export default {
  command: ['canal', 'cannel'],
  category: 'main',
  run: async (client, m, args, command, text, prefix) => {
    try {
      const body = m.body || (m.msg && m.msg.text) || '';
      const usedPrefix = body.charAt(0) || prefix || '#'; 

      const now = new Date();
      const colombianTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Bogota' }));
      const tiempo = colombianTime.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).replace(/,/g, '');
      const tiempo2 = moment.tz('America/Bogota').format('hh:mm A');

      const version = global.version || '';
      const botId = client?.user?.id.split(':')[0] + '@s.whatsapp.net' || '';
      const botSettings = global.db.data.settings[botId] || {};
      const botname = botSettings.namebot || 'Sophia';
      const botname2 = botSettings.namebot2 || 'Sophia Bot';
      const banner = botSettings.banner || '';
      const owner = botSettings.owner || '';
      const canalId = botSettings.id || '120363198641161536@newsletter';
      const canalName = botSettings.nameid || 's᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm';
      const link = botSettings.link || '';

      const isOficialBot = botId === global.client.user.id.split(':')[0] + '@s.whatsapp.net';
      const isPremiumBot = botSettings.botprem === true;
      const isModBot = botSettings.botmod === true;
      const botType = isOficialBot
        ? 'Principal/Owner'
        : isPremiumBot
          ? 'Premium'
          : isModBot
            ? 'Principal/Mod'
            : 'Sub Bot';
      const users = Object.keys(global.db.data.users).length;
      const device = getDevice(m.key.id);
      const sender = global.db.data.users[m.sender]?.name || m.pushName || 'Usuario';

      const time = client.uptime ? formatearMs(Date.now() - client.uptime) : "Desconocido";

      let menu = `┏━ ❀ *${botname}* ❀ ━⊜*
┃⋄ ❀ *Fecha* : $tiempo
┃⋄ ❀ *Versión* : *$version*
┗━━◘

> ¡Aгіgᥲ𝗍᥆ *$sender*-sᥱᥒ⍴ᥲі!
> 𝖬ᥱ llᥲm᥆ *$namebot*

Esta es mi comunidad, donde puedes hablar directamente con mis desarrolladores:
- @Alba070503
- @亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

*𝖲⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm Community*
> https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO

Y este es el grupo principal de la comunidad
> https://chat.whatsapp.com/J7Gv2OonXNxGrrmtI1D5xN
────────────────
*Para dirigirte al _canal_ de mis creadores debes presionar el botón que se encuentra aquí debajo*

> s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm`.trim();

      const replacements = {
        '$owner': owner ? (!isNaN(owner.replace(/@s\.whatsapp\.net$/, '')) ? `@${owner.split('@')[0]}` : owner) : 'Oculto por privacidad',
        '$botType': botType,
        '$device': device,
        '$tiempo': tiempo,
        '$tiempo2': tiempo2,
        '$users': users.toLocaleString() || '0',
        '$version': version,
        '$link': link,
        '$sender': sender,
        '$botname2': botname2,
        '$botname': botname2,
        '$namebot': botname2,
        '$prefix': usedPrefix,
        '$uptime': time
      };

      let menuFinal = menu;
      for (const [key, value] of Object.entries(replacements)) {
          menuFinal = menuFinal.split(key).join(value || '');
      }

      if (banner.endsWith('.mp4') || banner.endsWith('.gif') || banner.endsWith('.webm')) {
        await client.sendMessage(
          m.chat,
          {
            video: { url: banner },
            gifPlayback: true,
            caption: menuFinal,
            contextInfo: {
              mentionedJid: [owner],
              isForwarded: true,
              forwardedNewsletterMessageInfo: {
                newsletterJid: canalId,
                serverMessageId: '0',
                newsletterName: canalName
              }
            }
          },
          { quoted: m }
        );
      } else {
        await client.sendMessage(
          m.chat,
          {
            text: menuFinal,
            contextInfo: {
              mentionedJid: [owner],
              isForwarded: true,
              forwardedNewsletterMessageInfo: {
                newsletterJid: canalId,
                serverMessageId: '0',
                newsletterName: canalName
              },
              externalAdReply: {
                title: botname,
                body: `𝖯᥆ᥕᥱгᥱძ @𝖠lᑲᥲ070503 & 𝖲⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm`,
                showAdAttribution: false,
                thumbnailUrl: banner,
                mediaType: 1,
                previewType: 0,
                renderLargerThumbnail: true
              }
            }
          },
          { quoted: m }
        );
      }
    } catch (e) {
      console.error(e);
      await m.reply('Hubo un error al generar el menú owner.');
    }
  }
};

function formatearMs(ms) {
  const segundos = Math.floor(ms / 1000);
  const minutos = Math.floor(segundos / 60);
  const horas = Math.floor(minutos / 60);
  const dias = Math.floor(horas / 24);
  return [dias && `${dias}d`, `${horas % 24}h`, `${minutos % 60}m`, `${segundos % 60}s`].filter(Boolean).join(" ");
}
