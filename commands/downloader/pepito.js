import yts from 'yt-search'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // 1. Buscamos el texto dentro de los paréntesis: Pepito:(música, texto)
    let query = m.text.split(',')[1]?.replace(')', '').trim()

    if (!query) throw `✨ *MODO PEPITO ACTIVADO* ✨\n\nUso correcto:\nPepito:(música, [nombre de la canción])\n\nEjemplo:\n*Pepito:(música, No batidao)*`

    try {
        await m.react('🎧')
        
        let search = await yts(query)
        let video = search.videos[0]

        if (!video) throw '❌ No encontré esa melodía en mis registros.'

        let info = `
╭━━━〔 🎶 *PEPITO PLAYER* 🎶 〕━━━╮
┃ 
┃ 💿 *TÍTULO:* ${video.title}
┃ ⏱️ *DURACIÓN:* ${video.timestamp}
┃ 👤 *AUTOR:* ${video.author.name}
┃
╰━━━━━━━━━━━━━━━━━━━━╯
📡 _Procesando audio solicitado..._`.trim()

        await conn.sendMessage(m.chat, { image: { url: video.thumbnail }, caption: info }, { quoted: m })

        // Envío del audio
        await conn.sendMessage(m.chat, { 
            audio: { url: `https://api.zenkey.my.id/api/download/ytmp3?url=${video.url}&apikey=zenkey` }, 
            mimetype: 'audio/mpeg',
            fileName: `${video.title}.mp3`,
            ptt: false 
        }, { quoted: m })

        await m.react('✅')

    } catch (e) {
        console.error(e)
        throw `🛰️ *SISTEMA:* Error al invocar la música de Pepito.`
    }
}

// --- CONFIGURACIÓN DE LÓGICA DEL BOT ---
handler.help = ['pepito:(música, )']
handler.tags = ['dl']

// Esta es la parte mágica: reconoce el formato exacto que pediste
handler.command = /^Pepito:\(música$/i 

handler.register = true 
handler.limit = 1        
handler.level = 1        

export default handler
