import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Esto asegura obtener la raíz del proyecto sin importar desde dónde se llame
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const folderPath = path.resolve(__dirname, '../Historial');

// Crear la carpeta en la raíz si no existe
if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
}

export const guardarHistorial = (userId, categoria, detalle) => {
    try {
        const fileName = `${userId.split('@')[0]}.json`;
        const filePath = path.join(folderPath, fileName);
        
        let data = { gacha: [], trabajo: [], juego: [] };

        if (fs.existsSync(filePath)) {
            try {
                data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
            } catch (e) {
                // Si el JSON está corrupto, reiniciamos el objeto
                data = { gacha: [], trabajo: [], juego: [] };
            }
        }

        const nuevoRegistro = {
            fecha: new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' }),
            detalle: detalle,
            timestamp: Date.now()
        };

        // Asegurar que la categoría existe en el objeto
        if (!data[categoria]) data[categoria] = [];
        
        data[categoria].unshift(nuevoRegistro);
        data[categoria] = data[categoria].slice(0, 50);

        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error(`[ERROR HISTORIAL]:`, error);
        return false;
    }
};
