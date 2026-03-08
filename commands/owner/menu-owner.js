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
  command: ['ownermenu', 'menuowner'],
  category: 'owner',
  isOwner: true,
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
┃⋄ ❀ *Tipo* : $botType
┃⋄ ❀ *Usuarios* : $users
┃⋄ ❀ *Uptime* : $uptime
┗━━◘

> ¡Aгіgᥲ𝗍᥆ *$sender*-sᥱᥒ⍴ᥲі!
> 𝖢᥆m᥆ sᥱ ᥱᥒᥴᥙᥱᥒ𝗍гᥲ һ᥆ᥡ?
> 𝖬ᥱ llᥲm᥆ *$namebot*

> 𝖠ԛᥙί lᥱ dᥱȷo lᥲ lіs𝗍ᥲ dᥱ ᥴ᥆mᥲᥒd᥆s 𝗍ᥲl ᥴᥙᥲl lᥲ s᥆lіᥴі𝗍ó

乂 *ʟɪsᴛᴀ ᴅᴇ ᴄᴏᴍᴀɴᴅᴏs* 乂

 .  . ︵ *ᴇᴄᴏɴᴏᴍɪᴀ*.  ◌Ⳋ𝅄
.꒷❀.𖦹˙ $prefixaddcoin + _<cantidad>_
> Agrega *Coins* a la billetera de un usuario
.꒷❀.𖦹˙ $prefixaddbank + _<cantidad>_
> Agrega *Coins* al banco de un usuario
.꒷❀.𖦹˙ $prefixdelcoin + _<cantidad>_
> Elimina *Coins* de la billetera de un usuario
.꒷❀.𖦹˙ $prefixdelbank + _<cantidad>_
> Elimina *Coins* del banco de un usuario
.꒷❀.𖦹˙˙ $prefixresetcoin
> Pone en 0 la billetera de un usuario
.꒷❀.𖦹˙ $prefixresetbank
> Pone en 0 el banco de un usuario
.꒷❀.𖦹˙ $prefixresetbal
> Pone en 0 todo el balance de un usuario 
.꒷❀.𖦹˙ $prefixaddxp + _<cantidad>_
> Añade *XP* a un usuario
.꒷❀.𖦹˙ $prefixaddlvl + _<cantidad>_
> Añade niveles a un usuario
.꒷❀.𖦹˙ $prefixdelxp + _<cantidad>_
> Quita *XP* a un usuario
.꒷❀.𖦹˙ $prefixdellvl + _<cantidad>_
> Quita *niveles* a un usuario
.꒷❀.𖦹˙ $prefixadvip › $prefixaddsupervip › $prefixaddultravip + _<numero>_ + _<h|d|s|m>_
> Dar algún rango *premium* a un usuario
.꒷❀.𖦹˙ $prefixdelprem
> Quitar todos los rangos *premium* a un usuario
.꒷❀.𖦹˙ $prefixdeltop + _<puesto>_
> Eliminar todo el balance de un usuario del *BalTop*
.꒷❀.𖦹˙ $prefixresetcooldowns › $prefixresettimers
> Resetear todos los tiempos de espera de economía y gacha

 .  . ︵ *ɢᴀᴄʜᴀ*.  ◌Ⳋ𝅄
.꒷❀.𖦹˙ $prefixaddwaifu + _<waifu>_ + _<mención>_
> Añadir al harem a una waifu
.꒷❀.𖦹˙ $prefixdelwaifu + _<waifu>_ + _<mención>_
> Eliminar del harem a una waifu
.꒷❀.𖦹˙ $prefixdelharem + _<mención>_
> Eliminar todo el harem
.꒷❀.𖦹˙ $prefixdelwtop + _<índice><
> Eliminara un usuario del *WaifusTop*
.꒷❀.𖦹˙ $prefixrelease + _<waifu>_
> Liberar de su dueño a una waifu

 .  . ︵ *sᴏᴄᴋᴇᴛ*.  ◌Ⳋ𝅄
.꒷❀.𖦹˙ $prefixrestart
> Reinicia el bot
.꒷❀.𖦹˙ $prefixclear
> Limpia la caché del bot
.꒷❀.𖦹˙ $prefixfix › $prefixupdate
> Actualiza el bot a la última versión en la Repo
.꒷❀.𖦹˙ $prefixforcefix › $prefixforceupdate
> Forzar actualización del bot
.꒷❀.𖦹˙ $prefixerror
> Revisa los archivos en busca de errores en el código
.꒷❀.𖦹˙ $prefixautoadmin
> Te otorga admin en los grupos que el bot sea admin
.꒷❀.𖦹˙ $prefixaviso
> Reenvía un mensaje al grupo *AVISOS*
.꒷❀.𖦹˙ $prefixdeps
> Revisa la versión de las dependencias del bot usando *package.json* como lista
.꒷❀.𖦹˙ $prefixclean + _<error|cache|all>_
> Limpia la memoria del host
.꒷❀.𖦹˙ $prefixcachelog
> Ver la cantidad de archivos que hay en error.log, _cacache y tmp
.꒷❀.𖦹˙ $prefixsessions + _<audit|clean|purge>_
> _*audit*:_ Muestra cuantas sesiones activas hay y cuantas inactivas
> _*clean*:_ Elimina las carpetas de las sesiones inactivas
> _*purgue*:_ Limpia la caché de las sesiones activas (lo mismo que *_$prefixclear_* pero más localizado)
.꒷❀.𖦹˙ $prefixdelbot + _<número>_
> Elimina la sesión de bot a un usuario (elimina sus llaves)
.꒷❀.𖦹˙ $prefixdelprimary › $prefixresetprimary
> Elimina el setprimary en todos los grupos donde esté S᥆⍴һіᥲ
.꒷❀.𖦹˙ $prefixrfix › $prefixrupdate
> Actualiza forzosamente el bot y lo reinicia
.꒷❀.𖦹˙ $prefixreset
> Borra toda la memoria del bot olvidando todo excepto la sesión principal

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
