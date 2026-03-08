export default {
  command: ['setgenre'],
  category: 'rpg',
  run: async (client, m, args, command, text, prefix) => {
    const user = global.db.data.users[m.sender]

    const input = text ? text.trim() : args.join(' ').trim()

    if (user.genre)
      return m.reply(`《✧》 Ya tienes un género establecido: *${user.genre}*\nUsa › *${prefix}delgenre* para eliminarlo antes de cambiarlo.`)

    if (!input)
      return m.reply(
        `《✧》 Debes ingresar el género que desees.\n\n*Ejemplo:* ${prefix}${command} Helicóptero Apache`,
      )

    user.genre = input 

    return m.reply(`✎ Se ha establecido tu género como: *${user.genre}*`)
  },
};