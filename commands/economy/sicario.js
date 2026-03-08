/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['sicario'],
  category: 'rpg',
  run: async (client, m) => {
    const chat = global.db.data.chats[m.chat];
    const botId = client.user.id.split(':')[0] + '@s.whatsapp.net';
    const monedas = global.db.data.settings[botId].currency;

    if (chat.adminonly || !chat.rpg)
      return m.reply(`✎ Estos comandos estan desactivados en este grupo.`)

    const user = global.db.data.users[m.sender];

    if (!user.sicarioCooldown) user.sicarioCooldown = 0;
    const remainingTime = user.sicarioCooldown - Date.now();

    if (remainingTime > 0) {
      return m.reply(`✿ Debes esperar *${msToTime(remainingTime)}* para ser sicario de nuevo.`);
    }

    const rsl = Math.floor(Math.random() * 50000);
    user.sicarioCooldown = Date.now() + 15 * 60 * 1000; 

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

const trabajo = ["Una viuda te pide que mates a los asesinos de su esposo, cobras", "El 3er príncipe te contrata para que asesines a sus dos hermanos mayores, cobras", "El príncipe heredero te contrata para que asesines al rey, cobras", "Una mujer te contrata para que desaparezcas a su esposo, cobrad", "Un hombre infiel te contrata para que suicides a su esposa, cobras"]
