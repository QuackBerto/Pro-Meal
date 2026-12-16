// Módulo Gym Minimalista · NutriPlan Pro v12.0
// Rutinas editables, memoria "Última vez", PRs, sustitutos "Máquina ocupada" y pre-entreno

export const DEFAULT_GYM_ROUTINE = [
  {
    id: 'd1',
    name: 'Día 1 · Empuje',
    focus: 'Pecho, Hombro y Tríceps',
    exercises: [
      { id: 'ex_press_pecho', name: 'Press de pecho en máquina', muscle: 'Pecho', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_press_incl', name: 'Press inclinado con mancuernas', muscle: 'Pecho', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_press_hombro', name: 'Press de hombro en máquina o mancuernas', muscle: 'Hombro', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_elev_lat', name: 'Elevaciones laterales con mancuernas', muscle: 'Hombro', sets: 3, targetReps: '12-15', restSec: 60 },
      { id: 'ex_triceps_polea', name: 'Extensión de tríceps en polea', muscle: 'Tríceps', sets: 3, targetReps: '12-15', restSec: 60 }
    ]
  },
  {
    id: 'd2',
    name: 'Día 2 · Jalón',
    focus: 'Espalda y Bíceps',
    exercises: [
      { id: 'ex_jalon_pecho', name: 'Jalón al pecho en polea', muscle: 'Espalda', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_remo_maquina', name: 'Remo sentado en máquina o polea', muscle: 'Espalda', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_remo_manc', name: 'Remo con mancuerna a una mano', muscle: 'Espalda', sets: 3, targetReps: '10-12', restSec: 75 },
      { id: 'ex_facepull', name: 'Face pull en polea (hombro posterior)', muscle: 'Hombro', sets: 3, targetReps: '12-15', restSec: 60 },
      { id: 'ex_curl_biceps', name: 'Curl de bíceps con mancuernas', muscle: 'Bíceps', sets: 3, targetReps: '10-12', restSec: 60 }
    ]
  },
  {
    id: 'd3',
    name: 'Día 3 · Pierna',
    focus: 'Cuádriceps, Femoral, Glúteo y Core',
    exercises: [
      { id: 'ex_prensa', name: 'Prensa de piernas inclinada', muscle: 'Pierna', sets: 4, targetReps: '10-12', restSec: 120 },
      { id: 'ex_ext_cuad', name: 'Extensión de cuádriceps en máquina', muscle: 'Pierna', sets: 3, targetReps: '12-15', restSec: 75 },
      { id: 'ex_curl_fem', name: 'Curl femoral acostado o sentado', muscle: 'Pierna', sets: 3, targetReps: '12-15', restSec: 75 },
      { id: 'ex_pantorrilla', name: 'Elevación de talones (pantorrilla)', muscle: 'Pierna', sets: 3, targetReps: '15-20', restSec: 60 },
      { id: 'ex_plancha', name: 'Plancha abdominal (segundos como reps)', muscle: 'Core', sets: 3, targetReps: '40-60s', restSec: 60 }
    ]
  },
  {
    id: 'd4',
    name: 'Día 4 · Full Body',
    focus: 'Cuerpo Completo y Condición',
    exercises: [
      { id: 'ex_sentadilla_goblet', name: 'Sentadilla Goblet con mancuerna', muscle: 'Pierna', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_press_manc', name: 'Press plano con mancuernas', muscle: 'Pecho', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_jalon_neutro', name: 'Jalón agarre neutro en polea', muscle: 'Espalda', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_peso_muerto_r', name: 'Peso muerto rumano con mancuernas', muscle: 'Pierna', sets: 3, targetReps: '10-12', restSec: 90 },
      { id: 'ex_crunch_polea', name: 'Crunch abdominal en máquina o tapete', muscle: 'Core', sets: 3, targetReps: '15', restSec: 60 }
    ]
  }
];

export const GYM_MUSCLES = ['Pecho', 'Espalda', 'Pierna', 'Hombro', 'Bíceps', 'Tríceps', 'Core', 'Cardio'];

// Sustitutos locales instantáneos para "🔄 Máquina ocupada" (0 ms, sin gastar datos)
export const EXERCISE_SWAPS_BY_MUSCLE = {
  Pecho: [
    { name: 'Press plano con mancuernas', tip: 'Mismo estímulo, solo necesitas un banco y mancuernas.' },
    { name: 'Press inclinado con mancuernas', tip: 'Excelente sustituto si las máquinas de pecho están llenas.' },
    { name: 'Aperturas en polea o con mancuernas', tip: 'Controla la bajada 2 segundos sin sobrecargar el hombro.' },
    { name: 'Lagartijas inclinadas (manos en banco)', tip: 'Cero equipo requerido y súper efectivo.' }
  ],
  Espalda: [
    { name: 'Remo con mancuerna a una mano (en banco)', tip: 'Solo necesitas 1 mancuerna; gran estímulo dorsal.' },
    { name: 'Remo en polea baja con triángulo', tip: 'Si el jalón está ocupado, trabaja espalda media y dorsal.' },
    { name: 'Pullover en polea alta con cuerda', tip: 'Aísla el dorsal ancho usando una polea libre.' },
    { name: 'Remo inclinado con dos mancuernas', tip: 'Mantén espalda recta y jala hacia la cadera.' }
  ],
  Pierna: [
    { name: 'Sentadilla Goblet con mancuerna', tip: 'Sustituye prensa o sentadilla en barra sin esperar turno.' },
    { name: 'Zancadas / Desplantes con mancuernas', tip: 'Trabaja cuádriceps y glúteo en poco espacio.' },
    { name: 'Peso muerto rumano con mancuernas', tip: 'Sustituto ideal para curl femoral ocupado.' },
    { name: 'Puente de glúteo con mancuerna en tapete', tip: 'Activa glúteo y femoral sin máquinas.' }
  ],
  Hombro: [
    { name: 'Press militar sentado con mancuernas', tip: 'Sustituye cualquier máquina de hombro.' },
    { name: 'Elevaciones laterales en polea baja', tip: 'Tensión constante si no hay mancuernas libres.' },
    { name: 'Pájaros inclinado con mancuernas', tip: 'Sustituye el Face Pull para hombro posterior.' }
  ],
  Bíceps: [
    { name: 'Curl martillo con mancuernas', tip: 'Trabaja bíceps y antebrazo sin necesitar barra.' },
    { name: 'Curl de bíceps en polea baja', tip: 'Tensión constante en todo el recorrido.' },
    { name: 'Curl alterno sentado en banco inclinado', tip: 'Evita impulso y estira mejor el bíceps.' }
  ],
  Tríceps: [
    { name: 'Copa de tríceps con una mancuerna', tip: 'Sustituye la polea cuando está llena.' },
    { name: 'Press francés con mancuernas en banco', tip: 'Excelente para la cabeza larga del tríceps.' },
    { name: 'Fondos en banco (peso corporal)', tip: 'Cero equipo, controla el rango para cuidar hombros.' }
  ],
  Core: [
    { name: 'Plancha frontal en tapete', tip: 'Aprieta abdomen y glúteos 40-60 segundos.' },
    { name: 'Dead Bug (bicho muerto) controlado', tip: 'Seguro para espalda baja y muy efectivo.' },
    { name: 'Elevaciones de rodillas colgado o en banca', tip: 'Trabaja abdomen inferior sin máquinas.' }
  ],
  Cardio: [
    { name: 'Caminata inclinada (10-12% a paso firme)', tip: 'Quema calorías sin impacto en rodillas.' },
    { name: 'Bicicleta estática ritmo moderado', tip: 'Bajo impacto, ideal post-pierna.' }
  ]
};

export const PRE_WORKOUT_SNACKS = [
  { name: '1 Plátano mediano + Café americano sin azúcar', kcal: 107, prot: 1.6, carbs: 27, fat: 0.4, sodium: 6, note: 'Energía rápida 30-45 min antes, cero pesadez.' },
  { name: '2 Tortitas de arroz sin sal + ½ plátano', kcal: 123, prot: 2, carbs: 28, fat: 0.8, sodium: 11, note: 'Carbohidrato limpio fácil de digerir.' },
  { name: '½ Taza yogur griego + 1 manzana mediana', kcal: 165, prot: 10.5, carbs: 29, fat: 1.6, sodium: 44, note: 'Buena opción si llevas más de 3 horas sin comer.' },
  { name: '1 Scoop proteína Whey en agua + 1 fruta', kcal: 185, prot: 24.5, carbs: 18, fat: 1.8, sodium: 132, note: 'Ideal si entrenas temprano o en ayuno corto.' },
  { name: '2 Tortitas de arroz + 1 cda crema de cacahuate + fresas', kcal: 185, prot: 5.8, carbs: 21, fat: 8.8, sodium: 16, note: 'Energía sostenida para entrenos largos (60+ min).' }
];

export function getLocalSwapsForExercise(ex) {
  const muscle = ex?.muscle || 'Pecho';
  const pool = EXERCISE_SWAPS_BY_MUSCLE[muscle] || EXERCISE_SWAPS_BY_MUSCLE.Pecho;
  const currNorm = String(ex?.name || '').toLowerCase();
  return pool.filter(s => !currNorm.includes(s.name.toLowerCase().slice(0, 10))).slice(0, 3);
}

// Encuentra el último registro de un ejercicio en el historial de sesiones
export function getLastPerformance(gymLogs, exerciseName) {
  if (!Array.isArray(gymLogs) || !exerciseName) return null;
  const target = exerciseName.trim().toLowerCase();
  for (let i = 0; i < gymLogs.length; i++) {
    const sess = gymLogs[i];
    const exList = Array.isArray(sess.exercises) ? sess.exercises : [];
    const found = exList.find(e => String(e.name || '').trim().toLowerCase() === target);
    if (found && Array.isArray(found.sets) && found.sets.length) {
      const validSets = found.sets.filter(s => Number(s.reps) > 0 || Number(s.weight) > 0);
      if (validSets.length) {
        // Toma la mejor serie de la última vez
        const best = validSets.reduce((a, b) => ((Number(b.weight) || 0) > (Number(a.weight) || 0) || ((Number(b.weight) || 0) === (Number(a.weight) || 0) && (Number(b.reps) || 0) > (Number(a.reps) || 0))) ? b : a, validSets[0]);
        return { fecha: sess.fecha, weight: Number(best.weight) || 0, reps: Number(best.reps) || 0, sets: validSets };
      }
    }
  }
  return null;
}

// Calcula el récord personal histórico (PR) por peso máximo y reps
export function getExercisePR(gymLogs, exerciseName) {
  if (!Array.isArray(gymLogs) || !exerciseName) return null;
  const target = exerciseName.trim().toLowerCase();
  let best = null;
  for (let i = 0; i < gymLogs.length; i++) {
    const exList = Array.isArray(gymLogs[i].exercises) ? gymLogs[i].exercises : [];
    const found = exList.find(e => String(e.name || '').trim().toLowerCase() === target);
    if (!found || !Array.isArray(found.sets)) continue;
    found.sets.forEach(s => {
      const w = Number(s.weight) || 0;
      const r = Number(s.reps) || 0;
      if (r <= 0 && w <= 0) return;
      if (!best || w > best.weight || (w === best.weight && r > best.reps)) {
        best = { weight: w, reps: r, fecha: gymLogs[i].fecha };
      }
    });
  }
  return best;
}

// Detecta qué ejercicios de una sesión nueva rompieron PR histórico
export function detectSessionPRs(previousLogs, newSessionExercises) {
  const prs = [];
  (newSessionExercises || []).forEach(ex => {
    const prevPR = getExercisePR(previousLogs, ex.name);
    const validSets = (ex.sets || []).filter(s => (Number(s.reps) || 0) > 0 || (Number(s.weight) || 0) > 0);
    if (!validSets.length) return;
    const todayBest = validSets.reduce((a, b) => ((Number(b.weight) || 0) > (Number(a.weight) || 0) || ((Number(b.weight) || 0) === (Number(a.weight) || 0) && (Number(b.reps) || 0) > (Number(a.reps) || 0))) ? b : a, validSets[0]);
    const w = Number(todayBest.weight) || 0;
    const r = Number(todayBest.reps) || 0;
    if (prevPR && (w > prevPR.weight || (w === prevPR.weight && r > prevPR.reps))) {
      prs.push({ name: ex.name, weight: w, reps: r });
    }
  });
  return prs;
}

// Cuenta cuántas sesiones de gym llevas en la semana actual (lunes a domingo)
export function getWeeklyGymCount(diarioHist, gymLogs) {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Dom, 1=Lun...
  const diffToMon = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diffToMon);
  const monStr = `${mon.getFullYear()}-${String(mon.getMonth() + 1).padStart(2, '0')}-${String(mon.getDate()).padStart(2, '0')}`;
  const dates = new Set();
  (diarioHist || []).forEach(d => {
    if (d.fecha >= monStr && d.entreno) dates.add(d.fecha);
  });
  (gymLogs || []).forEach(g => {
    if (g.fecha >= monStr) dates.add(g.fecha);
  });
  return dates.size;
}

// Sonido limpio de fin de descanso usando Web Audio API (sin archivos MP3)
export function playRestTimerBeep() {
  try {
    if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [0, 0.22].forEach(offset => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime + offset);
      gain.gain.setValueAtTime(0.14, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.17);
    });
  } catch {}
}
