export default {
  command: ['w', 'work', 'chamba'],
  category: 'rpg',
  run: async (client, m) => {
    const chat = global.db.data.chats[m.chat] || {};
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const settings = global.db.data.settings[botId] || {};
    const monedas = settings.currency || 'coins';

    if (chat.adminonly || !chat.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const user = global.db.data.users[m.sender];

    if (!user.workCooldown) user.workCooldown = 0;
    const remainingTime = user.workCooldown - Date.now();

    if (remainingTime > 0) {
      return m.reply(`✿ Debes esperar *${msToTime(remainingTime)}* para trabajar de nuevo.`);
    }

    const rsl = Math.floor(Math.random() * (10000 - 3000 + 1)) + 3000;
    
    user.workCooldown = Date.now() + 10 * 60 * 1000; 
    user.coins = (user.coins || 0) + rsl;

    await client.sendMessage(m.chat, {
      text: `❀ ${pickRandom(trabajo)} *$${rsl.toLocaleString()} ${monedas}*.`,
    }, { quoted: m });
  }
};

function msToTime(duration) {
  const seconds = Math.floor((duration / 1000) % 60);
  const minutes = Math.floor((duration / (1000 * 60)) % 60);
  return `${minutes}m y ${seconds}s`;
}

function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}

const trabajo = [
  "Arreglaste la puerta de un vecino y él te dió", 
  "Limpiaste las calles y recibiste", 
  "Reparaste un carro y ganaste", 
  "Fuiste mesero por un día y obtuviste", 
  "Fuiste guarda espaldas por un dia y obtuviste",
  "Vendiste pasteles caseros y obtuviste",
  "Ayudaste en una mudanza y ganaste"
];
