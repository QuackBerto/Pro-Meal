// Calculadora personalizada de calorías, macros, agua y objetivos de gym · NutriPlan Pro v15.0

export const NUTRITION_GOALS = [
  { id: 'fat_loss', label: 'Bajar grasa', sub: 'Déficit moderado cuidando músculo', delta: -450, protPerKg: 1.8, fatPerKg: 0.8 },
  { id: 'recomp', label: 'Recomposición', sub: 'Bajar grasa y ganar músculo a la vez', delta: -200, protPerKg: 2.0, fatPerKg: 0.8 },
  { id: 'maintain', label: 'Mantener y salud', sub: 'Peso estable y mejores hábitos', delta: 0, protPerKg: 1.6, fatPerKg: 0.85 },
  { id: 'muscle_gain', label: 'Ganar masa muscular', sub: 'Superávit limpio para hipertrofia', delta: 250, protPerKg: 1.9, fatPerKg: 0.9 }
];

export const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentario', sub: 'Oficina o sentado la mayor parte del día', mult: 1.2 },
  { id: 'light', label: 'Ligero', sub: 'Caminatas cortas o trabajo de pie', mult: 1.375 },
  { id: 'moderate', label: 'Moderado', sub: 'Activo diario + 3-4 días de ejercicio', mult: 1.55 },
  { id: 'active', label: 'Muy activo', sub: 'Trabajo físico o entreno intenso 5-6 días', mult: 1.725 }
];

export const GYM_GOALS = [
  { id: 'bajar_grasa', label: 'Bajar grasa y tonificar', desc: 'Fuerza metabólica + conservación muscular' },
  { id: 'hipertrofia', label: 'Ganar masa muscular', desc: 'Volumen moderado-alto para hipertrofia' },
  { id: 'fuerza', label: 'Ganar fuerza general', desc: 'Ejercicios básicos con progresión de carga' },
  { id: 'gluteo_pierna', label: 'Enfoque Glúteo y Pierna', desc: 'Prioridad tren inferior con balance superior' },
  { id: 'tren_superior', label: 'Enfoque Tren Superior', desc: 'Prioridad espalda, pecho, hombros y brazos' },
  { id: 'salud', label: 'Salud, postura y condición', desc: 'Movilidad, fuerza base y prevención de lesiones' }
];

export const DIET_PREF_OPTIONS = [
  'Sin azúcar añadida',
  'Bajo en sodio',
  'Sin pan / harinas refinadas',
  'Sin atún',
  'Reducir carnes rojas',
  'Sin lácteos',
  'Vegetariano'
];

export function getGymGoalLabel(id) {
  const found = GYM_GOALS.find(g => g.id === id);
  return found ? found.label : 'Bajar grasa y tonificar';
}

export function getNutritionGoalLabel(id) {
  const found = NUTRITION_GOALS.find(g => g.id === id);
  return found ? found.label : 'Bajar grasa';
}

export function calculatePersonalizedPlan(input) {
  const sex = input.sex === 'F' ? 'F' : 'M';
  const age = Math.max(14, Math.min(95, Number(input.age) || 26));
  const heightCm = Math.max(120, Math.min(230, Number(input.heightCm) || 170));
  const weightKg = Math.max(35, Math.min(250, Number(input.weightKg) || 75));
  const goalWeight = Math.max(35, Math.min(250, Number(input.goalWeight) || weightKg));

  const actObj = ACTIVITY_LEVELS.find(a => a.id === input.activityLevel) || ACTIVITY_LEVELS[1];
  const goalObj = NUTRITION_GOALS.find(g => g.id === input.goalType) || NUTRITION_GOALS[0];

  // Fórmula Mifflin-St Jeor
  const bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + (sex === 'M' ? 5 : -161);
  const tdee = Math.round(bmr * actObj.mult);

  const minSafeKcal = sex === 'M' ? 1500 : 1300;
  const kcalGoal = Math.max(minSafeKcal, Math.round((tdee + goalObj.delta) / 10) * 10);

  // Peso de referencia para proteína (evita exagerar si hay sobrepeso importante)
  const refWeight = goalObj.id === 'fat_loss'
    ? Math.min(weightKg, Math.max(goalWeight, weightKg * 0.88))
    : weightKg;

  const protGoal = Math.max(70, Math.min(240, Math.round(refWeight * goalObj.protPerKg)));
  const fatGoal = Math.max(40, Math.min(110, Math.round(refWeight * goalObj.fatPerKg)));
  const remKcalForCarbs = Math.max(200, kcalGoal - (protGoal * 4) - (fatGoal * 9));
  const carbsGoal = Math.round(remKcalForCarbs / 4);

  // Agua base: ~35 ml por kg (mín 2000 ml, máx 4000 ml, redondeado a 100 ml)
  const waterGoal = Math.max(2000, Math.min(4000, Math.round((weightKg * 35) / 100) * 100));
  const gymDays = Math.max(0, Math.min(6, Number(input.gymWeeklyGoal) ?? 4));
  const gymWaterBonus = gymDays > 0 ? 500 : 0;
  const prefs = Array.isArray(input.dietPrefs) ? input.dietPrefs : [];
  const lowSodium = prefs.some(p => String(p).toLowerCase().includes('sodio'));
  const sodiumGoal = lowSodium ? 1500 : 2000;

  return {
    bmr: Math.round(bmr),
    tdee,
    kcalGoal,
    protGoal,
    carbsGoal,
    fatGoal,
    waterGoal,
    sodiumGoal,
    gymWaterBonus
  };
}

export function buildUserAiProfileSummary(u) {
  if (!u) return '';
  const parts = [];
  if (u.sex) parts.push(u.sex === 'F' ? 'Mujer' : 'Hombre');
  if (u.age) parts.push(`${u.age} años`);
  if (u.heightCm) parts.push(`${u.heightCm} cm`);
  if (u.startWeight) parts.push(`peso ref ${u.startWeight} kg (meta ${u.goalWeight || u.startWeight} kg)`);
  parts.push(`Objetivo nutricional: ${getNutritionGoalLabel(u.goalType)}`);
  parts.push(`Meta diaria: ${u.kcalGoal} kcal, ${u.protGoal || 130}g prot, máx ${u.sodiumGoal || 1500} mg sodio`);
  if (Array.isArray(u.dietPrefs) && u.dietPrefs.length) {
    parts.push(`Restricciones/preferencias: ${u.dietPrefs.join(', ')}`);
  }
  if (u.dietNotes) parts.push(`Notas comida: ${u.dietNotes}`);
  return parts.join('. ');
}
