// Base de datos local ultra-precisa (USDA FoodData Central / SMAE México) · v15.5
// Incluye Sodio exacto (mg), pares Crudo ↔ Cocido, método de cocción y verificación Atwater · 196 alimentos
export const FOODS_DB = [
  {
    "id": "f_huevo",
    "n": "Huevo entero",
    "c": "Proteína",
    "u": "pieza (50g)",
    "g": 50,
    "k": 72,
    "p": 6.3,
    "ch": 0.4,
    "f": 4.8,
    "na": 71
  },
  {
    "id": "f_clara",
    "n": "Clara de huevo",
    "c": "Proteína",
    "u": "pieza (33g)",
    "g": 33,
    "k": 17,
    "p": 3.6,
    "ch": 0.2,
    "f": 0.1,
    "na": 55
  },
  {
    "id": "f_pollo_pechuga",
    "n": "Pechuga de pollo cocida (sin piel)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 165,
    "p": 31,
    "ch": 0,
    "f": 3.6,
    "na": 74,
    "state": "cocido",
    "pairId": "f_pollo_crudo"
  },
  {
    "id": "f_pollo_deshebrado",
    "n": "Pollo deshebrado cocido",
    "c": "Proteína",
    "u": "taza (140g)",
    "g": 140,
    "k": 231,
    "p": 43.4,
    "ch": 0,
    "f": 5,
    "na": 104
  },
  {
    "id": "f_pollo_crudo",
    "n": "Pechuga de pollo cruda",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 120,
    "p": 22.5,
    "ch": 0,
    "f": 2.6,
    "na": 65,
    "state": "crudo",
    "pairId": "f_pollo_pechuga"
  },
  {
    "id": "f_pollo_muslo",
    "n": "Muslo de pollo sin piel cocido",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 179,
    "p": 24.8,
    "ch": 0,
    "f": 8.2,
    "na": 88
  },
  {
    "id": "f_pollo_milanesa_asada",
    "n": "Milanesa de pollo asada (sin empanizar)",
    "c": "Proteína",
    "u": "pieza (120g)",
    "g": 120,
    "k": 198,
    "p": 37.2,
    "ch": 0,
    "f": 4.3,
    "na": 89
  },
  {
    "id": "f_pavo_pechuga",
    "n": "Pechuga de pavo natural cocida",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 135,
    "p": 30,
    "ch": 0,
    "f": 1,
    "na": 55,
    "state": "cocido",
    "pairId": "f_pavo_crudo"
  },
  {
    "id": "f_pavo_molida",
    "n": "Carne molida de pavo magra cocida",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 170,
    "p": 27,
    "ch": 0,
    "f": 6.5,
    "na": 85
  },
  {
    "id": "f_pescado_blanco",
    "n": "Filete de pescado blanco (tilapia/basa)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 110,
    "p": 22.5,
    "ch": 0,
    "f": 2.2,
    "na": 56,
    "state": "cocido",
    "pairId": "f_pescado_crudo"
  },
  {
    "id": "f_robalo",
    "n": "Filete de robalo o huachinango",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 124,
    "p": 24,
    "ch": 0,
    "f": 2.5,
    "na": 68
  },
  {
    "id": "f_salmon",
    "n": "Salmón a la plancha",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 206,
    "p": 22.1,
    "ch": 0,
    "f": 12.4,
    "na": 59
  },
  {
    "id": "f_camaron",
    "n": "Camarón cocido limpio",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 99,
    "p": 24,
    "ch": 0.2,
    "f": 0.3,
    "na": 111
  },
  {
    "id": "f_bistec_res",
    "n": "Bistec de res magro asado",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 210,
    "p": 28,
    "ch": 0,
    "f": 10,
    "na": 62,
    "state": "cocido",
    "pairId": "f_res_cruda"
  },
  {
    "id": "f_molida_res",
    "n": "Carne molida de res magra (90/10) cocida",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 215,
    "p": 26,
    "ch": 0,
    "f": 11.5,
    "na": 76
  },
  {
    "id": "f_arrachera",
    "n": "Arrachera asada",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 240,
    "p": 25,
    "ch": 0,
    "f": 15,
    "na": 320
  },
  {
    "id": "f_lomo_cerdo",
    "n": "Lomo de cerdo magro cocido",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 195,
    "p": 27,
    "ch": 0,
    "f": 9,
    "na": 58
  },
  {
    "id": "f_panela",
    "n": "Queso panela bajo en sodio",
    "c": "Proteína",
    "u": "rebanada (40g)",
    "g": 40,
    "k": 88,
    "p": 7.2,
    "ch": 1.2,
    "f": 6,
    "na": 140
  },
  {
    "id": "f_panela_100",
    "n": "Queso panela (por peso)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 220,
    "p": 18,
    "ch": 3,
    "f": 15,
    "na": 350
  },
  {
    "id": "f_requeson",
    "n": "Requesón natural",
    "c": "Proteína",
    "u": "½ taza (110g)",
    "g": 110,
    "k": 135,
    "p": 14,
    "ch": 4,
    "f": 6.5,
    "na": 290
  },
  {
    "id": "f_cottage",
    "n": "Queso cottage bajo en grasa",
    "c": "Proteína",
    "u": "½ taza (113g)",
    "g": 113,
    "k": 92,
    "p": 13,
    "ch": 4.5,
    "f": 2.5,
    "na": 380
  },
  {
    "id": "f_oaxaca",
    "n": "Queso Oaxaca (quesillo)",
    "c": "Proteína",
    "u": "porción (30g)",
    "g": 30,
    "k": 95,
    "p": 6.8,
    "ch": 0.8,
    "f": 7.2,
    "na": 190
  },
  {
    "id": "f_whey",
    "n": "Proteína Whey en polvo (sin azúcar)",
    "c": "Proteína",
    "u": "scoop (30g)",
    "g": 30,
    "k": 120,
    "p": 24,
    "ch": 2,
    "f": 1.5,
    "na": 130
  },
  {
    "id": "f_tofu",
    "n": "Tofu firme natural",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 94,
    "p": 10,
    "ch": 2,
    "f": 5,
    "na": 7
  },
  {
    "id": "f_jamon_pavo",
    "n": "Jamón de pechuga de pavo (referencia)",
    "c": "Proteína",
    "u": "rebanada (25g)",
    "g": 25,
    "k": 30,
    "p": 4.5,
    "ch": 1,
    "f": 0.8,
    "na": 260
  },
  {
    "id": "f_yogur_griego",
    "n": "Yogur griego natural sin azúcar",
    "c": "Lácteo",
    "u": "taza (240g)",
    "g": 240,
    "k": 140,
    "p": 20,
    "ch": 8,
    "f": 2.5,
    "na": 85
  },
  {
    "id": "f_yogur_media",
    "n": "Yogur griego natural (½ taza)",
    "c": "Lácteo",
    "u": "½ taza (120g)",
    "g": 120,
    "k": 70,
    "p": 10,
    "ch": 4,
    "f": 1.3,
    "na": 42
  },
  {
    "id": "f_leche_desc",
    "n": "Leche descremada / light",
    "c": "Lácteo",
    "u": "taza (240ml)",
    "g": 240,
    "k": 86,
    "p": 8.3,
    "ch": 12,
    "f": 0.4,
    "na": 103
  },
  {
    "id": "f_leche_entera",
    "n": "Leche entera",
    "c": "Lácteo",
    "u": "taza (240ml)",
    "g": 240,
    "k": 149,
    "p": 7.7,
    "ch": 11.7,
    "f": 7.9,
    "na": 105
  },
  {
    "id": "f_leche_almendra",
    "n": "Leche de almendra sin azúcar",
    "c": "Lácteo",
    "u": "taza (240ml)",
    "g": 240,
    "k": 35,
    "p": 1,
    "ch": 1.5,
    "f": 2.8,
    "na": 150
  },
  {
    "id": "f_kefir",
    "n": "Kéfir natural sin azúcar",
    "c": "Lácteo",
    "u": "taza (240ml)",
    "g": 240,
    "k": 110,
    "p": 9,
    "ch": 9,
    "f": 3.5,
    "na": 100
  },
  {
    "id": "f_cafe",
    "n": "Café americano (sin azúcar)",
    "c": "Bebida",
    "u": "taza (240ml)",
    "g": 240,
    "k": 2,
    "p": 0.3,
    "ch": 0,
    "f": 0,
    "na": 5
  },
  {
    "id": "f_te",
    "n": "Té verde / manzanilla / menta sin azúcar",
    "c": "Bebida",
    "u": "taza (240ml)",
    "g": 240,
    "k": 0,
    "p": 0,
    "ch": 0,
    "f": 0,
    "na": 2
  },
  {
    "id": "f_jamaica",
    "n": "Agua de jamaica natural sin azúcar",
    "c": "Bebida",
    "u": "vaso (300ml)",
    "g": 300,
    "k": 5,
    "p": 0,
    "ch": 1,
    "f": 0,
    "na": 5
  },
  {
    "id": "f_limonada",
    "n": "Agua de limón sin azúcar",
    "c": "Bebida",
    "u": "vaso (300ml)",
    "g": 300,
    "k": 12,
    "p": 0,
    "ch": 3,
    "f": 0,
    "na": 5
  },
  {
    "id": "f_refresco",
    "n": "Refresco de cola regular (referencia)",
    "c": "Bebida",
    "u": "lata (355ml)",
    "g": 355,
    "k": 149,
    "p": 0,
    "ch": 39,
    "f": 0,
    "na": 45
  },
  {
    "id": "f_cerveza",
    "n": "Cerveza regular (referencia)",
    "c": "Bebida",
    "u": "lata (355ml)",
    "g": 355,
    "k": 153,
    "p": 1.6,
    "ch": 13,
    "f": 0,
    "na": 14
  },
  {
    "id": "f_tortilla_maiz",
    "n": "Tortilla de maíz estándar",
    "c": "Carbohidrato",
    "u": "pieza (30g)",
    "g": 30,
    "k": 64,
    "p": 1.5,
    "ch": 13.5,
    "f": 0.8,
    "na": 13
  },
  {
    "id": "f_tortilla_nopal",
    "n": "Tortilla de nopal",
    "c": "Carbohidrato",
    "u": "pieza (25g)",
    "g": 25,
    "k": 22,
    "p": 0.8,
    "ch": 4.5,
    "f": 0.2,
    "na": 15
  },
  {
    "id": "f_tostada_horneada",
    "n": "Tostada de maíz horneada (Sanísimo/similar)",
    "c": "Carbohidrato",
    "u": "pieza (12g)",
    "g": 12,
    "k": 45,
    "p": 1,
    "ch": 9.5,
    "f": 0.4,
    "na": 55
  },
  {
    "id": "f_tostada_frita",
    "n": "Tostada de maíz frita",
    "c": "Carbohidrato",
    "u": "pieza (16g)",
    "g": 16,
    "k": 80,
    "p": 1.1,
    "ch": 10,
    "f": 3.8,
    "na": 85
  },
  {
    "id": "f_arroz_blanco",
    "n": "Arroz blanco cocido (al vapor)",
    "c": "Carbohidrato",
    "u": "½ taza (100g)",
    "g": 100,
    "k": 130,
    "p": 2.7,
    "ch": 28.2,
    "f": 0.3,
    "na": 1,
    "state": "cocido",
    "pairId": "f_arroz_crudo"
  },
  {
    "id": "f_arroz_rojo",
    "n": "Arroz rojo casero cocido",
    "c": "Carbohidrato",
    "u": "½ taza (100g)",
    "g": 100,
    "k": 155,
    "p": 3,
    "ch": 28,
    "f": 3.2,
    "na": 210
  },
  {
    "id": "f_arroz_integral",
    "n": "Arroz integral cocido",
    "c": "Carbohidrato",
    "u": "½ taza (100g)",
    "g": 100,
    "k": 112,
    "p": 2.6,
    "ch": 23.5,
    "f": 0.9,
    "na": 5,
    "state": "cocido",
    "pairId": "f_arroz_int_crudo"
  },
  {
    "id": "f_avena",
    "n": "Avena en hojuelas cruda",
    "c": "Carbohidrato",
    "u": "½ taza (40g)",
    "g": 40,
    "k": 152,
    "p": 5.3,
    "ch": 27,
    "f": 2.6,
    "na": 2
  },
  {
    "id": "f_avena_cda",
    "n": "Avena en hojuelas (cucharada)",
    "c": "Carbohidrato",
    "u": "cda (10g)",
    "g": 10,
    "k": 38,
    "p": 1.3,
    "ch": 6.7,
    "f": 0.7,
    "na": 1
  },
  {
    "id": "f_papa",
    "n": "Papa cocida o al horno",
    "c": "Carbohidrato",
    "u": "100 g",
    "g": 100,
    "k": 87,
    "p": 1.9,
    "ch": 20,
    "f": 0.1,
    "na": 5,
    "state": "cocido",
    "pairId": "f_papa_cruda"
  },
  {
    "id": "f_camote",
    "n": "Camote cocido",
    "c": "Carbohidrato",
    "u": "100 g",
    "g": 100,
    "k": 90,
    "p": 2,
    "ch": 20.7,
    "f": 0.1,
    "na": 36
  },
  {
    "id": "f_frijol_olla",
    "n": "Frijoles de la olla cocidos (escurridos)",
    "c": "Leguminosa",
    "u": "½ taza (90g)",
    "g": 90,
    "k": 115,
    "p": 7.6,
    "ch": 20.5,
    "f": 0.5,
    "na": 4,
    "state": "cocido",
    "pairId": "f_frijol_crudo"
  },
  {
    "id": "f_frijol_refrito",
    "n": "Frijoles refritos",
    "c": "Leguminosa",
    "u": "½ taza (100g)",
    "g": 100,
    "k": 160,
    "p": 7.5,
    "ch": 20,
    "f": 5.5,
    "na": 390
  },
  {
    "id": "f_lentejas",
    "n": "Lentejas cocidas",
    "c": "Leguminosa",
    "u": "½ taza (100g)",
    "g": 100,
    "k": 116,
    "p": 9,
    "ch": 20,
    "f": 0.4,
    "na": 2,
    "state": "cocido",
    "pairId": "f_lenteja_cruda"
  },
  {
    "id": "f_garbanzo",
    "n": "Garbanzo cocido",
    "c": "Leguminosa",
    "u": "½ taza (85g)",
    "g": 85,
    "k": 135,
    "p": 7.3,
    "ch": 22.5,
    "f": 2.2,
    "na": 7
  },
  {
    "id": "f_quinoa",
    "n": "Quinoa cocida",
    "c": "Carbohidrato",
    "u": "½ taza (92g)",
    "g": 92,
    "k": 111,
    "p": 4.1,
    "ch": 19.7,
    "f": 1.8,
    "na": 7
  },
  {
    "id": "f_elote",
    "n": "Granos de elote cocido",
    "c": "Carbohidrato",
    "u": "½ taza (80g)",
    "g": 80,
    "k": 77,
    "p": 2.6,
    "ch": 17,
    "f": 1,
    "na": 12
  },
  {
    "id": "f_pasta",
    "n": "Pasta / sopa de pasta cocida",
    "c": "Carbohidrato",
    "u": "½ taza (70g)",
    "g": 70,
    "k": 110,
    "p": 4,
    "ch": 21.5,
    "f": 0.6,
    "na": 1,
    "state": "cocido",
    "pairId": "f_pasta_cruda"
  },
  {
    "id": "f_palomitas",
    "n": "Palomitas naturales caseras (sin mantequilla)",
    "c": "Snack",
    "u": "taza (10g)",
    "g": 10,
    "k": 38,
    "p": 1.2,
    "ch": 7.5,
    "f": 0.5,
    "na": 2
  },
  {
    "id": "f_galleta_arroz",
    "n": "Tortita de arroz inflado sin sal",
    "c": "Snack",
    "u": "pieza (9g)",
    "g": 9,
    "k": 35,
    "p": 0.7,
    "ch": 7.3,
    "f": 0.3,
    "na": 5
  },
  {
    "id": "f_bolillo",
    "n": "Bolillo / Telera (referencia)",
    "c": "Carbohidrato",
    "u": "pieza (60g)",
    "g": 60,
    "k": 175,
    "p": 5.4,
    "ch": 35,
    "f": 1.2,
    "na": 310
  },
  {
    "id": "f_pan_caja",
    "n": "Pan de caja integral (referencia)",
    "c": "Carbohidrato",
    "u": "rebanada (28g)",
    "g": 28,
    "k": 72,
    "p": 3,
    "ch": 13,
    "f": 1.1,
    "na": 135
  },
  {
    "id": "f_totopos",
    "n": "Totopos fritos (referencia)",
    "c": "Carbohidrato",
    "u": "puño (30g)",
    "g": 30,
    "k": 150,
    "p": 2,
    "ch": 19,
    "f": 7.5,
    "na": 165
  },
  {
    "id": "f_papaya",
    "n": "Papaya picada",
    "c": "Fruta",
    "u": "taza (145g)",
    "g": 145,
    "k": 62,
    "p": 0.7,
    "ch": 15.7,
    "f": 0.4,
    "na": 12
  },
  {
    "id": "f_manzana",
    "n": "Manzana mediana",
    "c": "Fruta",
    "u": "pieza (180g)",
    "g": 180,
    "k": 95,
    "p": 0.5,
    "ch": 25,
    "f": 0.3,
    "na": 2
  },
  {
    "id": "f_pera",
    "n": "Pera mediana",
    "c": "Fruta",
    "u": "pieza (178g)",
    "g": 178,
    "k": 101,
    "p": 0.6,
    "ch": 27,
    "f": 0.2,
    "na": 2
  },
  {
    "id": "f_platano",
    "n": "Plátano mediano",
    "c": "Fruta",
    "u": "pieza (118g)",
    "g": 118,
    "k": 105,
    "p": 1.3,
    "ch": 27,
    "f": 0.4,
    "na": 1
  },
  {
    "id": "f_fresas",
    "n": "Fresas frescas",
    "c": "Fruta",
    "u": "taza (150g)",
    "g": 150,
    "k": 49,
    "p": 1,
    "ch": 11.7,
    "f": 0.5,
    "na": 2
  },
  {
    "id": "f_frutos_rojos",
    "n": "Frutos rojos mixtos (zarzamora/arándano)",
    "c": "Fruta",
    "u": "taza (140g)",
    "g": 140,
    "k": 68,
    "p": 1.4,
    "ch": 16,
    "f": 0.5,
    "na": 2
  },
  {
    "id": "f_sandia",
    "n": "Sandía picada",
    "c": "Fruta",
    "u": "taza (152g)",
    "g": 152,
    "k": 46,
    "p": 0.9,
    "ch": 11.5,
    "f": 0.2,
    "na": 2
  },
  {
    "id": "f_melon",
    "n": "Melón picado",
    "c": "Fruta",
    "u": "taza (160g)",
    "g": 160,
    "k": 54,
    "p": 1.3,
    "ch": 13,
    "f": 0.3,
    "na": 25
  },
  {
    "id": "f_pina",
    "n": "Piña fresca picada",
    "c": "Fruta",
    "u": "taza (165g)",
    "g": 165,
    "k": 82,
    "p": 0.9,
    "ch": 21.6,
    "f": 0.2,
    "na": 2
  },
  {
    "id": "f_naranja",
    "n": "Naranja mediana (en gajos)",
    "c": "Fruta",
    "u": "pieza (140g)",
    "g": 140,
    "k": 66,
    "p": 1.3,
    "ch": 16.5,
    "f": 0.2,
    "na": 1
  },
  {
    "id": "f_mandarina",
    "n": "Mandarina mediana",
    "c": "Fruta",
    "u": "pieza (88g)",
    "g": 88,
    "k": 47,
    "p": 0.7,
    "ch": 11.7,
    "f": 0.3,
    "na": 2
  },
  {
    "id": "f_guayaba",
    "n": "Guayaba mediana",
    "c": "Fruta",
    "u": "pieza (55g)",
    "g": 55,
    "k": 37,
    "p": 1.4,
    "ch": 7.9,
    "f": 0.5,
    "na": 1
  },
  {
    "id": "f_mango",
    "n": "Mango picado",
    "c": "Fruta",
    "u": "taza (165g)",
    "g": 165,
    "k": 99,
    "p": 1.4,
    "ch": 24.7,
    "f": 0.6,
    "na": 2
  },
  {
    "id": "f_uvas",
    "n": "Uvas frescas",
    "c": "Fruta",
    "u": "taza (150g)",
    "g": 150,
    "k": 104,
    "p": 1.1,
    "ch": 27,
    "f": 0.2,
    "na": 3
  },
  {
    "id": "f_kiwi",
    "n": "Kiwi mediano",
    "c": "Fruta",
    "u": "pieza (75g)",
    "g": 75,
    "k": 46,
    "p": 0.8,
    "ch": 11,
    "f": 0.4,
    "na": 2
  },
  {
    "id": "f_toronja",
    "n": "Toronja (media pieza)",
    "c": "Fruta",
    "u": "½ pieza (125g)",
    "g": 125,
    "k": 52,
    "p": 1,
    "ch": 13,
    "f": 0.2,
    "na": 0
  },
  {
    "id": "f_durazno",
    "n": "Durazno mediano",
    "c": "Fruta",
    "u": "pieza (150g)",
    "g": 150,
    "k": 59,
    "p": 1.4,
    "ch": 14.3,
    "f": 0.4,
    "na": 0
  },
  {
    "id": "f_nopal",
    "n": "Nopales cocidos o asados",
    "c": "Verdura",
    "u": "taza (150g)",
    "g": 150,
    "k": 22,
    "p": 2,
    "ch": 4.8,
    "f": 0.1,
    "na": 31
  },
  {
    "id": "f_calabaza",
    "n": "Calabacita italiana cocida",
    "c": "Verdura",
    "u": "taza (150g)",
    "g": 150,
    "k": 27,
    "p": 1.8,
    "ch": 5,
    "f": 0.4,
    "na": 5
  },
  {
    "id": "f_chayote",
    "n": "Chayote cocido",
    "c": "Verdura",
    "u": "taza (160g)",
    "g": 160,
    "k": 38,
    "p": 1,
    "ch": 8,
    "f": 0.5,
    "na": 3
  },
  {
    "id": "f_espinaca",
    "n": "Espinaca fresca o cocida",
    "c": "Verdura",
    "u": "taza (100g)",
    "g": 100,
    "k": 23,
    "p": 2.9,
    "ch": 3.6,
    "f": 0.4,
    "na": 79
  },
  {
    "id": "f_champinones",
    "n": "Champiñones fileteados",
    "c": "Verdura",
    "u": "taza (100g)",
    "g": 100,
    "k": 22,
    "p": 3.1,
    "ch": 3.3,
    "f": 0.3,
    "na": 5
  },
  {
    "id": "f_pepino",
    "n": "Pepino en rodajas",
    "c": "Verdura",
    "u": "taza (120g)",
    "g": 120,
    "k": 18,
    "p": 0.8,
    "ch": 4,
    "f": 0.1,
    "na": 2
  },
  {
    "id": "f_jicama",
    "n": "Jícama picada",
    "c": "Verdura",
    "u": "taza (130g)",
    "g": 130,
    "k": 49,
    "p": 0.9,
    "ch": 11.5,
    "f": 0.1,
    "na": 5
  },
  {
    "id": "f_jitomate",
    "n": "Jitomate saladet",
    "c": "Verdura",
    "u": "pieza (120g)",
    "g": 120,
    "k": 22,
    "p": 1.1,
    "ch": 4.7,
    "f": 0.2,
    "na": 6
  },
  {
    "id": "f_brocoli",
    "n": "Brócoli al vapor",
    "c": "Verdura",
    "u": "taza (150g)",
    "g": 150,
    "k": 52,
    "p": 3.7,
    "ch": 10.5,
    "f": 0.6,
    "na": 49
  },
  {
    "id": "f_ejotes",
    "n": "Ejotes cocidos",
    "c": "Verdura",
    "u": "taza (125g)",
    "g": 125,
    "k": 44,
    "p": 2.4,
    "ch": 9.9,
    "f": 0.3,
    "na": 2
  },
  {
    "id": "f_zanahoria",
    "n": "Zanahoria mediana",
    "c": "Verdura",
    "u": "pieza (70g)",
    "g": 70,
    "k": 29,
    "p": 0.6,
    "ch": 6.7,
    "f": 0.2,
    "na": 48
  },
  {
    "id": "f_lechuga",
    "n": "Lechuga orejona / romana",
    "c": "Verdura",
    "u": "2 tazas (100g)",
    "g": 100,
    "k": 17,
    "p": 1.2,
    "ch": 3.3,
    "f": 0.3,
    "na": 8
  },
  {
    "id": "f_pimiento",
    "n": "Pimiento morrón",
    "c": "Verdura",
    "u": "pieza (120g)",
    "g": 120,
    "k": 31,
    "p": 1.2,
    "ch": 7.2,
    "f": 0.4,
    "na": 4
  },
  {
    "id": "f_coliflor",
    "n": "Coliflor cocida",
    "c": "Verdura",
    "u": "taza (125g)",
    "g": 125,
    "k": 29,
    "p": 2.3,
    "ch": 5.2,
    "f": 0.6,
    "na": 25
  },
  {
    "id": "f_esparragos",
    "n": "Espárragos asados",
    "c": "Verdura",
    "u": "6 piezas (90g)",
    "g": 90,
    "k": 20,
    "p": 2.2,
    "ch": 3.7,
    "f": 0.2,
    "na": 2
  },
  {
    "id": "f_apio",
    "n": "Apio en bastones",
    "c": "Verdura",
    "u": "taza (100g)",
    "g": 100,
    "k": 16,
    "p": 0.7,
    "ch": 3,
    "f": 0.2,
    "na": 80
  },
  {
    "id": "f_pico_gallo",
    "n": "Pico de gallo fresco",
    "c": "Verdura",
    "u": "½ taza (80g)",
    "g": 80,
    "k": 18,
    "p": 0.7,
    "ch": 4,
    "f": 0.1,
    "na": 12
  },
  {
    "id": "f_verdura_vapor",
    "n": "Mix de verduras al vapor",
    "c": "Verdura",
    "u": "taza (150g)",
    "g": 150,
    "k": 45,
    "p": 2.2,
    "ch": 9,
    "f": 0.4,
    "na": 25
  },
  {
    "id": "f_ensalada_verde",
    "n": "Ensalada verde mixta (sin aderezo)",
    "c": "Verdura",
    "u": "plato (150g)",
    "g": 150,
    "k": 30,
    "p": 1.8,
    "ch": 5.5,
    "f": 0.3,
    "na": 18
  },
  {
    "id": "f_aguacate_cuarto",
    "n": "Aguacate Hass (¼ pieza)",
    "c": "Grasa buena",
    "u": "¼ pieza (50g)",
    "g": 50,
    "k": 80,
    "p": 1,
    "ch": 4.3,
    "f": 7.3,
    "na": 4
  },
  {
    "id": "f_aguacate_medio",
    "n": "Aguacate Hass (½ pieza)",
    "c": "Grasa buena",
    "u": "½ pieza (100g)",
    "g": 100,
    "k": 160,
    "p": 2,
    "ch": 8.5,
    "f": 14.7,
    "na": 7
  },
  {
    "id": "f_aceite_cdita",
    "n": "Aceite de oliva / aguacate (cucharadita)",
    "c": "Grasa buena",
    "u": "cdita (5ml)",
    "g": 5,
    "k": 45,
    "p": 0,
    "ch": 0,
    "f": 5,
    "na": 0
  },
  {
    "id": "f_aceite_cda",
    "n": "Aceite de oliva / cocina (cucharada)",
    "c": "Grasa buena",
    "u": "cda (15ml)",
    "g": 15,
    "k": 120,
    "p": 0,
    "ch": 0,
    "f": 13.5,
    "na": 0
  },
  {
    "id": "f_almendras",
    "n": "Almendras naturales sin sal",
    "c": "Grasa buena",
    "u": "10 piezas (12g)",
    "g": 12,
    "k": 70,
    "p": 2.5,
    "ch": 2.6,
    "f": 6,
    "na": 0
  },
  {
    "id": "f_nueces",
    "n": "Nueces de castilla (mitades)",
    "c": "Grasa buena",
    "u": "6 mitades (12g)",
    "g": 12,
    "k": 78,
    "p": 1.8,
    "ch": 1.6,
    "f": 7.8,
    "na": 0
  },
  {
    "id": "f_cacahuate",
    "n": "Cacahuate natural tostado sin sal",
    "c": "Grasa buena",
    "u": "puño (20g)",
    "g": 20,
    "k": 115,
    "p": 5.1,
    "ch": 3.2,
    "f": 9.8,
    "na": 4
  },
  {
    "id": "f_crema_cacahuate",
    "n": "Crema de cacahuate 100% natural",
    "c": "Grasa buena",
    "u": "cda (16g)",
    "g": 16,
    "k": 95,
    "p": 4,
    "ch": 3,
    "f": 8,
    "na": 5
  },
  {
    "id": "f_chia",
    "n": "Semillas de chía",
    "c": "Fibra",
    "u": "cda (12g)",
    "g": 12,
    "k": 58,
    "p": 2,
    "ch": 5,
    "f": 3.7,
    "na": 2
  },
  {
    "id": "f_linaza",
    "n": "Linaza molida",
    "c": "Fibra",
    "u": "cda (10g)",
    "g": 10,
    "k": 53,
    "p": 1.8,
    "ch": 2.9,
    "f": 4.2,
    "na": 3
  },
  {
    "id": "f_pepitas",
    "n": "Semillas de calabaza (pepitas sin sal)",
    "c": "Grasa buena",
    "u": "cda (15g)",
    "g": 15,
    "k": 84,
    "p": 4.5,
    "ch": 1.6,
    "f": 7.3,
    "na": 3
  },
  {
    "id": "f_crema_acida",
    "n": "Crema ácida (referencia)",
    "c": "Grasa",
    "u": "cda (15g)",
    "g": 15,
    "k": 30,
    "p": 0.4,
    "ch": 0.6,
    "f": 3,
    "na": 12
  },
  {
    "id": "f_mayonesa",
    "n": "Mayonesa comercial (referencia)",
    "c": "Grasa",
    "u": "cda (15g)",
    "g": 15,
    "k": 100,
    "p": 0.1,
    "ch": 0.2,
    "f": 11,
    "na": 95
  },
  {
    "id": "f_taco_pollo",
    "n": "Taco de pollo asado (1 tortilla + 50g pollo)",
    "c": "Platillo",
    "u": "taco",
    "g": 85,
    "k": 148,
    "p": 17,
    "ch": 14,
    "f": 2.6,
    "na": 160
  },
  {
    "id": "f_taco_bistec",
    "n": "Taco de bistec taquero",
    "c": "Platillo",
    "u": "taco",
    "g": 85,
    "k": 168,
    "p": 13.5,
    "ch": 13.5,
    "f": 6.5,
    "na": 280
  },
  {
    "id": "f_taco_pastor",
    "n": "Taco al pastor (chico)",
    "c": "Platillo",
    "u": "taco",
    "g": 75,
    "k": 175,
    "p": 10,
    "ch": 14,
    "f": 8.5,
    "na": 340
  },
  {
    "id": "f_taco_suadero",
    "n": "Taco de suadero",
    "c": "Platillo",
    "u": "taco",
    "g": 80,
    "k": 210,
    "p": 11,
    "ch": 13,
    "f": 12.5,
    "na": 320
  },
  {
    "id": "f_taco_canasta",
    "n": "Taco de canasta",
    "c": "Platillo",
    "u": "taco",
    "g": 65,
    "k": 160,
    "p": 4,
    "ch": 17,
    "f": 8.5,
    "na": 290
  },
  {
    "id": "f_quesadilla_comal",
    "n": "Quesadilla al comal (1 tortilla + 30g panela/Oaxaca)",
    "c": "Platillo",
    "u": "pieza",
    "g": 65,
    "k": 155,
    "p": 8,
    "ch": 14.5,
    "f": 7.5,
    "na": 195
  },
  {
    "id": "f_quesadilla_frita",
    "n": "Quesadilla frita de puesto",
    "c": "Platillo",
    "u": "pieza",
    "g": 120,
    "k": 360,
    "p": 11,
    "ch": 32,
    "f": 21,
    "na": 430
  },
  {
    "id": "f_chilaquiles_comal",
    "n": "Chilaquiles ligeros en comal con pollo (sin crema)",
    "c": "Platillo",
    "u": "plato",
    "g": 260,
    "k": 340,
    "p": 32,
    "ch": 34,
    "f": 8,
    "na": 210
  },
  {
    "id": "f_chilaquiles_trad",
    "n": "Chilaquiles tradicionales con crema, queso y pollo",
    "c": "Platillo",
    "u": "plato",
    "g": 320,
    "k": 640,
    "p": 30,
    "ch": 54,
    "f": 33,
    "na": 860
  },
  {
    "id": "f_caldo_pollo",
    "n": "Caldo de pollo desgrasado con verduras y pechuga",
    "c": "Platillo",
    "u": "tazón (450ml)",
    "g": 450,
    "k": 275,
    "p": 34,
    "ch": 18,
    "f": 6,
    "na": 240
  },
  {
    "id": "f_caldo_tlalpeno",
    "n": "Caldo tlalpeño casero (pechuga + garbanzo + verduras)",
    "c": "Platillo",
    "u": "tazón (450ml)",
    "g": 450,
    "k": 360,
    "p": 36,
    "ch": 28,
    "f": 10,
    "na": 310
  },
  {
    "id": "f_ceviche",
    "n": "Ceviche de pescado blanco fresco",
    "c": "Platillo",
    "u": "taza (200g)",
    "g": 200,
    "k": 165,
    "p": 26,
    "ch": 11,
    "f": 2,
    "na": 220
  },
  {
    "id": "f_tinga_pollo",
    "n": "Tinga de pollo ligera (sin aceite extra)",
    "c": "Platillo",
    "u": "taza (160g)",
    "g": 160,
    "k": 215,
    "p": 34,
    "ch": 9,
    "f": 4.5,
    "na": 215
  },
  {
    "id": "f_picadillo_pollo",
    "n": "Picadillo de pollo o pavo con verduras",
    "c": "Platillo",
    "u": "taza (180g)",
    "g": 180,
    "k": 230,
    "p": 28,
    "ch": 14,
    "f": 6.5,
    "na": 240
  },
  {
    "id": "f_albondigas_pollo",
    "n": "Albóndigas de pollo en caldillo de jitomate",
    "c": "Platillo",
    "u": "3 piezas (180g)",
    "g": 180,
    "k": 245,
    "p": 30,
    "ch": 11,
    "f": 8.5,
    "na": 260
  },
  {
    "id": "f_sopa_lentejas",
    "n": "Sopa de lentejas casera con verduras",
    "c": "Platillo",
    "u": "tazón (300ml)",
    "g": 300,
    "k": 195,
    "p": 13,
    "ch": 32,
    "f": 1.8,
    "na": 220
  },
  {
    "id": "f_sopa_verduras",
    "n": "Sopa de verduras casera (sin consomé)",
    "c": "Platillo",
    "u": "tazón (300ml)",
    "g": 300,
    "k": 85,
    "p": 3,
    "ch": 16,
    "f": 1,
    "na": 140
  },
  {
    "id": "f_enfrijoladas",
    "n": "Enfrijoladas ligeras (2 tortillas + panela + frijol olla)",
    "c": "Platillo",
    "u": "orden (2 pzas)",
    "g": 240,
    "k": 335,
    "p": 18,
    "ch": 46,
    "f": 8.5,
    "na": 290
  },
  {
    "id": "f_huevo_mexicana",
    "n": "Huevo a la mexicana (2 huevos + jitomate + 1 cdita aceite)",
    "c": "Platillo",
    "u": "porción",
    "g": 180,
    "k": 210,
    "p": 13.5,
    "ch": 6,
    "f": 14.5,
    "na": 165
  },
  {
    "id": "f_tamal",
    "n": "Tamal verde/rojo (referencia)",
    "c": "Platillo",
    "u": "pieza (180g)",
    "g": 180,
    "k": 390,
    "p": 10,
    "ch": 46,
    "f": 18,
    "na": 620
  },
  {
    "id": "f_gordita",
    "n": "Gordita de chicharrón frita (referencia)",
    "c": "Platillo",
    "u": "pieza (150g)",
    "g": 150,
    "k": 430,
    "p": 13,
    "ch": 42,
    "f": 23,
    "na": 590
  },
  {
    "id": "f_gelatina_light",
    "n": "Gelatina sin azúcar",
    "c": "Snack",
    "u": "vaso (150g)",
    "g": 150,
    "k": 10,
    "p": 1.5,
    "ch": 0.5,
    "f": 0,
    "na": 55
  },
  {
    "id": "f_salsa_casera",
    "n": "Salsa verde o roja casera sin aceite",
    "c": "Salsa",
    "u": "2 cdas (30g)",
    "g": 30,
    "k": 10,
    "p": 0.4,
    "ch": 2,
    "f": 0.1,
    "na": 15
  },
  {
    "id": "f_guacamole",
    "n": "Guacamole natural",
    "c": "Salsa",
    "u": "2 cdas (35g)",
    "g": 35,
    "k": 55,
    "p": 0.7,
    "ch": 3,
    "f": 4.8,
    "na": 18
  },
  {
    "id": "f_miel",
    "n": "Miel de abeja (referencia)",
    "c": "Extra",
    "u": "cdita (7g)",
    "g": 7,
    "k": 21,
    "p": 0,
    "ch": 5.8,
    "f": 0,
    "na": 0
  },
  {
    "id": "f_cacao",
    "n": "Cacao puro en polvo sin azúcar",
    "c": "Extra",
    "u": "cda (6g)",
    "g": 6,
    "k": 14,
    "p": 1.2,
    "ch": 3.4,
    "f": 0.8,
    "na": 1
  },
  {
    "id": "f_claras_liq",
    "n": "Claras de huevo líquidas (envase)",
    "c": "Proteína",
    "u": "½ taza (120g)",
    "g": 120,
    "k": 60,
    "p": 13,
    "ch": 0.8,
    "f": 0,
    "na": 199
  },
  {
    "id": "f_pollo_rostizado",
    "n": "Pollo rostizado (pechuga sin piel)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 180,
    "p": 29,
    "ch": 0,
    "f": 6.5,
    "na": 380
  },
  {
    "id": "f_pollo_empanizado",
    "n": "Milanesa de pollo empanizada (referencia)",
    "c": "Proteína",
    "u": "pieza (130g)",
    "g": 130,
    "k": 320,
    "p": 28,
    "ch": 18,
    "f": 15,
    "na": 540
  },
  {
    "id": "f_carne_asada",
    "n": "Carne asada de res (diezmillo/sirloin)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 235,
    "p": 26,
    "ch": 0,
    "f": 14,
    "na": 180
  },
  {
    "id": "f_proteina_veg",
    "n": "Proteína vegetal en polvo (sin azúcar)",
    "c": "Proteína",
    "u": "scoop (32g)",
    "g": 32,
    "k": 125,
    "p": 22,
    "ch": 4,
    "f": 2,
    "na": 180
  },
  {
    "id": "f_barra_prot",
    "n": "Barrita de proteína (baja en azúcar)",
    "c": "Snack",
    "u": "pieza (60g)",
    "g": 60,
    "k": 200,
    "p": 20,
    "ch": 21,
    "f": 7,
    "na": 195
  },
  {
    "id": "f_queso_fresco",
    "n": "Queso fresco bajo en grasa",
    "c": "Proteína",
    "u": "rebanada (40g)",
    "g": 40,
    "k": 96,
    "p": 7,
    "ch": 1,
    "f": 7,
    "na": 185
  },
  {
    "id": "f_queso_manchego",
    "n": "Queso manchego (referencia)",
    "c": "Proteína",
    "u": "rebanada (30g)",
    "g": 30,
    "k": 115,
    "p": 7.5,
    "ch": 0.5,
    "f": 9.2,
    "na": 215
  },
  {
    "id": "f_queso_mozzarella",
    "n": "Queso mozzarella ligero",
    "c": "Proteína",
    "u": "porción (30g)",
    "g": 30,
    "k": 85,
    "p": 7.2,
    "ch": 1,
    "f": 5.5,
    "na": 175
  },
  {
    "id": "f_sardinas",
    "n": "Sardinas en salsa de tomate (escurridas)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 185,
    "p": 21,
    "ch": 1,
    "f": 10.5,
    "na": 410
  },
  {
    "id": "f_atun_agua",
    "n": "Atún en agua escurrido (1 lata)",
    "c": "Proteína",
    "u": "lata (100g)",
    "g": 100,
    "k": 116,
    "p": 25.5,
    "ch": 0,
    "f": 0.8,
    "na": 290
  },
  {
    "id": "f_leche_deslact",
    "n": "Leche deslactosada light",
    "c": "Lácteo",
    "u": "taza (240ml)",
    "g": 240,
    "k": 92,
    "p": 8,
    "ch": 12,
    "f": 1.2,
    "na": 105
  },
  {
    "id": "f_leche_soya",
    "n": "Bebida de soya sin azúcar",
    "c": "Lácteo",
    "u": "taza (240ml)",
    "g": 240,
    "k": 80,
    "p": 7,
    "ch": 4,
    "f": 4,
    "na": 95
  },
  {
    "id": "f_yogur_bebible",
    "n": "Yogur bebible natural sin azúcar",
    "c": "Lácteo",
    "u": "botella (220g)",
    "g": 220,
    "k": 115,
    "p": 9,
    "ch": 12,
    "f": 3,
    "na": 95
  },
  {
    "id": "f_cafe_leche",
    "n": "Café con leche light (sin azúcar)",
    "c": "Bebida",
    "u": "taza (260ml)",
    "g": 260,
    "k": 45,
    "p": 4,
    "ch": 6,
    "f": 0.4,
    "na": 55
  },
  {
    "id": "f_electrolitos",
    "n": "Suero / Electrolitos sin azúcar",
    "c": "Bebida",
    "u": "botella (625ml)",
    "g": 625,
    "k": 0,
    "p": 0,
    "ch": 0,
    "f": 0,
    "na": 320
  },
  {
    "id": "f_horchata",
    "n": "Agua de horchata (referencia)",
    "c": "Bebida",
    "u": "vaso (300ml)",
    "g": 300,
    "k": 185,
    "p": 2,
    "ch": 38,
    "f": 3,
    "na": 35
  },
  {
    "id": "f_jugo_naranja",
    "n": "Jugo de naranja natural (referencia)",
    "c": "Bebida",
    "u": "vaso (250ml)",
    "g": 250,
    "k": 112,
    "p": 1.7,
    "ch": 26,
    "f": 0.5,
    "na": 3
  },
  {
    "id": "f_tortilla_harina",
    "n": "Tortilla de harina integral (referencia)",
    "c": "Carbohidrato",
    "u": "pieza (35g)",
    "g": 35,
    "k": 105,
    "p": 3,
    "ch": 18,
    "f": 2.5,
    "na": 210
  },
  {
    "id": "f_pan_pita",
    "n": "Pan pita integral (referencia)",
    "c": "Carbohidrato",
    "u": "pieza (55g)",
    "g": 55,
    "k": 145,
    "p": 5.5,
    "ch": 29,
    "f": 1.2,
    "na": 265
  },
  {
    "id": "f_pan_tostado",
    "n": "Pan tostado integral (referencia)",
    "c": "Carbohidrato",
    "u": "pieza (16g)",
    "g": 16,
    "k": 62,
    "p": 2.2,
    "ch": 11.5,
    "f": 0.9,
    "na": 85
  },
  {
    "id": "f_platano_macho",
    "n": "Plátano macho cocido o asado",
    "c": "Carbohidrato",
    "u": "½ pieza (90g)",
    "g": 90,
    "k": 110,
    "p": 1.1,
    "ch": 28,
    "f": 0.3,
    "na": 4
  },
  {
    "id": "f_galletas_marias",
    "n": "Galletas Marías (referencia)",
    "c": "Snack",
    "u": "5 piezas (25g)",
    "g": 25,
    "k": 110,
    "p": 2,
    "ch": 19.5,
    "f": 2.5,
    "na": 105
  },
  {
    "id": "f_hotcake_avena",
    "n": "Hotcake de avena casero (sin miel)",
    "c": "Carbohidrato",
    "u": "pieza (65g)",
    "g": 65,
    "k": 115,
    "p": 6.5,
    "ch": 16,
    "f": 2.5,
    "na": 115
  },
  {
    "id": "f_granola",
    "n": "Granola baja en azúcar",
    "c": "Carbohidrato",
    "u": "¼ taza (30g)",
    "g": 30,
    "k": 135,
    "p": 3.5,
    "ch": 18,
    "f": 5.5,
    "na": 35
  },
  {
    "id": "f_chocolate_amargo",
    "n": "Chocolate amargo 70%+ cacao",
    "c": "Snack",
    "u": "2 cuadritos (15g)",
    "g": 15,
    "k": 88,
    "p": 1.2,
    "ch": 6.5,
    "f": 6.5,
    "na": 3
  },
  {
    "id": "f_crema_almendra",
    "n": "Crema de almendra 100% natural",
    "c": "Grasa buena",
    "u": "cda (16g)",
    "g": 16,
    "k": 98,
    "p": 3.4,
    "ch": 3,
    "f": 8.8,
    "na": 2
  },
  {
    "id": "f_mantequilla",
    "n": "Mantequilla natural",
    "c": "Grasa",
    "u": "cdita (5g)",
    "g": 5,
    "k": 36,
    "p": 0,
    "ch": 0,
    "f": 4.1,
    "na": 32
  },
  {
    "id": "f_ajonjoli",
    "n": "Ajonjolí tostado",
    "c": "Grasa buena",
    "u": "cda (9g)",
    "g": 9,
    "k": 52,
    "p": 1.6,
    "ch": 2.1,
    "f": 4.5,
    "na": 1
  },
  {
    "id": "f_ranch",
    "n": "Aderezo Ranch / César (referencia)",
    "c": "Salsa",
    "u": "cda (15ml)",
    "g": 15,
    "k": 73,
    "p": 0.3,
    "ch": 1,
    "f": 7.5,
    "na": 165
  },
  {
    "id": "f_pozole_pollo",
    "n": "Pozole rojo/blanco de pollo (tazón mediano)",
    "c": "Platillo",
    "u": "tazón (450ml)",
    "g": 450,
    "k": 340,
    "p": 31,
    "ch": 38,
    "f": 6.5,
    "na": 680
  },
  {
    "id": "f_caldo_res",
    "n": "Caldo de res con verduras (desgrasado)",
    "c": "Platillo",
    "u": "tazón (450ml)",
    "g": 450,
    "k": 310,
    "p": 28,
    "ch": 24,
    "f": 11,
    "na": 360
  },
  {
    "id": "f_tacos_barbacoa",
    "n": "Taco de barbacoa (maciza, 1 tortilla)",
    "c": "Platillo",
    "u": "taco",
    "g": 85,
    "k": 185,
    "p": 15,
    "ch": 13.5,
    "f": 7.5,
    "na": 310
  },
  {
    "id": "f_tacos_carnitas",
    "n": "Taco de carnitas (maciza)",
    "c": "Platillo",
    "u": "taco",
    "g": 85,
    "k": 220,
    "p": 14,
    "ch": 13.5,
    "f": 12,
    "na": 330
  },
  {
    "id": "f_tacos_dorados",
    "n": "Taco dorado de pollo (frito)",
    "c": "Platillo",
    "u": "pieza",
    "g": 70,
    "k": 175,
    "p": 10,
    "ch": 14,
    "f": 8.5,
    "na": 270
  },
  {
    "id": "f_mollete",
    "n": "Mollete (½ bolillo + frijol + queso)",
    "c": "Platillo",
    "u": "pieza",
    "g": 120,
    "k": 275,
    "p": 12,
    "ch": 34,
    "f": 10,
    "na": 520
  },
  {
    "id": "f_sincronizada",
    "n": "Sincronizada (2 tortillas + jamón + queso)",
    "c": "Platillo",
    "u": "pieza",
    "g": 130,
    "k": 320,
    "p": 18,
    "ch": 34,
    "f": 12,
    "na": 620
  },
  {
    "id": "f_hamburguesa",
    "n": "Hamburguesa sencilla (referencia)",
    "c": "Platillo",
    "u": "pieza",
    "g": 210,
    "k": 490,
    "p": 26,
    "ch": 42,
    "f": 24,
    "na": 890
  },
  {
    "id": "f_pizza",
    "n": "Rebanada de pizza de pepperoni (referencia)",
    "c": "Platillo",
    "u": "rebanada",
    "g": 110,
    "k": 295,
    "p": 12,
    "ch": 34,
    "f": 12,
    "na": 640
  },
  {
    "id": "f_ensalada_cesar_pollo",
    "n": "Ensalada César con pollo asado (aderezo aparte)",
    "c": "Platillo",
    "u": "plato (300g)",
    "g": 300,
    "k": 345,
    "p": 36,
    "ch": 14,
    "f": 16,
    "na": 420
  },
  {
    "id": "f_huevo_estrellado",
    "n": "Huevo estrellado (con ½ cdita aceite)",
    "c": "Platillo",
    "u": "pieza",
    "g": 53,
    "k": 94,
    "p": 6.3,
    "ch": 0.4,
    "f": 7.3,
    "na": 72
  },
  {
    "id": "f_arroz_crudo",
    "n": "Arroz blanco crudo (en seco)",
    "c": "Carbohidrato",
    "u": "100 g",
    "g": 100,
    "k": 365,
    "p": 7.1,
    "ch": 80.0,
    "f": 0.7,
    "na": 5,
    "state": "crudo",
    "pairId": "f_arroz_blanco"
  },
  {
    "id": "f_arroz_int_crudo",
    "n": "Arroz integral crudo (en seco)",
    "c": "Carbohidrato",
    "u": "100 g",
    "g": 100,
    "k": 367,
    "p": 7.5,
    "ch": 76.2,
    "f": 3.2,
    "na": 5,
    "state": "crudo",
    "pairId": "f_arroz_integral"
  },
  {
    "id": "f_res_cruda",
    "n": "Bistec / pulpa de res magra cruda",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 143,
    "p": 21.4,
    "ch": 0,
    "f": 5.7,
    "na": 60,
    "state": "crudo",
    "pairId": "f_bistec_res"
  },
  {
    "id": "f_pescado_crudo",
    "n": "Filete de pescado blanco crudo",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 96,
    "p": 20.1,
    "ch": 0,
    "f": 1.7,
    "na": 52,
    "state": "crudo",
    "pairId": "f_pescado_blanco"
  },
  {
    "id": "f_pavo_crudo",
    "n": "Pechuga de pavo cruda",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 111,
    "p": 23.7,
    "ch": 0,
    "f": 1.5,
    "na": 48,
    "state": "crudo",
    "pairId": "f_pavo_pechuga"
  },
  {
    "id": "f_pasta_cruda",
    "n": "Pasta seca cruda (espagueti/fideo)",
    "c": "Carbohidrato",
    "u": "100 g",
    "g": 100,
    "k": 371,
    "p": 13.0,
    "ch": 74.7,
    "f": 1.5,
    "na": 6,
    "state": "crudo",
    "pairId": "f_pasta"
  },
  {
    "id": "f_frijol_crudo",
    "n": "Frijol seco crudo",
    "c": "Leguminosa",
    "u": "100 g",
    "g": 100,
    "k": 341,
    "p": 21.6,
    "ch": 62.4,
    "f": 1.4,
    "na": 12,
    "state": "crudo",
    "pairId": "f_frijol_olla"
  },
  {
    "id": "f_lenteja_cruda",
    "n": "Lenteja seca cruda",
    "c": "Leguminosa",
    "u": "100 g",
    "g": 100,
    "k": 352,
    "p": 24.6,
    "ch": 63.4,
    "f": 1.1,
    "na": 6,
    "state": "crudo",
    "pairId": "f_lentejas"
  },
  {
    "id": "f_papa_cruda",
    "n": "Papa cruda (con cáscara)",
    "c": "Carbohidrato",
    "u": "100 g",
    "g": 100,
    "k": 77,
    "p": 2.0,
    "ch": 17.5,
    "f": 0.1,
    "na": 6,
    "state": "crudo",
    "pairId": "f_papa"
  },
  {
    "id": "f_sal_pizca",
    "n": "Sal de mesa (¼ cdita / pizca)",
    "c": "Extra",
    "u": "¼ cdita (1.5g)",
    "g": 1.5,
    "k": 0,
    "p": 0,
    "ch": 0,
    "f": 0,
    "na": 580
  },
  {
    "id": "f_consome_pollo",
    "n": "Consomé de pollo en polvo (referencia)",
    "c": "Extra",
    "u": "cdita (5g)",
    "g": 5,
    "k": 12,
    "p": 0.4,
    "ch": 1.4,
    "f": 0.5,
    "na": 1100
  },
  {
    "id": "f_salsa_soya",
    "n": "Salsa de soya regular (referencia)",
    "c": "Salsa",
    "u": "cda (15ml)",
    "g": 15,
    "k": 9,
    "p": 1.3,
    "ch": 0.8,
    "f": 0,
    "na": 879
  },
  {
    "id": "f_salsa_valentina",
    "n": "Salsa picante embotellada (Valentina/similar)",
    "c": "Salsa",
    "u": "cda (15g)",
    "g": 15,
    "k": 5,
    "p": 0,
    "ch": 1.0,
    "f": 0,
    "na": 310
  },
  {
    "id": "f_tajin",
    "n": "Chile en polvo con sal (Tajín/Miguelito)",
    "c": "Extra",
    "u": "cdita (3g)",
    "g": 3,
    "k": 5,
    "p": 0,
    "ch": 1.0,
    "f": 0,
    "na": 570
  },
  {
    "id": "f_cecina",
    "n": "Cecina de res asada (salada)",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 210,
    "p": 28,
    "ch": 0,
    "f": 10,
    "na": 850
  },
  {
    "id": "f_chicharron_prensado",
    "n": "Chicharrón prensado guisado",
    "c": "Proteína",
    "u": "100 g",
    "g": 100,
    "k": 380,
    "p": 22,
    "ch": 2,
    "f": 31,
    "na": 780
  },
  {
    "id": "f_chorizo",
    "n": "Chorizo / longaniza cocida (referencia)",
    "c": "Proteína",
    "u": "porción (50g)",
    "g": 50,
    "k": 225,
    "p": 11,
    "ch": 1,
    "f": 19.5,
    "na": 620
  },
  {
    "id": "f_sope",
    "n": "Sope sencillo (masa + frijol + queso)",
    "c": "Platillo",
    "u": "pieza (110g)",
    "g": 110,
    "k": 245,
    "p": 8,
    "ch": 30,
    "f": 10,
    "na": 380
  },
  {
    "id": "f_tlacoyo",
    "n": "Tlacoyo al comal (frijol o requesón)",
    "c": "Platillo",
    "u": "pieza (130g)",
    "g": 130,
    "k": 240,
    "p": 10,
    "ch": 38,
    "f": 5,
    "na": 310
  },
  {
    "id": "f_torta_basica",
    "n": "Torta sencilla (telera + proteína + aguacate)",
    "c": "Platillo",
    "u": "pieza (240g)",
    "g": 240,
    "k": 520,
    "p": 24,
    "ch": 56,
    "f": 22,
    "na": 1080
  }
];

export const FOOD_CATEGORIES = ['Todos', 'Mis alimentos', 'Proteína', 'Carbohidrato', 'Verdura', 'Fruta', 'Lácteo', 'Grasa buena', 'Leguminosa', 'Platillo', 'Snack', 'Bebida', 'Salsa', 'Extra'];

export const COOKING_OIL_OPTS = [
  { id: 'none',     label: 'Sin grasa',    short: 'Sin aceite', kcal: 0,   fat: 0 },
  { id: 'spray',    label: 'Spray',        short: 'Spray',      kcal: 10,  fat: 1 },
  { id: 'half_tsp', label: '½ cdita',      short: '½ cdita ac.', kcal: 22, fat: 2.5 },
  { id: 'one_tsp',  label: '1 cdita',      short: '1 cdita ac.', kcal: 45, fat: 5 },
  { id: 'one_tbsp', label: '1 cda',        short: '1 cda ac.',   kcal: 120, fat: 13.5 }
];

export const COOKING_SALT_OPTS = [
  { id: 'none',     label: 'Sin sal',      short: '',           na: 0 },
  { id: 'pinch',    label: 'Pizca (¼ cdita)', short: '+pizca sal', na: 580 },
  { id: 'half_tsp', label: '½ cdita sal',  short: '+½ cdita sal', na: 1150 },
  { id: 'consome',  label: 'Consomé/Soya', short: '+consomé',   na: 950 }
];

const FOOD_SYNONYMS = {
  yogurt: 'yogur',
  yoghurt: 'yogur',
  huevos: 'huevo',
  claras: 'clara',
  tortillas: 'tortilla',
  tostadas: 'tostada',
  frijol: 'frijoles',
  lenteja: 'lentejas',
  garbanzos: 'garbanzo',
  manzanas: 'manzana',
  platanos: 'platano',
  banana: 'platano',
  palta: 'aguacate',
  batata: 'camote',
  calabacitas: 'calabacita',
  calabaza: 'calabacita',
  nopales: 'nopal',
  espinacas: 'espinaca',
  champinon: 'champinones',
  tomate: 'jitomate',
  prote: 'proteina',
  licuado: 'whey',
  carne: 'bistec',
  tacos: 'taco',
  quesadillas: 'quesadilla',
  almendra: 'almendras',
  nuez: 'nueces',
  cacahuates: 'cacahuate',
  fresa: 'fresas',
  uva: 'uvas',
  sodio: 'sal',
  knorr: 'consome',
  maggi: 'soya',
  cruda: 'crudo',
  seco: 'crudo',
  seca: 'crudo'
};

export function findFoodById(id, customFoods = []) {
  return (customFoods || []).find(f => f.id === id) || FOODS_DB.find(f => f.id === id) || null;
}

export function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const SEARCH_STOPWORDS = new Set([
  'de', 'del', 'con', 'sin', 'y', 'e', 'o', 'u', 'en', 'al', 'a', 'por', 'para',
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'mi', 'mis', 'me', 'comi',
  'desayune', 'cene', 'tome', 'pieza', 'piezas', 'pza', 'pzas', 'plato', 'orden', 'taza', 'tazas'
]);

function extractMealTokens(str) {
  return normalizeText(str)
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t && !/^\d+(\.\d+)?$/.test(t) && !SEARCH_STOPWORDS.has(t));
}

function tokenMatchesHay(t, hay) {
  if (hay.includes(t)) return true;
  const syn = FOOD_SYNONYMS[t];
  if (syn && hay.includes(syn)) return true;
  if (t.length > 4 && t.endsWith('es') && hay.includes(t.slice(0, -2))) return true;
  if (t.length > 3 && t.endsWith('s') && hay.includes(t.slice(0, -1))) return true;
  return false;
}

export function searchFoods(query, cat = 'Todos', customFoods = [], freqMap = {}) {
  const all = [
    ...(Array.isArray(customFoods) ? customFoods.map(f => ({ ...f, isCustom: true })) : []),
    ...FOODS_DB
  ];
  const q = normalizeText(query).trim();
  const rawTerms = extractMealTokens(q);

  const byCat = all.filter(f => {
    if (cat === 'Mis alimentos') return Boolean(f.isCustom);
    if (cat && cat !== 'Todos' && f.c !== cat) return false;
    return true;
  });

  if (!rawTerms.length) {
    return byCat.sort((a, b) => (Number(freqMap?.[b.id]) || 0) - (Number(freqMap?.[a.id]) || 0));
  }

  let filtered = byCat.filter(f => {
    const hay = normalizeText(f.n + ' ' + f.c + ' ' + f.u + ' ' + (f.state || ''));
    return rawTerms.every(t => tokenMatchesHay(t, hay));
  });

  // Si escribió una frase compuesta (ej. "1 gordita de chicharrón con cecina"), muestra coincidencias parciales ordenadas por relevancia
  if (!filtered.length && rawTerms.length > 1) {
    const scored = byCat.map(f => {
      const hay = normalizeText(f.n + ' ' + f.c + ' ' + f.u + ' ' + (f.state || ''));
      const hits = rawTerms.reduce((acc, t) => acc + (tokenMatchesHay(t, hay) ? 1 : 0), 0);
      return { f, hits };
    }).filter(x => x.hits > 0);
    scored.sort((a, b) => b.hits - a.hits || ((Number(freqMap?.[b.f.id]) || 0) - (Number(freqMap?.[a.f.id]) || 0)));
    return scored.map(x => x.f);
  }

  filtered.sort((a, b) => {
    const freqA = Number(freqMap?.[a.id]) || 0;
    const freqB = Number(freqMap?.[b.id]) || 0;
    const na = normalizeText(a.n);
    const nb = normalizeText(b.n);
    const startsA = na.startsWith(rawTerms[0]) ? 1 : 0;
    const startsB = nb.startsWith(rawTerms[0]) ? 1 : 0;
    if (startsA !== startsB) return startsB - startsA;
    if (freqA !== freqB) return freqB - freqA;
    if (Boolean(a.isCustom) !== Boolean(b.isCustom)) return a.isCustom ? -1 : 1;
    return 0;
  });

  return filtered;
}

// Pre-filtra solo los candidatos del catálogo relevantes al texto del usuario (evita que la IA alucine alimentos no mencionados)
export function filterCatalogForMealText(text, customFoods = [], maxItems = 22) {
  const all = [
    ...(Array.isArray(customFoods) ? customFoods.map(f => ({ ...f, isCustom: true })) : []),
    ...FOODS_DB
  ];
  const tokens = extractMealTokens(text);
  if (!tokens.length) return [];

  const scored = [];
  all.forEach(f => {
    const nameNorm = normalizeText(f.n);
    const hay = nameNorm + ' ' + normalizeText(f.c + ' ' + (f.state || ''));
    let score = 0;
    tokens.forEach(t => {
      if (t.length < 3) return;
      if (tokenMatchesHay(t, nameNorm)) score += 3;
      else if (tokenMatchesHay(t, hay)) score += 1;
    });
    if (score > 0) scored.push({ f, score });
  });

  scored.sort((a, b) => b.score - a.score);
  const picked = scored.slice(0, maxItems).map(x => x.f);
  // Si el usuario mencionó frito/guisado/aceite/sal, asegura incluir f_aceite_cdita o f_sal_pizca
  const normAll = normalizeText(text);
  if (/(aceite|guisad|revuelt|estrellad|frit|dorad|mantequilla)/.test(normAll)) {
    const oil = all.find(f => f.id === 'f_aceite_cdita');
    if (oil && !picked.some(p => p.id === oil.id)) picked.push(oil);
  }
  if (/(sal|consome|soya|maggi|tajin|valentina)/.test(normAll)) {
    ['f_sal_pizca', 'f_consome_pollo', 'f_salsa_soya', 'f_salsa_valentina', 'f_tajin'].forEach(id => {
      const it = all.find(f => f.id === id);
      if (it && !picked.some(p => p.id === it.id)) picked.push(it);
    });
  }
  return picked.map(f => ({ id: f.id, n: f.n, u: f.u }));
}

export function computeAtwaterKcal(prot, carbs, fat) {
  const p = Math.max(0, Number(prot) || 0);
  const c = Math.max(0, Number(carbs) || 0);
  const f = Math.max(0, Number(fat) || 0);
  return Math.round(p * 4 + c * 4 + f * 9);
}

export function getOilOpt(id) {
  return COOKING_OIL_OPTS.find(o => o.id === id) || COOKING_OIL_OPTS[0];
}

export function getSaltOpt(id) {
  return COOKING_SALT_OPTS.find(o => o.id === id) || COOKING_SALT_OPTS[0];
}

export function computeFoodMacros(food, amount, mode = 'unit', oilOptId = 'none', saltOptId = 'none') {
  const val = Math.max(0, Number(amount) || 0);
  const ratio = mode === 'grams' ? (val / Math.max(0.1, Number(food.g) || 100)) : val;
  const oil = getOilOpt(oilOptId);
  const salt = getSaltOpt(saltOptId);

  const rawKcal = (Number(food.k) || 0) * ratio + oil.kcal;
  const rawProt = (Number(food.p) || 0) * ratio;
  const rawCarbs = (Number(food.ch) || 0) * ratio;
  const rawFat = (Number(food.f) || 0) * ratio + oil.fat;
  const rawNa = (Number(food.na) || 0) * ratio + salt.na;

  return {
    rawKcal,
    rawProt,
    rawCarbs,
    rawFat,
    rawNa,
    kcal: Math.round(rawKcal),
    prot: Math.round(rawProt * 10) / 10,
    carbs: Math.round(rawCarbs * 10) / 10,
    fat: Math.round(rawFat * 10) / 10,
    sodium: Math.round(rawNa)
  };
}
