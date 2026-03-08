import { questions, getCategoriesByDifficulty } from '../../lib/quiz/quiz.js';

global.quiz = global.quiz || {};

export default {
    command: ['quiz', 'resp'],
    category: 'economy',
    run: async (client, m, args, command, text, prefix) => {
        const db = global.db.data;
        const chatId = m.chat;
        const userId = m.sender;
        const user = db.users[userId];
        const now = Date.now();

        if (!m.isGroup) return;

        // --- LÓGICA DE RESPUESTA (#resp) ---
        if (command === 'resp') {
            const game = global.quiz[chatId];
            if (!game || !game.active) return;

            // Validación de Quote (Igual a guessWaifu)
            const quotedId = m.quoted?.id || m.quoted?.stanzaId || m.quoted?.key?.id;
            if (quotedId !== game.msgId) return; 

            // Validación de Jugador
            if (userId !== game.player) {
                return m.reply(`「❌」Solo el que inició el desafío puede responder.`);
            }

            const respuestaUser = (text || '').toLowerCase().trim();
            if (!respuestaUser) return m.reply(`「✎」Debes escribir tu respuesta.`);

            const esCorrecto = game.response.some(r => r.toLowerCase().trim() === respuestaUser);

            if (esCorrecto) {
                user.coins = (user.coins || 0) + game.value;
                clearTimeout(game.timeout);
                delete global.quiz[chatId];
                return m.reply(`「❀」¡CORRECTO!\n\n> *Ganaste ›* $${game.value.toLocaleString()}`);
            } else {
                game.attempts++;
                if (game.attempts >= 3) {
                    const correcta = game.response[0];
                    clearTimeout(game.timeout);
                    delete global.quiz[chatId];
                    return m.reply(`「❌」Agotaste tus intentos. La respuesta era: *${correcta}*`);
                }
                return m.reply(`「✎」Incorrecto. Te quedan *${3 - game.attempts}* intentos.`);
            }
        }

        // --- LÓGICA DE INICIO (#quiz) ---
        if (command === 'quiz') {
            if (global.quiz[chatId]) return m.reply(`「✩」Ya hay una trivia activa.`);

            const isUltra = user.ultraVip > now;
            const isSuper = user.superVip > now;
            const isVip = user.vip > now;

            const canAccess = (d) => {
                if (['facil', 'normal'].includes(d)) return true;
                if (d === 'dificil') return (isVip || isSuper || isUltra);
                if (d === 'muy dificil') return (isSuper || isUltra);
                if (['pesadilla', 'infierno'].includes(d)) return isUltra;
                return false;
            };

            // Menú
            if (!args[0]) {
                const diffs = ['facil', 'normal', 'dificil', 'muy dificil', 'pesadilla', 'infierno'];
                let menu = `「✩」*SISTEMA DE TRIVIA*\n\n`;
                let hayCats = false;

                diffs.forEach(d => {
                    const cats = getCategoriesByDifficulty(d);
                    if (cats.length > 0) {
                        hayCats = true;
                        const icon = canAccess(d) ? '🔓' : '🔒';
                        menu += `*${icon} ${d.toUpperCase()}* › ${cats.join(', ')}\n`;
                    }
                });

                if (!hayCats) return m.reply('❌ No hay preguntas cargadas.');
                return m.reply(menu + `\n_✐ Usa: ${prefix}quiz <dificultad> <categoría>_`);
            }

            // Filtrado
            const arg1 = args[0].toLowerCase();
            const arg2 = args[1]?.toLowerCase();
            const pool = questions.filter(q => 
                (q.difficulty === arg1 && (!arg2 || q.category === arg2)) || 
                (q.category === arg1 && !arg2)
            );

            if (pool.length === 0) return m.reply('❌ Selección no válida.');

            const selected = pool[Math.floor(Math.random() * pool.length)];

            // Validar VIP
            if (!canAccess(selected.difficulty)) {
                const req = selected.difficulty === 'dificil' ? 'VIP' : (selected.difficulty === 'muy dificil' ? 'SuperVIP' : 'UltraVIP');
                return m.reply(`「🔒」Nivel ${selected.difficulty.toUpperCase()} requiere rango ${req}.`);
            }

            const caption = `「✩」*TRIVIA: ${selected.category.toUpperCase()}*\n\n` +
                            `> ❖ *Pregunta ›* ${selected.question}\n\n` +
                            `> ⛁ *Premio ›* $${selected.value.toLocaleString()}\n` +
                            `_✐ Responde a este mensaje con: *${prefix}resp <respuesta>*_`;

            const sent = await client.sendMessage(chatId, { text: caption }, { quoted: m });

            global.quiz[chatId] = {
                active: true,
                player: userId,
                response: Array.isArray(selected.response) ? selected.response : [selected.response],
                value: selected.value,
                attempts: 0,
                msgId: sent.key.id, // Guardamos ID para validar el quote en #resp
                timeout: setTimeout(() => {
                    if (global.quiz[chatId]) {
                        client.sendMessage(chatId, { text: `「✿」Tiempo agotado. Era: ${selected.response[0]}` });
                        delete global.quiz[chatId];
                    }
                }, 60000)
            };
        }
    }
};
