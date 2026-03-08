/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import { exec } from 'child_process'
import { promisify } from 'util'
const execPromise = promisify(exec)

export default {
  command: ['cachelog'],
  category: 'system',
  isOwner: true,
  run: async (client, m) => {
    const { key } = await client.sendMessage(m.chat, { text: `🔍 *Analizando espacio residual...*` }, { quoted: m })

    try {
      const countFiles = async (pathQuery) => {
        try {
          const { stdout } = await execPromise(`${pathQuery} | wc -l`)
          return parseInt(stdout.trim()) || 0
        } catch { return 0 }
      }

      const [countErrors, countCache, countTmp] = await Promise.all([
        countFiles('find . -name "error.log" -type f'),
        countFiles('find ~/.npm/_cacache -type f 2>/dev/null'),
        countFiles('find ./tmp -type f 2>/dev/null')
      ])

      const total = countErrors + countCache + countTmp

      let report = `*REPORTE DE ARCHIVOS RESIDUALES*\n\n`
      report += `*Archivos error.log:* ${countErrors}\n`
      report += `*Carpeta _cacache:* ${countCache}\n`
      report += `*Carpeta tmp:* ${countTmp}\n`
      report += `—`.repeat(15) + `\n`
      report += `*Total acumulado:* ${total} archivos\n\n`
      
      if (total > 0) {
        report += `_Usa *#clean all* para liberar este espacio._`
      } else {
        report += `El sistema está limpio.`
      }

      await client.sendMessage(m.chat, { text: report, edit: key })

    } catch (error) {
      await client.sendMessage(m.chat, { 
        text: `❌ *Error al generar reporte:* \n${error.message}`, 
        edit: key 
      })
    }
  }
}
