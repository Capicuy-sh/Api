/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs'
import path from 'path'
import { parse } from '@babel/parser'

export default {
  command: ['error', 'checksyntax', 'debug'],
  category: 'system',
  isOwner: true,
  run: async (client, m) => {
    const commandsDir = path.join(process.cwd(), 'commands')

    if (!fs.existsSync(commandsDir)) {
      return m.reply('❌ No se encontró la carpeta de comandos.')
    }

    const { key } = await client.sendMessage(m.chat, { text: '*🔍 Escaneando sintaxis (Modo Seguro)...*' })

    const getFilesRecursively = (dir) => {
      let results = []
      const list = fs.readdirSync(dir)
      list.forEach(file => {
        const filePath = path.join(dir, file)
        if (fs.statSync(filePath).isDirectory()) {
          results = results.concat(getFilesRecursively(filePath))
        } else if (file.endsWith('.js')) {
          results.push(filePath)
        }
      })
      return results
    }

    const allFiles = getFilesRecursively(commandsDir)
    let errorsFound = []

    for (const filePath of allFiles) {
      const fileName = path.relative(process.cwd(), filePath)
      const code = fs.readFileSync(filePath, 'utf-8')

      try {
        // Usamos el parser de Babel que ya tienes instalado por Alya
        // Esto valida la sintaxis ESM (import/export) perfectamente
        parse(code, {
          sourceType: 'module',
          plugins: ['topLevelAwait', 'estree']
        })
      } catch (e) {
        errorsFound.push({
          file: fileName,
          message: e.message,
          line: e.loc?.line,
          column: e.loc?.column
        })
      }
    }

    if (errorsFound.length === 0) {
      return await client.sendMessage(m.chat, {
        text: `✅ *Análisis completo*\nSe revisaron *${allFiles.length}* archivos y la sintaxis es 100% válida.`,
        edit: key
      })
    } else {
      let reportMsg = `⚠️ *ERRORES DE SINTAXIS REALES (${errorsFound.length})*\n\n`
      errorsFound.slice(0, 5).forEach((err, i) => {
        reportMsg += `*${i + 1}.* \`${err.file}\`\nLínea ${err.line}:${err.column}\n> ${err.message}\n`
        reportMsg += `—`.repeat(10) + `\n`
      })

      let fullTxt = `REPORTE DE ERRORES REALES\n${'='.repeat(30)}\n\n`
      errorsFound.forEach((err, i) => {
        fullTxt += `[${i+1}] ARCHIVO: ${err.file}\nPOSICIÓN: Línea ${err.line}, Columna ${err.column}\nERROR: ${err.message}\n\n`
      })

      if (errorsFound.length > 5) reportMsg += `\n... y ${errorsFound.length - 5} más en el TXT.`

      await client.sendMessage(m.chat, { text: reportMsg, edit: key })
      await client.sendMessage(m.chat, {
        document: Buffer.from(fullTxt),
        fileName: `errores_sintaxis_${Date.now()}.txt`,
        mimetype: 'text/plain'
      }, { quoted: m })
    }
  }
}
