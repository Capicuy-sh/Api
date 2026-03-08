/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/


import fetch from 'node-fetch';
import { getDevice } from '@whiskeysockets/baileys';
import fs from 'fs';
import axios from 'axios';
import moment from 'moment-timezone';

export default {
  command: ['version', 'versión'],
  category: 'info',
  run: async (client, m, args, command, text, prefix) => {
    try {
      const body = m.body || (m.msg && m.msg.text) || '';
      const usedPrefix = body.charAt(0) || prefix || '#'; 
      const query = args[0]?.toLowerCase();

      const now = new Date();
      const colombianTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Bogota' }));
      const tiempo = colombianTime.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).replace(/,/g, '');
      const tiempo2 = moment.tz('America/Bogota').format('hh:mm A');

      const version = global.version || '';
      const botId = client?.user?.id.split(':')[0] + '@s.whatsapp.net' || '';
      const botSettings = global.db.data.settings[botId] || {};
      const botname = botSettings.namebot || 'Sophia';
      const botname2 = botSettings.namebot2 || 'Sophia Bot';
      const botname3 = botSettings.namebot3 || '✿ᰔᩚ s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 ᰔᩚ✿';
      const banner = botSettings.banner || '';
      const owner = botSettings.owner || '';
      const canalId = botSettings.id || '120363198641161536@newsletter';
      const canalName = botSettings.nameid || '❀ s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ❀ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm ❀';
      const link = botSettings.link || '';

      const isOficialBot = botId === global.client.user.id.split(':')[0] + '@s.whatsapp.net';
      const isPremiumBot = botSettings.botprem === true;
      const isModBot = botSettings.botmod === true;
      const botType = isOficialBot ? 'Principal/Owner' : isPremiumBot ? 'Premium' : isModBot ? 'Principal/Mod' : 'Sub Bot';
      const users = Object.keys(global.db.data.users).length;
      const device = getDevice(m.key.id);
      const sender = global.db.data.users[m.sender]?.name || m.pushName || 'Usuario';
      const time = client.uptime ? formatearMs(Date.now() - client.uptime) : "Desconocido";

      const secciones = {
        "real": `\n- ︵ *Próxima Versión*.  ◌Ⳋ𝅄

*V1.4.0.5|Beta​ᵖª​ᵗ​ᶜ​ʰ*
*V1.4.1|Beta*

- Nada que mostrar
`,
        "last": `\n- ︵ *Última Versión*.  ◌Ⳋ𝅄

*V1.4.0.4|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Eliminado de todos lados el símbolo *¥* heredado del bot base
- Agregado el comando *${prefix}bj* al _BlackJack_
- Añadidos el anime y manga de *Chainsaw Man* al gacha
`,
       "1.4": `
> Elige una versión y te diré lo que trajo esa actualización
> *Ejemplo:* ${usedPrefix}${command} 1.4.0

*╭━━〔 ❀ VERSIONES ❀ 〕━━*
*┃* ❀ $prefix$command *1.4.0*
*╰━━━━━━━━━━━━━━━*
\n- ︵ *1.4.x|Beta*.  ◌Ⳋ𝅄

🎉🎉 *𝐺𝐴𝐶𝐻𝐴 𝑈𝑃𝐷𝐴𝑇𝐸* 🎊🎊

────────────────
*V1.4.0|Beta*

- Nueva base de datos de personajes para soportar una complejidad mayor
- Nueva lógica de obtención de personajes, ahora aparecen según rareza
- Nuevo sistema de votos, ahora se vota a la rareza
- Creado sistema de tickets de votos, ya no hay cooldown para votar
- El comando daily ahora entrega tickets de voto
- Expandida la base de datos hasta +1000 personajes
- Eliminado el comando *${prefix}animelist* y *${prefix}animeinfo*, reemplazados por *${prefix}gachalist*
- Eliminado el comando *${prefix}charimage*
- Nuevo comando agregado *${prefix}freedom*, ahora se puede ver los personajes que están libres
- Renombrado el comando *${prefix}rolwaifu*, ahora es *${prefix}rollchar*
- Renombrado el comando *${prefix}waifutop*, ahora es *${prefix}chartop*
- Renombrado el comando *${prefix}waifushop*, ahora es *${prefix}charshop*

*V1.4.0.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Aggreglado el bug qué hacía que *${prefix}daily* no funcionase
- Agregada la función de inventario de personaje
- Agregados el anime y manga de Konosuba al gacha

*V1.4.0.2|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Creados los comandos *Easter Egg*, ahora hay comandos ocultos esperando ser descubiertos.
- Arreglado el comando *${prefix}playaudio*, las demás descargas siguen en mantenimiento.
- Arreglado el bug qué hacía que no se registre el voto a un personaje.
- Quitada temporalmente la serie *"Konosuba"* del gacha.
- Agregada la serie *"Kobayashi-san Dragon Maid", manga y anime*.

*V1.4.0.3|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Nueva lógica antibugs en *${prefix}delchar*
- *${prefix}delchar* ahora acepta la variante "all" y así borrar todo el harem
> en casi de haber un personaje llamado *undefined*, acepta el nombre para poder borrarlo
- Mejorado el comando *${prefix}harem*, ahora se puede filtrar los personajes por rareza
- Solucionado el bug de las rarezas
- Devuelto al bot el anime y manga de Konosuba

*V1.4.0.4|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Eliminado de todos lados el símbolo *¥* heredado del bot base
- Agregado el comando *${prefix}bj* al _BlackJack_
- Añadidos el anime y manga de *Chainsaw Man* al gacha
────────────────
*V1.4.1|Beta*

- *Próximamente...*
────────────────
`,
        "1.4.0": `\n- ︵ *1.4.0|Beta*.  ◌Ⳋ𝅄

🎉🎉 *𝐺𝐴𝐶𝐻𝐴 𝑈𝑃𝐷𝐴𝑇𝐸* 🎊🎊

- Nueva base de datos de personajes para soportar una complejidad mayor
- Nueva lógica de obtención de personajes, ahora aparecen según rareza
- Nuevo sistema de votos, ahora se vota a la rareza
- Creado sistema de tickets de votos, ya no hay cooldown para votar
- El comando daily ahora entrega tickets de voto
- Expandida la base de datos hasta +1000 personajes
- Eliminado el comando *${prefix}animelist* y *${prefix}animeinfo*, reemplazados por *${prefix}gachalist*
- Eliminado el comando *${prefix}charimage*
- Nuevo comando agregado *${prefix}freedom*, ahora se puede ver los personajes que están libres
- Renombrado el comando *${prefix}rolwaifu*, ahora es *${prefix}rollchar*
- Renombrado el comando *${prefix}waifutop*, ahora es *${prefix}chartop*
- Renombrado el comando *${prefix}waifushop*, ahora es *${prefix}charshop*
────────────────
*V1.4.0.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Aggreglado el bug qué hacía que *${prefix}daily* no funcionase
- Agregada la función de inventario de personaje
- Agregados el anime y manga de Konosuba al gacha
────────────────
*V1.4.0.2|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Creados los comandos *Easter Egg*, ahora hay comandos ocultos esperando ser descubiertos.
- Arreglado el comando *${prefix}playaudio*, las demás descargas siguen en mantenimiento.
- Arreglado el bug qué hacía que no se registre el voto a un personaje.
- Quitada temporalmente la serie *"Konosuba"* del gacha.
- Agregada la serie *"Kobayashi-san Dragon Maid", manga y anime*.
────────────────
*V1.4.0.3|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Nueva lógica antibugs en *${prefix}delchar*
- *${prefix}delchar* ahora acepta la variante "all" y así borrar todo el harem
> en casi de haber un personaje llamado *undefined*, acepta el nombre para poder borrarlo
- Mejorado el comando *${prefix}harem*, ahora se puede filtrar los personajes por rareza
- Solucionado el bug de las rarezas
- Devuelto al bot el anime y manga de Konosuba
────────────────
*V1.4.0.4|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Eliminado de todos lados el símbolo *¥* heredado del bot base
- Agregado el comando *${prefix}bj* al _BlackJack_
- Añadidos el anime y manga de *Chainsaw Man* al gacha
────────────────
`,
        "1.4.1": `\n- ︵ *1.4.1|Beta*.  ◌Ⳋ𝅄

- *Próximamente...*
`,
        "1.3": `
> Elige una versión y te diré lo que trajo esa actualización
> *Ejemplo:* ${usedPrefix}${command} 1.3.5

*╭━━〔 ❀ VERSIONES ❀ 〕━━*
*┃* ❀ $prefix$command *1.3.0*
*┃* ❀ $prefix$command *1.3.1*
*┃* ❀ $prefix$command *1.3.2*
*┃* ❀ $prefix$command *1.3.3*
*┃* ❀ $prefix$command *1.3.4*
*┃* ❀ $prefix$command *1.3.5*
*┃* ❀ $prefix$command *1.3.6*
*┃* ❀ $prefix$command *1.3.7*
*┃* ❀ $prefix$command *1.3.8*
*┃* ❀ $prefix$command *1.3.9*
*┃* ❀ $prefix$command *1.3.10*
*┃* ❀ $prefix$command *1.3.11*
*┃* ❀ $prefix$command *1.3.12*
*╰━━━━━━━━━━━━━━━*
\n- ︵ *1.3.x|Beta*.  ◌Ⳋ𝅄

*V1.3.0|Beta:*

- Nuevo menú totalmente actualizado y seccionable
- Nuevo juego agregado: *_$prefixguess_* (Adivina el Personaje)
- Se añadió la mecánica de rangos *Premium* (VIP, SuperVIP y UltraVIP)
- Habilitados varios juegos del *Casino* (Dados, DadosVIP y Crash)
- Se añadió un sistema de rangos VIP para las apuestas
- Añadida una nueva categoría al menú: *Bromas*
- Añadidas recompensas temáticas
- Reducidas las probabilidades de fallo en las descargas de TikTok, Instagram, Facebook y Pinterest
────────────────
*V1.3.1|Beta:*

- Aumentado el cooldown de *_$prefixdadosvip_* de 30min a 1h
- Reducido el cooldown de *_$prefixslut_* de 10min a 5min
- Agregadas muchas variables a *_$prefixslut_*
- Agregadas nuevas variables a _*$prefixchulo*_
────────────────
*V1.3.2|Beta:*

- Habilitado el juego *_BlackJack_* en el casino
- Habilitado el comando *_$prefixinfiel_* de la categoría *_Bromas_*
────────────────
*V1.3.3|Beta:*

- Nuevo comando agregado a la categoría *"Socket": _$prefixversion_*
- Nuevo trabajo agregado: *_$prefixexplore_*
- Nuevo comando agregado a la categoría *"Perfil"*: *_$prefixlvltop_*
- Nueva función agregada al bot para la categoría *"Utils"*: *_$prefixpendientes_*
────────────────
*V1.3.4|Beta:*

- Nuevo trabajo agregado: *$prefixhunt*
- Ahora el casino es exclusivo de los grupo
- Ahora el menú es exclusivo de los grupos
- Agregada recompensa por vuelta rápida a *$prefixpilotogp* (probabilidad de 1 entre 25)
────────────────
*V1.3.5|Beta:*

- Rebalanceado el límite de apuestas de *_$prefixcrash_*
- Nuevas variantes para *_$prefixchulo_*, ahora de puede perder
- Aumentada la recompensa en *_$prefixchulo_*
- Añadida una recompensa bonus aleatoria a *_$prefixdaily_*
────────────────
*V1.3.6|Beta*

- Ajustado el cooldown de 15min a 30min en *_$prefixcrash_*
- Nuevo trabajo agregado *_$prefixdungeon_*
- Nuevo trabajo agregado *_$prefixadventure_*
- Ahora todos los comandos de economía y gacha son exclusivos de los grupos
- Modificadas todas las variantes en *_$prefixexplore_* (antes tenía texto de aventurero, ahora de cartógrafo)
────────────────
*V1.3.7|Beta*

- Cambiada la apariencia de Daily y Weekly acorde a Monthly
- Nuevo comando agregado a la categoría *"Casino"*: *$prefixdelbj*
────────────────
*V1.3.8|Beta*

- Habilitado el comando *$prefixchiste › $prefixjoke*
- Añadido un nuevo comando a la categoría *"Bromas": _$prefixsugjoke › $prefixsugchiste_*
- Añadido un nuevo comando a la categoría *"Grupos": _$prefixdel › $prefixdelete_*
────────────────
*V1.3.9|Beta*

- Cambiadas las *APIs* de descarga de todos los comandos
- Añadida la función de elegir la calidad en *MP4*
- Añadido un nuevo comando a la categoría *"Anime": _$prefixf › $prefixrespects_*
────────────────
*V1.3.10|Beta*

- Actualizado el núcleo del bot
- El bot ahora ignora los mensajes por privado

*V1.3.10.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Parchados unos errores de compatibilidad al actualizar el núcleo del bot

*V1.3.10.2|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiado el código fuente del menú acorde al nuevo núcleo del bot, sin modificar la estética

*V1.3.10.3|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiada la lógica de *"$prefixrollwaifu"* y *"$prefixclaim"*, ahora evita bugs y no entrega personajes reclamados
- Cambiada la lógica de *"$prefixsetgenre"*, ahora se puede colocar literalmente cualquier cosa. *_Ej: $prefixsetgenre Helicóptero Apache_*

*V1.3.10.4|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Actualizado el comando *$prefixia › $prefixchatgpt* acorde al nuevo núcleo

*V1.3.10.5|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Parchado el bug de *$prefixroulette* qué hacía que muestre un valor incorrecto en la recompensa
- Actualizada la lógica de *$prefixcrash*  ahora es a prueba de bugs
- Actualizada la lógica de *$prefixblackjack* ahora es a prueba de bugs
- Actualizada lógica de *$prefixguess*, ahora es a prueba de bugs

*V1.3.10.6|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Modificada la lógica y apariencia de *$prefixping › $prefixp*

*V1.3.10.7|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Arreglado el bug qué hacía que se muestre un valor erróneo del valor harem en el perfil

*V1.3.10.7|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiada la lógica de *${prefix}sethobby*, ahora acepta cualquier hobby

*V1.3.10.8|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Arreglado el bug del perfil que evitaba qué se muestre la descripción
- Apenas modificada la interfaz de *${prefix}pendientes*
- Cambiado el comando *${prefix}premove* por *${prefix}pdel* para ser más rápido de escribir

*V1.3.10.9|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Modificada la lógica de *${prefix}pay*, ahora es más fácil de transferir
- Fusionado las lógicas de los comandos *${prefix}pay*, *${prefix}with*, *${prefix}dep* y *${prefix}bal* para evitar bugs y que funcione más rápido

*V1.3.10.10|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Parchado el error que hacía que el prefil no se pueda mostrar en usuarios con la foto oculta
- Parchado el error Bad MAC que hacía que el bot se quede bloqueado y no respondiese

*V1.3.10.11|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Ahora el perfil muestra tu puesto en *${prefix}waifustop*
- Ahora *${prefix}harem* muestra el valor de tu colección 
────────────────
*V1.3.11|Beta*

- Habilitado el juego *${prefix}poker* de la categoría *"Casino"*
- Añadido el comando *${prefix}delpoker* para poder eliminar una partida en cualquier momento
- Añadidos los comandos *${prefix}brat* y *${prefix}bratv* a la categoría *"Utils"*

*V1.3.11.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Añadido el texto con las reglas y como jugar en *${prefix}blackjack*
- Añadido el texto con las reglas y como jugar en *${prefix}roulette*
- Parchado el error en *${prefix}poker* qué hacía que no se pueda postar más de $100,000
────────────────
*V1.3.12|Beta*

*_UPDATE DE EMERGENCIA_*

- Arreglado el comando *${prefix}report*, ahora se puede reportar errores
- Arreglado el comando *${prefix}sug*, ahora se puede dar sugerencias
- Agregado el comando *${prefix}devs*, ahora se puede contactar personalmente al equipo de desarrollo

*V1.3.12.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Arreglado y blindado el *${prefix}menú, ahora es a prueba de bugs

*V1.3.12.2|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiada la estética de *${prefix}lvltop*, ahora muestra el porcentaje en lugar de el neto de XP
- Agregada la barra de progreso y porcentaje de xp a *${prefix}lvl*

*V1.3.12.3|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Agregados 15 personajes a la lista
- Agregado el comando *${prefix}bono*
────────────────
`,
        "1.3.0": `\n- ︵ *1.3.0|Beta*.  ◌Ⳋ𝅄

- Nuevo menú totalmente actualizado y seccionable
- Nuevo juego agregado: *_$prefixguess_* (Adivina el Personaje)
- Se añadió la mecánica de rangos *Premium* (VIP, SuperVIP y UltraVIP)
- Habilitados varios juegos del *Casino* (Dados, DadosVIP y Crash)
- Se añadió un sistema de rangos VIP para las apuestas
- Añadida una nueva sección al menú: *Bromas*
- Añadidas recompensas temáticas
- Reducidas las probabilidades de fallo en las descargas de TikTok, Instagram, Facebook y Pinterest
`,
        "1.3.1": `\n- ︵ *1.3.1|Beta*.  ◌Ⳋ𝅄

- Aumentado el cooldown de *_$prefixdadosvip_* de 30min a 1h
- Reducido el cooldown de *_$prefixslut_* de 10min a 5min
- Agregadas muchas variantes a *_$prefixslut_*
- Agregadas nuevas variantes a _*$prefixchulo*_
`,
        "1.3.2": `\n - ︵ *1.3.2|Beta*.  ◌Ⳋ𝅄

- Habilitado el juego *_BlackJack_* en el casino
- Habilitado el comando *_$prefixinfiel_* de la categoría *_Bromas_*
`,
        "1.3.3": `\n- ︵ *1.3.3|Beta*.  ◌Ⳋ𝅄

- Nuevo comando agregado a la categoría *"Socket": _$prefixversion_*
- Nuevo trabajo agregado: *_$prefixexplore_*
- Nuevo comando agregado a la categoría *"Perfil"*: *_$prefixlvltop_*
- Nueva función agregada al bot para la categoría *"Utils"*: *_$prefixpendientes_*
`,

        "1.3.4": `\n- ︵ *1.3.4|Beta*.  ◌Ⳋ𝅄

- Nuevo trabajo agregado: *$prefixhunt*
- Ahora el casino es exclusivo de los grupo
- Ahora el menú es exclusivo de los grupos
- Agregada recompensa por vuelta rápida a *$prefixpilotogp* (probabilidad de 1 entre 25)
`,

        "1.3.5": `\n- ︵ *1.3.5|Beta*.  ◌Ⳋ𝅄

- Rebalanceado el límite de apuestas de *_$prefixcrash_*
- Nuevas variantes para *_$prefixchulo_*, ahora de puede perder
- Aumentada la recompensa en *_$prefixchulo_*
- Añadida una recompensa bonus aleatoria a *_$prefixdaily_*
`,
        "1.3.6": `\n- ︵ *1.3.6|Beta*.  ◌Ⳋ𝅄

- Ajustado el cooldown de 15min a 30min en *_$prefixcrash_*
- Nuevo trabajo agregado *_$prefixdungeon_*
- Nuevo trabajo agregado *_$prefixadventure_*
- Modificadas todas las variantes en *_$prefixexplore_* (antes tenía texto de aventurero, ahora de cartógrafo)
`,
        "1.3.7": `\n- ︵ *1.3.7|Beta*.  ◌Ⳋ𝅄

- Cambiada la apariencia de Daily y Weekly acorde a Monthly
- Nuevo comando agregado a la categoría *"Casino"*: *$prefixdelbj*
`,
        "1.3.8": `\n- ︵ *1.3.8|Beta*.  ◌Ⳋ𝅄

- Habilitado el comando *$prefixchiste › $prefixjoke*
- Añadido un nuevo comando a la categoría *"Bromas": _$prefixsugjoke › $prefixsugchiste_*
- Añadido un nuevo comando a la categoría *"Grupos": _$prefixdel › $prefixdelete_*
`,
        "1.3.9": `\n- ︵ *1.3.9|Beta*.  ◌Ⳋ𝅄

- Cambiadas las *APIs* de descarga de todos los comandos
- Añadida la función de elegir la calidad en *MP4*
- Añadido un nuevo comando a la categoría *"Anime": _$prefixf › $prefixrespects_*
`,
        "1.3.10": `\n- ︵ *1.3.10|Beta*.  ◌Ⳋ𝅄
- Actualizado el núcleo del bot
- El bot ahora ignora los mensajes por privado
────────────────
*V1.3.10.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Parchados unos errores de compatibilidad al actualizar el núcleo del bot
────────────────
*V1.3.10.2|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- I Cambiado el código fuente del menú acorde al nuevo núcleo del bot, sin modificar la estética
────────────────
*V1.3.10.3|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiada la lógica de *"$prefixrollwaifu"* y *"$prefixclaim"*, ahora evita bugs y no entrega personajes reclamados
- Cambiada la lógica de *"$prefixsetgenre"*, ahora se puede colocar literalmente cualquier cosa. *_Ej: $prefixsetgenre Helicóptero Apache_*
────────────────
*V1.3.10.4|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Actualizado el comando *$prefixia › $prefixchatgpt* acorde al nuevo núcleo
────────────────
*V1.3.10.5|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Parchado el bug de *$prefixroulette* qué hacía que muestre un valor incorrecto en la recompensa
- Actualizada la lógica de *$prefixcrash*  ahora es a prueba de bugs
- Actualizada la lógica de *$prefixblackjack* ahora es a prueba de bugs
- Actualizada lógica de *$prefixguess*, ahora es a prueba de bugs
────────────────
*V1.3.10.6|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Modificada la lógica y apariencia de *$prefixping › $prefixp*
────────────────
*V1.3.10.7|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Arreglado el bug qué hacía que se muestre un valor erróneo del valor harem en el perfil
────────────────
*V1.3.10.7|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiada la lógica de *${prefix}sethobby*, ahora acepta cualquier hobby
────────────────
*V1.3.10.8|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Arreglado el bug del perfil que evitaba qué se muestre la descripción
- Apenas modificada la interfaz de *${prefix}pendientes*
- Cambiado el comando *${prefix}premove* por *${prefix}pdel* para ser más rápido de escribir
────────────────
*V1.3.10.9|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Modificada la lógica de *${prefix}pay*, ahora es más fácil de transferir
- Fusionado las lógicas de los comandos *${prefix}pay*, *${prefix}with*, *${prefix}dep* y *${prefix}bal* para evitar bugs y que funcione más rápido
────────────────
*V1.3.10.10|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Parchado el error que hacía que el prefil no se pueda mostrar en usuarios con la foto oculta
- Parchado el error Bad MAC que hacía que el bot se quede bloqueado y no respondiese
────────────────
*V1.3.10.11|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Ahora el perfil muestra tu puesto en *${prefix}waifustop*
- Ahora *${prefix}harem* muestra el valor de tu colección 
────────────────
`,
        "1.3.11": `\n- ︵ *1.3.11|Beta*  ◌Ⳋ𝅄

- Habilitado el juego *${prefix}poker* de la categoría *"Casino"*
- Añadido el comando *${prefix}delpoker* para poder eliminar una partida en cualquier momento
- Añadidos los comandos *${prefix}brat* y *${prefix}bratv* a la categoría *"Utils"*
────────────────
*V1.3.11.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Añadido el texto con las reglas y como jugar en *${prefix}blackjack*
- Añadido el texto con las reglas y como jugar en *${prefix}roulette*
- Parchado el error en *${prefix}poker* qué hacía que no se pueda postar más de $100,000
────────────────
`,
        "1.3.12": `\n- ︵ *1.3.12|Beta*  ◌Ⳋ𝅄
*_UPDATE DE EMERGENCIA_*

- Arreglado el comando *${prefix}report*, ahora se puede reportar errores
- Arreglado el comando *${prefix}sug*, ahora se puede dar sugerencias
- Agregado el comando *${prefix}devs*, ahora se puede contactar personalmente al equipo de desarrollo
────────────────
*V1.3.12.1|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Arreglado y blindado el *${prefix}menú, ahora es a prueba de bugs
────────────────
*V1.3.12.2|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Cambiada la estética de *${prefix}lvltop*, ahora muestra el porcentaje en lugar de el neto de XP
- Agregada la barra de progreso y porcentaje de xp a *${prefix}lvl*
────────────────
*V1.3.12.3|Beta​ᵖª​ᵗ​ᶜ​ʰ*

- Agregados 15 personajes a la lista
- Agregado el comando *${prefix}bono*
────────────────
`,
/*
        "1.3.13": `\n- ︵ *1.3.13|Beta*  ◌Ⳋ𝅄

- Mejorado el comando *${prefix}rollwaifu*, ahora solo falla en casos extremos
- Modificado el comando *${prefix}animelist*, ahora dice cuantos personajes existen y cuantos están reclamados
- Agregado el comando *${prefix}libres* para ver cuales están disponibles
- Agregados 40 personajes nuevos
*/
/*
        "1.3.14": `\n- ︵ *1.3.14|Beta*  ◌Ⳋ𝅄

- Habilitado el juego *${prefix}duelo*
- Añadido el comando *${prefix}delduel* para rendirse
- Añadido el comando *${prefix}inactivos › ${prefix}fantasmas*
- Añadido el comando *${prefix}kickinactivos › ${prefix}kickfantasmas*
`,
*/
        "comming_soon": `\n- ︵ *1.5|Beta*.  ◌Ⳋ𝅄

*Próximamente...*
`
      };

      let menuCuerpo = "";
      
      if (query && secciones[query]) {
        menuCuerpo = secciones[query];
      } else {
        menuCuerpo = `
> Elige una versión y te diré lo que trajo esa actualización
> *Ejemplo:* ${usedPrefix}${command} 1.3

*╭━━〔 ❀ VERSIONES ❀ 〕━━*
*┃* ❀ $prefix$command *last*
*┃────────────────*
*┃* ❀ $prefix$command *1.3*
*┃* ❀ $prefix$command *1.4*
*┃────────────────*
*┃* ❀ $prefix$command *comming_soon*
*╰━━━━━━━━━━━━━━━*
${secciones["last"]}`;
      }

      let header = `*┏━ ❀ ${botname} ❀ ━⊜*
┃⋄ ❀ *Fecha :* $tiempo
┃⋄ ❀ 
┃⋄ ❀ *Versión actual :*
┃⋄ ❀       \`$version\`
┃⋄ ❀ 
┗━━◘\n> ¡Aгіgᥲ𝗍᥆ *$sender*-sᥱᥒ⍴ᥲі!
> 𝖬ᥱ llᥲm᥆ *$namebot*\n`;

      let footer = `\n\n> ❀ s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲᥴᥱᥒіgһ𝗍 𝗍ᥱᥲm ❀`;
      
      let menuFinal = header + menuCuerpo + footer;

      const replacements = {
        '$owner': owner ? (!isNaN(owner.replace(/@s\.whatsapp\.net$/, '')) ? `@${owner.split('@')[0]}` : owner) : 'Oculto',
        '$botType': botType,
        '$device': device,
        '$tiempo': tiempo,
        '$tiempo2': tiempo2,
        '$users': users.toLocaleString() || '0',
        '$version': version,
        '$link': link,
        '$sender': sender,
        '$botname2': botname2,
        '$botname': botname2,
        '$namebot': botname2,
        '$botname3': botname3,
        '$prefix': usedPrefix,
        '$command': command,
        '$uptime': time
      };

      for (const [key, value] of Object.entries(replacements)) {
          menuFinal = menuFinal.split(key).join(value || '');
      }

      const messageOptions = {
        contextInfo: {
          mentionedJid: [owner],
          isForwarded: true,
          forwardedNewsletterMessageInfo: {
            newsletterJid: canalId,
            serverMessageId: '0',
            newsletterName: canalName
          }
        }
      };

      if (banner.endsWith('.mp4') || banner.endsWith('.gif') || banner.endsWith('.webm')) {
        await client.sendMessage(m.chat, { video: { url: banner }, gifPlayback: true, caption: menuFinal, ...messageOptions }, { quoted: m });
      } else {
        messageOptions.contextInfo.externalAdReply = {
          title: botname3,
          body: `𝖯᥆ᥕᥱгᥱძ @𝖠lᑲᥲ070503 & 𝖲⍴ᥲᥴᥱ𝖭іgһ𝗍 𝖳ᥱᥲm`,
          thumbnailUrl: banner,
          mediaType: 1,
          renderLargerThumbnail: true
        };
        await client.sendMessage(m.chat, { text: menuFinal, ...messageOptions }, { quoted: m });
      }
    } catch (e) {
      console.error(e);
      await m.reply('Hubo un error al generar el menú. ❀');
    }
  }
};

function formatearMs(ms) {
  const segundos = Math.floor(ms / 1000);
  const minutos = Math.floor(segundos / 60);
  const horas = Math.floor(minutos / 60);
  const dias = Math.floor(horas / 24);
  return [dias && `${dias}d`, `${horas % 24}h`, `${minutos % 60}m`, `${segundos % 60}s`].filter(Boolean).join(" ");
}
