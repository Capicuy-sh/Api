/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['piloto'],
  category: 'rpg',
  run: async (client, m) => {
    const chat = global.db.data.chats[m.chat];
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const monedas = global.db.data.settings[botId].currency;

    if (chat.adminonly || !chat.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const user = global.db.data.users[m.sender];

    if (!user.pilotoCooldown) user.pilotoCooldown = 0;
    const remainingTime = user.pilotoCooldown - Date.now();

    if (remainingTime > 0) {
      return m.reply(`✿ Debes esperar *${msToTime(remainingTime)}* para pilotar un avión de nuevo.`);
    }

    const rsl = Math.floor(Math.random() * 50000);
    user.pilotoCooldown = Date.now() + 15 * 60 * 1000; 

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

const trabajo = ["​Pilotas un Airbus-A330 de Bogotá a Miami para Avianca", "Pilotas un Boeing-767 de Santiago a Los Ángeles para LATAM Cargo", "Pilotas un Embraer-190 de Aeroparque a Córdoba para Austral", "Pilotas un Boeing-737 de Madrid a Ezeiza para Aerolíneas Argentinas", "Pilotas un Boeing-757 Max de Rio de Janeiro a Cancun para Mercado Libre"]
