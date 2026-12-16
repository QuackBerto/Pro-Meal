// Datos base de NutriPlan Pro v15.1
export const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbzaNefAA9szElDITz1Im4eS6RmlrbGv9sbC6gm3_flGa9aG_yYLmSJGJs3BJFbgKX9QOg/exec';

export const DEFAULT_USERS = [
  { id: 'u1', username: 'usuario1', name: 'Usuario 1', pin: '1234', kcalGoal: 2100, protGoal: 150, carbsGoal: 215, fatGoal: 70, waterGoal: 3000, sodiumGoal: 1500, startWeight: 98, goalWeight: 88, theme: 'dark', fontSize: 'compact', simpleMode: false, telegramChatId: '', gymWeeklyGoal: 4, gymWaterBonus: 500, sex: 'M', age: 26, heightCm: 174, activityLevel: 'light', goalType: 'fat_loss', gymGoal: 'bajar_grasa', gymLevel: 'Principiante', gymMinutes: 60, gymEquipment: 'Gimnasio completo', gymNotes: '', dietPrefs: ['Sin azúcar añadida', 'Bajo en sodio', 'Sin pan / harinas refinadas', 'Sin atún', 'Reducir carnes rojas'], dietNotes: '', onboardingDone: false },
  { id: 'u2', username: 'usuario2', name: 'Usuario 2', pin: '5678', kcalGoal: 1800, protGoal: 125, carbsGoal: 185, fatGoal: 60, waterGoal: 2500, sodiumGoal: 1500, startWeight: 75, goalWeight: 68, theme: 'light', fontSize: 'compact', simpleMode: false, telegramChatId: '', gymWeeklyGoal: 3, gymWaterBonus: 500, sex: 'F', age: 26, heightCm: 165, activityLevel: 'light', goalType: 'fat_loss', gymGoal: 'gluteo_pierna', gymLevel: 'Principiante', gymMinutes: 60, gymEquipment: 'Gimnasio completo', gymNotes: '', dietPrefs: ['Sin azúcar añadida', 'Bajo en sodio'], dietNotes: '', onboardingDone: false },
  { id: 'u3', username: 'usuario3', name: 'Usuario 3', pin: '9012', kcalGoal: 2000, protGoal: 140, carbsGoal: 210, fatGoal: 65, waterGoal: 2500, sodiumGoal: 1500, startWeight: 70, goalWeight: 65, theme: 'dark', fontSize: 'compact', simpleMode: false, telegramChatId: '', gymWeeklyGoal: 3, gymWaterBonus: 500, sex: 'M', age: 25, heightCm: 172, activityLevel: 'moderate', goalType: 'recomp', gymGoal: 'hipertrofia', gymLevel: 'Principiante', gymMinutes: 60, gymEquipment: 'Gimnasio completo', gymNotes: '', dietPrefs: [], dietNotes: '', onboardingDone: false }
];

export const MEAL_SLOTS = [
  { key: 'Desayuno', label: 'Desayuno', icon: '☀️', badge: 'bg-amber-500/15 text-amber-400' },
  { key: 'Comida',   label: 'Comida',   icon: '🍽️', badge: 'bg-emerald-500/15 text-emerald-400' },
  { key: 'Cena',     label: 'Cena',     icon: '🌙', badge: 'bg-sky-500/15 text-sky-400' },
  { key: 'Colación', label: 'Snacks',   icon: '🍎', badge: 'bg-purple-500/15 text-purple-400' }
];

export const HABITS = [
  { key: 'fibra', label: 'Chía o linaza + fruta entera', sub: 'Fibra diaria natural', icon: '🌱' },
  { key: 'caminata', label: 'Caminar 15 min después de comer', sub: 'Mejora energía y glucosa', icon: '🚶' },
  { key: 'entreno', label: 'Ejercicio de fuerza', sub: 'Gimnasio o rutina en casa', icon: '💪' },
  { key: 'ceroAzucar', label: 'Sin azúcar, pan ni refresco', sub: 'Cuida tu meta de hoy', icon: '🛡️' }
];

export const DEFAULT_COMBOS = [
  { id: 'cb_1', name: 'Desayuno Yogur + Papaya + Chía', momento: 'Desayuno', kcal: 315, prot: 22, carbs: 41, fat: 6, sodium: 99 },
  { id: 'cb_2', name: 'Tupper Batch: Pollo (150g) + Arroz + Verdura', momento: 'Comida', kcal: 445, prot: 43, carbs: 44, fat: 8, sodium: 135 },
  { id: 'cb_3', name: 'Huevos (2) + Claras (2) + Nopales + 1 Tortilla', momento: 'Desayuno', kcal: 310, prot: 26, carbs: 24, fat: 12, sodium: 295 },
  { id: 'cb_4', name: 'Panela Asado (100g) + Nopales + ¼ Aguacate', momento: 'Cena', kcal: 310, prot: 22, carbs: 19, fat: 16, sodium: 385 }
];

export const RESCUE_GUIDES = {
  hambre: {
    title: 'Tengo hambre o antojo',
    tip: 'Primero toma 1 vaso grande de agua natural y espera 10 minutos; muchas veces es sed.',
    items: [
      { name: 'Pepino o jícama con limón y piquín sin sal', desc: 'Crujiente, refrescante y menos de 70 kcal.' },
      { name: '1 manzana o pera con canela', desc: 'Quita el antojo dulce y aporta fibra que llena.' },
      { name: '½ taza de yogur griego sin azúcar + gelatina light', desc: 'Alta proteína (12g) por menos de 100 kcal.' },
      { name: '3 tazas de palomitas caseras sin mantequilla', desc: 'Mucho volumen por solo 115 kcal.' }
    ]
  },
  inflamacion: {
    title: 'Me siento pesado',
    tip: 'Dale descanso al estómago hoy: prefiere verduras cocidas, cero bebidas con gas y cena ligera.',
    items: [
      { name: 'Té tibio de manzanilla, menta o jengibre', desc: 'Sin azúcar ni miel; alivia en 20 minutos.' },
      { name: 'Caminata suave de 15 minutos', desc: 'Activa la digestión de forma natural.' },
      { name: 'Cena ligera y cocida', desc: 'Crema de calabaza casera con pollo o 2 claras con espinaca.' }
    ]
  },
  estrenimiento: {
    title: 'Necesito más fibra hoy',
    tip: 'La fibra solo funciona si la acompañas con suficiente agua natural.',
    items: [
      { name: '1 vaso de agua tibia al despertar', desc: 'Activa el sistema digestivo.' },
      { name: 'Papaya + 1 cda de chía bien hidratada', desc: 'Déjala en agua mínimo 20 min antes de comerla.' },
      { name: 'Nopales, espinaca cocida o chayote', desc: 'Fibra suave de fácil digestión.' }
    ]
  }
};

export const CATEGORY_THEME = {
  Desayuno: { grad: 'from-amber-500 to-orange-500', pill: 'bg-amber-500/20 text-amber-400', icon: '🥣' },
  Comida:   { grad: 'from-emerald-500 to-teal-500', pill: 'bg-emerald-500/20 text-emerald-400', icon: '🍲' },
  Cena:     { grad: 'from-sky-500 to-indigo-500', pill: 'bg-sky-500/20 text-sky-400', icon: '🥗' },
  Snacks:   { grad: 'from-purple-500 to-fuchsia-500', pill: 'bg-purple-500/20 text-purple-400', icon: '🍓' },
  Salsas:   { grad: 'from-rose-500 to-red-500', pill: 'bg-rose-500/20 text-rose-400', icon: '🌶️' }
};

export const BASE_SHOPPING_CATALOG = [
  { id: 'pollo', name: 'Pechuga de pollo (1.5 kg)', price: 195, cat: 'Proteína' },
  { id: 'pescado', name: 'Filete de pescado blanco (600 g)', price: 110, cat: 'Proteína' },
  { id: 'huevo', name: 'Huevo blanco (1 cartera / 30 pzas)', price: 85, cat: 'Proteína' },
  { id: 'panela', name: 'Queso panela bajo en sodio (400 g)', price: 78, cat: 'Proteína' },
  { id: 'yogur', name: 'Yogur griego natural sin azúcar (1 L)', price: 88, cat: 'Lácteo' },
  { id: 'papaya', name: 'Papaya / Manzanas (1.5 kg)', price: 65, cat: 'Fruta' },
  { id: 'frutos_rojos', name: 'Frutos rojos o plátano', price: 55, cat: 'Fruta' },
  { id: 'avena_chia', name: 'Avena + Chía / Linaza', price: 68, cat: 'Fibra' },
  { id: 'jitomate_tomate', name: 'Jitomate y tomate verde (1.5 kg)', price: 50, cat: 'Verdura' },
  { id: 'verduras_vapor', name: 'Calabaza, chayote, pepino y nopales', price: 68, cat: 'Verdura' },
  { id: 'espinaca_champi', name: 'Espinaca fresca y champiñones', price: 58, cat: 'Verdura' },
  { id: 'leguminosas', name: 'Lentejas, frijol o garbanzos (500 g)', price: 32, cat: 'Fibra' },
  { id: 'aguacate', name: 'Aguacates (3 pzas)', price: 60, cat: 'Grasa buena' },
  { id: 'arroz_papa', name: 'Arroz blanco o camote/papa (1 kg)', price: 38, cat: 'Carbohidrato' },
  { id: 'tortillas', name: 'Tortillas de maíz (1 kg)', price: 24, cat: 'Carbohidrato' },
  { id: 'tostadas', name: 'Tostadas horneadas (1 paquete)', price: 32, cat: 'Carbohidrato' },
  { id: 'basicos_sabor', name: 'Limones, ajo, cebolla, cilantro y epazote', price: 45, cat: 'Sabor sin sal' },
  { id: 'especias', name: 'Especias sin sal (ajo/cebolla en polvo, comino)', price: 55, cat: 'Sabor sin sal' }
];

export const RECIPES = [
  {
    "id": "r1",
    "cat": "Desayuno",
    "title": "Bowl de Yogur Griego, Papaya y Chía",
    "time": "5 min",
    "kcal": 315,
    "prot": 22,
    "carbs": 41,
    "fat": 6,
    "fibra": 9,
    "tag": "Rápido",
    "batchReady": true,
    "icon": "🥣",
    "days": "Base 4 días",
    "perDay": "1 taza yogur + 1 taza papaya + 1 cda chía + 2 cdas avena",
    "storage": "Deja la papaya picada y la chía hidratada en frascos separados en el refri hasta 4 días.",
    "img": "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "yogur",
      "papaya",
      "avena_chia"
    ],
    "ing": [
      {
        "qty": 240,
        "unit": "g",
        "name": "yogur griego natural sin azúcar"
      },
      {
        "qty": 145,
        "unit": "g",
        "name": "papaya picada en cubos"
      },
      {
        "qty": 20,
        "unit": "g",
        "name": "avena en hojuelas"
      },
      {
        "qty": 1,
        "unit": "cda",
        "name": "chía hidratada en agua"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "canela en polvo"
      }
    ],
    "steps": [
      "Hidrata la chía en 3 cdas de agua por 15 min (puedes hacer para 4 días).",
      "Sirve el yogur, agrega la avena, canela, papaya y el gel de chía."
    ],
    "sodium": 99
  },
  {
    "id": "r2",
    "cat": "Desayuno",
    "title": "Avena Nocturna Manzana y Linaza",
    "time": "8 min",
    "kcal": 345,
    "prot": 17,
    "carbs": 48,
    "fat": 8,
    "fibra": 10,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🍎",
    "days": "Frascos 4 días",
    "perDay": "1 frasco individual (350 ml)",
    "storage": "Se conserva perfecto 4 días en refrigeración bien tapado. Solo abres y comes frío.",
    "img": "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "yogur",
      "papaya",
      "avena_chia"
    ],
    "ing": [
      {
        "qty": 40,
        "unit": "g",
        "name": "avena en hojuelas"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "yogur griego natural sin azúcar"
      },
      {
        "qty": 120,
        "unit": "ml",
        "name": "agua o leche de almendra sin azúcar"
      },
      {
        "qty": 0.5,
        "unit": "pza",
        "name": "manzana picada con cáscara"
      },
      {
        "qty": 1,
        "unit": "cda",
        "name": "linaza molida y canela"
      }
    ],
    "steps": [
      "Mezcla avena, yogur, agua, linaza y canela en un frasco con tapa.",
      "Agrega la manzana picada y refrigera toda la noche."
    ],
    "sodium": 65
  },
  {
    "id": "r3",
    "cat": "Desayuno",
    "title": "Huevo a la Mexicana con Nopales Asados",
    "time": "10 min",
    "kcal": 310,
    "prot": 26,
    "carbs": 24,
    "fat": 12,
    "fibra": 6,
    "tag": "Alta proteína",
    "batchReady": false,
    "icon": "🍳",
    "days": "10 min",
    "perDay": "2 huevos + 2 claras + 1 taza nopales + 1 tortilla",
    "storage": "Cuece nopales para 4 días y guárdalos escurridos en el refri para preparar esto en 5 min.",
    "img": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "huevo",
      "verduras_vapor",
      "jitomate_tomate",
      "tortillas"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "huevos enteros"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "claras de huevo"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "nopales cocidos y escurridos"
      },
      {
        "qty": 0.5,
        "unit": "pza",
        "name": "jitomate, cebolla y cilantro picados"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "tortilla de maíz"
      }
    ],
    "steps": [
      "Saltea cebolla y jitomate 2 min en sartén antiadherente con spray o ½ cdita de aceite.",
      "Agrega nopales y el huevo batido con pimienta y ajo en polvo; sirve con 1 tortilla."
    ],
    "sodium": 295
  },
  {
    "id": "r4",
    "cat": "Desayuno",
    "title": "Chilaquiles Ligeros en Comal con Claras y Pollo",
    "time": "12 min",
    "kcal": 345,
    "prot": 34,
    "carbs": 34,
    "fat": 8,
    "fibra": 6,
    "tag": "Baja caloría",
    "batchReady": false,
    "icon": "🌶️",
    "days": "Sin freír",
    "perDay": "2 tortillas tostadas en comal + 100g pollo + salsa verde + panela",
    "storage": "Ten lista tu salsa verde sin sal y pollo deshebrado para armarlos en 5 minutos.",
    "img": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "tortillas",
      "pollo",
      "jitomate_tomate",
      "panela"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tortillas de maíz cortadas en triángulos (tostadas en comal sin aceite)"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "pechuga de pollo deshebrada"
      },
      {
        "qty": 150,
        "unit": "ml",
        "name": "salsa verde casera sin sal"
      },
      {
        "qty": 30,
        "unit": "g",
        "name": "queso panela desmoronado"
      },
      {
        "qty": 2,
        "unit": "cdas",
        "name": "cebolla morada y cilantro picado"
      }
    ],
    "steps": [
      "Tuesta los triángulos de tortilla en comal o freidora de aire hasta quedar crujientes.",
      "Calienta la salsa verde, baña los totopos horneados y sirve con pollo, panela y cilantro."
    ],
    "sodium": 215
  },
  {
    "id": "r5",
    "cat": "Desayuno",
    "title": "Enfrijoladas Ligeras Rellenas de Panela",
    "time": "12 min",
    "kcal": 335,
    "prot": 21,
    "carbs": 44,
    "fat": 8,
    "fibra": 10,
    "tag": "Saciante",
    "batchReady": false,
    "icon": "🫘",
    "days": "12 min",
    "perDay": "2 tortillas + 80g panela + ½ taza frijol de la olla licuado",
    "storage": "Guarda los frijoles de la olla cocidos hasta 4 días en refri.",
    "img": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "tortillas",
      "panela",
      "leguminosas",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tortillas de maíz"
      },
      {
        "qty": 90,
        "unit": "g",
        "name": "frijoles de la olla cocidos (sin manteca ni sal)"
      },
      {
        "qty": 80,
        "unit": "g",
        "name": "queso panela en tiras"
      },
      {
        "qty": 60,
        "unit": "ml",
        "name": "caldo de frijol, epazote y ajo en polvo"
      },
      {
        "qty": 0.25,
        "unit": "pza",
        "name": "cebolla fileteada y chile serrano opcional"
      }
    ],
    "steps": [
      "Licúa los frijoles de la olla con un poco de caldo y epazote; hierve 3 minutos.",
      "Calienta las tortillas en comal, rellena con panela, dobla y baña con la salsa de frijol."
    ],
    "sodium": 310
  },
  {
    "id": "r6",
    "cat": "Desayuno",
    "title": "Huevos Ahogados en Salsa Roja con Espinaca",
    "time": "12 min",
    "kcal": 275,
    "prot": 23,
    "carbs": 12,
    "fat": 14,
    "fibra": 4,
    "tag": "Sin harina",
    "batchReady": false,
    "icon": "🍅",
    "days": "Baja caloría",
    "perDay": "2 huevos + 2 claras cocidos directo en salsa roja + espinaca",
    "storage": "Usa salsa roja casera de tu frasco semanal.",
    "img": "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "huevo",
      "jitomate_tomate",
      "espinaca_champi",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "huevos enteros"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "claras de huevo"
      },
      {
        "qty": 180,
        "unit": "ml",
        "name": "salsa roja asada sin sal"
      },
      {
        "qty": 80,
        "unit": "g",
        "name": "espinaca fresca lavada"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "orégano y pimienta negra"
      }
    ],
    "steps": [
      "Calienta la salsa roja en sartén tapada y agrega las espinacas.",
      "Rompe los huevos y claras encima, tapa 5 min a fuego bajo hasta que cuajen."
    ],
    "sodium": 315
  },
  {
    "id": "r7",
    "cat": "Desayuno",
    "title": "Licuado Verde Proteico Desinflamatorio",
    "time": "5 min",
    "kcal": 285,
    "prot": 22,
    "carbs": 34,
    "fat": 6,
    "fibra": 8,
    "tag": "5 min",
    "batchReady": true,
    "icon": "🥤",
    "days": "Bolsas 5 días",
    "perDay": "1 vaso grande (450 ml)",
    "storage": "Arma 5 bolsitas en el congelador con espinaca, pepino y manzana; cada mañana solo licúas.",
    "img": "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "yogur",
      "espinaca_champi",
      "papaya",
      "avena_chia",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 240,
        "unit": "g",
        "name": "yogur griego natural sin azúcar"
      },
      {
        "qty": 60,
        "unit": "g",
        "name": "espinaca fresca"
      },
      {
        "qty": 0.5,
        "unit": "pza",
        "name": "manzana verde"
      },
      {
        "qty": 60,
        "unit": "g",
        "name": "pepino sin semillas"
      },
      {
        "qty": 1,
        "unit": "cda",
        "name": "chía + jugo de ½ limón + agua"
      }
    ],
    "steps": [
      "Licúa primero espinaca, pepino, manzana y 1 taza de agua.",
      "Agrega yogur griego, chía y limón; licúa 10 segundos y bebe despacio."
    ],
    "sodium": 135
  },
  {
    "id": "r8",
    "cat": "Desayuno",
    "title": "Pudín de Chía con Frutos Rojos y Yogur",
    "time": "5 min",
    "kcal": 290,
    "prot": 19,
    "carbs": 31,
    "fat": 9,
    "fibra": 11,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🫐",
    "days": "Frascos 4 días",
    "perDay": "1 frasco listo para llevar al trabajo",
    "storage": "Dura 4 días tapado en refrigeración; cero olor para oficina.",
    "img": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "yogur",
      "frutos_rojos",
      "avena_chia"
    ],
    "ing": [
      {
        "qty": 200,
        "unit": "g",
        "name": "yogur griego natural sin azúcar"
      },
      {
        "qty": 2,
        "unit": "cdas",
        "name": "semillas de chía"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "frutos rojos (fresa/zarzamora)"
      },
      {
        "qty": 80,
        "unit": "ml",
        "name": "agua o leche de almendra sin azúcar"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "esencia de vainilla y canela"
      }
    ],
    "steps": [
      "Mezcla yogur, agua, chía, vainilla y canela en un frasco.",
      "Deja reposar mínimo 2 horas en refri y corona con frutos rojos."
    ],
    "sodium": 78
  },
  {
    "id": "r9",
    "cat": "Desayuno",
    "title": "Hotcakes de Avena y Plátano (Sin Harina)",
    "time": "12 min",
    "kcal": 340,
    "prot": 20,
    "carbs": 46,
    "fat": 7,
    "fibra": 7,
    "tag": "Sin azúcar",
    "batchReady": true,
    "icon": "🥞",
    "days": "Rinde 3 hotcakes",
    "perDay": "3 hotcakes medianos + frutos rojos",
    "storage": "Duran 3 días en refri; calienta 30 segundos en comal.",
    "img": "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "avena_chia",
      "frutos_rojos",
      "huevo"
    ],
    "ing": [
      {
        "qty": 40,
        "unit": "g",
        "name": "avena molida"
      },
      {
        "qty": 0.5,
        "unit": "pza",
        "name": "plátano maduro"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "huevo entero"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "claras de huevo"
      },
      {
        "qty": 60,
        "unit": "g",
        "name": "frutos rojos + canela + ½ cdita polvo para hornear"
      }
    ],
    "steps": [
      "Licúa avena, plátano, huevo, claras, canela y polvo para hornear.",
      "Cocina en sartén antiadherente a fuego bajo 2 min por lado y sirve con frutos rojos."
    ],
    "sodium": 185
  },
  {
    "id": "r10",
    "cat": "Comida",
    "title": "Pollo Deshebrado en Salsa Casera + Arroz",
    "time": "35 min",
    "kcal": 445,
    "prot": 43,
    "carbs": 44,
    "fat": 8,
    "fibra": 6,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🍲",
    "days": "Batch 4 días",
    "perDay": "150g pollo cocido + ¾ taza arroz + 1 taza verdura",
    "storage": "Aguanta 4 días en refri en tuppers. Al recalentar agrega 1 cda de agua.",
    "img": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "jitomate_tomate",
      "arroz_papa",
      "verduras_vapor",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo cocida y deshebrada"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "jitomate asado licuado con ajo, cebolla y orégano"
      },
      {
        "qty": 130,
        "unit": "g",
        "name": "arroz blanco cocido al vapor"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "calabaza y chayote al vapor"
      }
    ],
    "steps": [
      "Cuece la pechuga con ajo, cebolla y laurel; deshebra y guarda 1 taza del caldo.",
      "Licúa jitomates asados con el caldo y orégano (cero consomé) y guisa el pollo 10 min.",
      "Sirve en tuppers con arroz al vapor y verduras."
    ],
    "sodium": 135
  },
  {
    "id": "r11",
    "cat": "Comida",
    "title": "Tinga de Pollo Sin Aceite con Tostadas Horneadas",
    "time": "25 min",
    "kcal": 365,
    "prot": 42,
    "carbs": 34,
    "fat": 6,
    "fibra": 6,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🔥",
    "days": "Batch 4 días",
    "perDay": "150g tinga de pollo + 2 tostadas horneadas + lechuga",
    "storage": "La tinga dura 4 días perfecta en refri; lleva las tostadas aparte para que no se remojen.",
    "img": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "jitomate_tomate",
      "basicos_sabor",
      "tostadas"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo cocida deshebrada"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "jitomate licuado con ½ chipotle, ajo y laurel"
      },
      {
        "qty": 50,
        "unit": "g",
        "name": "cebolla fileteada acitronada en caldo"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tostadas horneadas (Sanísimo o similar)"
      },
      {
        "qty": 50,
        "unit": "g",
        "name": "lechuga picada"
      }
    ],
    "steps": [
      "Acitrona la cebolla en 3 cdas de caldo de pollo (sin aceite).",
      "Agrega el pollo y la salsa de jitomate con chipotle; hierve 8 min.",
      "Sirve sobre tostadas horneadas con lechuga."
    ],
    "sodium": 230
  },
  {
    "id": "r12",
    "cat": "Comida",
    "title": "Fajitas de Pollo al Limón y Comino",
    "time": "20 min",
    "kcal": 415,
    "prot": 42,
    "carbs": 35,
    "fat": 10,
    "fibra": 7,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🍋",
    "days": "Batch 4 días",
    "perDay": "150g fajitas + pimiento + calabaza + 120g camote/papa",
    "storage": "El jugo de limón mantiene tierna la pechuga por 4 días en refri.",
    "img": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "basicos_sabor",
      "especias",
      "verduras_vapor",
      "arroz_papa"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo en tiras"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "jugo de limón + comino + ajo en polvo sin sal"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "pimiento morrón y calabaza en bastones"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "camote o papa cocida en cubos"
      },
      {
        "qty": 1,
        "unit": "cdita",
        "name": "aceite de oliva"
      }
    ],
    "steps": [
      "Marina el pollo 15 min con limón, ajo en polvo, comino y pimienta.",
      "Sella en sartén caliente con 1 cdita de aceite y saltea las verduras 4 min.",
      "Acompaña con camote o papa cocida."
    ],
    "sodium": 125
  },
  {
    "id": "r13",
    "cat": "Comida",
    "title": "Alambre Ligero de Pollo, Pimientos y Panela",
    "time": "20 min",
    "kcal": 410,
    "prot": 45,
    "carbs": 30,
    "fat": 11,
    "fibra": 6,
    "tag": "Alta proteína",
    "batchReady": true,
    "icon": "🫑",
    "days": "Batch 4 días",
    "perDay": "150g pollo + 40g panela + pimientos + 2 tortillas",
    "storage": "Conserva hasta 4 días en recipiente hermético.",
    "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "panela",
      "verduras_vapor",
      "tortillas",
      "especias"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo en cubos"
      },
      {
        "qty": 40,
        "unit": "g",
        "name": "queso panela en cubos"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "pimiento morrón y cebolla en cuadros"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tortillas de maíz"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "paprika, pimienta y ajo en polvo"
      }
    ],
    "steps": [
      "Dora el pollo sazonado con paprika y ajo en sartén antiadherente.",
      "Agrega pimiento y cebolla 4 min; al final incorpora los cubos de panela para que se doren ligero."
    ],
    "sodium": 280
  },
  {
    "id": "r14",
    "cat": "Comida",
    "title": "Pechuga en Salsa Verde con Nopales",
    "time": "25 min",
    "kcal": 425,
    "prot": 44,
    "carbs": 36,
    "fat": 9,
    "fibra": 8,
    "tag": "Batch 5 días",
    "batchReady": true,
    "icon": "🌵",
    "days": "Batch 5 días",
    "perDay": "160g pollo en salsa verde + nopales + 2 tortillas maíz",
    "storage": "Refrigera 4 tuppers y congela el del día 5.",
    "img": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "jitomate_tomate",
      "verduras_vapor",
      "basicos_sabor",
      "tortillas"
    ],
    "ing": [
      {
        "qty": 160,
        "unit": "g",
        "name": "pechuga de pollo en cubos"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "tomates verdes hervidos con cilantro, ajo y limón"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "nopales cocidos y enjuagados"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tortillas de maíz"
      }
    ],
    "steps": [
      "Hierve los tomates 6 min y licúa con ajo, cilantro, comino y jugo de limón.",
      "Sella el pollo, vierte la salsa y nopales, y hierve 10 min."
    ],
    "sodium": 175
  },
  {
    "id": "r15",
    "cat": "Comida",
    "title": "Albóndigas de Pollo en Caldillo de Jitomate",
    "time": "30 min",
    "kcal": 390,
    "prot": 38,
    "carbs": 34,
    "fat": 9,
    "fibra": 7,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🥣",
    "days": "Batch 4 días",
    "perDay": "4 albóndigas + caldillo casero + calabacita + ½ taza arroz",
    "storage": "Se conservan jugosas 4 días en refrigeración.",
    "img": "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "jitomate_tomate",
      "verduras_vapor",
      "avena_chia",
      "arroz_papa"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "carne molida de pechuga de pollo o pavo"
      },
      {
        "qty": 2,
        "unit": "cdas",
        "name": "avena molida y hierbabuena picada"
      },
      {
        "qty": 180,
        "unit": "ml",
        "name": "caldillo de jitomate natural (ajo, cebolla, orégano)"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "calabaza y zanahoria en cubos"
      },
      {
        "qty": 80,
        "unit": "g",
        "name": "arroz cocido"
      }
    ],
    "steps": [
      "Mezcla pollo molido con avena, hierbabuena, ajo en polvo y pimienta; forma 4 bolitas.",
      "Cuece las albóndigas y verduras directo en el caldillo hirviendo 18 minutos."
    ],
    "sodium": 150
  },
  {
    "id": "r16",
    "cat": "Comida",
    "title": "Picadillo Magro de Pollo/Pavo con Chayote",
    "time": "25 min",
    "kcal": 380,
    "prot": 37,
    "carbs": 32,
    "fat": 9,
    "fibra": 7,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🥘",
    "days": "Batch 4 días",
    "perDay": "1 taza grande de picadillo + 2 tortillas de maíz",
    "storage": "Rinde excelente en batch de 4 días y se recalienta en 90 segundos.",
    "img": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "verduras_vapor",
      "jitomate_tomate",
      "tortillas"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga molida de pavo o pollo"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "chayote y zanahoria en cubitos"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "jitomate licuado con ajo y laurel"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tortillas de maíz"
      }
    ],
    "steps": [
      "Dora la carne molida sin aceite extra con pimienta y comino.",
      "Agrega chayote, zanahoria y caldillo de jitomate; cocina tapado 15 min."
    ],
    "sodium": 145
  },
  {
    "id": "r17",
    "cat": "Comida",
    "title": "Calabacitas Rellenas de Pollo y Panela",
    "time": "25 min",
    "kcal": 345,
    "prot": 39,
    "carbs": 19,
    "fat": 11,
    "fibra": 6,
    "tag": "Baja caloría",
    "batchReady": true,
    "icon": "🥒",
    "days": "Batch 3 días",
    "perDay": "2 mitades rellenas + salsa roja casera",
    "storage": "Guarda hasta 3 días en refri.",
    "img": "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "verduras_vapor",
      "pollo",
      "panela",
      "jitomate_tomate"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "calabazas medianas partidas a lo largo y ahuecadas"
      },
      {
        "qty": 140,
        "unit": "g",
        "name": "pollo deshebrado con elote y jitomate"
      },
      {
        "qty": 40,
        "unit": "g",
        "name": "queso panela rallado encima"
      },
      {
        "qty": 80,
        "unit": "ml",
        "name": "salsa roja casera sin sal"
      }
    ],
    "steps": [
      "Cuece las calabazas 6 min al vapor y retira el centro con cuchara.",
      "Rellena con pollo guisado, corona con panela y calienta tapado 5 min."
    ],
    "sodium": 255
  },
  {
    "id": "r18",
    "cat": "Comida",
    "title": "Salpicón Fresco de Pollo con Aguacate",
    "time": "15 min",
    "kcal": 355,
    "prot": 38,
    "carbs": 24,
    "fat": 11,
    "fibra": 7,
    "tag": "Frío / Oficina",
    "batchReady": true,
    "icon": "🥗",
    "days": "Sin microondas",
    "perDay": "150g pollo + verduras frescas + ¼ aguacate + 2 tostadas horneadas",
    "storage": "Ideal para llevar frío al trabajo; agrega limón y aguacate al momento.",
    "img": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "jitomate_tomate",
      "aguacate",
      "tostadas",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo cocida deshebrada"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "lechuga, jitomate, cebolla morada y rábano"
      },
      {
        "qty": 50,
        "unit": "g",
        "name": "aguacate en cubos"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tostadas horneadas"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "limón, orégano y vinagre de manzana"
      }
    ],
    "steps": [
      "Mezcla pollo frío con las verduras picadas, limón, vinagre y orégano.",
      "Sirve con aguacate y 2 tostadas horneadas."
    ],
    "sodium": 225
  },
  {
    "id": "r19",
    "cat": "Comida",
    "title": "Ceviche de Pescado Blanco con Tostadas Horneadas",
    "time": "20 min",
    "kcal": 315,
    "prot": 35,
    "carbs": 30,
    "fat": 5,
    "fibra": 5,
    "tag": "Baja caloría",
    "batchReady": false,
    "icon": "🐟",
    "days": "Fresco 2 días",
    "perDay": "160g pescado blanco + pico de gallo + pepino + 2 tostadas horneadas",
    "storage": "Consume el mismo día o al siguiente bien refrigerado.",
    "img": "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pescado",
      "jitomate_tomate",
      "verduras_vapor",
      "tostadas",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 160,
        "unit": "g",
        "name": "filete de pescado blanco (tilapia/robalo) en cubos"
      },
      {
        "qty": 3,
        "unit": "pzas",
        "name": "limones (jugo)"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "pepino, jitomate, cebolla morada y cilantro"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tostadas horneadas"
      }
    ],
    "steps": [
      "Cuece el pescado en jugo de limón por 20 min en refrigeración (o blanquea 2 min en agua hirviendo).",
      "Mezcla con pepino, jitomate, cebolla, cilantro y pimienta; acompaña con tostadas horneadas."
    ],
    "sodium": 210
  },
  {
    "id": "r20",
    "cat": "Comida",
    "title": "Filete de Pescado Empapelado al Epazote",
    "time": "18 min",
    "kcal": 375,
    "prot": 36,
    "carbs": 38,
    "fat": 6,
    "fibra": 5,
    "tag": "Cero grasa",
    "batchReady": false,
    "icon": "🌿",
    "days": "2 días (Vie-Sáb)",
    "perDay": "160g filete + calabaza + ¾ taza arroz cocido",
    "storage": "El pescado dura máximo 2 días en refrigeración.",
    "img": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pescado",
      "verduras_vapor",
      "jitomate_tomate",
      "basicos_sabor",
      "arroz_papa"
    ],
    "ing": [
      {
        "qty": 160,
        "unit": "g",
        "name": "filete de pescado blanco"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "calabaza en rodajas y jitomate"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "limón, epazote, ajo en polvo y pimienta"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "arroz blanco cocido"
      }
    ],
    "steps": [
      "Envuelve el pescado en papel aluminio con verduras, epazote, limón y pimienta.",
      "Cocina en comal tapado a fuego medio 12-15 minutos y sirve con arroz."
    ],
    "sodium": 110
  },
  {
    "id": "r21",
    "cat": "Comida",
    "title": "Bowl de Pollo Asado, Lentejas y Aguacate",
    "time": "30 min",
    "kcal": 455,
    "prot": 44,
    "carbs": 41,
    "fat": 12,
    "fibra": 11,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🥗",
    "days": "Batch 4 días",
    "perDay": "150g pollo + ¾ taza lentejas + chayote + ¼ aguacate",
    "storage": "Agrega el aguacate fresco el día que lo comas.",
    "img": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "leguminosas",
      "verduras_vapor",
      "aguacate",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga asada con orégano y limón"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "lentejas cocidas (remojadas 8h antes)"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "chayote y zanahoria al vapor"
      },
      {
        "qty": 50,
        "unit": "g",
        "name": "aguacate fresco"
      }
    ],
    "steps": [
      "Cuece las lentejas con ajo y laurel.",
      "Arma el bowl con pollo asado, lentejas, chayote al vapor y aguacate con limón."
    ],
    "sodium": 135
  },
  {
    "id": "r22",
    "cat": "Comida",
    "title": "Caldo Tlalpeño Casero Sin Consomé",
    "time": "35 min",
    "kcal": 410,
    "prot": 39,
    "carbs": 34,
    "fat": 11,
    "fibra": 9,
    "tag": "Batch 4 días",
    "batchReady": true,
    "icon": "🍵",
    "days": "Batch 4 días",
    "perDay": "1 tazón grande (150g pollo + garbanzo + verduras + aguacate)",
    "storage": "Conserva hasta 4 días en frascos o tuppers herméticos.",
    "img": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "leguminosas",
      "verduras_vapor",
      "aguacate",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo deshebrada en caldo natural desgrasado"
      },
      {
        "qty": 85,
        "unit": "g",
        "name": "garbanzo cocido"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "chayote, calabaza y ejotes"
      },
      {
        "qty": 40,
        "unit": "g",
        "name": "aguacate, epazote y chipotle opcional"
      }
    ],
    "steps": [
      "Cuece el pollo con ajo y cebolla, retira espuma y deshebra.",
      "Cuece verduras y garbanzo en el caldo con epazote 15 min y sirve con aguacate y limón."
    ],
    "sodium": 155
  },
  {
    "id": "r23",
    "cat": "Cena",
    "title": "Huevo Revuelto con Espinaca y 1 Tortilla",
    "time": "8 min",
    "kcal": 285,
    "prot": 23,
    "carbs": 18,
    "fat": 12,
    "fibra": 4,
    "tag": "Baja caloría",
    "batchReady": false,
    "icon": "🥬",
    "days": "8 min",
    "perDay": "2 huevos + 2 claras + espinaca + 1 tortilla",
    "storage": "Ten la espinaca lavada para prepararla en minutos.",
    "img": "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "huevo",
      "espinaca_champi",
      "tortillas"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "huevos enteros"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "claras"
      },
      {
        "qty": 80,
        "unit": "g",
        "name": "espinaca fresca"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "tortilla de maíz"
      }
    ],
    "steps": [
      "Saltea la espinaca 2 min.",
      "Agrega el huevo con pimienta y ajo en polvo; acompaña con 1 tortilla."
    ],
    "sodium": 325
  },
  {
    "id": "r24",
    "cat": "Cena",
    "title": "Queso Panela Asado con Nopales y Aguacate",
    "time": "8 min",
    "kcal": 310,
    "prot": 22,
    "carbs": 19,
    "fat": 16,
    "fibra": 6,
    "tag": "Rápido",
    "batchReady": false,
    "icon": "🧀",
    "days": "8 min",
    "perDay": "100g panela + 2 nopales + ¼ aguacate + 1 tortilla",
    "storage": "El queso panela aguanta toda la semana en refri.",
    "img": "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "panela",
      "verduras_vapor",
      "aguacate",
      "tortillas"
    ],
    "ing": [
      {
        "qty": 100,
        "unit": "g",
        "name": "queso panela bajo en sodio"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "nopales asados"
      },
      {
        "qty": 40,
        "unit": "g",
        "name": "aguacate"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "tortilla de maíz + orégano"
      }
    ],
    "steps": [
      "Asa el panela y nopales en comal caliente hasta dorar.",
      "Espolvorea orégano y sirve con aguacate y salsa verde sin sal."
    ],
    "sodium": 395
  },
  {
    "id": "r25",
    "cat": "Cena",
    "title": "Tacos de Lechuga con Pollo a la Plancha",
    "time": "10 min",
    "kcal": 270,
    "prot": 34,
    "carbs": 9,
    "fat": 10,
    "fibra": 5,
    "tag": "Baja caloría",
    "batchReady": false,
    "icon": "🌮",
    "days": "Usa Batch",
    "perDay": "130g pollo + 4 hojas lechuga + ¼ aguacate",
    "storage": "Usa pollo de tu batch semanal y ármalos en 3 minutos.",
    "img": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "verduras_vapor",
      "aguacate",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 130,
        "unit": "g",
        "name": "pechuga de pollo a la plancha o deshebrada"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "hojas grandes de lechuga orejona"
      },
      {
        "qty": 45,
        "unit": "g",
        "name": "aguacate, cilantro y limón"
      }
    ],
    "steps": [
      "Calienta el pollo con comino y limón.",
      "Sirve dentro de hojas de lechuga con aguacate y salsa casera."
    ],
    "sodium": 120
  },
  {
    "id": "r26",
    "cat": "Cena",
    "title": "Omelette de Champiñones, Espinaca y Panela",
    "time": "10 min",
    "kcal": 305,
    "prot": 28,
    "carbs": 8,
    "fat": 17,
    "fibra": 4,
    "tag": "Alta proteína",
    "batchReady": false,
    "icon": "🍄",
    "days": "10 min",
    "perDay": "2 huevos + 2 claras + champiñones + 40g panela",
    "storage": "Guarda champiñones en bolsa de papel en el refri.",
    "img": "https://images.unsplash.com/photo-1565299543923-37dd37887442?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "huevo",
      "espinaca_champi",
      "panela"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "huevos enteros + 2 claras"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "champiñones fileteados"
      },
      {
        "qty": 50,
        "unit": "g",
        "name": "espinaca fresca"
      },
      {
        "qty": 40,
        "unit": "g",
        "name": "queso panela rallado"
      }
    ],
    "steps": [
      "Saltea champiñones y espinaca 3 min y reserva.",
      "Cocina el huevo extendido, rellena con verduras y panela, dobla y sirve."
    ],
    "sodium": 410
  },
  {
    "id": "r27",
    "cat": "Cena",
    "title": "Crema Ligera de Calabaza con Pollo (Sin Crema)",
    "time": "20 min",
    "kcal": 280,
    "prot": 33,
    "carbs": 18,
    "fat": 6,
    "fibra": 5,
    "tag": "Baja caloría",
    "batchReady": true,
    "icon": "🥣",
    "days": "Batch 4 días",
    "perDay": "1 tazón de crema + 120g pollo deshebrado",
    "storage": "Se conserva 4 días en refri; la textura cremosa sale de la misma calabaza y chayote.",
    "img": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "verduras_vapor",
      "pollo",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 200,
        "unit": "g",
        "name": "calabacita y ½ chayote cocidos"
      },
      {
        "qty": 150,
        "unit": "ml",
        "name": "caldo de pollo natural desgrasado"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "pechuga de pollo deshebrada"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "ajo, cebolla, pimienta y nuez moscada"
      }
    ],
    "steps": [
      "Licúa las verduras cocidas calientes con caldo de pollo, ajo y pimienta.",
      "Hierve 3 min y sirve con el pollo deshebrado encima."
    ],
    "sodium": 125
  },
  {
    "id": "r28",
    "cat": "Cena",
    "title": "Sopa Azteca Ligera (Sin Fritura) con Panela",
    "time": "15 min",
    "kcal": 295,
    "prot": 20,
    "carbs": 28,
    "fat": 11,
    "fibra": 6,
    "tag": "Baja caloría",
    "batchReady": true,
    "icon": "🍲",
    "days": "Caldillo 4 días",
    "perDay": "1 tazón caldillo + 1 tortilla en tiras al comal + 60g panela + aguacate",
    "storage": "Guarda el caldillo 4 días y tuesta la tortilla al momento.",
    "img": "https://images.unsplash.com/photo-1613844237701-8f3664fc2eff?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "jitomate_tomate",
      "tortillas",
      "panela",
      "aguacate",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 250,
        "unit": "ml",
        "name": "caldillo de jitomate con epazote y chile pasilla ligero"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "tortilla de maíz en tiras tostada en comal (sin freír)"
      },
      {
        "qty": 60,
        "unit": "g",
        "name": "queso panela en cubitos"
      },
      {
        "qty": 35,
        "unit": "g",
        "name": "aguacate en cubos"
      }
    ],
    "steps": [
      "Licúa jitomates asados con ajo y cebolla; hierve 10 min con una rama de epazote.",
      "Sirve caliente con tiras de tortilla tostada, panela y aguacate."
    ],
    "sodium": 245
  },
  {
    "id": "r29",
    "cat": "Cena",
    "title": "Brochetas de Pollo y Champiñón al Comal",
    "time": "15 min",
    "kcal": 295,
    "prot": 39,
    "carbs": 11,
    "fat": 9,
    "fibra": 4,
    "tag": "Alta proteína",
    "batchReady": false,
    "icon": "🍢",
    "days": "15 min",
    "perDay": "2 brochetas grandes + ensalada fresca con limón",
    "storage": "Puedes dejarlas armadas y marinadas desde la mañana.",
    "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "espinaca_champi",
      "verduras_vapor",
      "especias"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "pechuga de pollo en cubos"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "champiñones enteros y calabaza en rodajas"
      },
      {
        "qty": 1,
        "unit": "cdita",
        "name": "aceite de oliva, limón, orégano y ajo en polvo"
      }
    ],
    "steps": [
      "Ensarta pollo, champiñones y calabaza en palillos.",
      "Asa en comal o sartén girando cada 3 min hasta dorar parejo."
    ],
    "sodium": 125
  },
  {
    "id": "r30",
    "cat": "Cena",
    "title": "Rollitos de Pepino y Jícama con Pollo y Aguacate",
    "time": "10 min",
    "kcal": 255,
    "prot": 31,
    "carbs": 12,
    "fat": 9,
    "fibra": 5,
    "tag": "Sin estufa",
    "batchReady": false,
    "icon": "🥒",
    "days": "Cero cocción",
    "perDay": "120g pollo + láminas de pepino/jícama + aguacate + limón",
    "storage": "Ideal para noches de calor o cero ganas de cocinar.",
    "img": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "pollo",
      "verduras_vapor",
      "aguacate",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 120,
        "unit": "g",
        "name": "pechuga de pollo deshebrada"
      },
      {
        "qty": 150,
        "unit": "g",
        "name": "pepino y jícama en láminas delgadas"
      },
      {
        "qty": 45,
        "unit": "g",
        "name": "aguacate machacado con limón y cilantro"
      }
    ],
    "steps": [
      "Mezcla el pollo con el aguacate, limón y pimienta.",
      "Coloca una cucharada sobre cada lámina de jícama o pepino y enrolla."
    ],
    "sodium": 105
  },
  {
    "id": "r31",
    "cat": "Cena",
    "title": "Requesón con Nopales, Jitomate y Tostada Horneada",
    "time": "6 min",
    "kcal": 245,
    "prot": 18,
    "carbs": 24,
    "fat": 8,
    "fibra": 5,
    "tag": "6 min",
    "batchReady": false,
    "icon": "🥄",
    "days": "Sin estufa",
    "perDay": "½ taza requesón + nopales pico de gallo + 2 tostadas horneadas",
    "storage": "Listo en 5 minutos sin prender la estufa.",
    "img": "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "panela",
      "verduras_vapor",
      "jitomate_tomate",
      "tostadas"
    ],
    "ing": [
      {
        "qty": 110,
        "unit": "g",
        "name": "requesón natural"
      },
      {
        "qty": 100,
        "unit": "g",
        "name": "nopales cocidos con pico de gallo"
      },
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tostadas horneadas"
      }
    ],
    "steps": [
      "Mezcla requesón con orégano y pimienta negra.",
      "Unta en las tostadas horneadas y corona con ensalada de nopales."
    ],
    "sodium": 415
  },
  {
    "id": "r32",
    "cat": "Snacks",
    "title": "Gelatina Sin Azúcar con Yogur Griego",
    "time": "3 min",
    "kcal": 95,
    "prot": 12,
    "carbs": 6,
    "fat": 1,
    "fibra": 0,
    "tag": "< 100 kcal",
    "batchReady": true,
    "icon": "🍮",
    "days": "Postre ligero",
    "perDay": "1 vaso gelatina sin azúcar + ½ taza yogur griego",
    "storage": "Prepara gelatina para 5 días y sirve con yogur frío cuando tengas antojo dulce.",
    "img": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "yogur",
      "frutos_rojos"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "gelatina sin azúcar preparada en cubos"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "yogur griego natural sin azúcar"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "canela o vainilla"
      }
    ],
    "steps": [
      "Sirve la gelatina en cubos en un vaso y mezcla con el yogur griego frío."
    ],
    "sodium": 95
  },
  {
    "id": "r33",
    "cat": "Snacks",
    "title": "Palomitas Caseras en Olla (Sin Mantequilla)",
    "time": "6 min",
    "kcal": 115,
    "prot": 3,
    "carbs": 22,
    "fat": 2,
    "fibra": 4,
    "tag": "Volumen alto",
    "batchReady": false,
    "icon": "🍿",
    "days": "3 tazas",
    "perDay": "3 tazas de palomitas naturales con paprika/limón",
    "storage": "Guárdalas en bolsa hermética para llevar.",
    "img": "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "especias"
    ],
    "ing": [
      {
        "qty": 30,
        "unit": "g",
        "name": "maíz palomero natural"
      },
      {
        "qty": 0.5,
        "unit": "cdita",
        "name": "paprika o chile piquín sin sal"
      }
    ],
    "steps": [
      "Revienta el maíz en olla tapada o bolsa de papel en microondas (sin aceite ni mantequilla).",
      "Espolvorea paprika o chile piquín sin sal."
    ],
    "sodium": 6
  },
  {
    "id": "r34",
    "cat": "Snacks",
    "title": "Manzana Asada con Canela y Yogur",
    "time": "5 min",
    "kcal": 165,
    "prot": 10,
    "carbs": 29,
    "fat": 1,
    "fibra": 5,
    "tag": "Antojo dulce",
    "batchReady": false,
    "icon": "🍎",
    "days": "5 min micro",
    "perDay": "1 manzana tibia con canela + ½ taza yogur griego",
    "storage": "Se hace en 3 minutos en microondas.",
    "img": "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "papaya",
      "yogur"
    ],
    "ing": [
      {
        "qty": 1,
        "unit": "pza",
        "name": "manzana en gajos"
      },
      {
        "qty": 1,
        "unit": "cdita",
        "name": "canela en polvo"
      },
      {
        "qty": 120,
        "unit": "g",
        "name": "yogur griego natural"
      }
    ],
    "steps": [
      "Calienta los gajos de manzana con canela y 1 cda de agua 2.5 min en microondas.",
      "Sirve tibia acompañada de yogur griego frío."
    ],
    "sodium": 45
  },
  {
    "id": "r35",
    "cat": "Snacks",
    "title": "Vaso Crujiente de Pepino y Jícama con Limón",
    "time": "4 min",
    "kcal": 65,
    "prot": 2,
    "carbs": 15,
    "fat": 0,
    "fibra": 6,
    "tag": "< 70 kcal",
    "batchReady": true,
    "icon": "🥒",
    "days": "Refrescante",
    "perDay": "1 taza pepino + 1 taza jícama + limón + piquín sin sal",
    "storage": "Pica para 3 días y guarda en frasco con agua fría en el refri.",
    "img": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "verduras_vapor",
      "basicos_sabor"
    ],
    "ing": [
      {
        "qty": 120,
        "unit": "g",
        "name": "pepino en bastones"
      },
      {
        "qty": 130,
        "unit": "g",
        "name": "jícama en bastones"
      },
      {
        "qty": 1,
        "unit": "pza",
        "name": "limón y chile piquín sin sal"
      }
    ],
    "steps": [
      "Sirve los bastones fríos con bastante jugo de limón y chile piquín sin sodio."
    ],
    "sodium": 12
  },
  {
    "id": "r36",
    "cat": "Snacks",
    "title": "Tortitas de Arroz con Crema de Cacahuate y Fresa",
    "time": "3 min",
    "kcal": 185,
    "prot": 6,
    "carbs": 21,
    "fat": 8,
    "fibra": 3,
    "tag": "Energía",
    "batchReady": false,
    "icon": "🍓",
    "days": "Pre-entreno",
    "perDay": "2 tortitas de arroz + 1 cda crema de cacahuate natural + fresas",
    "storage": "Ideal 40 minutos antes de entrenar.",
    "img": "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "frutos_rojos",
      "avena_chia"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "pzas",
        "name": "tortitas de arroz inflado sin sal"
      },
      {
        "qty": 1,
        "unit": "cda",
        "name": "crema de cacahuate 100% natural (sin azúcar)"
      },
      {
        "qty": 60,
        "unit": "g",
        "name": "fresas en láminas"
      }
    ],
    "steps": [
      "Unta la crema de cacahuate sobre las tortitas y coloca las fresas encima."
    ],
    "sodium": 20
  },
  {
    "id": "r37",
    "cat": "Salsas",
    "title": "Salsa Verde Casera Sin Sal",
    "time": "12 min",
    "kcal": 20,
    "prot": 1,
    "carbs": 4,
    "fat": 0,
    "fibra": 2,
    "tag": "Frasco 5 días",
    "batchReady": true,
    "icon": "🌶️",
    "days": "Frasco 5 días",
    "perDay": "3 cucharadas por comida",
    "storage": "En frasco de vidrio cerrado dura 5 a 6 días en refrigeración.",
    "img": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "jitomate_tomate",
      "basicos_sabor",
      "especias"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "tomates verdes"
      },
      {
        "qty": 1,
        "unit": "diente",
        "name": "ajo, cebolla y cilantro fresco"
      },
      {
        "qty": 0.5,
        "unit": "pza",
        "name": "jugo de limón y pizca de comino"
      }
    ],
    "steps": [
      "Hierve los tomates 6 min sin que se revienten.",
      "Licúa con ajo, cebolla, cilantro, comino y limón (el ácido sustituye la sal)."
    ],
    "sodium": 12
  },
  {
    "id": "r38",
    "cat": "Salsas",
    "title": "Salsa Roja Asada Sin Sal",
    "time": "15 min",
    "kcal": 25,
    "prot": 1,
    "carbs": 5,
    "fat": 0,
    "fibra": 2,
    "tag": "Frasco 5 días",
    "batchReady": true,
    "icon": "🍅",
    "days": "Frasco 5 días",
    "perDay": "3 cucharadas por comida",
    "storage": "Dura 5 días en frasco de vidrio en el refrigerador.",
    "img": "https://images.unsplash.com/photo-1563865436874-9aef32095fad?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "jitomate_tomate",
      "basicos_sabor",
      "especias"
    ],
    "ing": [
      {
        "qty": 150,
        "unit": "g",
        "name": "jitomates maduros"
      },
      {
        "qty": 1,
        "unit": "diente",
        "name": "ajo asado y trozo de cebolla"
      },
      {
        "qty": 0.5,
        "unit": "pza",
        "name": "limón, orégano y pimienta"
      }
    ],
    "steps": [
      "Asa jitomates, cebolla y ajos en comal.",
      "Licúa en pulsos cortos con orégano, pimienta y jugo de limón."
    ],
    "sodium": 15
  },
  {
    "id": "r39",
    "cat": "Salsas",
    "title": "Mezcla de Especias 'Cero Sal'",
    "time": "3 min",
    "kcal": 0,
    "prot": 0,
    "carbs": 0,
    "fat": 0,
    "fibra": 0,
    "tag": "Rinde 1 mes",
    "batchReady": true,
    "icon": "🧂",
    "days": "Rinde 30 días",
    "perDay": "Al gusto en pollo, huevo y verduras",
    "storage": "Mantén en un frasco de vidrio seco lejos de la estufa.",
    "img": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80",
    "shopIds": [
      "especias"
    ],
    "ing": [
      {
        "qty": 2,
        "unit": "cdas",
        "name": "ajo en polvo (NO sal de ajo)"
      },
      {
        "qty": 2,
        "unit": "cdas",
        "name": "cebolla en polvo"
      },
      {
        "qty": 1,
        "unit": "cda",
        "name": "paprika dulce y orégano"
      },
      {
        "qty": 1,
        "unit": "cdita",
        "name": "comino y pimienta negra"
      }
    ],
    "steps": [
      "Mezcla todas las especias en un frasco seco y úsalas diario para dar sabor sin sodio."
    ],
    "sodium": 5
  }
];

export const SEMAFORO = [
  { cat: 'ROJO', name: 'Refrescos y bebidas con gas', desc: 'Fructosa líquida que suma calorías vacías y se acumula como grasa en el hígado.' },
  { cat: 'ROJO', name: 'Jugos (de caja o naturales exprimidos)', desc: 'Al exprimir la fruta pierdes la fibra y queda pura azúcar líquida.' },
  { cat: 'ROJO', name: 'Aguas frescas endulzadas y tés embotellados', desc: 'Horchata, jamaica o tamarindo comprados suelen tener altísima azúcar añadida.' },
  { cat: 'ROJO', name: 'Cafés preparados, frappés y energéticas', desc: 'Jarabes y cremas saborizadas que aportan 300-500 kcal en un solo vaso.' },
  { cat: 'ROJO', name: 'Alcohol de cualquier tipo', desc: 'Frena la quema de grasa y suma calorías vacías.' },
  { cat: 'ROJO', name: 'Pan de todo tipo (bolillo, pan dulce, pan de caja)', desc: 'Harinas refinadas con alta densidad calórica y poca saciedad.' },
  { cat: 'ROJO', name: 'Galletas, botanas horneadas y barritas', desc: 'Galletas dulces o saladas y barritas comerciales cargadas de azúcar y sodio.' },
  { cat: 'ROJO', name: 'Antojitos de masa frita', desc: 'Tamales, gorditas, sopes fritos, quesadillas fritas y empanadas.' },
  { cat: 'ROJO', name: 'Consomé en polvo/cubitos y sales saborizadas', desc: 'Altísimo sodio escondido (consomé de pollo/res, sal de ajo o cebolla).' },
  { cat: 'ROJO', name: 'Salsas y aderezos embotellados', desc: 'Soya, Maggi, inglesa, Valentina, catsup, BBQ, ranch y césar.' },
  { cat: 'ROJO', name: 'Embutidos y carnes frías', desc: 'Jamón, salchicha, tocino, chorizo, longaniza, salami y pepperoni.' },
  { cat: 'ROJO', name: 'Quesos salados o grasosos y crema ácida', desc: 'Queso amarillo, manchego, chihuahua, gouda, cotija y crema comercial.' },
  { cat: 'ROJO', name: 'Carnes rojas grasosas y frituras', desc: 'Suadero, carnitas, chicharrón, costilla, milanesas empanizadas y papas fritas.' },
  { cat: 'ROJO', name: 'Polialcoholes: Sorbitol, Maltitol, Manitol', desc: 'Comunes en productos "sin azúcar"; causan pesadez y gases.' },
  { cat: 'ROJO', name: 'Azúcares disfrazados en etiquetas', desc: 'Jarabe de maíz de alta fructosa, maltodextrina, dextrosa, cajeta y mermelada.' },
  { cat: 'AMARILLO', name: 'Carne roja sin grasa (bistec/arrachera)', desc: 'Máximo 1 vez por semana en porción moderada.' },
  { cat: 'AMARILLO', name: 'Arroz blanco o papa cocida', desc: 'Medir a ½ - ¾ de taza cocida por comida.' },
  { cat: 'AMARILLO', name: 'Tortillas de maíz y tostadas horneadas', desc: '1 a 2 piezas por comida; excelente opción controlada.' },
  { cat: 'VERDE', name: 'Pollo, pescado blanco, huevo, claras y panela', desc: 'Proteínas base para cuidar tu músculo y controlar el hambre.' },
  { cat: 'VERDE', name: 'Yogur griego natural sin azúcar', desc: '20g de proteína por taza con muy pocas calorías.' },
  { cat: 'VERDE', name: 'Papaya, manzana, frutos rojos, chía y linaza', desc: 'Frutas con alta fibra y buena saciedad.' },
  { cat: 'VERDE', name: 'Calabaza, chayote, nopales, espinaca y champiñón', desc: 'Altísimo volumen con casi cero calorías.' },
  { cat: 'VERDE', name: 'Limón, ajo, pimienta, comino, paprika y laurel', desc: 'Sabor intenso para tus platillos sin usar sal.' }
];

export const LAB_REFS = {
  glucosa: { label: 'Glucosa (azúcar)', unit: 'mg/dL', okMax: 99, warnMax: 125 },
  trigliceridos: { label: 'Triglicéridos', unit: 'mg/dL', okMax: 149, warnMax: 199 },
  colesterol: { label: 'Colesterol Total', unit: 'mg/dL', okMax: 199, warnMax: 239 },
  alt: { label: 'Hígado (ALT / TGP)', unit: 'U/L', okMax: 40, warnMax: 60 },
  ast: { label: 'Hígado (AST / TGO)', unit: 'U/L', okMax: 40, warnMax: 60 },
  hba1c: { label: 'Hemoglobina (HbA1c)', unit: '%', okMax: 5.6, warnMax: 6.4 }
};
