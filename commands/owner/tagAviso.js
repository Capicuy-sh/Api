export default {
  command: ['aviso'],
  category: 'owner',
  isAdmin: true,
  isOwner: true,
  run: async (client, m, args) => {
    const grupoAvisosJID = '120363423767918053@g.us' 

    const text = args.join(' ')

    if (!text && !m.quoted) {
      return m.reply(`《✧》 *JID*:\n\n*${m.chat}*`)
    }

    if (grupoAvisosJID === 'TU_JID_AQUI@g.us') {
      return m.reply(`《✧》 *ERROR:* Primero debes configurar el JID del grupo de destino en el código fuente del comando.`)
    }

    const q = m.quoted || m
    let mime = q.mimetype || q.mediaType || ''

    if (!mime) {
      if (q.message?.imageMessage) mime = 'image'
      else if (q.message?.videoMessage) mime = 'video'
      else if (q.message?.stickerMessage) mime = 'sticker'
      else if (q.message?.audioMessage) mime = 'audio'
    }

    const isMedia = /image|video|sticker|audio/.test(mime)
    const finalText = text || q?.text || q?.body || ''

    try {
      await m.react('📢')

      if (q && isMedia) {
        const media = await q.download()
        const options = { caption: finalText }

        if (q.mtype === 'imageMessage') {
          await client.sendMessage(grupoAvisosJID, { image: media, ...options })
        } else if (q.mtype === 'videoMessage') {
          await client.sendMessage(grupoAvisosJID, { video: media, mimetype: 'video/mp4', ...options })
        } else if (q.mtype === 'audioMessage') {
          await client.sendMessage(grupoAvisosJID, { audio: media, mimetype: 'audio/mp4' })
        } else if (q.mtype === 'stickerMessage') {
          await client.sendMessage(grupoAvisosJID, { sticker: media })
        }
      } else {
        await client.sendMessage(grupoAvisosJID, { text: finalText })
      }

      return m.reply(`《✧》 *Aviso enviado correctamente.*`)

    } catch (e) {
      console.error(e)
      return m.reply(`《✧》 *Error:* No se pudo enviar el aviso. Verifica que el bot esté en el grupo de Avisos.`)
    }
  }
}
