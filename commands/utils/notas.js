/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, 'notas_db')

if (!fs.existsSync(DB_PATH)) fs.mkdirSync(DB_PATH)

const getNotePath = (userId) => path.join(DB_PATH, `${userId.replace(/[^a-zA-Z0-9]/g, '')}.json`)

const readUserNotes = (userId) => {
    const filePath = getNotePath(userId)
    if (!fs.existsSync(filePath)) return []
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

const saveUserNotes = (userId, notes) => {
    fs.writeFileSync(getNotePath(userId), JSON.stringify(notes, null, 2))
}

export default {
    command: ['notas', 'nadd', 'ndel', 'nver', 'nedit'],
    isOwner: true,
    category: 'utilidad',
    run: async (client, m, args, command, text, prefix) => {
        const userId = m.sender
        const notes = readUserNotes(userId)

        if (command === 'notas') {
            if (!text) {
                let txt = `┏━━〔 ʟɪsᴛᴀ ᴅᴇ ɴᴏᴛᴀs 〕━━┓\n┃\n`
                if (notes.length === 0) {
                    txt += `_No tienes notas guardadas_\n`
                } else {
                    notes.forEach((n, i) => {
                        txt += `    *${i + 1}.* ${n.titulo}\n`
                    })
                }
                txt += `┃\n┗━━━━━━━━━━━━━━━━━┛\n\n`
                txt += `_• ${prefix}nadd <título> (Nota vacía)_\n`
                txt += `_• ${prefix}nver <número> (Leer/Entrar)_\n`
                txt += `_• ${prefix}nedit <nuevo texto> (Respondiendo)_\n`
                txt += `_• ${prefix}ndel <número> (Borrar)_`
                return m.reply(txt)
            }

            const tituloMatch = text.match(/Título:\s*(.*?)(?=\s*Nota:|$)/i)
            const notaMatch = text.match(/Nota:\s*(.*)/i)
            if (!tituloMatch || !notaMatch) return m.reply(`「✎」Uso: ${prefix}notas Título: Título Nota: Contenido`)

            notes.push({ titulo: tituloMatch[1].trim(), cuerpo: notaMatch[1].trim(), fecha: new Date().toLocaleDateString() })
            saveUserNotes(userId, notes)
            return m.reply(`「✓」Nota guardada.`)
        }

        if (command === 'nadd') {
            if (!text) return m.reply(`「✎」Escribe el título de la nueva nota vacía.\nEj: ${prefix}nadd Compras`)
            notes.push({ titulo: text.trim(), cuerpo: "(Nota vacía)", fecha: new Date().toLocaleDateString() })
            saveUserNotes(userId, notes)
            return m.reply(`「✓」Nota vacía creada: *${text}*. Úsa ${prefix}nver ${notes.length} para editarla.`)
        }

        if (command === 'nver') {
            const index = parseInt(args[0]) - 1
            if (isNaN(index) || !notes[index]) return m.reply(`「✎」Número de nota inválido.`)
            const n = notes[index]
            let txt = `┏━━〔 *${n.titulo.toUpperCase()}* 〕━━┓\n┃\n`
            txt += `${n.cuerpo}\n┃\n`
            txt += `┗━━━━ [ ${n.fecha} ] ━━━━┛\n\n`
            txt += `_Para editar el contenido o título, responde a este mensaje con ${prefix}nedit <nuevo texto>_`
            return m.reply(txt)
        }

        if (command === 'nedit') {
            if (!m.quoted && args[0] && !isNaN(args[0])) {
                const index = parseInt(args[0]) - 1
                if (!notes[index]) return m.reply(`「✎」La nota ${args[0]} no existe.`)
                return m.reply(`「✎」Responde a este mensaje con: *${prefix}nedit <nuevo título>* para renombrar la nota *${notes[index].titulo}*`)
            }

            if (m.quoted) {
                const quotedText = m.quoted.text || ""
                const isRenaming = quotedText.includes("para renombrar la nota")
                const isEditingBody = quotedText.includes("┏━━〔")

                if (isRenaming) {
                    const oldTitle = quotedText.split('*')[1]
                    const index = notes.findIndex(n => n.titulo === oldTitle)
                    if (index === -1) return m.reply("「❌」Error: No se pudo localizar la nota.")
                    const newTitle = text.trim()
                    if (!newTitle) return m.reply("「✎」Debes escribir el nuevo título.")
                    notes[index].titulo = newTitle
                    saveUserNotes(userId, notes)
                    return m.reply(`「✓」Título actualizado a: *${newTitle}*`)
                }

                if (isEditingBody) {
                    const titleFromNote = quotedText.match(/┏━━〔 \*(.*?)\* 〕━━┓/)?.[1]
                    const index = notes.findIndex(n => n.titulo.toUpperCase() === titleFromNote)
                    if (index === -1) return m.reply("「❌」Error: Abre la nota con #nver antes de editar.")
                    if (!text) return m.reply("「✎」Escribe el nuevo contenido.")
                    notes[index].cuerpo = text.trim()
                    notes[index].fecha = new Date().toLocaleDateString()
                    saveUserNotes(userId, notes)
                    return m.reply(`「✓」Contenido de *${notes[index].titulo}* actualizado.`)
                }
            }
            
            return m.reply(`「✎」Para editar responde a una nota abierta o usa ${prefix}nedit <número> desde la lista.`)
        }

        if (command === 'ndel') {
            const index = parseInt(args[0]) - 1
            if (isNaN(index) || !notes[index]) return m.reply(`「✎」Número inválido.`)
            const [removed] = notes.splice(index, 1)
            saveUserNotes(userId, notes)
            return m.reply(`「✓」Eliminada: *${removed.titulo}*`)
        }
    }
}
