/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO
*/

import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default {
  command: ['deps'],
  isOwner: true,
  category: 'tools',
  run: async (client, m, args) => {
    try {
      const rootPath = path.resolve(); 
      const packagePath = path.join(rootPath, 'package.json');

      if (!fs.existsSync(packagePath)) {
        console.log(`RUTA BUSCADA: ${packagePath}`);
        return m.reply(`《✧》 No se encontró el archivo en:\n \`${packagePath}\``);
      }

      const packageContent = fs.readFileSync(packagePath, 'utf-8');
      
      let packageJson;
      try {
        packageJson = JSON.parse(packageContent);
      } catch (jsonErr) {
        return m.reply('《✧》 El archivo *package.json* tiene un error de sintaxis (comas o comillas mal puestas).');
      }

      const dependencies = packageJson.dependencies || {};
      const totalDeps = Object.keys(dependencies).length;

      let report = `ㅤ۟∩　ׅ　★ ໌　ׅ　🅓EPENDENCIAS　ׄᰙ\n\n`;
      report += `ꕥ *Total:* ${totalDeps}\n`;
      report += `────────────────\n`;

      for (const [name, version] of Object.entries(dependencies)) {
        let status = '*❌*';
        let installedVersion = '---';

        try {
          const depJsonPath = path.join(rootPath, 'node_modules', name, 'package.json');
          
          if (fs.existsSync(depJsonPath)) {
            const depContent = JSON.parse(fs.readFileSync(depJsonPath, 'utf-8'));
            installedVersion = depContent.version;
            status = '*Instalada*';
          }
        } catch (e) {
        }

        report += `> ✎ *${name}*\n`;
        report += `> ◈ *Requerida:* ${version}\n`;
        report += `> ◈ *En Host:* ${installedVersion}\n`;
        report += `> ◈ *Estado:* ${status}\n\n`;
      }

      report += `────────────────\n_✐ Generado desde la raíz del servidor_`;

      await client.sendMessage(m.chat, { text: report.trim() }, { quoted: m });

    } catch (error) {
      console.error('ERROR EN DEPENDENCES:', error);
      m.reply(`《✧》 Error crítico: ${error.message}`);
    }
  }
};
