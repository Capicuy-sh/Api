import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default {
  command: ['bots', 'sockets'],
  category: 'socket',
  isAdmin: true,
  run: async (client, m) => {
    let maxSubs = 'No definido'; 
    try {
        const subbotPath = path.join(dirname, './subbot.js');
        const content = fs.readFileSync(subbotPath, 'utf8');
        const match = content.match(/maxSubs\s*=\s*(\d+)/);
        if (match && match[1]) {
            maxSubs = match[1];
        }
    } catch (e) {
        maxSubs = 'Error al leer';
    }

    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const bot = global.db.data.settings[botId];
    const botname = bot?.namebot || 'Bot';
    const botname2 = bot?.namebot2 || 'Bot';
    const banner = bot?.icon;
    const from = m.key.remoteJid;
    const groupMetadata = m.isGroup ? await client.groupMetadata(from).catch(() => {}) : '';
    const groupParticipants = groupMetadata?.participants?.map((p) => p.phoneNumber || p.jid || p.lid || p.id) || [];

    const mainBotJid = global.client.user.id.split(':')[0] + '@s.whatsapp.net';
    const isMainBotInGroup = groupParticipants.includes(mainBotJid);

    const basePath = path.join(dirname, '../../Sessions');
    const folders = { Subs: 'Subs' };

    const getBotsFromFolder = (folderName) => {
      const folderPath = path.join(basePath, folderName);
      if (!fs.existsSync(folderPath)) return [];
      return fs.readdirSync(folderPath)
        .filter((dir) => {
          const credsPath = path.join(folderPath, dir, 'creds.json');
          return fs.existsSync(credsPath);
        })
        .map((id) => id.replace(/\D/g, ''));
    };

    const subs = getBotsFromFolder(folders.Subs);
    const categorizedBots = { Owner: [], Sub: [] };
    const mentionedJid = [];

    const formatBot = (number, label) => {
      const jid = number + '@s.whatsapp.net';
      if (!groupParticipants.includes(jid)) return null;
      mentionedJid.push(jid);
      const data = global.db.data.settings[jid];
      const name = data?.namebot2 || 'Bot';
      return `- [${label} *${name}*] › @${number}`;
    };

    if (global.db.data.settings[mainBotJid] && isMainBotInGroup) {
      mentionedJid.push(mainBotJid);
      categorizedBots.Owner.push(`- [Owner *${global.db.data.settings[mainBotJid].namebot2}*] › @${mainBotJid.split('@')[0]}`);
    }

    subs.forEach((num) => {
      const line = formatBot(num, 'Sub');
      if (line) categorizedBots.Sub.push(line);
    });

    const totalBots = (global.db.data.settings[mainBotJid] ? 1 : 0) + subs.length;

    let message = `ꕥ Total de Sockets activos › *${totalBots}*\n`;
    message += `✥ Límite de Subs › *${maxSubs}*\n\n`;
    message += `❖ Principales › *${global.db.data.settings[mainBotJid] ? 1 : 0}*\n`;
    message += `✿ Subs › *${subs.length}*\n\n`;
    message += `➭ *Bots en el grupo ›* ${categorizedBots.Owner.length + categorizedBots.Sub.length}\n`;

    if (categorizedBots.Owner.length) message += categorizedBots.Owner.join('\n') + '\n';
    if (categorizedBots.Sub.length) message += categorizedBots.Sub.join('\n') + '\n';

    await client.sendContextInfoIndex(m.chat, message, {}, m, true, mentionedJid);
  },
};
