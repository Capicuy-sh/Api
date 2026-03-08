export default {
  command: ['veterinario', 'veterinary'],
  category: 'rpg',
  run: async (client, m) => {
    const chat = global.db.data.chats[m.chat];
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const monedas = global.db.data.settings[botId].currency;

    if (chat.adminonly || !chat.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const user = global.db.data.users[m.sender];

    if (!user.veterinarioCooldown) user.veterinarioCooldown = 0;
    const remainingTime = user.veterinarioCooldown - Date.now();

    if (remainingTime > 0) {
      return m.reply(`✿ Debes esperar *${msToTime(remainingTime)}* para curar un animal de nuevo.`);
    }

    const rsl = Math.floor(Math.random() * 5000);
    user.veterinarioCooldown = Date.now() + 10 * 60 * 1000; 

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

const trabajo = ["Curas a un caballo que comió una bota", "Haces un agujero en el estómago a una vaca hinchada de gases para evitar que explote y sipieda seguir viviendo", "Das pastilla de carbón activado a un perro que comió chocolate", "Curas a un gato con diarrea", "Vacunas a todos los animales de un granjero"]