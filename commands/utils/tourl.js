import fetch from 'node-fetch'
import FormData from 'form-data'
import crypto from 'crypto'

function formatBytes(bytes) {
  if (bytes === 0) return '0 B'
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / 1024 ** i).toFixed(2)} ${sizes[i]}`
}

const mimeTypeMap = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/mpeg': 'mpeg',
  'audio/mpeg': 'mp3',
  'audio/wav': 'wav',
  'application/pdf': 'pdf'
};

async function catbox(buffer, mimetype) {
  const ext = mimeTypeMap[mimetype] || 'bin';
  const body = new FormData();
  const filename = crypto.randomBytes(5).toString('hex') + '.' + ext;
  
  body.append('reqtype', 'fileupload');
  body.append('fileToUpload', buffer, filename);

  const response = await fetch("https://catbox.moe/user/api.php", { 
    method: "POST", 
    body: body, 
    headers: {
        ...body.getHeaders(),
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64)" 
    }
  });
  
  return await response.text();
}

export default {
  command: ['tourl', 'catbox'],
  category: 'utils',
  run: async (client, m, args, command, text, prefix) => {
    try {
      const q = m.quoted || m
      const mime = q.mimetype || q.msg?.mimetype || ''

      if (!mime) return m.reply(`《✧》 Envía una *imagen* o *video* junto al comando *${prefix + command}*`)
      
      if (m.react) await m.react('🕒')

      const buffer = await q.download()
      
      const url = await catbox(buffer, mime)

      if (!url || !url.startsWith('http')) return m.reply('《✧》 No se pudo *subir* el archivo a Catbox.')

      const userName = global.db?.data?.users?.[m.sender]?.name || 'Usuario'
      const peso = formatBytes(buffer.length)
      const isTele = /image\/(png|jpe?g|gif)|video\/mp4/.test(mime)

      const txt = `*乂 C A T B O X - U P L O A D E R 乂*\n\n` +
                  `*» Enlace* : ${url}\n` +
                  `*» Tamaño* : ${peso}\n` +
                  `*» Solicitado por* : ${userName}\n` +
                  `*» Expiración* : ${isTele ? 'No expira' : 'Desconocido'}\n\n` +
                  `> *${typeof dev !== 'undefined' ? dev : 'Bot WhatsApp'}*` 

      if (client.sendFile) {
          await client.sendFile(m.chat, buffer, 'out.' + (mimeTypeMap[mime] || 'bin'), txt, m)
      } else {
          await m.reply(txt)
      }

      if (m.react) await m.react('✔️')

    } catch (err) {
      console.error(err)
      await m.reply(`⚠︎ Error: ${err.message}`)
    }
  },
}