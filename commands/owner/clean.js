/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO


Como funciona:
El comando filtra los archivos .log y solo elimina los que contienen errores, osea error.log
Limpia _cacache
Limpia el contenido de la carpeta 'tmp'
*/

import { exec } from 'child_process'
import { promisify } from 'util'
const execPromise = promisify(exec)

export default {
  command: ['clean'],
  category: 'system',
  isOwner: true,
  run: async (client, m) => {
    const arg = m.text.split(' ')[1]?.toLowerCase()

    if (!['error', 'cache', 'all'].includes(arg)) {
      return m.reply('*⚠️ Uso correcto:* \n> #clean error\n> #clean cache\n> #clean all')
    }

    const { key } = await client.sendMessage(m.chat, { text: `ꕥ Iniciando análisis y limpieza de: *${arg.toUpperCase()}*...` }, { quoted: m })

    try {
      let countErrors = 0
      let countCache = 0
      let countTmp = 0

      const countFiles = async (pathQuery) => {
        try {
          const { stdout } = await execPromise(`${pathQuery} | wc -l`)
          return parseInt(stdout.trim()) || 0
        } catch { return 0 }
      }

      if (arg === 'error' || arg === 'all') {
        countErrors = await countFiles('find . -name "error.log" -type f')
      }
      if (arg === 'cache' || arg === 'all') {
        countCache = await countFiles('find ~/.npm/_cacache -type f 2>/dev/null')
      }
      if (arg === 'cache' || arg === 'all') {
        countTmp = await countFiles('find ./tmp -type f 2>/dev/null')
      }

      let command = ''
      let detail = ''

      switch (arg) {
        case 'error':
          command = 'find . -name "error.log" -type f -delete'
          detail = `*Archivos error.log:* ${countErrors}`
          break

        case 'cache':
          command = 'rm -rf ~/.npm/_cacache/* && rm -rf ./tmp/*'
          detail = `*Carpeta _cacache:* ${countCache}\n*Carpeta tmp:* ${countTmp}`
          break

        case 'all':
          command = 'find . -name "error.log" -type f -delete && rm -rf ~/.npm/_cacache/* && rm -rf ./tmp/*'
          detail = `*Archivos error.log:* ${countErrors}\n*Carpeta _cacache:* ${countCache}\n*Carpeta tmp:* ${countTmp}`
          break
      }

      await execPromise(command)

      const total = countErrors + countCache + countTmp
      
      let report = `❀ *LIMPIEZA COMPLETADA*\n\n`
      report += `${detail}\n`
      report += `—`.repeat(15) + `\n`
      report += `*Total archivos eliminados:* ${total}`

      await client.sendMessage(m.chat, { text: report, edit: key })

    } catch (error) {
      await client.sendMessage(m.chat, { 
        text: `❌ *Error durante la limpieza de ${arg}:* \n${error.message}`, 
        edit: key 
      })
    }
  }
}
