/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['forge', 'forjar', 'herrero'],
  category: 'rpg',
  run: async (client, m) => {
    const chat = global.db.data.chats[m.chat];
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const monedas = global.db.data.settings[botId].currency;

    if (chat.adminonly || !chat.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const user = global.db.data.users[m.sender];

    if (!user.forgeCooldown) user.forgeCooldown = 0;
    const remainingTime = user.forgeCooldown - Date.now();

    if (remainingTime > 0) {
      return m.reply(`✿ Debes esperar *${msToTime(remainingTime)}* para forjar de nuevo.`);
    }

    const rsl = Math.floor(Math.random() * 5000);
    user.forgeCooldown = Date.now() + 10 * 60 * 1000; 

    user.coins = (user.coins || 0) + rsl;

    await client.sendMessage(m.chat, {
      text: `❀ ${pickRandom(trabajo)} *$${rsl.toLocaleString()} ${monedas}*.`,
    }, { quoted: m });
  }
};

function msToTime(duration) {
  const seconds = Math.floor((duration / 1000) % 60);
  const minutes = Math.floor((duration / (1000 * 60)) % 60);
  return `${minutes} m y ${seconds} s`;
}

function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}

const trabajo = ["Forjas una espada de tan alta calidad que el rey te la compra", "Forjas una espada para un aventurero", "Forjas un hacha para un Leñador", "Forjas un escudo para un aventurero", "Forjas 100 espadas para el ejército", "Forjas un cuchillo de damasco para un chef"]