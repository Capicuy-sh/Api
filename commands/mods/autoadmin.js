/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

export default {
  command: ['autoadmin'],
  category: 'owner',
  isROwner: true,
  group: true,   
  botAdmin: true,
  run: async (client, m) => {
    const who = m.sender

    try {
      const groupMetadata = await client.groupMetadata(m.chat)
      const participant = groupMetadata.participants.find((p) => p.id === who)

      if (participant?.admin) {
        return client.sendMessage(
          m.chat,
          {
            text: `《✧》 *@${who.split('@')[0]}* ya eras administrador del grupo con anterioridad\n\n> *Moderador*: @${who.split('@')[0]}\n> Staff 𝖲⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm`,
            mentions: [who],
          },
          { quoted: m },
        )
      }

      await client.groupParticipantsUpdate(m.chat, [who], 'promote')
      
      await client.sendMessage(
        m.chat,
        {
          text: `✿ El *Owner* *@${who.split('@')[0]}* ahora tiene privilegios de administrador en este grupo\n\n> *Moderador*: @${who.split('@')[0]}\n> Staff 𝖲⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm`,
          mentions: [who],
        },
        { quoted: m },
      )
    } catch (err) {
      console.error(err)
      await m.reply(msgglobal)
    }
  },
};
