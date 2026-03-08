export const objetos = [
// Mistery Box
    {
        id: 'rare_char',
        name: 'Personaje Raro ★★',
        description: 'Invocar un personaje raro',
        rarity: 'raro',
        type: 'mistery box',
        max_stack: 100,
        slot: 'si'
    },
    {
        id: 'very_rare_char',
        name: 'Personaje Muy Raro ★★☆',
        description: 'Invocar un personaje muy raro',
        rarity: 'muy raro',
        type: 'mistery box',
        max_stack: 100,
        slot: 'si'
    },
    {
        id: 'legend_char',
        name: 'Personaje Legendario ★★★',
        description: 'Invocar un personaje legendario',
        rarity: 'legendario',
        type: 'mistery box',
        max_stack: 100,
        slot: 'si'
    },
    {
        id: 'mitic_char',
        name: 'Personaje Mítico ★★★☆',
        description: 'Invocar un personaje mítico',
        rarity: 'mitico',
        type: 'mistery box',
        max_stack: 100,
        slot: 'si'
    },
    {
        id: 'unique_char',
        name: 'Personaje Único ★★★★',
        description: 'Invocar un personaje unico',
        rarity: 'unico',
        type: 'mistery box',
        max_stack: 100,
        slot: 'si'
    },

// Consumibles
    {
        id: 'ticket_voto',
        name: 'Ticket de Voto',
        description: 'Permite votar por un personaje.',
        rarity: 'muy comun',
        price: 500000,
        type: 'consumable',
        max_stack: 999999,
        slot: 'si' 
    },
    {
        id: 'moneda_casino',
        name: 'Moneda de Casino',
        rarity: 'comun',
        price: 150000,
        type: 'moneda',
        max_stack: 500,
        slot: 'si'
    },
    {
        id: 'copper_coin',
        name: 'Moneda de Cobre',
        rarity: 'comun',
        valor: 1,
        weight: 0.025, 
        type: 'moneda',
        max_stock: '',
        max_stack: 1000,
        slot: 'si'
     },
    {
        id: 'silver_coin',
        name: 'Moneda de Plata',
        rarity: 'raro',
        valor: 10,
        weight: 0.05, 
        type: 'moneda',
        max_stock: '',
        max_stack: 500,
        slot: 'si'
     },
    {
        id: 'gold_coin',
        name: 'Moneda de Oro',
        rarity: 'legendario',
        valor: 100,
        weight: 0.1, 
        type: 'moneda',
        max_stock: '',
        max_stack: 100,
        slot: 'si'
     },

// Armas
     {
        id: 'machete',
        name: 'Machete',
        description: 'Machete',
        valor: 666,
        rarity: 'comun',
        edge: 300,
        melee: 100,
        damage: 100,
        durability: 1000,
        type: 'weapon',
        max_stack: 2,
        slot: 'si'
     },

// Owner GIFT
     {
        id: 'god_bag',
        name: 'Mochila de Dios',
        description: 'Una mochila con almacenamiento infinito',
        slots: 'Infinito',
        max_items: 'Infinito',
        items_type: 'all',
        rarity: 'owner_gift',
        durability: 'Infinito',
        type: 'storage',
        max_stack: 1,
        slot: 'no',
     },
     {  id: 'teto_baguette',
        name: 'Baguette de Teto',
        description: 'La Baguette de Kasane Teto',
        special: 'Suerte en RollChar',
        special_lvl: 50,
        rarity: 'owner_gift',
        type: 'amulet',
        max_stack: 1,
        slot: 'no',
        owner: '+50245695772',
        max_stock: 1
     },
     {
        id: 'expert_thief_gloves',
        name: 'Guantes de ladrón experto',
        description: 'Unos guantes para cometer robos',
        bonus: '+50% probabilidades de robar un item Legendario',
        special: 'Suerte de Robo',
        special_lvl: 50,
        rarity: 'owner_gift',
        durability: 'Infinito',
        type: 'storage',
        max_stack: 1,
        slot: 'si',
     },
     {
       id: 'god_clock',
       name: 'Reloj de Dios',
       description: 'Un reloj que modifica el tiempo',
       bonus: '-75% tiempo de espera',
       cooldown: -75,
       rarity: 'owner_gift',
       type: 'amulet',
       max_stack: 1,
       slot: 'no',
       owner: '+50588851296',
       max_stock: 1,
     },
     {
        id: 'fortune_purse',
        name: 'Monedero de la Fortuna',
        description: 'Monedero que no solo guarda, sino que da dinero',
        slots: 3,
        max_items: 3000,
        items_type: 'moneda',
        bonus: '+$100M en el daily',
        coins: 100000000,
        rarity: 'owner_gift',
        durability: 'Infinito',
        type: 'storage',
        max_stack: 1,
        slot: 'no',
        owner: '+573025414156',
        max_stock: 1,
     },
     {
        id: 'sauco_wand',
        name: 'Varita de Sauco' ,
        description: 'La varita más poderosa de Harry Potter',
        bonus: '+5% Suerte',
        special: 'Daño Mágico',
        special_lvl: 'Infinito',
        magic_damage: 'Infinito',
        damage: 'Infinito',
        rarity: 'owner_gift',
        durability: 'Infinito',
        type: 'weapon',
        max_stack: 1,
        slot: 'no',
        owner: '+5491128065847',
        max_stock: 1,
     },
     {
        id: 'capi_god',
        name: 'Dios Capibara',
        description: 'Miniatura del Dios Capibara',
        bonus: '+50% suerte',
        luck: 50,
        rarity: 'owner_gift',
        durability: 'Infinito',
        type: 'amulet',
        max_stack: 1,
        slot: 'no',
        owner: '+584122228574',
        max_stock: 1,
     },
     {
        id: 'owner_stick',
        name: 'Super Vara de Owner',
        description: 'No me hagas sacar esta arma',
        damage: 'Infinito',
        bonus: '+100% precisión en cuerpo a cuerpo',
        special: 'Melee',
        special_lvl: 'Infinito',
        melee: 'Infinito',
        rarity: 'owner_gift',
        durability: 'Infinito',
        type: 'weapon',
        max_stack: 1,
        slot: 'no',
        owner: '+51983564381',
        max_stock: 1,
     },
     {
        id: 'machete_abuelo',
        name: 'Machete del Abuelo',
        description: 'Con este machete mi abuelo luchó con el diablo en el monte',
        rarity: 'owner_gift',
        special: 'Filo',
        special_lvl: 'Infinito',
        edge: 'Infinito',
        melee: 'Infinito',
        damage: 'Infinito',
        durability: 'Infinito',
        type: 'weapon',
        max_stack: 1,
        slot: 'no',
        owner: '+584228025606',
        max_stock: 1,
     },
     {
        id: 'mjolnir_nokia',
        name: 'Mjolnir marca Nokia',
        description: 'Mjolnir fabricado por la empresa Nokia',
        rarity: 'owner_gift',
        special: 'Golpeo',
        special_lvl: 'Infinito',
        hitting: 'Infinito',
        damage: 'Infinito',
        durability: 'Infinito',
        type: 'weapon',
        max_stack: 1,
        slot: 'no',
        owner: '+50236891654',
        max_stock: 1,
     },
];








export function getMaxSlots(user) {
    const ahora = Date.now();
    if (user.ownerVip) return Infinity;
    if (user.ultraVip > ahora) return 64;
    if (user.superVip > ahora) return 50;
    if (user.vip > ahora) return 25;
    return 15;
}

export function getCurrentWeight(inventory) {
    if (!inventory || !Array.isArray(inventory)) return 0;
    return inventory.reduce((total, itemUser) => {
        const itemData = objetos.find(o => o.name === itemUser.name);
        const pesoUnitario = itemData ? itemData.weight : 0;
        return total + (pesoUnitario * itemUser.quantity);
    }, 0);
}

export function calculateTotalValue(inventory) {
    if (!inventory || !Array.isArray(inventory)) return 0;
    const BILLON = 1000000000000;

    return inventory.reduce((total, itemUser) => {
        const itemData = objetos.find(o => o.name === itemUser.name);
        if (!itemData) return total;

        let valorItem = 0;
        if (typeof itemData.price === 'number') valorItem += itemData.price;
        if (typeof itemData.valor === 'number') valorItem += itemData.valor * BILLON;

        return total + (valorItem * itemUser.quantity);
    }, 0);
}

export function calculateSlotsUsed(itemData, quantity) {
    if (!itemData || itemData.slot === 'no') return 0;
    const maxStack = typeof itemData.max_stack === 'number' ? itemData.max_stack : 64;
    return Math.ceil(quantity / maxStack);
}
