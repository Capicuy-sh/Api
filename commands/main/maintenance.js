/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export default {
  command: ["maintenance", "mantenimiento", "debug"],
  category: "main",
  run: async (client, m, args) => {
    const commandsDir = path.join(process.cwd(), 'commands');
    
    const __filename = fileURLToPath(import.meta.url);
    const selfName = path.basename(__filename);

    let maintenanceList = [];
    const ignoredCategories = ['owner', 'mods', 'tester', 'staff', 'mod'];

    const scanCommands = (dir) => {
      if (!fs.existsSync(dir)) return;
      const files = fs.readdirSync(dir);

      for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          scanCommands(fullPath); 
        } else if (file.endsWith('.js')) {
          if (file === selfName) continue;

          const content = fs.readFileSync(fullPath, 'utf8');

          if (content.includes('isMaintenance: true')) {
            const catMatch = content.match(/category:\s*["']([^"']+)["']/);
            const category = catMatch ? catMatch[1].toLowerCase() : 'sin categoría';

            if (!ignoredCategories.includes(category)) {
              const match = content.match(/command:\s*\[?\s*["']([^"']+)["']/);
              const cmdAlias = match ? match[1] : file.replace('.js', '');

              maintenanceList.push({
                alias: cmdAlias,
                category: category
              });
            }
          }
        }
      }
    };

    try {
      scanCommands(commandsDir);

      if (maintenanceList.length === 0) {
        return m.reply("❀ *Todos los comandos andan perfectamente*\n> No hay nada en mantenimiento.");
      }

      let report = `ꕥ *REPORTE DE MANTENIMIENTO*\n`;
      report += `Las siguientes funciones están siendo reparadas:\n`;
      report += `────────────────────\n\n`;

      const grouped = maintenanceList.reduce((acc, item) => {
        const catName = item.category.toUpperCase();
        acc[catName] = acc[catName] || [];
        acc[catName].push(item.alias);
        return acc;
      }, {});

      for (const cat in grouped) {
        report += `*✎ Categoría:* ${cat}\n`;
        report += `> ${grouped[cat].map(a => `\`${a}\``).join(', ')}\n\n`;
      }

      report += `────────────────────\n`;
      report += `_Estos comandos se encuentran temporalmente inhabilitados._\n`;
      report += `> ❀s᥆⍴һіᥲ ᥕᥲ ᑲ᥆𝗍 - ⍴᥆ᥕᥱrᥱძ s⍴ᥲ|ceᥒіgһ𝗍 𝗍ᥱᥲm❀`;

      await client.sendMessage(m.chat, { 
        text: report.trim(),
        mentions: [m.sender]
      }, { quoted: m });

    } catch (error) {
      console.error("Error en maintenance:", error);
      m.reply("❌ Error al procesar la auditoría.");
    }
  }
};
