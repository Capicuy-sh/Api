import { characters } from '../../lib/characters.js';

export default {
    command: ['resetvote', 'rv', 'borrarvotos'],
    category: 'gacha',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        
      //  if (!db.gachaVotes) db.gachaVotes = {};
        if (!db.gachaCooldowns) db.gachaCooldowns = {};

        if (!text) {
            return m.reply(`《✧》 Uso correcto:\n> *${prefix}${command} <nombre>*: Resetea un personaje.\n> *${prefix}${command} all*: Resetea toda la base de datos.`);
        }

        if (text.toLowerCase() === 'all') {
          //  db.gachaVotes = {};
            db.gachaCooldowns = {};
            return m.reply(`《 🗑 》 Se han eliminado *todos* los votos y cooldowns de la base de datos.`);
        }

        const query = text.trim();
        const character = characters.find(c => c.name.toLowerCase() === query.toLowerCase());

        if (!character) {
            return m.reply(`《✧》 No encontré a "${query}" en la base de datos para resetear.`);
        }

        const nombreReal = character.name;

       // if (db.gachaVotes[nombreReal] === undefined && db.gachaCooldowns[nombreReal] === undefined) {
          if (db.gachaCooldowns[nombreReal] === undefined) {
            return m.reply(`《✧》 *${nombreReal}* no tiene votos registrados en la base de datos.`);
        }

     //   delete db.gachaVotes[nombreReal];
        delete db.gachaCooldowns[nombreReal];

        return m.reply(`《 ♻ 》 El cooldown de *${nombreReal}* ha sido reseteado con éxito.`);
    }
};
