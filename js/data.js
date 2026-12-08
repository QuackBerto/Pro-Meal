// Datos base de NutriPlan Pro v6
export const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbzaNefAA9szElDITz1Im4eS6RmlrbGv9sbC6gm3_flGa9aG_yYLmSJGJs3BJFbgKX9QOg/exec';

export const DEFAULT_USERS = [
  { id: 'u1', name: 'Usuario 1', pin: '1234', kcalGoal: 2100, waterGoal: 3000, startWeight: 98, goalWeight: 88, theme: 'dark', fontSize: 'normal' },
  { id: 'u2', name: 'Usuario 2', pin: '5678', kcalGoal: 1800, waterGoal: 2500, startWeight: 75, goalWeight: 68, theme: 'light', fontSize: 'large' }
];

export const HABITS = [
  { key: 'fibra', label: 'Chía o linaza remojada + fruta', sub: 'Ayuda contra el estreñimiento', icon: '🌱' },
  { key: 'caminata', label: 'Caminar 15 min después de comer', sub: 'Mejora digestión y azúcar', icon: '🚶' },
  { key: 'entreno', label: 'Ejercicio de fuerza', sub: 'Gimnasio o rutina en casa', icon: '💪' },
  { key: 'ceroAzucar', label: 'Sin azúcar, pan ni refresco', sub: 'Cuida tu hígado hoy', icon: '🛡️' }
];

export const RESCUE_GUIDES = {
  hambre: {
    title: 'Tengo hambre o antojo',
    tip: 'Primero toma 1 vaso grande de agua natural y espera 10 minutos; muchas veces es sed.',
    items: [
      { name: 'Pepino o jícama con limón', desc: 'Crujiente, refrescante, casi cero calorías y sin sal.' },
      { name: '1 manzana o pera con canela', desc: 'Quita el antojo dulce y aporta fibra que llena.' },
      { name: '½ taza de yogur griego sin azúcar', desc: 'Alta proteína para cortar el hambre hasta la cena.' },
      { name: '10 almendras o nueces naturales', desc: 'Sin sal ni frituras; mastícalas lento.' }
    ]
  },
  inflamacion: {
    title: 'Me siento inflamado o con gases',
    tip: 'Dale descanso al intestino hoy: evita comidas crudas, chicles, bebidas con gas y lácteos enteros.',
    items: [
      { name: 'Té tibio de manzanilla, menta o jengibre', desc: 'Sin azúcar ni miel; relaja el abdomen en 20 minutos.' },
      { name: 'Caminata suave de 15 minutos', desc: 'Ayuda a mover los gases atrapados de forma natural.' },
      { name: 'Cena muy ligera y cocida', desc: 'Caldo claro de pollo o 2 claras con calabaza cocida.' },
      { name: 'Revisa qué comiste hoy', desc: 'Anota el nivel en tu bitácora para identificar qué te inflama.' }
    ]
  },
  estrenimiento: {
    title: 'Estreñimiento hoy',
    tip: 'La fibra solo funciona si tomas suficiente agua. Sin agua puede estancar más el intestino.',
    items: [
      { name: '1 vaso de agua tibia al despertar', desc: 'Estimula el reflejo natural del intestino.' },
      { name: 'Papaya + 1 cda de chía bien hidratada', desc: 'Déjala en agua mínimo 20 min antes de comerla.' },
      { name: 'Verduras cocidas ricas en fibra', desc: 'Nopales, espinaca cocida o chayote en tu comida.' },
      { name: 'Postura correcta en el baño', desc: 'Apoya los pies en un banquito pequeño para alinear el colon.' }
    ]
  }
};

export const CATEGORY_THEME = {
  Desayuno: { bg: 'bg-amber-500/15 text-amber-500', icon: '🥣' },
  Comida:   { bg: 'bg-emerald-500/15 text-emerald-500', icon: '🍲' },
  Cena:     { bg: 'bg-sky-500/15 text-sky-500', icon: '🥗' },
  Salsas:   { bg: 'bg-rose-500/15 text-rose-500', icon: '🌶️' }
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
  { id: 'r1', cat: 'Desayuno', title: 'Bowl de Yogur Griego, Papaya y Chía', time: '5 min', kcal: 340, prot: 22, fibra: 9, tag: 'Anti-estreñimiento', icon: '🥣', img: '', shopIds: ['yogur', 'papaya', 'avena_chia'], ing: ['1 taza yogur griego sin azúcar', '1 taza papaya picada', '3 cdas avena', '1 cda chía hidratada', 'Canela al gusto'], steps: ['Mezcla yogur con avena y canela.', 'Agrega papaya y chía hidratada encima.'] },
  { id: 'r2', cat: 'Desayuno', title: 'Avena Nocturna con Manzana y Linaza', time: '5 min', kcal: 360, prot: 18, fibra: 10, tag: 'Listo al despertar', icon: '🍎', img: '', shopIds: ['yogur', 'papaya', 'avena_chia'], ing: ['½ taza avena', '½ taza yogur griego + ½ taza agua', '½ manzana picada', '1 cda linaza molida', 'Canela'], steps: ['Mezcla todo en un frasco la noche anterior.', 'Refrigera y disfruta frío por la mañana.'] },
  { id: 'r3', cat: 'Desayuno', title: 'Huevo a la Mexicana con Nopales', time: '12 min', kcal: 310, prot: 26, fibra: 6, tag: 'Económico', icon: '🍳', img: '', shopIds: ['huevo', 'verduras_vapor', 'jitomate_tomate', 'tortillas'], ing: ['2 huevos + 2 claras', '1 taza nopales cocidos', '½ jitomate, cebolla y cilantro', 'Pimienta y ajo en polvo', '1 tortilla de maíz'], steps: ['Saltea cebolla y jitomate 2 min.', 'Agrega nopales y huevos batidos; sirve con 1 tortilla.'] },
  { id: 'r4', cat: 'Desayuno', title: 'Licuado Verde Proteico', time: '5 min', kcal: 290, prot: 20, fibra: 8, tag: 'Rápido', icon: '🥤', img: '', shopIds: ['yogur', 'espinaca_champi', 'papaya', 'avena_chia', 'basicos_sabor'], ing: ['1 taza yogur griego', '1 puño espinaca', '½ manzana verde y ¼ pepino', '1 cda chía + 1 taza agua + ½ limón'], steps: ['Licúa espinaca, pepino, manzana y agua.', 'Agrega yogur, chía y limón; pulsa 5 seg.'] },
  { id: 'r5', cat: 'Desayuno', title: 'Hotcakes de Avena y Plátano (Sin Harina)', time: '15 min', kcal: 380, prot: 19, fibra: 7, tag: 'Fin de semana', icon: '🥞', img: '', shopIds: ['avena_chia', 'frutos_rojos', 'huevo'], ing: ['½ taza avena molida', '½ plátano maduro', '1 huevo + 2 claras', 'Polvo para hornear y canela', 'Frutos rojos'], steps: ['Licúa todo menos los frutos rojos.', 'Cocina en sartén a fuego bajo 2 min por lado.'] },
  { id: 'r6', cat: 'Comida', title: 'Pollo Deshebrado en Salsa Casera (4 días)', time: '35 min', kcal: 480, prot: 44, fibra: 6, tag: 'Preparación semanal', icon: '🍲', img: '', shopIds: ['pollo', 'jitomate_tomate', 'arroz_papa', 'verduras_vapor', 'basicos_sabor'], ing: ['800 g pechuga (4 porciones)', '5 jitomates, ¼ cebolla, 2 ajos', 'Laurel, pimienta y orégano', '¾ taza arroz + verdura al vapor por porción'], steps: ['Cuece y deshebra el pollo.', 'Asa y licúa jitomate con ajo y cebolla; guisa el pollo 10 min y divide en 4 recipientes.'] },
  { id: 'r7', cat: 'Comida', title: 'Fajitas de Pollo al Limón y Comino', time: '20 min', kcal: 460, prot: 42, fibra: 7, tag: 'Sin sal', icon: '🍋', img: '', shopIds: ['pollo', 'basicos_sabor', 'especias', 'verduras_vapor', 'arroz_papa'], ing: ['200 g pechuga en tiras', 'Limón, ajo en polvo, comino y pimienta', '1 calabaza y 1 chayote al vapor', '½ taza papa o camote cocido'], steps: ['Marina el pollo 10 min y sella en sartén.', 'Sirve con verduras al vapor y camote o papa.'] },
  { id: 'r8', cat: 'Comida', title: 'Pescado Blanco Empapelado con Epazote', time: '20 min', kcal: 410, prot: 38, fibra: 6, tag: 'Ligero para el hígado', icon: '🐟', img: '', shopIds: ['pescado', 'verduras_vapor', 'jitomate_tomate', 'basicos_sabor', 'arroz_papa'], ing: ['200 g tilapia, basa o robalo', 'Calabaza y jitomate en rodajas', 'Epazote, limón, ajo y pimienta', '¾ taza arroz cocido'], steps: ['Envuelve en aluminio con verduras y especias.', 'Cocina en comal tapado 12 a 15 min.'] },
  { id: 'r9', cat: 'Comida', title: 'Pechuga en Salsa Verde con Nopales', time: '25 min', kcal: 490, prot: 44, fibra: 8, tag: 'Rinde varios días', icon: '🫑', img: '', shopIds: ['pollo', 'jitomate_tomate', 'verduras_vapor', 'basicos_sabor', 'tortillas'], ing: ['200 g pechuga en cubos', '5 tomates verdes, cilantro, ajo y cebolla', '1 taza nopales cocidos', 'Comino, ½ limón y 2 tortillas'], steps: ['Hierve tomates y licúa con especias y limón.', 'Dora el pollo, agrega salsa y nopales; hierve 8 min.'] },
  { id: 'r10', cat: 'Comida', title: 'Plato de Pollo Asado, Lentejas y Chayote', time: '25 min', kcal: 510, prot: 45, fibra: 11, tag: 'Alta fibra', icon: '🥗', img: '', shopIds: ['pollo', 'leguminosas', 'verduras_vapor', 'aguacate', 'basicos_sabor'], ing: ['180 g pechuga asada', '¾ taza lentejas (remojadas 8h antes)', '1 taza chayote al vapor', '¼ aguacate y limón'], steps: ['Remoja lentejas 8h y tira esa agua antes de cocer (evita gases).', 'Sirve con pollo, chayote y aguacate.'] },
  { id: 'r11', cat: 'Comida', title: 'Caldo Tlalpeño Casero Sin Consomé', time: '35 min', kcal: 450, prot: 40, fibra: 9, tag: 'Reconfortante', icon: '🍵', img: '', shopIds: ['pollo', 'leguminosas', 'verduras_vapor', 'aguacate', 'basicos_sabor'], ing: ['200 g pollo en caldo sin grasa', '½ taza garbanzo cocido', '1 taza chayote, calabaza y ejotes', 'Epazote, ajo, ¼ aguacate y limón'], steps: ['Cuece verduras en el caldo natural con epazote.', 'Agrega pollo y garbanzos; sirve con aguacate y limón.'] },
  { id: 'r12', cat: 'Cena', title: 'Huevo Revuelto con Espinaca', time: '10 min', kcal: 310, prot: 23, fibra: 4, tag: 'Digestión ligera', icon: '🥬', img: '', shopIds: ['huevo', 'espinaca_champi', 'tortillas'], ing: ['2 huevos + 2 claras', '1 taza espinaca o nopales', 'Pimienta y ajo en polvo', '1 tortilla de maíz'], steps: ['Saltea espinaca 2 min.', 'Agrega huevo batido a fuego bajo y sirve con 1 tortilla.'] },
  { id: 'r13', cat: 'Cena', title: 'Queso Panela Asado con Aguacate', time: '8 min', kcal: 330, prot: 24, fibra: 6, tag: 'Muy rápido', icon: '🧀', img: '', shopIds: ['panela', 'verduras_vapor', 'aguacate', 'tortillas'], ing: ['120 g queso panela', '2 nopales asados', '¼ aguacate y orégano', '1 tortilla de maíz'], steps: ['Asa panela y nopales en comal.', 'Sirve con aguacate y salsa sin sal.'] },
  { id: 'r14', cat: 'Cena', title: 'Tacos de Lechuga con Pollo a la Plancha', time: '12 min', kcal: 290, prot: 34, fibra: 5, tag: 'Ligero', icon: '🌮', img: '', shopIds: ['pollo', 'verduras_vapor', 'aguacate', 'basicos_sabor'], ing: ['150 g pechuga a la plancha', '4 hojas de lechuga o calabaza asada', '¼ aguacate, cilantro y limón'], steps: ['Cocina el pollo con especias.', 'Arma los tacos en hojas de lechuga con aguacate.'] },
  { id: 'r15', cat: 'Cena', title: 'Omelette de Champiñones y Espinaca', time: '12 min', kcal: 320, prot: 26, fibra: 4, tag: 'Alta proteína', icon: '🍄', img: '', shopIds: ['huevo', 'espinaca_champi', 'panela'], ing: ['2 huevos + 2 claras', '1 taza champiñones', '½ taza espinaca + 40 g panela'], steps: ['Saltea champiñones y espinaca.', 'Cocina el huevo extendido, rellena con verduras y panela, dobla.'] },
  { id: 'r16', cat: 'Salsas', title: 'Salsa Verde Casera Sin Sal', time: '12 min', kcal: 25, prot: 1, fibra: 2, tag: 'Sin sodio', icon: '🌶️', img: '', shopIds: ['jitomate_tomate', 'basicos_sabor', 'especias'], ing: ['6 tomates verdes', 'Ajo, cebolla, cilantro', '½ limón y comino'], steps: ['Hierve tomates 6 min y licúa con ajo, cilantro, comino y limón.'] },
  { id: 'r17', cat: 'Salsas', title: 'Salsa Roja Asada Sin Sal', time: '15 min', kcal: 30, prot: 1, fibra: 2, tag: 'Para todo', icon: '🍅', img: '', shopIds: ['jitomate_tomate', 'basicos_sabor', 'especias'], ing: ['4 jitomates, 2 ajos, ¼ cebolla', 'Orégano, pimienta y ½ limón'], steps: ['Asa en comal y licúa en pulsos cortos con orégano y limón.'] },
  { id: 'r18', cat: 'Salsas', title: 'Mezcla de Especias "Cero Sal"', time: '3 min', kcal: 0, prot: 0, fibra: 0, tag: 'Tener en frasco', icon: '🧂', img: '', shopIds: ['especias'], ing: ['2 cdas ajo en polvo (sin sal)', '2 cdas cebolla en polvo', '1 cda paprika, 1 cda orégano, 1 cdita comino y pimienta'], steps: ['Mezcla en un frasco seco y úsalo diario en tus comidas.'] }
];

export const SEMAFORO = [
  { cat: 'ROJO', name: 'Refrescos, jugos y aguas dulces', desc: 'Acumulan grasa en el hígado muy rápido.' },
  { cat: 'ROJO', name: 'Pan blanco, bolillo y pan dulce', desc: 'Harinas refinadas que estriñen e inflaman.' },
  { cat: 'ROJO', name: 'Consomé en polvo, jamón y salchicha', desc: 'Tienen muchísima sal escondida y retienen líquidos.' },
  { cat: 'ROJO', name: 'Chicles o barras con Sorbitol o Maltitol', desc: 'Producen gases e inflamación intestinal.' },
  { cat: 'ROJO', name: 'Frituras, empanizados y alcohol', desc: 'Sobrecargan el hígado y frenan la pérdida de peso.' },
  { cat: 'AMARILLO', name: 'Carne roja sin grasa (bistec/arrachera)', desc: 'Máximo 1 vez por semana en porción moderada.' },
  { cat: 'AMARILLO', name: 'Arroz blanco o papa cocida', desc: 'Medir a ¾ de taza cocida por comida.' },
  { cat: 'AMARILLO', name: 'Tortillas de maíz', desc: '1 a 2 piezas por comida; mucho mejor que el pan.' },
  { cat: 'VERDE', name: 'Pollo, pescado blanco, huevo y panela', desc: 'Proteínas diarias para cuidar tu músculo y saciarte.' },
  { cat: 'VERDE', name: 'Papaya, manzana, frutos rojos, chía y linaza', desc: 'Fibra suave que ayuda al estreñimiento.' },
  { cat: 'VERDE', name: 'Calabaza, chayote, nopales, espinaca y champiñón', desc: 'Mejor cocidas o al vapor para no inflamarte.' },
  { cat: 'VERDE', name: 'Limón, ajo, pimienta, comino, paprika y laurel', desc: 'Dan mucho sabor a la comida sin usar sal.' }
];

export const LAB_REFS = {
  glucosa: { label: 'Glucosa (azúcar)', unit: 'mg/dL', okMax: 99, warnMax: 125 },
  trigliceridos: { label: 'Triglicéridos', unit: 'mg/dL', okMax: 149, warnMax: 199 },
  colesterol: { label: 'Colesterol Total', unit: 'mg/dL', okMax: 199, warnMax: 239 },
  alt: { label: 'Hígado (ALT / TGP)', unit: 'U/L', okMax: 40, warnMax: 60 },
  ast: { label: 'Hígado (AST / TGO)', unit: 'U/L', okMax: 40, warnMax: 60 },
  hba1c: { label: 'Hemoglobina (HbA1c)', unit: '%', okMax: 5.6, warnMax: 6.4 }
};
