/*
Creador: 亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗

https://chat.whatsapp.com/IyxuHbUdgvYBcVit6sThOO

- Novela Ligera
- Novela
- Manhwa
- Web
- Manga
- Juego
- Anime
- Cómic


      Rarezas:
            comun: ☆ F
            poco comun: ★ E
            algo raro: ★☆ D
            raro: ★★ C
            muy raro: ★★☆ B
            especial: ★★★ A
            leyenda: ★★★☆ S
            mitico: ★★★★ SS
            unico: ★★★★☆ SSS

            regalo: 亗 亗SSS
            easter: 亗 SSS亗

*/


import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const charFolder = path.join(__dirname, 'characters');
let allChars = [];

const loadCategories = async () => {
    if (fs.existsSync(charFolder)) {
        const files = fs.readdirSync(charFolder).filter(f => f.endsWith('.js'));
        
        for (const file of files) {
            try {
                const filePath = pathToFileURL(path.join(charFolder, file)).href;
        
                const module = await import(`${filePath}?update=${Date.now()}`);
                
                if (module && module.data && Array.isArray(module.data)) {
                    allChars.push(...module.data);
                } else {
                    console.warn(chalk.yellow(`⚠ [Gacha] El archivo "${file}" no exporta un array 'data'.`));
                }
            } catch (e) {
                console.error(chalk.red(`❌ [Gacha] Error de sintaxis en la categoría: ${file}`));
                console.error(chalk.red(`   -> Detalle: ${e.message}`));
            }
        }
    }
};

await loadCategories();

export const characters = allChars;

export const getDynamicRarity = (char) => {
    if (!char) return "común";
    const v = char.votes ?? 0; 

    if (v >= 9999999999) return "unico";
    if (v >= 14580) return "mitico";
    if (v >= 4860) return "leyenda";
    if (v >= 1620) return "especial";
    if (v >= 540) return "muy raro";
    if (v >= 180) return "raro";
    if (v >= 60) return "algo raro";
    if (v >= 20) return "poco común";

    return char.rarity || "común";
};

export const getPrice = (rarity) => {
    if (!rarity) return 5000;
    const r = rarity.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    const base = 5000;

    switch (r) {
        case 'comun': return base;
        case 'poco comun': return 10000; 
        case 'algo raro': return 30000; 
        case 'raro': return 90000; 
        case 'muy raro': return 180000; 
        case 'especial': return 540000;
        case 'leyenda': return 1080000; 
        case 'mitico': return 2160000;
        case 'unico': return 64800000;
        default: return base;
    }
};

export const getRandomCharacter = () => {
    if (!characters || characters.length === 0) {
        console.error(chalk.red("❌ [Gacha Error] No hay personajes cargados en la base de datos."));
        return null;
    }

    const totalChars = characters.length;
    const rarityFactors = {
        "común": 0.5,
        "poco común": 1.0,
        "algo raro": 3.0,
        "raro": 9.0,
        "muy raro": 18.0,
        "especial": 36.0,
        "leyenda": 114.0,
        "mitico": 342.0,
        "unico": 10000000.0,
    };

    let weightedList = characters.map(char => {
        const votes = char.votes ?? 0;
        const currentRarity = getDynamicRarity({ ...char, votes }); 
        const factor = rarityFactors[currentRarity] || 0.5;

        return {
            char: { ...char, rarity: currentRarity, votes: votes, type: char.type || "anime" },
            weight: 1 / (totalChars * factor)
        };
    });

    const totalWeight = weightedList.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;

    for (const item of weightedList) {
        random -= item.weight;
        if (random <= 0) {
            const finalChar = item.char;
            return { ...finalChar, price: getPrice(finalChar.rarity) };
        }
    }
    return { ...characters[0], price: getPrice(getDynamicRarity(characters[0])) };
};
