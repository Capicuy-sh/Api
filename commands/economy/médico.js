/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['medic', 'medico'],
  category: 'rpg',
  run: async (client, m) => {
    const chat = global.db.data.chats[m.chat];
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const monedas = global.db.data.settings[botId].currency;

    if (chat.adminonly || !chat.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const user = global.db.data.users[m.sender];

    if (!user.medicoCooldown) user.medicoCooldown = 0;
    const remainingTime = user.medicoCooldown - Date.now();

    if (remainingTime > 0) {
      return m.reply(`✿ Debes esperar *${msToTime(remainingTime)}* para curar a alguien de nuevo.`);
    }

    const rsl = Math.floor(Math.random() * 5000);
    user.medicoCooldown = Date.now() + 10 * 60 * 1000; 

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

const trabajo = ["Le suturas las heridas a un aventurero", "Curas los cortes de un soldado", "Le salvas la vida a un soldado que recibió un flechazo", "Le recetas reposo a una niña que tiene gripe", "Le curas las quemaduras de las manos a un chef"]