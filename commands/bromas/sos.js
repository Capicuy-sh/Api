/* Creado por ti - Protocolo SOS Global */

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // Verificación de nivel Owner
    if (!m.isOwner) return conn.reply(m.chat, '⚠️ *SISTEMA:* Solo el Owner puede activar el protocolo SOS.', m);

    // Validación de texto
    if (!text) return conn.reply(m.chat, `❌ *ERROR:* Escribe el mensaje de la transmisión.\nUso: ${usedPrefix}${command} [mensaje]`, m);

    // Coordenadas aleatorias
    const ubicaciones = [
        { nombre: "Área 51, Nevada", lat: 37.234332, lng: -115.806663 },
        { nombre: "Triángulo de las Bermudas", lat: 25.000000, lng: -71.000000 },
        { nombre: "Base Antártica Vostok", lat: -78.4644, lng: 106.8373 },
        { nombre: "Pirámides de Giza", lat: 29.979234, lng: 31.134202 }
    ];

    // Filtro de grupos
    const groups = Object.keys(conn.chats).filter(id => id.endsWith('@g.us'));

    await conn.reply(m.chat, `🛰️ *SOS DETECTADO:* Transmitiendo a ${groups.length} sectores...`, m);

    for (let id of groups) {
        try {
            const loc = ubicaciones[Math.floor(Math.random() * ubicaciones.length)];

            await conn.sendMessage(id, {
                location: { degreesLatitude: loc.lat, degreesLongitude: loc.lng },
                caption: `🚨 *ALERTA SOS - COMUNICADO INTERNO*\n\n💬 ${text}\n\n📍 *ORIGEN:* ${loc.nombre}\n🛡️ _Prioridad: Crítica_`,
                contextInfo: { 
                    mentionedJid: [m.sender],
                    isForwarded: true,
                    forwardedNewsletterMessageInfo: {
                        newsletterJid: '120363242043615462@newsletter',
                        newsletterName: 'SISTEMA SOS GLOBAL'
                    }
                }
            });

            // Delay de seguridad para evitar spam-ban
            await new Promise(resolve => setTimeout(resolve, 3000));
        } catch (e) {
            console.log(`Error en grupo ${id}: ${e}`);
        }
    }

    await conn.reply(m.chat, '✅ *SISTEMA:* Transmisión SOS completada con éxito.', m);
};

// Registro del plugin
handler.help = ['sos'];
handler.tags = ['bromas'];
handler.command = ['sos']; // Asegúrate de que no haya espacios aquí
handler.owner = true;

export default handler;
