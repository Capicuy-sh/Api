/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import { exec } from 'child_process'
import { promisify } from 'util'
import { writeFileSync, readdirSync, existsSync } from 'fs'
import path from 'path'

const execPromise = promisify(exec)
global.resetSession = global.resetSession || {};

export default {
  command: ['reset', 'borrar'],
  category: 'owner',
  isOwner: true,
  run: async (client, m, args, command) => {
    const chatId = m.chat;

    if (command === 'borrar') {
      const session = global.resetSession[chatId];
      if (!session) return; 

      const quotedId = m.quoted?.id || m.quoted?.stanzaId || m.quoted?.key?.id;
      if (quotedId !== session.msgId) {
        return m.reply('❌ Debes responder directamente al mensaje de advertencia del reset.');
      }

      if (m.sender !== session.owner) {
        return m.reply('❌ Solo el dueño que inició el proceso puede confirmar.');
      }

      clearTimeout(session.timeout);
      delete global.resetSession[chatId];

      let key 
      try {
        await execPromise('git fetch origin main')
        const { stdout: updates } = await execPromise('git log HEAD..origin/main --oneline')
        const hasUpdates = updates.trim().length > 0
        const filePath = path.join(process.cwd(), 'restart_flag.txt')
        const updateAlert = hasUpdates ? '✎ *Aviso:* \`\`\`Hay una nueva actualización disponible en GitHub\`\`\`\n\n' : ''
        let statusText = `${updateAlert}ꕥ *Borrando memoria...*`
        const { key: msgKey } = await client.sendMessage(chatId, { text: statusText }, { quoted: m })
        key = msgKey
        writeFileSync(filePath, chatId)
        const cleanCommand = `git checkout . && git clean -fd -e Sessions/Owner -e node_modules -e restart_flag.txt`
        await client.sendMessage(chatId, { text: statusText, edit: key })
        await execPromise(cleanCommand)
        await execPromise('rm -rf ./Sessions/Subs/* ./Sessions/Mods/* ./Sessions/Prems/*').catch(() => {})
        const finalMsg = `${updateAlert}❀ *Memoria borrada totalmente*\nꕥ *Reiniciando...*\n\n> *Espere un momento...*`
        await client.sendMessage(chatId, { text: finalMsg, edit: key })
        setTimeout(() => { process.exit(0) }, 3000)
      } catch (error) {
        console.error(error)
        const errorMsg = `❌ *Error durante el reset:* \n${error.message}`
        if (key) { await client.sendMessage(chatId, { text: errorMsg, edit: key }) } else { await m.reply(errorMsg) }
      }
      return;
    }

    if (command === 'reset') {
      if (global.resetSession[chatId]) return m.reply('⚠️ Ya hay una solicitud de reset activa.');

      const subPath = path.join(process.cwd(), './Sessions/Subs');
      let totalSubs = 0;
      if (existsSync(subPath)) {
        totalSubs = readdirSync(subPath).filter(dir => {
          return existsSync(path.join(subPath, dir, 'creds.json'));
        }).length;
      }

      const users = global.db.data?.users || {};
      let totalMoney = 0;
      let totalChars = 0;

      for (const jid in users) {
        const user = users[jid];
        totalMoney += (user.coins || 0) + (user.bank || 0);
        if (user.characters && Array.isArray(user.characters)) {
          totalChars += user.characters.length;
        }
      }

      const allGroups = await client.groupFetchAllParticipating();
      const groupCount = Object.keys(allGroups).length;

      const infoMsg = `⚠️ \`\`\`INFORME DE BORRADO\`\`\` ⚠️\n\n` +
                      `\`❖ Sub-Bots registrados:\` ${totalSubs}\n` +
                      `\`❖ Personajes en Reclamados:\` ${totalChars.toLocaleString()}\n` +
                      `\`❖ Dinero total (Econ):\` $${totalMoney.toLocaleString()}\n` +
                      `\`❖ Grupos donde estoy:\` ${groupCount}\n\n` +
                      `*AVISO:* Se borrará absolutamente toda la memoria y se revertirá el código a su estado original de GitHub.\n\n` +
                      `> _✐ Responde a este mensaje con: *#borrar*_`;

      const sentMsg = await m.reply(infoMsg);

      global.resetSession[chatId] = {
        owner: m.sender,
        msgId: sentMsg.key.id,
        timeout: setTimeout(() => {
          if (global.resetSession[chatId]) {
            m.reply('ⴵ *Tiempo agotado:* El reset ha sido cancelado.');
            delete global.resetSession[chatId];
          }
        }, 60000)
      };
    }
  }
}
