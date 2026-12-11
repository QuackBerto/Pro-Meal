// Datos base de NutriPlan Pro v10.0
export const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbzaNefAA9szElDITz1Im4eS6RmlrbGv9sbC6gm3_flGa9aG_yYLmSJGJs3BJFbgKX9QOg/exec';

export const DEFAULT_USERS = [
  { id: 'u1', name: 'Usuario 1', pin: '1234', kcalGoal: 2100, waterGoal: 3000, startWeight: 98, goalWeight: 88, theme: 'dark', fontSize: 'compact' },
  { id: 'u2', name: 'Usuario 2', pin: '5678', kcalGoal: 1800, waterGoal: 2500, startWeight: 75, goalWeight: 68, theme: 'light', fontSize: 'compact' },
  { id: 'u3', name: 'Usuario 3', pin: '9012', kcalGoal: 2000, waterGoal: 2500, startWeight: 70, goalWeight: 65, theme: 'dark', fontSize: 'compact' }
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
  Desayuno: { grad: 'from-amber-500 to-orange-500', pill: 'bg-amber-500/20 text-amber-400', icon: '🥣' },
  Comida:   { grad: 'from-emerald-500 to-teal-500', pill: 'bg-emerald-500/20 text-emerald-400', icon: '🍲' },
  Cena:     { grad: 'from-sky-500 to-indigo-500', pill: 'bg-sky-500/20 text-sky-400', icon: '🥗' },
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
  {
    id: 'r1', cat: 'Desayuno', title: 'Bowl de Yogur Griego, Papaya y Chía',
    time: '5 min', kcal: 340, prot: 22, fibra: 9, tag: 'Anti-estreñimiento', icon: '🥣',
    days: 'Prepara 4 días', perDay: '1 taza yogur + 1 taza papaya + 1 cda chía',
    storage: 'Deja la papaya picada y la chía hidratada en frascos separados en el refri hasta por 4 días. Arma en 1 minuto cada mañana.',
    img: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=700&q=80',
    shopIds: ['yogur', 'papaya', 'avena_chia'],
    ing: ['Para 4 días: 1 L yogur griego natural sin azúcar', '4 tazas papaya picada en cubos', '12 cdas avena en hojuelas', '4 cdas chía hidratadas en 1 taza de agua', 'Canela en polvo al gusto'],
    steps: ['El domingo hidrata la chía en un frasco con agua y pica la papaya.', 'Cada mañana sirve 1 taza de yogur, 3 cdas de avena, canela, papaya y 1 cda de gel de chía.']
  },
  {
    id: 'r2', cat: 'Desayuno', title: 'Avena Nocturna Manzana y Linaza',
    time: '10 min', kcal: 360, prot: 18, fibra: 10, tag: '4 frascos listos', icon: '🍎',
    days: 'Rinde 4 días', perDay: '1 frasco individual (350 ml)',
    storage: 'Se conserva perfecto 4 días en refrigeración bien tapado. Solo abres y comes frío.',
    img: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=80',
    shopIds: ['yogur', 'papaya', 'avena_chia'],
    ing: ['Para 4 frascos: 2 tazas avena en hojuelas', '2 tazas yogur griego + 2 tazas agua', '2 manzanas picadas con cáscara', '4 cdas linaza molida', 'Canela y vainilla natural sin azúcar'],
    steps: ['Divide en 4 frascos: ½ taza avena, ½ taza yogur, ½ taza agua y 1 cda linaza en cada uno.', 'Agrega media manzana picada y canela; mezcla bien y refrigera para toda la semana.']
  },
  {
    id: 'r3', cat: 'Desayuno', title: 'Huevo a la Mexicana con Nopales Asados',
    time: '12 min', kcal: 310, prot: 26, fibra: 6, tag: 'Al momento', icon: '🍳',
    days: 'Base 4 días', perDay: '2 huevos + 2 claras + 1 taza nopales + 1 tortilla',
    storage: 'Cuece 4 tazas de nopales el domingo y guárdalos escurridos en el refri; así solo haces el huevo en 5 minutos.',
    img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80',
    shopIds: ['huevo', 'verduras_vapor', 'jitomate_tomate', 'tortillas'],
    ing: ['2 huevos enteros + 2 claras', '1 taza nopales cocidos y escurridos', '½ jitomate, cebolla y cilantro picados', 'Pimienta y ajo en polvo sin sal', '1 tortilla de maíz'],
    steps: ['Saltea cebolla y jitomate 2 min con 1 cdita de aceite de oliva.', 'Agrega los nopales cocidos y el huevo batido con especias; sirve con 1 tortilla.']
  },
  {
    id: 'r4', cat: 'Desayuno', title: 'Licuado Verde Proteico Desinflamatorio',
    time: '5 min', kcal: 290, prot: 20, fibra: 8, tag: 'Rápido', icon: '🥤',
    days: 'Bolsas 5 días', perDay: '1 vaso grande (450 ml)',
    storage: 'Arma 5 bolsitas en el congelador con espinaca, pepino y manzana. Cada mañana solo licúas con yogur y agua.',
    img: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=700&q=80',
    shopIds: ['yogur', 'espinaca_champi', 'papaya', 'avena_chia', 'basicos_sabor'],
    ing: ['1 taza yogur griego sin azúcar', '1 puño grande de espinaca lavada', '½ manzana verde y ¼ pepino sin semillas', '1 cda chía + 1 taza agua + jugo de ½ limón'],
    steps: ['Licúa primero espinaca, pepino, manzana y agua hasta que quede terso.', 'Agrega yogur, chía y limón; pulsa 5 segundos y toma despacio.']
  },
  {
    id: 'r5', cat: 'Desayuno', title: 'Hotcakes de Avena y Plátano (Sin Harina)',
    time: '15 min', kcal: 380, prot: 19, fibra: 7, tag: 'Fin de semana', icon: '🥞',
    days: 'Rinde 2 días', perDay: '3 hotcakes medianos + frutos rojos',
    storage: 'Duran 3 días en refri; calienta 30 segundos en comal o tostador.',
    img: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80',
    shopIds: ['avena_chia', 'frutos_rojos', 'huevo'],
    ing: ['1 taza avena molida (para 2 días)', '1 plátano maduro', '2 huevos + 4 claras', '1 cdita polvo para hornear y canela', 'Frutos rojos frescos para servir'],
    steps: ['Licúa avena, plátano, huevos, claras, canela y polvo para hornear.', 'Cocina en sartén antiadherente a fuego bajo 2 min por lado y sirve con frutos rojos.']
  },
  {
    id: 'r6', cat: 'Comida', title: 'Pollo Deshebrado en Salsa Casera (4 Días)',
    time: '35 min', kcal: 480, prot: 44, fibra: 6, tag: 'Batch 4 días', icon: '🍲',
    days: 'Rinde 4 días (Lun-Jue)', perDay: '1 tupper: 200g pollo + ¾ taza arroz + 1 taza verdura',
    storage: 'Aguanta perfecto 4 días en refrigeración. Al recalentar en microondas agrega 1 cucharada de agua para que quede jugoso.',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pollo', 'jitomate_tomate', 'arroz_papa', 'verduras_vapor', 'basicos_sabor'],
    ing: ['800 g pechuga de pollo (rinde 4 tuppers)', '6 jitomates maduros, ¼ cebolla y 2 ajos', 'Laurel, pimienta negra y orégano (cero consomé)', '3 tazas arroz blanco ya cocido', '4 tazas calabaza y chayote cocidos al vapor'],
    steps: ['Cuece el pollo con cebolla, ajo y laurel; deshebra y reserva 1 taza del caldo.', 'Asa los jitomates con ajo y cebolla; licúa con el caldo y orégano.', 'Guisa el pollo en la salsa 10 min. Reparte en 4 tuppers con ¾ taza de arroz y 1 taza de verdura cocida.']
  },
  {
    id: 'r7', cat: 'Comida', title: 'Fajitas de Pollo al Limón y Comino (4 Días)',
    time: '25 min', kcal: 460, prot: 42, fibra: 7, tag: 'Batch 4 días', icon: '🍋',
    days: 'Rinde 4 días (4 tuppers)', perDay: '200g fajitas + 1 taza verdura vapor + ½ taza camote/papa',
    storage: 'Conserva 4 días en refri en contenedores herméticos. El limón mantiene el pollo tierno.',
    img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pollo', 'basicos_sabor', 'especias', 'verduras_vapor', 'arroz_papa'],
    ing: ['800 g pechuga de pollo en tiras', 'Jugo de 3 limones, ajo en polvo sin sal, comino y pimienta', '4 calabazas y 2 chayotes en bastones al vapor', '2 papas o camotes medianos cocidos en cubos'],
    steps: ['Marina todo el pollo 15 min con limón y especias.', 'Sella en sartén grande por tandas con 2 cditas de aceite de oliva.', 'Divide en 4 tuppers iguales junto con las verduras al vapor y el camote/papa.']
  },
  {
    id: 'r8', cat: 'Comida', title: 'Pechuga en Salsa Verde con Nopales (5 Días)',
    time: '30 min', kcal: 490, prot: 44, fibra: 8, tag: 'Batch 5 días', icon: '🫑',
    days: 'Rinde 5 días (Lun-Vie)', perDay: '200g pollo en salsa verde + nopales + 2 tortillas maíz',
    storage: 'Dura 4 días en refri; congela el tupper del día 5 y bájalo al refri el jueves por la noche.',
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pollo', 'jitomate_tomate', 'verduras_vapor', 'basicos_sabor', 'tortillas'],
    ing: ['1 kg pechuga de pollo en cubos', '12 tomates verdes, 1 manojo cilantro, 2 ajos y ¼ cebolla', '5 tazas nopales cocidos y enjuagados', 'Comino, jugo de 1 limón y tortillas de maíz (2 por día)'],
    steps: ['Hierve los tomates 6 min y licúa con ajo, cebolla, cilantro, comino y limón.', 'Dora el pollo en olla grande, vierte la salsa verde y los nopales; hierve 12 min.', 'Reparte en 5 tuppers. Lleva tus 2 tortillas aparte para calentar al comer.']
  },
  {
    id: 'r9', cat: 'Comida', title: 'Bowl de Pollo Asado, Lentejas y Chayote (4 Días)',
    time: '35 min', kcal: 510, prot: 45, fibra: 11, tag: 'Batch 4 días', icon: '🥗',
    days: 'Rinde 4 días', perDay: '180g pollo + ¾ taza lentejas + 1 taza chayote + ¼ aguacate',
    storage: 'Guarda pollo, lentejas y chayote juntos hasta 4 días. Agrega el aguacate fresco justo al momento de comer.',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pollo', 'leguminosas', 'verduras_vapor', 'aguacate', 'basicos_sabor'],
    ing: ['750 g pechuga asada con orégano y pimienta', '1.5 tazas lentejas secas (remojadas 8h antes para evitar gases)', '4 tazas chayote y zanahoria al vapor', '1 aguacate (¼ por día) y limones'],
    steps: ['Remoja las lentejas 8h, tira esa agua y cuécelas en agua limpia con ajo y laurel.', 'Asa el pollo en sartén y cuece el chayote al vapor.', 'Divide en 4 tuppers y añade ¼ de aguacate fresco el día que lo comas.']
  },
  {
    id: 'r10', cat: 'Comida', title: 'Caldo Tlalpeño Casero Sin Consomé (4 Días)',
    time: '40 min', kcal: 450, prot: 40, fibra: 9, tag: 'Batch 4 días', icon: '🍵',
    days: 'Rinde 4 días', perDay: '1 tazón grande (200g pollo + garbanzo + verduras)',
    storage: 'Conserva en olla o 4 frascos/tuppers herméticos hasta 4 días. Al día 2 sabe todavía mejor.',
    img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pollo', 'leguminosas', 'verduras_vapor', 'aguacate', 'basicos_sabor'],
    ing: ['800 g pechuga de pollo en 2.5 L de agua (desgrasado)', '2 tazas garbanzo cocido', '4 tazas chayote, calabaza y ejotes picados', 'Ramas de epazote, ajo, cebolla y 1 chipotle opcional', 'Aguacate y limón al servir'],
    steps: ['Cuece el pollo con ajo y cebolla, retira la espuma/grasa y deshebra.', 'Cuece las verduras y el garbanzo en ese caldo natural con epazote por 15 min.', 'Regresa el pollo y divide en 4 porciones. Sirve con limón y ¼ aguacate.']
  },
  {
    id: 'r11', cat: 'Comida', title: 'Filete de Pescado Blanco Empapelado',
    time: '20 min', kcal: 410, prot: 38, fibra: 6, tag: 'Rinde 2 días', icon: '🐟',
    days: 'Rinde 2 días (Vie-Sáb)', perDay: '200g filete + verduras + ¾ taza arroz cocido',
    storage: 'El pescado dura máximo 2 días en refrigeración; es ideal para cocinar el jueves noche o viernes.',
    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pescado', 'verduras_vapor', 'jitomate_tomate', 'basicos_sabor', 'arroz_papa'],
    ing: ['400 g filete tilapia, basa o robalo (2 porciones)', '2 tazas calabaza en rodajas y 1 jitomate', 'Epazote fresco, jugo de 2 limones, ajo y pimienta', '1.5 tazas arroz blanco cocido'],
    steps: ['Arma 2 paquetes en papel aluminio con pescado, verduras, epazote, limón y pimienta.', 'Cocina en comal tapado a fuego medio 12-15 minutos.']
  },
  {
    id: 'r12', cat: 'Cena', title: 'Huevo Revuelto con Espinaca',
    time: '10 min', kcal: 310, prot: 23, fibra: 4, tag: 'Digestión ligera', icon: '🥬',
    days: 'Al momento (10 min)', perDay: '2 huevos + 2 claras + espinaca + 1 tortilla',
    storage: 'Ten la espinaca ya lavada y desinfectada en el refri para cocinar esta cena en minutos.',
    img: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=700&q=80',
    shopIds: ['huevo', 'espinaca_champi', 'tortillas'],
    ing: ['2 huevos enteros + 2 claras', '1 taza espinaca fresca', 'Pimienta negra y ajo en polvo sin sal', '1 tortilla de maíz'],
    steps: ['Saltea la espinaca 2 min hasta reducir su volumen.', 'Agrega el huevo batido a fuego bajo y acompaña con 1 tortilla de maíz.']
  },
  {
    id: 'r13', cat: 'Cena', title: 'Queso Panela Asado con Aguacate y Nopales',
    time: '8 min', kcal: 330, prot: 24, fibra: 6, tag: 'Sin cocinar mucho', icon: '🧀',
    days: 'Al momento (8 min)', perDay: '120g panela + 2 nopales + ¼ aguacate + 1 tortilla',
    storage: 'El queso panela dura toda la semana en refri; ideal para noches cansadas.',
    img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=700&q=80',
    shopIds: ['panela', 'verduras_vapor', 'aguacate', 'tortillas'],
    ing: ['120 g queso panela bajo en sodio', '2 nopales medianos asados', '¼ aguacate y orégano seco', '1 tortilla de maíz'],
    steps: ['Asa el panela y los nopales en comal caliente hasta dorar.', 'Espolvorea orégano y sirve con aguacate y salsa verde sin sal.']
  },
  {
    id: 'r14', cat: 'Cena', title: 'Tacos de Lechuga con Pollo a la Plancha',
    time: '12 min', kcal: 290, prot: 34, fibra: 5, tag: 'Cero carbohidrato', icon: '🌮',
    days: 'Usa pollo de tu Batch', perDay: '150g pollo + 4 hojas lechuga + ¼ aguacate',
    storage: 'Puedes usar el mismo pollo cocido de tu preparación semanal para armarlos en 3 minutos.',
    img: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80',
    shopIds: ['pollo', 'verduras_vapor', 'aguacate', 'basicos_sabor'],
    ing: ['150 g pechuga de pollo a la plancha o deshebrada', '4 hojas grandes de lechuga orejona', '¼ aguacate, cilantro y limón', 'Salsa roja casera sin sal'],
    steps: ['Calienta o sella el pollo con comino y pimienta.', 'Sirve dentro de las hojas de lechuga con aguacate y salsa sin sal.']
  },
  {
    id: 'r15', cat: 'Cena', title: 'Omelette de Champiñones y Espinaca',
    time: '12 min', kcal: 320, prot: 26, fibra: 4, tag: 'Alta proteína', icon: '🍄',
    days: 'Al momento (12 min)', perDay: '1 omelette grande (2 huevos + 2 claras + panela)',
    storage: 'Guarda los champiñones ya fileteados en bolsa de papel en el refri (duran 4 días sin hacerse feos).',
    img: 'https://images.unsplash.com/photo-1565299543923-37dd37887442?auto=format&fit=crop&w=700&q=80',
    shopIds: ['huevo', 'espinaca_champi', 'panela'],
    ing: ['2 huevos + 2 claras', '1 taza champiñones fileteados', '½ taza espinaca y 40 g queso panela rallado', 'Pimienta y orégano'],
    steps: ['Saltea champiñones y espinaca 3 min y retira.', 'Cocina el huevo extendido, rellena con verduras y panela, dobla y sirve.']
  },
  {
    id: 'r16', cat: 'Salsas', title: 'Salsa Verde Casera Sin Sal (5 Días)',
    time: '12 min', kcal: 25, prot: 1, fibra: 2, tag: 'Frasco 5 días', icon: '🌶️',
    days: 'Rinde 5 días', perDay: '2 a 3 cucharadas por comida',
    storage: 'En frasco de vidrio cerrado dura 5 a 6 días en refrigeración.',
    img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80',
    shopIds: ['jitomate_tomate', 'basicos_sabor', 'especias'],
    ing: ['8 tomates verdes', '2 dientes de ajo y trozo de cebolla', 'Cilantro fresco al gusto', 'Jugo de 1 limón y pizca de comino'],
    steps: ['Hierve los tomates 6 min sin que se revienten.', 'Licúa con ajo, cebolla, cilantro, comino y limón (el ácido sustituye la sal).']
  },
  {
    id: 'r17', cat: 'Salsas', title: 'Salsa Roja Asada Sin Sal (5 Días)',
    time: '15 min', kcal: 30, prot: 1, fibra: 2, tag: 'Frasco 5 días', icon: '🍅',
    days: 'Rinde 5 días', perDay: '2 a 3 cucharadas por comida',
    storage: 'Dura 5 días en frasco de vidrio en el refrigerador.',
    img: 'https://images.unsplash.com/photo-1563865436874-9aef32095fad?auto=format&fit=crop&w=700&q=80',
    shopIds: ['jitomate_tomate', 'basicos_sabor', 'especias'],
    ing: ['5 jitomates maduros', '2 ajos con cáscara y ¼ cebolla', 'Orégano, pimienta y jugo de ½ limón'],
    steps: ['Asa los jitomates, cebolla y ajos en comal.', 'Pela los ajos y licúa en pulsos cortos con orégano, pimienta y limón.']
  },
  {
    id: 'r18', cat: 'Salsas', title: 'Mezcla de Especias "Cero Sal"',
    time: '3 min', kcal: 0, prot: 0, fibra: 0, tag: 'Rinde 1 mes', icon: '🧂',
    days: 'Rinde 30 días', perDay: 'Al gusto en pollo, huevo y verduras',
    storage: 'Mantén en un frasco de vidrio seco lejos de la estufa.',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80',
    shopIds: ['especias'],
    ing: ['2 cdas ajo en polvo (revisar que NO sea sal de ajo)', '2 cdas cebolla en polvo', '1 cda paprika dulce, 1 cda orégano, 1 cdita comino y 1 cdita pimienta'],
    steps: ['Mezcla todo en un frasco seco y úsalo diario en tus preparaciones.']
  }
];

export const SEMAFORO = [
  // --- ROJO: EVITAR (Bebidas) ---
  { cat: 'ROJO', name: 'Refrescos y bebidas con gas', desc: 'Fructosa que se vuelve grasa en el hígado; las versiones light o con gas también pueden inflamarte.' },
  { cat: 'ROJO', name: 'Jugos (de caja o naturales exprimidos)', desc: 'Al exprimir la fruta pierdes la fibra y queda pura azúcar líquida directa al hígado.' },
  { cat: 'ROJO', name: 'Aguas frescas endulzadas y tés embotellados', desc: 'Horchata, jamaica o tamarindo comprados suelen tener altísima azúcar añadida.' },
  { cat: 'ROJO', name: 'Cafés preparados, frappés y bebidas energéticas', desc: 'Jarabes, cremas saborizadas, Gatorade/Powerade sin ejercicio intenso y energéticas.' },
  { cat: 'ROJO', name: 'Alcohol de cualquier tipo', desc: 'Cerveza (incluso light), destilados y cocteles; frena la quema de grasa y daña el hígado.' },

  // --- ROJO: EVITAR (Harinas y estreñimiento) ---
  { cat: 'ROJO', name: 'Pan de todo tipo (bolillo, pan dulce, pan de caja)', desc: 'Harinas refinadas que estriñen e inflaman; muchos "integrales" comerciales traen azúcar y colorante.' },
  { cat: 'ROJO', name: 'Galletas, botanas horneadas y barritas', desc: 'Galletas dulces o saladas (Ritz, Saladitas, Habaneras) y barritas comerciales de granola.' },
  { cat: 'ROJO', name: 'Antojitos de masa frita o muy densa', desc: 'Tamales, gorditas, sopes fritos, quesadillas fritas, chilaquiles fritos y empanadas.' },
  { cat: 'ROJO', name: 'Pastas blancas, pizza y cereales de caja', desc: 'Disparan la glucosa, aportan poca fibra real y favorecen el estreñimiento.' },

  // --- ROJO: EVITAR (Sodio escondido) ---
  { cat: 'ROJO', name: 'Consomé en polvo/cubitos y sales saborizadas', desc: 'Sodio escondido en exceso (consomé de pollo/res, ablandadores, sal de ajo o cebolla).' },
  { cat: 'ROJO', name: 'Salsas y aderezos embotellados', desc: 'Soya, Maggi, inglesa, Valentina, catsup, BBQ, teriyaki, ranch, césar y mil islas.' },
  { cat: 'ROJO', name: 'Embutidos y carnes frías', desc: 'Jamón (aun de pavo), salchicha, tocino, chorizo, longaniza, salami y pepperoni.' },
  { cat: 'ROJO', name: 'Comida instantánea y enlatados en salmuera', desc: 'Sopas de vaso, purés instantáneos, verduras en lata con sal, aceitunas y exceso de chiles en vinagre.' },
  { cat: 'ROJO', name: 'Quesos salados o grasosos y crema ácida', desc: 'Queso amarillo/americano, manchego, chihuahua, gouda, cotija, añejo y crema comercial.' },

  // --- ROJO: EVITAR (Grasas pesadas y carnes) ---
  { cat: 'ROJO', name: 'Carnes rojas grasosas', desc: 'Suadero, carnitas, chicharrón, costilla, barbacoa con grasa y cortes muy marmoleados.' },
  { cat: 'ROJO', name: 'Frituras, empanizados, capeados y botanas', desc: 'Milanesas fritas, chiles capeados, alitas fritas, papas fritas, totopos y cacahuates japoneses/enchilados.' },
  { cat: 'ROJO', name: 'Grasas procesadas y mayonesa comercial', desc: 'Manteca de cerdo, margarina, mantequilla en exceso y aceites vegetales reutilizados.' },

  // --- ROJO: EVITAR (Trampas "sin azúcar" y gases) ---
  { cat: 'ROJO', name: 'Polialcoholes: Sorbitol, Maltitol, Manitol, Xilitol', desc: 'Comunes en chicles, mentas y productos "sin azúcar"; fermentan rápido y causan gases fuertes.' },
  { cat: 'ROJO', name: 'Lácteos enteros y azucarados', desc: 'Leche entera, yogures de sabores o bebibles, malteadas, helados y postres lácteos.' },
  { cat: 'ROJO', name: 'Azúcares disfrazados en etiquetas', desc: 'Jarabe de maíz de alta fructosa, maltodextrina, dextrosa, miel en exceso, cajeta, mermelada y lechera.' },
  { cat: 'ROJO', name: 'Brócoli, coliflor o col crudos (si hay inflamación)', desc: 'Mejor evitarlos crudos cuando amaneces inflamado; y siempre remoja frijoles/lentejas 8h antes.' },

  // --- AMARILLO: CON MEDIDA ---
  { cat: 'AMARILLO', name: 'Carne roja sin grasa (bistec/arrachera)', desc: 'Máximo 1 vez por semana en porción moderada.' },
  { cat: 'AMARILLO', name: 'Arroz blanco o papa cocida', desc: 'Medir a ¾ de taza cocida por comida.' },
  { cat: 'AMARILLO', name: 'Tortillas de maíz', desc: '1 a 2 piezas por comida; mucho mejor que el pan.' },

  // --- VERDE: RECOMENDADOS ---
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


export const QUICK_MEALS = [
  { icon: '🥣', title: 'Yogur griego con papaya y chía', cat: 'Desayuno', kcal: 340, prot: 22 },
  { icon: '🍳', title: '2 huevos + 2 claras con nopales', cat: 'Desayuno', kcal: 310, prot: 26 },
  { icon: '🍲', title: 'Pollo de mi Batch + arroz + verdura', cat: 'Comida', kcal: 480, prot: 44 },
  { icon: '🥗', title: 'Pechuga asada con ensalada/verdura', cat: 'Comida', kcal: 420, prot: 42 },
  { icon: '🧀', title: 'Queso panela asado + nopales + aguacate', cat: 'Cena', kcal: 330, prot: 24 },
  { icon: '🍎', title: '1 Manzana o pera', cat: 'Colación', kcal: 95, prot: 1 },
  { icon: '🥒', title: 'Pepino o jícama con limón', cat: 'Colación', kcal: 45, prot: 1 },
  { icon: '🥜', title: '10 almendras o nueces naturales', cat: 'Colación', kcal: 85, prot: 3 }
];
