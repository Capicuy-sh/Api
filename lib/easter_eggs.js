import { characters } from './characters.js'; 

export const easter = [
    { nombre: "亗𝙽𝚎𝚝𝚑𝚎𝚛𝙻𝚘𝚛𝚍亗", numero: 5491140642242, genero: "Masculino", puesto: "Dev", type: "character", rarity: "easter", id: "netherlord" },
    { nombre: "亗Sophia亗 | SpaceNight Team", numero: "-", genero: "-", puesto: "Bot", type: "character", rarity: "easter", id: "sophia_bot" },
];

export const getDynamicRarity = (char) => {
    if (easter.some(e => e.id === char.id)) return "unico";
    return "comun"; 
};

export const getPrice = (rarity) => {
    if (!rarity) return 200000000;
    const r = rarity.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

    const base = 5000;

    switch (r) {
        case 'comun': return base;
        case 'poco comun': return Math.pow(base / 1000, 2) * 1000; 
        case 'algo raro': return Math.pow(25000 / 1000, 2) * 1000; 
        case 'raro': return 1250000; 
        case 'muy raro': return 2500000; 
        case 'leyenda': return 5000000; 
        case 'mitico': return 15000000;
        case 'unico': return 200000000;
        default: return base;
    }
};

export const getRandomCharacter = () => {
    const allAvailable = [...characters, ...easter];
    
    if (allAvailable.length === 0) return null;

    const totalChars = allAvailable.length;
    const rarityFactors = { "unico": 200000000.0 };

    let weightedList = allAvailable.map(char => {
        const currentRarity = getDynamicRarity(char); 
        const factor = rarityFactors[currentRarity] || 100000.0;

        return {
            char: { ...char, rarity: currentRarity },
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
    return { ...allAvailable[0], price: getPrice(getDynamicRarity(allAvailable[0])) };
};
