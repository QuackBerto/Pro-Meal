// Datos base editables de NutriPlan Pro
export const DEFAULT_GAS_URL = '';

export const HABITS = [
  { key: 'fibra', label: 'Chía / Linaza remojada + fruta', sub: 'Anti-estreñimiento' },
  { key: 'caminata', label: 'Caminata 15 min post-comida', sub: 'Activa digestión e insulina' },
  { key: 'entreno', label: 'Entrenamiento de fuerza', sub: 'Gym o calistenia' },
  { key: 'ceroAzucar', label: 'Cero azúcar, pan y refresco', sub: 'Hígado limpio hoy' }
];

export const RECIPES = [
  {
    cat: 'Desayuno',
    title: 'Bowl Digestivo de Yogur y Chía',
    time: '5 min',
    ing: [
      '1 taza yogur griego sin azúcar',
      '1 taza papaya o manzana',
      '3 cdas avena',
      '1 cda chía remojada desde la noche anterior',
      'Canela al gusto'
    ],
    steps: [
      'Hidrata la chía en 4 cucharadas de agua la noche anterior.',
      'Mezcla el yogur con la avena y canela.',
      'Agrega la fruta picada y la chía hidratada encima.'
    ]
  },
  {
    cat: 'Comida',
    title: 'Pollo Deshebrado en Salsa Casera (Meal Prep)',
    time: '35 min',
    ing: [
      '800 g pechuga de pollo',
      '5 jitomates maduros',
      '¼ cebolla y 2 dientes de ajo',
      'Laurel, pimienta y orégano (cero consomé)',
      '¾ taza arroz blanco cocido por porción'
    ],
    steps: [
      'Cuece el pollo con cebolla, ajo y laurel; deshebra.',
      'Asa los jitomates con ajo y cebolla, licúa con un chorrito de caldo.',
      'Guisa el pollo en la salsa 10 minutos a fuego medio. Divide en 4 tuppers (Lun-Jue).'
    ]
  },
  {
    cat: 'Comida',
    title: 'Fajitas de Pollo al Limón y Comino',
    time: '20 min',
    ing: [
      '200 g pechuga en tiras',
      'Jugo de 1 limón',
      'Ajo en polvo sin sal, comino y pimienta',
      '1 calabaza y 1 chayote al vapor'
    ],
    steps: [
      'Marina el pollo 10 min con limón y especias.',
      'Sella en sartén antiadherente con 1 cdita de aceite de oliva.',
      'Sirve con las verduras cocidas al vapor (inflaman menos que crudas).'
    ]
  },
  {
    cat: 'Cena',
    title: 'Revuelto Verde Anti-Inflamatorio',
    time: '10 min',
    ing: [
      '2 huevos enteros + 2 claras',
      '1 taza espinaca fresca o nopales cocidos',
      'Pimienta y ajo en polvo',
      '1 tortilla de maíz'
    ],
    steps: [
      'Saltea la espinaca o nopales 2 minutos.',
      'Agrega los huevos batidos con pimienta y cocina a fuego bajo.',
      'Acompaña con 1 tortilla de maíz caliente.'
    ]
  },
  {
    cat: 'Cena',
    title: 'Queso Panela Asado con Aguacate',
    time: '8 min',
    ing: [
      '120 g queso panela en rebanadas',
      '¼ aguacate',
      'Orégano seco',
      '1-2 tortillas de maíz'
    ],
    steps: [
      'Asa el panela en comal caliente hasta dorar por ambos lados.',
      'Espolvorea orégano y acompaña con aguacate y salsa verde sin sal.'
    ]
  },
  {
    cat: 'Salsas',
    title: 'Salsa Verde Taquera Sin Sodio',
    time: '12 min',
    ing: [
      '6 tomates verdes',
      '1 diente de ajo y trozo de cebolla',
      'Cilantro fresco al gusto',
      'Jugo de ½ limón y comino'
    ],
    steps: [
      'Hierve los tomates 6 minutos sin que se revienten.',
      'Licúa con ajo, cebolla, cilantro, comino y el toque de limón para dar sabor sin usar sal.'
    ]
  }
];

export const SEMAFORO = [
  { cat: 'ROJO', name: 'Refrescos, jugos y aguas dulces', desc: 'Disparan la grasa en el hígado de forma directa.' },
  { cat: 'ROJO', name: 'Pan blanco, bolillo y pan dulce', desc: 'Harinas refinadas que estriñen e inflaman.' },
  { cat: 'ROJO', name: 'Consomé en polvo, jamón y salchicha', desc: 'Bombas de sodio escondido que retienen líquidos.' },
  { cat: 'ROJO', name: 'Chicles/barras con Sorbitol o Maltitol', desc: 'Fermentan en el intestino y generan gases.' },
  { cat: 'ROJO', name: 'Frituras, empanizados y alcohol', desc: 'Sobrecargan el hígado y frenan la pérdida de grasa.' },
  { cat: 'AMARILLO', name: 'Carne roja magra (bistec/arrachera)', desc: 'Máximo 1 vez por semana en porción moderada.' },
  { cat: 'AMARILLO', name: 'Arroz blanco o papa cocida', desc: 'Medir a ¾ de taza cocida por comida.' },
  { cat: 'AMARILLO', name: 'Tortillas de maíz', desc: '1 a 2 piezas por comida; mejor opción que el pan.' },
  { cat: 'VERDE', name: 'Pollo, huevo y queso panela', desc: 'Proteínas base diarias para proteger tu músculo.' },
  { cat: 'VERDE', name: 'Papaya, manzana, frutos rojos y chía', desc: 'Fibra amigable que alivia el estreñimiento.' },
  { cat: 'VERDE', name: 'Calabaza, chayote, nopales y espinaca', desc: 'Preferir cocidas o al vapor para evitar inflamación.' },
  { cat: 'VERDE', name: 'Limón, ajo, pimienta, comino y laurel', desc: 'Tu kit oficial para dar sabor sin sal.' }
];

export const SHOPPING_ITEMS = [
  'Pechuga de pollo (1.5 kg)',
  'Huevo (1 cartera)',
  'Queso panela bajo en sodio (400 g)',
  'Yogur griego natural sin azúcar (1 L)',
  'Papaya o manzanas',
  'Avena en hojuelas y Chía',
  'Jitomate y tomate verde',
  'Calabaza, chayote y nopales',
  'Espinaca fresca',
  'Aguacates (3 pzas)',
  'Limones, ajo, cebolla y cilantro',
  'Tortillas de maíz',
  'Nueces o almendras naturales sin sal'
];
