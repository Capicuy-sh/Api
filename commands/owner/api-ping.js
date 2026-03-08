import fetch from 'node-fetch';
import AbortController from 'abort-controller'; // Para cancelar si tarda mucho

export default {
    command: ['api'],
    category: 'tools',
    run: async (client, m, args) => {
        const URL_API = "http://127.0.0.1:3000/check"; 
        
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000); // 10 segundos de espera

        try {
            console.log(`[BOT] Intentando conectar a: ${URL_API}`);
            
            const response = await fetch(URL_API, { signal: controller.signal });
            const text = await response.text();

            clearTimeout(timeout);

            if (text === "ok") {
                await m.reply('✅ API ONLINE: Respondió "ok"');
            } else {
                await m.reply(`⚠️ Respuesta inesperada: ${text}`);
            }
        } catch (e) {
            clearTimeout(timeout);
            console.error(`[BOT ERROR]`, e.name);
            
            if (e.name === 'AbortError') {
                await m.reply('❌ Error: La API tardó demasiado en responder (Timeout).');
            } else {
                await m.reply(`❌ Sin conexión: ${e.message}`);
            }
        }
    }
};
