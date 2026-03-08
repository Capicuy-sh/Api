import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default {
 command: ['clear'],
 category: 'mod',
 isModeration: true,
 run: async (client, m) => {
  try {
   const botDirs = [
    { label: 'Subbot', path: path.resolve(dirname, '../../Sessions/Subs') }
   ]

   let totalArchivos = 0
   let totalCarpetasProcesadas = 0
   let details = []

   botDirs.forEach(({ label, path: baseDir }) => {
    if (!fs.existsSync(baseDir)) return

    const subDirs = fs.readdirSync(baseDir).filter(dir => {
     const fullPath = path.join(baseDir, dir)
     return fs.statSync(fullPath).isDirectory()
    })

    subDirs.forEach(subDir => {
     const subPath = path.join(baseDir, subDir)
     const files = fs.readdirSync(subPath)

     let eliminated = 0
     let carpetaModificada = false

     files.forEach(file => {
      if (file !== 'creds.json') {
       const filePath = path.join(subPath, file)
       try {
        fs.rmSync(filePath, { recursive: true, force: true })
        eliminated++
        totalArchivos++
        carpetaModificada = true
       } catch (e) {
       }
      }
     })

     if (carpetaModificada) {
      totalCarpetasProcesadas++
      details.push(`${label} *${subDir}*: ${eliminated} archivos eliminados`)
     }
    })
   })

   let msg = `《✧》 *LIMPIEZA DE SUBS COMPLETADA*\n\n`
   msg += `*Total carpetas limpiadas:* ${totalCarpetasProcesadas}\n`
   msg += `*Total archivos eliminados:* ${totalArchivos}\n`
   
   if (details.length > 0) {
    msg += `\n*Detalles por carpeta:*\n${details.join('\n')}`
   }

   await m.reply(msg)
  } catch (err) {
   console.error(err)
   await m.reply('✧ Error limpiando sesiones')
  }
 }
};
