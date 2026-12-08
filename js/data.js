// Datos base de NutriPlan Pro v5
export const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbzaNefAA9szElDITz1Im4eS6RmlrbGv9sbC6gm3_flGa9aG_yYLmSJGJs3BJFbgKX9QOg/exec';

export const DEFAULT_USERS = [
  { id: 'u1', name: 'Usuario 1', pin: '1234', kcalGoal: 2100, waterGoal: 3000, startWeight: 98, goalWeight: 88 },
  { id: 'u2', name: 'Usuario 2', pin: '5678', kcalGoal: 1800, waterGoal: 2500, startWeight: 75, goalWeight: 68 }
];

export const HABITS = [
  { key: 'fibra', label: 'Chía / Linaza remojada + fruta', sub: 'Anti-estreñimiento', icon: '🌱' },
  { key: 'caminata', label: 'Caminata 15 min post-comida', sub: 'Digestión e insulina', icon: '🚶' },
  { key: 'entreno', label: 'Entrenamiento de fuerza', sub: 'Gym o calistenia', icon: '💪' },
  { key: 'ceroAzucar', label: 'Cero azúcar, pan y refresco', sub: 'Hígado limpio hoy', icon: '🛡️' }
];

export const CATEGORY_THEME = {
  Desayuno: { grad: 'from-amber-500/25 via-orange-500/10 to-transparent', icon: '🥣', accent: 'text-amber-300', pill: 'bg-amber-500/15 text-amber-300' },
  Comida:   { grad: 'from-emerald-500/25 via-teal-500/10 to-transparent', icon: '🍲', accent: 'text-emerald-300', pill: 'bg-emerald-500/15 text-emerald-300' },
  Cena:     { grad: 'from-sky-500/25 via-indigo-500/10 to-transparent', icon: '🥗', accent: 'text-sky-300', pill: 'bg-sky-500/15 text-sky-300' },
  Salsas:   { grad: 'from-rose-500/25 via-red-500/10 to-transparent', icon: '🌶️', accent: 'text-rose-300', pill: 'bg-rose-500/15 text-rose-300' }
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
  { id: 'verduras_vapor', name: 'Calabaza, chayote y nopales', price: 65, cat: 'Verdura' },
  { id: 'espinaca_champi', name: 'Espinaca fresca y champiñones', price: 58, cat: 'Verdura' },
  { id: 'leguminosas', name: 'Lentejas o garbanzos (500 g)', price: 32, cat: 'Fibra' },
  { id: 'aguacate', name: 'Aguacates (3 pzas)', price: 60, cat: 'Grasa buena' },
  { id: 'arroz_papa', name: 'Arroz blanco o camote/papa (1 kg)', price: 38, cat: 'Carbohidrato' },
  { id: 'tortillas', name: 'Tortillas de maíz (1 kg)', price: 24, cat: 'Carbohidrato' },
  { id: 'basicos_sabor', name: 'Limones, ajo, cebolla, cilantro y epazote', price: 45, cat: 'Sabor sin sal' },
  { id: 'especias', name: 'Especias sin sal (ajo/cebolla en polvo, comino)', price: 55, cat: 'Sabor sin sal' }
];

export const RECIPES = [
  { id: 'r1', cat: 'Desayuno', title: 'Bowl Digestivo de Yogur, Papaya y Chía', time: '5 min', kcal: 340, prot: 22, fibra: 9, tag: 'Anti-estreñimiento', icon: '🥣', img: '', shopIds: ['yogur', 'papaya', 'avena_chia'], ing: ['1 taza yogur griego sin azúcar', '1 taza papaya picada', '3 cdas avena', '1 cda chía hidratada', 'Canela'], steps: ['Mezcla yogur con avena y canela.', 'Agrega papaya y chía hidratada encima.'] },
  { id: 'r2', cat: 'Desayuno', title: 'Avena Nocturna Manzana y Linaza', time: '5 min', kcal: 360, prot: 18, fibra: 10, tag: 'Listo al despertar', icon: '🍎', img: '', shopIds: ['yogur', 'papaya', 'avena_chia'], ing: ['½ taza avena', '½ taza yogur griego + ½ taza agua', '½ manzana picada', '1 cda linaza molida', 'Canela'], steps: ['Mezcla todo en un frasco la noche anterior.', 'Refrigera y disfruta frío por la mañana.'] },
  { id: 'r3', cat: 'Desayuno', title: 'Huevo a la Mexicana con Nopales Asados', time: '12 min', kcal: 310, prot: 26, fibra: 6, tag: 'Económico', icon: '🍳', img: '', shopIds: ['huevo', 'verduras_vapor', 'jitomate_tomate', 'tortillas'], ing: ['2 huevos + 2 claras', '1 taza nopales cocidos', '½ jitomate, cebolla y cilantro', 'Pimienta y ajo en polvo', '1 tortilla de maíz'], steps: ['Saltea cebolla y jitomate 2 min.', 'Agrega nopales y huevos batidos; sirve con 1 tortilla.'] },
  { id: 'r4', cat: 'Desayuno', title: 'Licuado Verde Proteico Desinflamatorio', time: '5 min', kcal: 290, prot: 20, fibra: 8, tag: 'Rápido', icon: '🥤', img: '', shopIds: ['yogur', 'espinaca_champi', 'papaya', 'avena_chia', 'basicos_sabor'], ing: ['1 taza yogur griego', '1 puño espinaca', '½ manzana verde y ¼ pepino', '1 cda chía + 1 taza agua + ½ limón'], steps: ['Licúa espinaca, pepino, manzana y agua.', 'Agrega yogur, chía y limón; pulsa 5 seg.'] },
  { id: 'r5', cat: 'Desayuno', title: 'Hotcakes de Avena y Plátano (Sin Harina)', time: '15 min', kcal: 380, prot: 19, fibra: 7, tag: 'Fin de semana', icon: '🥞', img: '', shopIds: ['avena_chia', 'frutos_rojos', 'huevo'], ing: ['½ taza avena molida', '½ plátano maduro', '1 huevo + 2 claras', 'Polvo para hornear y canela', 'Frutos rojos'], steps: ['Licúa todo menos los frutos rojos.', 'Cocina en sartén a fuego bajo 2 min por lado.'] },
  { id: 'r6', cat: 'Comida', title: 'Pollo Deshebrado en Salsa Casera (Meal Prep)', time: '35 min', kcal: 480, prot: 44, fibra: 6, tag: 'Meal Prep x4', icon: '🍲', img: '', shopIds: ['pollo', 'jitomate_tomate', 'arroz_papa', 'verduras_vapor', 'basicos_sabor'], ing: ['800 g pechuga (4 porciones)', '5 jitomates, ¼ cebolla, 2 ajos', 'Laurel, pimienta y orégano', '¾ taza arroz + verdura al vapor por porción'], steps: ['Cuece y deshebra el pollo.', 'Asa y licúa jitomate con ajo/cebolla; guisa el pollo 10 min y divide en 4 tuppers.'] },
  { id: 'r7', cat: 'Comida', title: 'Fajitas de Pollo al Limón y Comino', time: '20 min', kcal: 460, prot: 42, fibra: 7, tag: 'Cero sodio', icon: '🍋', img: '', shopIds: ['pollo', 'basicos_sabor', 'especias', 'verduras_vapor', 'arroz_papa'], ing: ['200 g pechuga en tiras', 'Limón, ajo en polvo, comino y pimienta', '1 calabaza y 1 chayote al vapor', '½ taza papa o camote cocido'], steps: ['Marina el pollo 10 min y sella en sartén.', 'Sirve con verduras al vapor y camote/papa.'] },
  { id: 'r8', cat: 'Comida', title: 'Pescado Blanco Empapelado con Epazote', time: '20 min', kcal: 410, prot: 38, fibra: 6, tag: 'Hígado ligero', icon: '🐟', img: '', shopIds: ['pescado', 'verduras_vapor', 'jitomate_tomate', 'basicos_sabor', 'arroz_papa'], ing: ['200 g tilapia, basa o robalo', 'Calabaza y jitomate en rodajas', 'Epazote, limón, ajo y pimienta', '¾ taza arroz cocido'], steps: ['Envuelve en aluminio con verduras y especias.', 'Cocina en comal tapado 12-15 min.'] },
  { id: 'r9', cat: 'Comida', title: 'Pechuga en Salsa Verde con Nopales', time: '25 min', kcal: 490, prot: 44, fibra: 8, tag: 'Meal Prep', icon: '🫑', img: '', shopIds: ['pollo', 'jitomate_tomate', 'verduras_vapor', 'basicos_sabor', 'tortillas'], ing: ['200 g pechuga en cubos', '5 tomates verdes, cilantro, ajo y cebolla', '1 taza nopales cocidos', 'Comino, ½ limón y 2 tortillas'], steps: ['Hierve tomates y licúa con especias y limón.', 'Dora el pollo, agrega salsa y nopales; hierve 8 min.'] },
  { id: 'r10', cat: 'Comida', title: 'Bowl de Pollo Asado, Lentejas y Chayote', time: '25 min', kcal: 510, prot: 45, fibra: 11, tag: 'Súper fibra', icon: '🥗', img: '', shopIds: ['pollo', 'leguminosas', 'verduras_vapor', 'aguacate', 'basicos_sabor'], ing: ['180 g pechuga asada', '¾ taza lentejas (remojadas 8h antes)', '1 taza chayote al vapor', '¼ aguacate y limón'], steps: ['Remoja lentejas 8h y tira esa agua antes de cocer.', 'Arma el bowl con pollo, lentejas, chayote y aguacate.'] },
  { id: 'r11', cat: 'Comida', title: 'Caldo Tlalpeño Casero Sin Consomé', time: '35 min', kcal: 450, prot: 40, fibra: 9, tag: 'Reconfortante', icon: '🍵', img: '', shopIds: ['pollo', 'leguminosas', 'verduras_vapor', 'aguacate', 'basicos_sabor'], ing: ['200 g pollo en caldo desgrasado', '½ taza garbanzo cocido', '1 taza chayote, calabaza y ejotes', 'Epazote, ajo, ¼ aguacate y limón'], steps: ['Cuece verduras en el caldo natural con epazote.', 'Agrega pollo y garbanzos; sirve con aguacate y limón.'] },
  { id: 'r12', cat: 'Cena', title: 'Revuelto Verde Anti-Inflamatorio', time: '10 min', kcal: 310, prot: 23, fibra: 4, tag: 'Digestión ligera', icon: '🥬', img: '', shopIds: ['huevo', 'espinaca_champi', 'tortillas'], ing: ['2 huevos + 2 claras', '1 taza espinaca o nopales', 'Pimienta y ajo en polvo', '1 tortilla de maíz'], steps: ['Saltea espinaca 2 min.', 'Agrega huevo batido a fuego bajo y sirve con 1 tortilla.'] },
  { id: 'r13', cat: 'Cena', title: 'Queso Panela Asado con Aguacate y Nopales', time: '8 min', kcal: 330, prot: 24, fibra: 6, tag: 'Rápido', icon: '🧀', img: '', shopIds: ['panela', 'verduras_vapor', 'aguacate', 'tortillas'], ing: ['120 g queso panela', '2 nopales asados', '¼ aguacate y orégano', '1 tortilla de maíz'], steps: ['Asa panela y nopales en comal.', 'Sirve con aguacate y salsa sin sal.'] },
  { id: 'r14', cat: 'Cena', title: 'Tacos de Lechuga o Calabaza con Pollo', time: '12 min', kcal: 290, prot: 34, fibra: 5, tag: 'Bajo carb', icon: '🌮', img: '', shopIds: ['pollo', 'verduras_vapor', 'aguacate', 'basicos_sabor'], ing: ['150 g pechuga a la plancha', '4 hojas de lechuga o calabaza asada', '¼ aguacate, cilantro y limón'], steps: ['Cocina el pollo con especias.', 'Arma los tacos en hojas de lechuga con aguacate.'] },
  { id: 'r15', cat: 'Cena', title: 'Omelette de Champiñones y Espinaca', time: '12 min', kcal: 320, prot: 26, fibra: 4, tag: 'Alto en proteína', icon: '🍄', img: '', shopIds: ['huevo', 'espinaca_champi', 'panela'], ing: ['2 huevos + 2 claras', '1 taza champiñones', '½ taza espinaca + 40 g panela'], steps: ['Saltea champiñones y espinaca.', 'Cocina el huevo extendido, rellena con verduras y panela, dobla.'] },
  { id: 'r16', cat: 'Salsas', title: 'Salsa Verde Taquera Sin Sodio', time: '12 min', kcal: 25, prot: 1, fibra: 2, tag: 'Sin sal', icon: '🌶️', img: '', shopIds: ['jitomate_tomate', 'basicos_sabor', 'especias'], ing: ['6 tomates verdes', 'Ajo, cebolla, cilantro', '½ limón y comino'], steps: ['Hierve tomates 6 min y licúa con ajo, cilantro, comino y limón.'] },
  { id: 'r17', cat: 'Salsas', title: 'Salsa Roja Asada Sin Sal', time: '15 min', kcal: 30, prot: 1, fibra: 2, tag: 'Para todo', icon: '🍅', img: '', shopIds: ['jitomate_tomate', 'basicos_sabor', 'especias'], ing: ['4 jitomates, 2 ajos, ¼ cebolla', 'Orégano, pimienta y ½ limón'], steps: ['Asa en comal y licúa en pulsos cortos con orégano y limón.'] },
  { id: 'r18', cat: 'Salsas', title: 'Mix Sazonador Maestro "Cero Sal"', time: '3 min', kcal: 0, prot: 0, fibra: 0, tag: 'En frasco', icon: '🧂', img: '', shopIds: ['especias'], ing: ['2 cdas ajo en polvo (sin sal)', '2 cdas cebolla en polvo', '1 cda paprika, 1 cda orégano, 1 cdita comino y pimienta'], steps: ['Mezcla en un frasco seco y usa diario.'] }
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
  { cat: 'VERDE', name: 'Pollo, pescado blanco, huevo y panela', desc: 'Proteínas base diarias para proteger tu músculo.' },
  { cat: 'VERDE', name: 'Papaya, manzana, frutos rojos, chía y linaza', desc: 'Fibra amigable que alivia el estreñimiento.' },
  { cat: 'VERDE', name: 'Calabaza, chayote, nopales, espinaca y champiñón', desc: 'Preferir cocidas o al vapor para evitar inflamación.' },
  { cat: 'VERDE', name: 'Limón, ajo, pimienta, comino, paprika y laurel', desc: 'Tu kit oficial para dar sabor sin sal.' }
];

export const LAB_REFS = {
  glucosa: { label: 'Glucosa (mg/dL)', okMax: 99, warnMax: 125 },
  trigliceridos: { label: 'Triglicéridos (mg/dL)', okMax: 149, warnMax: 199 },
  colesterol: { label: 'Colesterol Total (mg/dL)', okMax: 199, warnMax: 239 },
  alt: { label: 'ALT / TGP (U/L)', okMax: 40, warnMax: 60 },
  ast: { label: 'AST / TGO (U/L)', okMax: 40, warnMax: 60 },
  hba1c: { label: 'HbA1c (%)', okMax: 5.6, warnMax: 6.4 }
};
