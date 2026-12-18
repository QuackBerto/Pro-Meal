import { DEFAULT_GAS_URL, DEFAULT_USERS, MEAL_SLOTS, HABITS, DEFAULT_COMBOS, RESCUE_GUIDES, CATEGORY_THEME, BASE_SHOPPING_CATALOG, RECIPES, SEMAFORO, LAB_REFS } from './data.js';
import { FOODS_DB, FOOD_CATEGORIES, COOKING_OIL_OPTS, COOKING_SALT_OPTS, findFoodById, searchFoods, filterCatalogForMealText, computeFoodMacros, computeAtwaterKcal, getOilOpt, getSaltOpt } from './foods.js';
import { renderLineChart, renderWeeklyCalorieBars } from './charts.js';
import { DEFAULT_GYM_ROUTINE, PRE_WORKOUT_SNACKS, getLocalSwapsForExercise, getLastPerformance, getExercisePR, detectSessionPRs, getWeeklyGymCount, playRestTimerBeep } from './gym.js';
import { NUTRITION_GOALS, ACTIVITY_LEVELS, GYM_GOALS, DIET_PREF_OPTIONS, getGymGoalLabel, calculatePersonalizedPlan, buildUserAiProfileSummary } from './profile.js';

function loadDefaultShopping() {
  return BASE_SHOPPING_CATALOG.map(item => ({ ...item, checked: false }));
}

function loadMergedUsers() {
  const saved = JSON.parse(localStorage.getItem('nutri_users_v8') || 'null');
  if (!Array.isArray(saved) || !saved.length) return DEFAULT_USERS.map(u => ({ ...u }));
  const byId = {};
  saved.forEach(u => { byId[u.id] = u; });
  DEFAULT_USERS.forEach(du => {
    if (!byId[du.id]) saved.push({ ...du });
  });
  return saved.map(u => {
    const def = DEFAULT_USERS.find(d => d.id === u.id) || DEFAULT_USERS[0];
    return { ...def, simpleMode: false, telegramChatId: '', sodiumGoal: 1500, gymWeeklyGoal: 4, gymWaterBonus: 500, ...u };
  });
}

function getLocalDateStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatFriendlyDate(dateStr) {
  const today = getLocalDateStr(0);
  const yesterday = getLocalDateStr(-1);
  const [, m, d] = dateStr.split('-').map(Number);
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const shortStr = `${d} ${months[(m || 1) - 1]}`;
  if (dateStr === today) return `Hoy · ${shortStr}`;
  if (dateStr === yesterday) return `Ayer · ${shortStr}`;
  return shortStr;
}

function getShortDayLetter(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return ['D', 'L', 'M', 'X', 'J', 'V', 'S'][dt.getDay()];
}

function emptyHoyFor(dateStr) {
  return { fecha: dateStr, agua: 0, fibra: false, caminata: false, entreno: false, ceroAzucar: false, creatina: false };
}

function triggerPop(elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.classList.remove('pop-anim');
  void el.offsetWidth;
  el.classList.add('pop-anim');
}

function escapeJsStr(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function compressImageToBase64(file, maxDim = 900, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
          else { w = Math.round(w * maxDim / h); h = maxDim; }
        }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({ dataUrl, base64: dataUrl.split(',')[1] });
      };
      img.onerror = () => reject(new Error('No se pudo leer esa imagen'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Error leyendo archivo'));
    reader.readAsDataURL(file);
  });
}

const state = {
  gasUrl: localStorage.getItem('nutri_gas_url') || DEFAULT_GAS_URL,
  users: loadMergedUsers(),
  currentUserId: null,
  authTab: 'login',
  obStep: 1,
  obCanCancel: false,
  obDraft: null,
  selectedDate: getLocalDateStr(0),
  hoy: null,
  diarioHist: [],
  mealsHist: [],
  mealsToday: [],
  combos: [],
  customFoods: [],
  foodFreqMap: {},
  mealTray: [],
  scanTargetMomento: 'Comida',
  progreso: [],
  escaneos: [],
  customRecipes: JSON.parse(localStorage.getItem('nutri_custom_recipes') || '[]'),
  labs: [],
  superBudget: Number(localStorage.getItem('nutri_super_budget')) || 950,
  shoppingItems: JSON.parse(localStorage.getItem('nutri_shopping_v8') || 'null') || loadDefaultShopping(),
  selectedMenuIds: JSON.parse(localStorage.getItem('nutri_menu_ids') || '["r1","r10","r23","r37"]'),
  recipeCat: 'Todo',
  recipeQuickFilter: '',
  recipeDetailScale: 1,
  semaforoCat: 'ROJO',
  scanMode: 'meal',
  scanOrigin: 'casero',
  scanOil: 'auto',
  activeChart: 'peso',
  rescueTab: 'hambre',
  mealModalTab: 'search',
  foodSearchCat: 'Todos',
  selectedFoodPicker: null,
  parsedVoiceItems: [],
  parsedMealTitle: '',
  parsedMealNote: '',
  parsedMealConf: 'MEDIA',
  parsedMealMult: 1,
  parsedMealRawText: '',
  parsedMealMeta: null,
  textCalcOrigin: 'auto',
  voiceRecog: null,
  isListening: false,
  barcodeStream: null,
  barcodeLoopActive: false,
  pendingAiRecipe: null,
  pendingScanResult: null,
  pendingBatchPlan: null,
  editingMeal: null,
  renderedRecipes: [],
  activeRecipeDetail: null,
  currentTab: 'hoy',
  lastBackPress: 0,
  shopSyncTimer: null,
  hoySyncTimer: null,
  hoyDirty: false,
  hoyPendingSnapshot: null,
  lastScanBase64: null,
  syncVersion: '',
  pendingWrites: 0,
  prefetchMap: {},
  offlineQueue: JSON.parse(localStorage.getItem('nutri_offline_queue_v1') || '[]'),
  gymRoutine: [],
  gymLogs: [],
  activeGymDayIdx: 0,
  gymDraft: {},
  gymSwapTarget: null,
  pendingAiGymRoutine: null,
  restTimerSec: 0,
  restTimerInterval: null,
  wakeLockSentinel: null,
  dirtyTabs: { hoy: true, recetas: true, scanner: true, semaforo: true, progreso: true }
};

function uKey(suffix, uid) { return `nutri_${uid || state.currentUserId}_${suffix}`; }
function getCurrentUser() { return state.users.find(u => u.id === state.currentUserId) || state.users[0]; }
function getAllRecipes() { return [...state.customRecipes, ...RECIPES]; }

function getEffectiveWaterGoal(u) {
  const base = Number(u?.waterGoal) || 3000;
  const bonus = state.hoy?.entreno ? (u?.gymWaterBonus !== undefined ? Number(u.gymWaterBonus) : 500) : 0;
  return base + bonus;
}

function getMacroGoals(u) {
  const kcal = Number(u?.kcalGoal) || 2000;
  const isGymDay = Boolean(state.hoy?.entreno);
  if (u?.protGoal && u?.carbsGoal && u?.fatGoal) {
    const prot = Number(u.protGoal) + (isGymDay ? 10 : 0);
    const fat = Number(u.fatGoal);
    const carbs = Math.max(50, Math.round((kcal - prot * 4 - fat * 9) / 4));
    return { kcal, prot, carbs, fat };
  }
  return {
    kcal,
    prot: Math.round((kcal * (isGymDay ? 0.32 : 0.28)) / 4),
    carbs: Math.round((kcal * (isGymDay ? 0.42 : 0.44)) / 4),
    fat: Math.round((kcal * (isGymDay ? 0.26 : 0.28)) / 9)
  };
}

function getTodayTotalsAndRemaining() {
  const u = getCurrentUser();
  const goals = { ...getMacroGoals(u), sodium: Number(u?.sodiumGoal) || 1500 };
  const consumed = state.mealsToday.reduce((acc, m) => ({
    kcal: acc.kcal + (Number(m.kcal) || 0),
    prot: acc.prot + (Number(m.prot) || 0),
    carbs: acc.carbs + (Number(m.carbs) || 0),
    fat: acc.fat + (Number(m.fat) || 0),
    sodium: acc.sodium + (Number(m.sodium) || 0)
  }), { kcal: 0, prot: 0, carbs: 0, fat: 0, sodium: 0 });
  return {
    goals,
    consumed: {
      kcal: Math.round(consumed.kcal),
      prot: Math.round(consumed.prot * 10) / 10,
      carbs: Math.round(consumed.carbs * 10) / 10,
      fat: Math.round(consumed.fat * 10) / 10,
      sodium: Math.round(consumed.sodium)
    },
    remaining: {
      kcal: Math.round(goals.kcal - consumed.kcal),
      prot: Math.max(0, Math.round((goals.prot - consumed.prot) * 10) / 10),
      carbs: Math.max(0, Math.round((goals.carbs - consumed.carbs) * 10) / 10),
      fat: Math.max(0, Math.round((goals.fat - consumed.fat) * 10) / 10),
      sodium: Math.round(goals.sodium - consumed.sodium)
    }
  };
}

function saveOfflineQueue() {
  localStorage.setItem('nutri_offline_queue_v1', JSON.stringify(state.offlineQueue));
  updateSyncBadge();
}

function updateSyncBadge(overrideText, dotState) {
  const badge = document.getElementById('syncBadge');
  const dot = document.getElementById('syncDot');
  if (overrideText) {
    if (badge) badge.textContent = overrideText;
    if (dot) dot.className = 'sync-dot ' + (dotState || 'syncing');
    return;
  }
  if (state.offlineQueue.length > 0) {
    if (badge) badge.textContent = `Pendiente (${state.offlineQueue.length})`;
    if (dot) dot.className = 'sync-dot pending';
  } else if (state.hoyDirty || state.pendingWrites > 0) {
    if (badge) badge.textContent = 'Guardando...';
    if (dot) dot.className = 'sync-dot syncing';
  } else {
    if (badge) badge.textContent = 'Listo';
    if (dot) dot.className = 'sync-dot ok';
  }
}

function enqueueOffline(payload) {
  if (payload.action === 'saveDaily' && payload.data) {
    state.offlineQueue = state.offlineQueue.filter(q =>
      !(q.payload.action === 'saveDaily' && q.payload.userId === payload.userId && q.payload.data?.fecha === payload.data.fecha)
    );
  } else if (payload.action === 'saveShoppingState') {
    state.offlineQueue = state.offlineQueue.filter(q => q.payload.action !== 'saveShoppingState');
  }
  state.offlineQueue.push({ id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), payload, ts: Date.now() });
  saveOfflineQueue();
}

async function postGas(payload, { queueOnFail = true, keepalive = false } = {}) {
  if (!state.gasUrl) return null;
  if (!navigator.onLine) {
    if (queueOnFail) enqueueOffline(payload);
    throw new Error('offline');
  }
  state.pendingWrites++;
  updateSyncBadge('Guardando...', 'syncing');
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      keepalive
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch {}
    if (!data || data.status !== 'ok') throw new Error(data?.message || 'Error en servidor');
    if (data.version && state.currentUserId) {
      state.syncVersion = String(data.version);
      localStorage.setItem(uKey('sync_ver'), state.syncVersion);
    }
    return data;
  } catch (err) {
    if (queueOnFail) enqueueOffline(payload);
    throw err;
  } finally {
    state.pendingWrites = Math.max(0, state.pendingWrites - 1);
    updateSyncBadge();
  }
}

let isFlushingQueue = false;
async function flushOfflineQueue() {
  if (!state.gasUrl || !navigator.onLine || isFlushingQueue || state.offlineQueue.length === 0) return true;
  isFlushingQueue = true;
  updateSyncBadge(`Subiendo (${state.offlineQueue.length})`, 'syncing');
  try {
    while (state.offlineQueue.length > 0 && navigator.onLine) {
      const item = state.offlineQueue[0];
      try {
        await postGas(item.payload, { queueOnFail: false });
        state.offlineQueue.shift();
        saveOfflineQueue();
      } catch {
        break;
      }
    }
  } finally {
    isFlushingQueue = false;
    updateSyncBadge();
  }
  return state.offlineQueue.length === 0;
}

function getHoyForDate(dateStr) {
  const found = state.diarioHist.find(d => d.fecha === dateStr);
  return found ? { ...found } : emptyHoyFor(dateStr);
}

function getMealsForDate(dateStr) {
  return state.mealsHist.filter(m => m.fecha === dateStr);
}

function renderDateBar() {
  const label = document.getElementById('selectedDateLabel');
  const jumpBtn = document.getElementById('jumpTodayBtn');
  const nextBtn = document.getElementById('nextDayBtn');
  const prevBtn = document.getElementById('prevDayBtn');
  const today = getLocalDateStr(0);
  const minDate = getLocalDateStr(-14);
  if (label) label.textContent = formatFriendlyDate(state.selectedDate);
  if (jumpBtn) jumpBtn.classList.toggle('hidden', state.selectedDate === today);
  if (nextBtn) nextBtn.disabled = (state.selectedDate >= today);
  if (prevBtn) prevBtn.disabled = (state.selectedDate <= minDate);
}

function selectDateDirect(dateStr) {
  const today = getLocalDateStr(0);
  const minDate = getLocalDateStr(-14);
  if (dateStr > today || dateStr < minDate) return;
  if (state.hoyDirty) flushPendingHoyNow(false);
  state.selectedDate = dateStr;
  state.hoy = getHoyForDate(state.selectedDate);
  state.mealsToday = getMealsForDate(state.selectedDate);
  renderDateBar();
  renderHoy();
  renderMeals();
}

function changeSelectedDate(deltaDays) {
  const [y, m, d] = state.selectedDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const nextStr = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  selectDateDirect(nextStr);
}

function jumpToToday() { selectDateDirect(getLocalDateStr(0)); }

// --- COPIAR DÍA DE AYER (1 TOQUE) ---
async function copyYesterdayMeals() {
  const [y, m, d] = state.selectedDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  const prevStr = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const prevMeals = getMealsForDate(prevStr);
  if (!prevMeals.length) return toast('No hay comidas guardadas el día anterior');
  if (!confirm(`¿Copiar ${prevMeals.length} comida(s) del ${formatFriendlyDate(prevStr)} a ${formatFriendlyDate(state.selectedDate)}?`)) return;

  const now = new Date();
  const hora = now.toTimeString().slice(0, 5);
  const cloned = prevMeals.map((pm, idx) => ({
    id: 'm_' + Date.now() + '_' + idx,
    fecha: state.selectedDate,
    hora,
    momento: pm.momento || 'Comida',
    alimento: pm.alimento,
    kcal: Number(pm.kcal) || 0,
    prot: Number(pm.prot) || 0,
    carbs: Number(pm.carbs) || 0,
    fat: Number(pm.fat) || 0,
    sodium: Number(pm.sodium) || 0
  }));

  cloned.forEach(entry => state.mealsHist.unshift(entry));
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();
  renderMeals();
  triggerPop('kcalRemainingBig');
  toast(`Copiadas ${cloned.length} comidas ✓`);

  if (state.gasUrl) {
    try {
      await postGas({ action: 'addMealsBatch', userId: state.currentUserId, items: cloned });
    } catch {}
  }
}

function markAllTabsDirty() {
  state.dirtyTabs = { hoy: true, recetas: true, scanner: true, semaforo: true, progreso: true };
}

function renderActiveTabIfNeeded(force) {
  const tab = state.currentTab || 'hoy';
  if (!force && !state.dirtyTabs[tab]) return;
  if (tab === 'hoy') {
    renderDateBar();
    renderHoy();
    renderMeals();
  } else if (tab === 'recetas') {
    renderRecipes();
  } else if (tab === 'scanner') {
    setScanMode(state.scanMode);
    renderScanHistory();
  } else if (tab === 'semaforo') {
    renderSemaforo();
  } else if (tab === 'progreso') {
    renderGym();
    renderShopping();
    renderProgress();
    renderLabs();
  }
  state.dirtyTabs[tab] = false;
}

// --- TEMA, ESCALA Y MODO SIMPLE ---
function applyAppearance(theme, fontSize, simpleMode) {
  const t = theme || 'dark';
  const f = fontSize || 'compact';
  const s = Boolean(simpleMode);
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.setAttribute('data-font', f);
  document.documentElement.setAttribute('data-simple', s ? 'true' : 'false');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', t === 'light' ? '#F4F6F9' : '#090A0F');

  const btn = document.getElementById('quickThemeBtn');
  if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
  if (state.currentUserId && state.currentTab === 'progreso') renderCharts();
}

function toggleQuickTheme() {
  const u = getCurrentUser();
  u.theme = (u.theme || 'dark') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  applyAppearance(u.theme, u.fontSize, u.simpleMode);
}

function toggleSimpleModePreview() {
  const u = getCurrentUser();
  u.simpleMode = !u.simpleMode;
  const pill = document.getElementById('simpleModeToggle');
  if (pill) pill.classList.toggle('on', u.simpleMode);
  applyAppearance(document.getElementById('profTheme')?.value || u.theme, document.getElementById('profFont')?.value || u.fontSize, u.simpleMode);
}

function previewFontSize(size) {
  const sel = document.getElementById('profFont');
  if (sel) sel.value = size;
  const u = getCurrentUser();
  u.fontSize = size;
  applyAppearance(document.getElementById('profTheme')?.value || u.theme || 'dark', size, u.simpleMode);
  renderFontScaleButtons(size);
}

function renderFontScaleButtons(activeSize) {
  const box = document.getElementById('fontScaleBtns');
  if (!box) return;
  const opts = [
    { id: 'xs', label: 'Pequeña' },
    { id: 'compact', label: 'iPhone' },
    { id: 'normal', label: 'Normal' },
    { id: 'large', label: 'Grande' }
  ];
  box.innerHTML = opts.map(o => `
    <button type="button" onclick="window.app.previewFontSize('${o.id}')" class="pressable py-2.5 px-1 rounded-xl text-xs font-bold ${activeSize === o.id ? 'btn-primary' : 'card-soft text-muted'}">${o.label}</button>
  `).join('');
}

let toastTimer = null;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

// --- BOTÓN ATRÁS EN ANDROID ---
function pushNavState(info) {
  try { window.history.pushState({ nutriApp: true, ...info }, ''); } catch {}
}

function closeAllModalsSilent() {
  const modalIds = ['recipeDetailModal', 'mealSheet', 'editMealModal', 'dayCloserModal', 'eatingOutModal', 'batchPlanModal', 'rescueModal', 'chefModal', 'settingsModal', 'gymSwapModal', 'gymAiModal', 'gymAddExModal', 'preWorkoutModal'];
  let closedAny = false;
  modalIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) {
      el.classList.add('hidden');
      closedAny = true;
    }
  });
  stopVoiceDictation();
  state.activeRecipeDetail = null;
  return closedAny;
}

window.addEventListener('popstate', () => {
  const lockScreen = document.getElementById('lockScreen');
  if (lockScreen && !lockScreen.classList.contains('hidden')) return;
  const obScreen = document.getElementById('onboardingScreen');
  if (obScreen && !obScreen.classList.contains('hidden')) {
    if (state.obStep > 1) stepOnboarding(-1);
    else if (state.obCanCancel) cancelOnboarding();
    return;
  }
  if (closeAllModalsSilent()) {
    pushNavState({ tab: state.currentTab });
    return;
  }
  if (state.currentTab && state.currentTab !== 'hoy') {
    switchTab('hoy', 'Hoy', true);
    pushNavState({ tab: 'hoy' });
    return;
  }
  const now = Date.now();
  if (now - state.lastBackPress < 2000) return;
  state.lastBackPress = now;
  toast('Presiona atrás de nuevo para salir');
  pushNavState({ tab: 'hoy' });
});

// =========================================================================
// AUTENTICACIÓN PRIVADA (USUARIO + CONTRASEÑA) + SESIÓN PERSISTENTE + ONBOARDING
// =========================================================================
const SESSION_KEY = 'nutri_auth_session_v13';

function normalizeKey(str) {
  return String(str || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '');
}

function upsertUserLocal(userObj) {
  if (!userObj || !userObj.id) return null;
  const idx = state.users.findIndex(u => u.id === userObj.id);
  const existing = idx >= 0 ? state.users[idx] : {};
  const merged = {
    theme: existing.theme || 'dark',
    fontSize: existing.fontSize || 'compact',
    simpleMode: Boolean(existing.simpleMode),
    ...existing,
    ...userObj
  };
  if (idx >= 0) state.users[idx] = merged;
  else state.users.push(merged);
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  return merged;
}

function savePersistentSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    userId: user.id,
    username: user.username || user.id,
    savedAt: Date.now()
  }));
}

function clearPersistentSession() {
  localStorage.removeItem(SESSION_KEY);
}

function switchAuthTab(tab) {
  state.authTab = tab;
  document.getElementById('authLoginForm')?.classList.toggle('hidden', tab !== 'login');
  document.getElementById('authRegisterForm')?.classList.toggle('hidden', tab !== 'register');
  document.getElementById('authTab-login').className = `pressable py-2.5 rounded-xl text-xs sm:text-sm font-bold ${tab === 'login' ? 'btn-primary' : 'text-muted'}`;
  document.getElementById('authTab-register').className = `pressable py-2.5 rounded-xl text-xs sm:text-sm font-bold ${tab === 'register' ? 'btn-primary' : 'text-muted'}`;
  document.getElementById('authErrorMsg')?.classList.add('hidden');
  document.getElementById('authRegErrorMsg')?.classList.add('hidden');
}

function togglePasswordVis(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const isPass = inp.type === 'password';
  inp.type = isPass ? 'text' : 'password';
  if (btn) btn.textContent = isPass ? '🙈' : '👁️';
}

function showAuthErr(elId, msg) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
}

async function submitLogin(ev) {
  if (ev) ev.preventDefault();
  const username = (document.getElementById('authLoginUser')?.value || '').trim();
  const password = (document.getElementById('authLoginPass')?.value || '').trim();
  const errEl = document.getElementById('authErrorMsg');
  if (errEl) errEl.classList.add('hidden');
  if (!username || !password) return showAuthErr('authErrorMsg', 'Escribe tu usuario y contraseña.');

  const btn = document.getElementById('authLoginBtn');
  btn.textContent = 'Verificando...'; btn.disabled = true;

  try {
    let authedUser = null;
    if (state.gasUrl && navigator.onLine) {
      const res = await fetch(state.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'login', username, password })
      });
      const data = await res.json();
      if (data && data.status === 'ok' && data.user) {
        authedUser = upsertUserLocal(data.user);
      } else {
        showAuthErr('authErrorMsg', data?.message || 'Usuario o contraseña incorrectos.');
        return;
      }
    } else {
      // Fallback offline solo contra cuentas locales conocidas
      const uNorm = normalizeKey(username);
      const localMatch = state.users.find(u =>
        (normalizeKey(u.username) === uNorm || normalizeKey(u.id) === uNorm || normalizeKey(u.name) === uNorm) &&
        String(u.pin || '').trim() === password
      );
      if (!localMatch) {
        showAuthErr('authErrorMsg', 'Sin conexión: no se pudo verificar la cuenta.');
        return;
      }
      authedUser = localMatch;
    }

    document.getElementById('authLoginPass').value = '';
    savePersistentSession(authedUser);
    enterAuthenticatedUser(authedUser.id, false);
  } catch {
    showAuthErr('authErrorMsg', 'Error de conexión con el servidor. Intenta de nuevo.');
  } finally {
    btn.textContent = 'Entrar a mi cuenta'; btn.disabled = false;
  }
}

async function submitRegister(ev) {
  if (ev) ev.preventDefault();
  const name = (document.getElementById('authRegName')?.value || '').trim();
  const username = (document.getElementById('authRegUser')?.value || '').trim();
  const password = (document.getElementById('authRegPass')?.value || '').trim();
  const errEl = document.getElementById('authRegErrorMsg');
  if (errEl) errEl.classList.add('hidden');
  if (normalizeKey(username).length < 3) return showAuthErr('authRegErrorMsg', 'El usuario debe tener al menos 3 letras o números.');
  if (password.length < 4) return showAuthErr('authRegErrorMsg', 'La contraseña debe tener al menos 4 caracteres.');

  const btn = document.getElementById('authRegBtn');
  btn.textContent = 'Creando cuenta...'; btn.disabled = true;

  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'register', username, name, password })
    });
    const data = await res.json();
    if (!data || data.status !== 'ok' || !data.user) {
      showAuthErr('authRegErrorMsg', data?.message || 'No se pudo crear la cuenta.');
      return;
    }
    const created = upsertUserLocal(data.user);
    document.getElementById('authRegPass').value = '';
    savePersistentSession(created);
    enterAuthenticatedUser(created.id, true);
  } catch {
    showAuthErr('authRegErrorMsg', 'Se necesita conexión a internet para crear una cuenta nueva.');
  } finally {
    btn.textContent = 'Crear cuenta y calcular mi plan'; btn.disabled = false;
  }
}

function enterAuthenticatedUser(userId, forceOnboarding) {
  state.currentUserId = userId;
  loadUserLocalData();
  const u = getCurrentUser();
  applyAppearance(u.theme || 'dark', u.fontSize || 'compact', u.simpleMode);

  document.getElementById('lockScreen').classList.add('hidden');

  if (forceOnboarding || !u.onboardingDone) {
    openOnboarding(false);
    return;
  }

  openAppShell();
  syncFromServer(false);
}

function openAppShell() {
  const u = getCurrentUser();
  document.getElementById('lockScreen').classList.add('hidden');
  document.getElementById('onboardingScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');

  document.getElementById('activeUserBadge').textContent = u.name;
  document.getElementById('sidebarUserName').textContent = u.name;
  const av = document.getElementById('mobileAvatarBtn');
  if (av) av.textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('goalWeightDisplay').textContent = `${Number(u.goalWeight || 75).toFixed(1)} kg`;

  state.syncVersion = localStorage.getItem(uKey('sync_ver')) || '';
  state.currentTab = 'hoy';
  markAllTabsDirty();
  renderActiveTabIfNeeded(true);
  updateSyncBadge();
  pushNavState({ tab: 'hoy' });
}

function tryRestoreSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) {
    document.getElementById('lockScreen').classList.remove('hidden');
    return;
  }
  try {
    const sess = JSON.parse(raw);
    if (sess && sess.userId) {
      // Asegura que el perfil exista localmente antes de abrir
      if (!state.users.some(u => u.id === sess.userId)) {
        upsertUserLocal({ id: sess.userId, username: sess.username || sess.userId, name: sess.username || 'Usuario', onboardingDone: true });
      }
      enterAuthenticatedUser(sess.userId, false);
      return;
    }
  } catch {}
  clearPersistentSession();
  document.getElementById('lockScreen').classList.remove('hidden');
}

function logoutUser() {
  if (!confirm('¿Cerrar sesión en este dispositivo?')) return;
  if (state.hoyDirty) flushPendingHoyNow(true);
  stopBarcodeCamera();
  stopRestTimer();
  clearPersistentSession();
  state.currentUserId = null;
  closeAllModalsSilent();
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('onboardingScreen').classList.add('hidden');
  document.getElementById('lockScreen').classList.remove('hidden');
  switchAuthTab('login');
  toast('Sesión cerrada');
}

// --- CUESTIONARIO INICIAL (ONBOARDING 4 PASOS) ---
function openOnboarding(canCancel = false) {
  const u = getCurrentUser();
  state.obCanCancel = Boolean(canCancel);
  state.obStep = 1;
  const latestWeight = state.progreso.length ? state.progreso[0].peso : (Number(u.startWeight) || 75);
  state.obDraft = {
    name: u.name || '',
    sex: u.sex || 'M',
    age: Number(u.age) || 26,
    heightCm: Number(u.heightCm) || 170,
    weightKg: latestWeight,
    goalWeight: Number(u.goalWeight) || Math.max(45, Math.round(latestWeight - 5)),
    goalType: u.goalType || 'fat_loss',
    activityLevel: u.activityLevel || 'light',
    gymGoal: u.gymGoal || 'bajar_grasa',
    gymWeeklyGoal: u.gymWeeklyGoal !== undefined ? Number(u.gymWeeklyGoal) : 4,
    gymLevel: u.gymLevel || 'Principiante',
    gymMinutes: Number(u.gymMinutes) || 60,
    gymEquipment: u.gymEquipment || 'Gimnasio completo',
    gymNotes: u.gymNotes || '',
    dietPrefs: Array.isArray(u.dietPrefs) ? [...u.dietPrefs] : [],
    dietNotes: u.dietNotes || ''
  };

  document.getElementById('obName').value = state.obDraft.name;
  document.getElementById('obAge').value = state.obDraft.age;
  document.getElementById('obHeight').value = state.obDraft.heightCm;
  document.getElementById('obWeight').value = state.obDraft.weightKg;
  document.getElementById('obGoalWeight').value = state.obDraft.goalWeight;
  document.getElementById('obGymDays').value = String(state.obDraft.gymWeeklyGoal);
  document.getElementById('obGymLevel').value = state.obDraft.gymLevel;
  document.getElementById('obGymMins').value = String(state.obDraft.gymMinutes);
  document.getElementById('obGymEquip').value = state.obDraft.gymEquipment;
  document.getElementById('obGymNotes').value = state.obDraft.gymNotes;
  document.getElementById('obDietNotes').value = state.obDraft.dietNotes;

  document.getElementById('obCancelBtn')?.classList.toggle('hidden', !state.obCanCancel);
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('lockScreen').classList.add('hidden');
  document.getElementById('onboardingScreen').classList.remove('hidden');
  renderOnboardingStep();
}

function openOnboardingFromSettings() {
  closeSettings();
  openOnboarding(true);
}

function cancelOnboarding() {
  document.getElementById('onboardingScreen').classList.add('hidden');
  openAppShell();
}

function setObSex(sex) {
  if (!state.obDraft) return;
  state.obDraft.sex = sex;
  document.getElementById('obSex-M')?.classList.toggle('selected', sex === 'M');
  document.getElementById('obSex-F')?.classList.toggle('selected', sex === 'F');
}

function selectObGoal(id) {
  if (!state.obDraft) return;
  state.obDraft.goalType = id;
  renderOnboardingChoiceLists();
}

function selectObActivity(id) {
  if (!state.obDraft) return;
  state.obDraft.activityLevel = id;
  renderOnboardingChoiceLists();
}

function selectObGymGoal(id) {
  if (!state.obDraft) return;
  state.obDraft.gymGoal = id;
  renderOnboardingChoiceLists();
}

function toggleObDietPref(pref) {
  if (!state.obDraft) return;
  const idx = state.obDraft.dietPrefs.indexOf(pref);
  if (idx >= 0) state.obDraft.dietPrefs.splice(idx, 1);
  else state.obDraft.dietPrefs.push(pref);
  renderOnboardingDietPrefs();
}

function syncObInputsToDraft() {
  if (!state.obDraft) return;
  state.obDraft.name = document.getElementById('obName')?.value.trim() || state.obDraft.name;
  state.obDraft.age = Number(document.getElementById('obAge')?.value) || 26;
  state.obDraft.heightCm = Number(document.getElementById('obHeight')?.value) || 170;
  state.obDraft.weightKg = Number(document.getElementById('obWeight')?.value) || 75;
  state.obDraft.goalWeight = Number(document.getElementById('obGoalWeight')?.value) || state.obDraft.weightKg;
  state.obDraft.gymWeeklyGoal = Number(document.getElementById('obGymDays')?.value) ?? 4;
  state.obDraft.gymLevel = document.getElementById('obGymLevel')?.value || 'Principiante';
  state.obDraft.gymMinutes = Number(document.getElementById('obGymMins')?.value) || 60;
  state.obDraft.gymEquipment = document.getElementById('obGymEquip')?.value || 'Gimnasio completo';
  state.obDraft.gymNotes = document.getElementById('obGymNotes')?.value.trim() || '';
  state.obDraft.dietNotes = document.getElementById('obDietNotes')?.value.trim() || '';
}

function renderOnboardingChoiceLists() {
  const d = state.obDraft;
  if (!d) return;
  const gEl = document.getElementById('obGoalCards');
  if (gEl) {
    gEl.innerHTML = NUTRITION_GOALS.map(g => `
      <button type="button" onclick="window.app.selectObGoal('${g.id}')" class="choice-card ${d.goalType === g.id ? 'selected' : ''}">
        <div class="text-sm font-extrabold text-main">${g.label}</div>
        <div class="text-[11px] text-muted mt-0.5">${g.sub}</div>
      </button>`).join('');
  }
  const aEl = document.getElementById('obActivityCards');
  if (aEl) {
    aEl.innerHTML = ACTIVITY_LEVELS.map(a => `
      <button type="button" onclick="window.app.selectObActivity('${a.id}')" class="choice-card ${d.activityLevel === a.id ? 'selected' : ''}">
        <div class="text-sm font-extrabold text-main">${a.label}</div>
        <div class="text-[11px] text-muted mt-0.5">${a.sub}</div>
      </button>`).join('');
  }
  const ggEl = document.getElementById('obGymGoalCards');
  if (ggEl) {
    ggEl.innerHTML = GYM_GOALS.map(g => `
      <button type="button" onclick="window.app.selectObGymGoal('${g.id}')" class="choice-card ${d.gymGoal === g.id ? 'selected' : ''}">
        <div class="text-xs sm:text-sm font-extrabold text-main">${g.label}</div>
        <div class="text-[10px] text-muted mt-0.5">${g.desc}</div>
      </button>`).join('');
  }
}

function renderOnboardingDietPrefs() {
  const el = document.getElementById('obDietPrefs');
  if (!el || !state.obDraft) return;
  el.innerHTML = DIET_PREF_OPTIONS.map(pref => {
    const active = state.obDraft.dietPrefs.includes(pref);
    return `<button type="button" onclick="window.app.toggleObDietPref('${escapeJsStr(pref)}')" class="pressable px-3 py-2 rounded-xl text-xs font-bold ${active ? 'btn-primary' : 'card-soft text-muted'}">${active ? '✓ ' : ''}${escapeHtml(pref)}</button>`;
  }).join('');
}

function renderOnboardingSummary() {
  syncObInputsToDraft();
  const calc = calculatePersonalizedPlan(state.obDraft);
  const tdeeEl = document.getElementById('obTdeeBadge');
  if (tdeeEl) tdeeEl.textContent = `Gasto diario: ~${calc.tdee} kcal`;
  const box = document.getElementById('obSummaryCard');
  if (box) {
    box.innerHTML = `
      <div class="card-soft p-2.5"><span class="text-[10px] text-muted block">Calorías</span><strong class="text-base text-main tabular-nums">${calc.kcalGoal}</strong></div>
      <div class="card-soft p-2.5"><span class="text-[10px] text-muted block">Proteína</span><strong class="text-base text-emerald-400 tabular-nums">${calc.protGoal}g</strong></div>
      <div class="card-soft p-2.5"><span class="text-[10px] text-muted block">Carbs</span><strong class="text-base text-amber-400 tabular-nums">${calc.carbsGoal}g</strong></div>
      <div class="card-soft p-2.5"><span class="text-[10px] text-muted block">Grasas</span><strong class="text-base text-sky-400 tabular-nums">${calc.fatGoal}g</strong></div>
      <div class="card-soft p-2.5"><span class="text-[10px] text-muted block">Agua</span><strong class="text-base text-sky-400 tabular-nums">${(calc.waterGoal / 1000).toFixed(1)} L</strong></div>
      <div class="card-soft p-2.5 col-span-2 sm:col-span-5 flex items-center justify-between px-3"><span class="text-[11px] text-muted font-semibold">🧂 Meta máxima de Sodio diario:</span><strong class="text-sm text-emerald-400 tabular-nums">${calc.sodiumGoal.toLocaleString('es-MX')} mg</strong></div>`;
  }
}

function renderOnboardingStep() {
  const step = state.obStep;
  const titles = {
    1: 'Cuéntame sobre ti',
    2: 'Tu objetivo y actividad',
    3: 'Tu enfoque en el Gym',
    4: 'Preferencias y tu plan'
  };
  document.getElementById('obStepBadge').textContent = `Paso ${step} de 4`;
  document.getElementById('obStepTitle').textContent = titles[step];
  document.getElementById('obProgressBar').style.width = `${step * 25}%`;

  [1, 2, 3, 4].forEach(s => {
    document.getElementById('obStep-' + s)?.classList.toggle('hidden', s !== step);
  });
  document.getElementById('obPrevBtn')?.classList.toggle('hidden', step === 1);
  const nextBtn = document.getElementById('obNextBtn');
  if (nextBtn) {
    nextBtn.textContent = step === 4 ? '✅ Guardar mi plan y entrar' : 'Siguiente →';
    nextBtn.className = `pressable flex-1 py-3.5 rounded-2xl text-sm font-bold ${step === 4 ? 'btn-emerald' : 'btn-primary'}`;
  }

  setObSex(state.obDraft.sex);
  if (step === 2 || step === 3) renderOnboardingChoiceLists();
  if (step === 4) {
    renderOnboardingDietPrefs();
    renderOnboardingSummary();
  }
  document.getElementById('onboardingScreen')?.scrollTo({ top: 0, behavior: 'smooth' });
}

async function stepOnboarding(delta) {
  syncObInputsToDraft();
  if (delta > 0 && state.obStep === 1) {
    if (!state.obDraft.name) return toast('Escribe tu nombre');
    if (state.obDraft.weightKg < 35 || state.obDraft.heightCm < 120) return toast('Revisa tu peso y estatura');
  }
  if (delta > 0 && state.obStep === 4) {
    await finishOnboarding();
    return;
  }
  state.obStep = Math.max(1, Math.min(4, state.obStep + delta));
  renderOnboardingStep();
}

async function finishOnboarding() {
  syncObInputsToDraft();
  const d = state.obDraft;
  const calc = calculatePersonalizedPlan(d);
  const u = getCurrentUser();

  Object.assign(u, {
    name: d.name || u.name,
    sex: d.sex,
    age: d.age,
    heightCm: d.heightCm,
    startWeight: d.weightKg,
    goalWeight: d.goalWeight,
    activityLevel: d.activityLevel,
    goalType: d.goalType,
    gymGoal: d.gymGoal,
    gymWeeklyGoal: d.gymWeeklyGoal,
    gymWaterBonus: calc.gymWaterBonus,
    gymLevel: d.gymLevel,
    gymMinutes: d.gymMinutes,
    gymEquipment: d.gymEquipment,
    gymNotes: d.gymNotes,
    dietPrefs: d.dietPrefs,
    dietNotes: d.dietNotes,
    kcalGoal: calc.kcalGoal,
    protGoal: calc.protGoal,
    carbsGoal: calc.carbsGoal,
    fatGoal: calc.fatGoal,
    waterGoal: calc.waterGoal,
    sodiumGoal: calc.sodiumGoal,
    onboardingDone: true
  });

  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  const autoGenGym = Boolean(document.getElementById('obAutoGenGym')?.checked) && d.gymWeeklyGoal >= 2;

  // Registra su peso inicial si aún no tiene historial de pesajes
  if (!state.progreso.length && d.weightKg) {
    const firstWeight = { fecha: getLocalDateStr(0), peso: d.weightKg, cintura: null, notas: 'Peso inicial' };
    state.progreso.unshift(firstWeight);
    localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
    postGas({ action: 'saveProgress', userId: u.id, data: firstWeight }).catch(() => {});
  }

  openAppShell();
  toast(`¡Plan calculado: ${calc.kcalGoal} kcal · ${calc.protGoal}g prot! ✓`);

  try {
    await postGas({ action: 'updateUser', userId: u.id, data: u });
  } catch {}

  if (autoGenGym && state.gasUrl && navigator.onLine) {
    toast('Armando tu rutina de gym personalizada con IA...');
    try {
      const res = await fetch(state.gasUrl, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'generateGymRoutine',
          userId: u.id,
          days: u.gymWeeklyGoal,
          minutes: u.gymMinutes,
          level: u.gymLevel,
          equipment: u.gymEquipment,
          notes: u.gymNotes,
          gymGoal: u.gymGoal,
          userProfile: u
        })
      });
      const data = await res.json();
      if (data.status === 'ok' && data.plan && Array.isArray(data.plan.days) && data.plan.days.length) {
        state.gymRoutine = data.plan.days.map((day, di) => ({
          id: day.id || ('d' + (di + 1)),
          name: day.name || ('Día ' + (di + 1)),
          focus: day.focus || '',
          exercises: (day.exercises || []).map((e, ei) => ({
            id: e.id || ('ex_' + di + '_' + ei + '_' + Date.now()),
            name: e.name,
            muscle: e.muscle || 'Pecho',
            sets: Number(e.sets) || 3,
            targetReps: String(e.targetReps || '10-12'),
            restSec: Number(e.restSec) || 90
          }))
        }));
        state.activeGymDayIdx = 0;
        state.gymDraft = {};
        saveGymDraftLocal();
        await persistGymRoutine();
        toast('¡Tu rutina de gym personalizada ya está lista en Progreso → Gym! 🏋️');
      }
    } catch {}
  }
}

function loadUserLocalData() {
  const today = getLocalDateStr(0);
  state.selectedDate = today;
  state.hoyDirty = false;
  state.diarioHist = JSON.parse(localStorage.getItem(uKey('diario_hist')) || '[]');
  const savedHoy = JSON.parse(localStorage.getItem(uKey('hoy')) || 'null');
  if (savedHoy && savedHoy.fecha === today && !state.diarioHist.some(d => d.fecha === today)) {
    state.diarioHist.push(savedHoy);
  }
  state.hoy = getHoyForDate(today);

  const savedMealsHist = JSON.parse(localStorage.getItem(uKey('meals_hist')) || 'null');
  const legacyMealsToday = JSON.parse(localStorage.getItem(uKey('meals_today')) || '[]');
  state.mealsHist = Array.isArray(savedMealsHist) ? savedMealsHist : legacyMealsToday;
  state.mealsToday = getMealsForDate(today);

  const savedCombos = JSON.parse(localStorage.getItem(uKey('combos')) || 'null');
  state.combos = Array.isArray(savedCombos) && savedCombos.length ? savedCombos : DEFAULT_COMBOS.map(c => ({ ...c }));
  state.customFoods = JSON.parse(localStorage.getItem(uKey('custom_foods')) || '[]');
  state.foodFreqMap = JSON.parse(localStorage.getItem(uKey('food_freq')) || '{}');
  state.mealTray = [];

  state.progreso = JSON.parse(localStorage.getItem(uKey('progreso')) || '[]');
  state.escaneos = JSON.parse(localStorage.getItem(uKey('escaneos')) || '[]');
  state.labs = JSON.parse(localStorage.getItem(uKey('labs')) || '[]');
  const savedRoutine = JSON.parse(localStorage.getItem(uKey('gym_routine')) || 'null');
  state.gymRoutine = Array.isArray(savedRoutine) && savedRoutine.length ? savedRoutine : JSON.parse(JSON.stringify(DEFAULT_GYM_ROUTINE));
  state.gymLogs = JSON.parse(localStorage.getItem(uKey('gym_logs')) || '[]');
  state.gymDraft = JSON.parse(localStorage.getItem(uKey('gym_draft')) || '{}');
  state.activeGymDayIdx = 0;
}

// --- NAVEGACIÓN ---
function switchTab(tab, title, fromPop) {
  if (state.currentTab === 'scanner' && tab !== 'scanner') stopBarcodeCamera();
  state.currentTab = tab;
  document.querySelectorAll('.tab-view').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('headerTitle').textContent = title;
  document.getElementById('mainScroll').scrollTo({ top: 0, behavior: 'smooth' });

  document.querySelectorAll('.nav-item, .side-btn').forEach(btn => {
    if (btn.dataset.tab) btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  if (!fromPop) pushNavState({ tab });
  renderActiveTabIfNeeded(false);
  if (tab === 'progreso') renderCharts();
}

function switchSubTab(sub) {
  ['gym', 'super', 'peso', 'labs'].forEach(id => {
    document.getElementById('sub-' + id).classList.toggle('hidden', id !== sub);
    const btn = document.getElementById('subBtn-' + id);
    if (btn) btn.className = `pressable py-2.5 rounded-xl text-[11px] sm:text-xs font-bold ${id === sub ? 'btn-primary' : 'text-muted'}`;
  });
  if (sub === 'gym') renderGym();
  if (sub === 'peso') renderCharts();
}

function openGymDirect() {
  switchTab('progreso', 'Súper y Progreso');
  switchSubTab('gym');
}

// =========================================================================
// REGISTRAR COMIDA: BASE EXACTA 0ms + VOZ/IA TRADUCTOR + COMBOS + RECETAS
// =========================================================================
function openMealSheet(defaultTab, defaultMomento) {
  state.mealModalTab = defaultTab || 'voice';
  state.selectedFoodPicker = null;
  state.parsedVoiceItems = [];
  state.parsedMealTitle = '';
  state.parsedMealNote = '';
  state.parsedMealMult = 1;
  state.parsedMealRawText = '';
  state.mealTray = [];
  if (defaultMomento) {
    const sel = document.getElementById('mealMomentoInput');
    if (sel) sel.value = defaultMomento;
  } else {
    const hr = new Date().getHours();
    const sel = document.getElementById('mealMomentoInput');
    if (sel) sel.value = hr < 12 ? 'Desayuno' : hr < 17 ? 'Comida' : hr < 22 ? 'Cena' : 'Colación';
  }
  const manualBox = document.getElementById('manualKcalFields');
  if (manualBox) manualBox.classList.add('hidden');
  const cfForm = document.getElementById('customFoodForm');
  if (cfForm) cfForm.classList.add('hidden');
  const previewBox = document.getElementById('aiMealPreviewBox');
  if (previewBox) { previewBox.innerHTML = ''; previewBox.classList.add('hidden'); }
  const picker = document.getElementById('foodPortionPicker');
  if (picker) picker.classList.add('hidden');
  const searchIn = document.getElementById('foodSearchInput');
  if (searchIn) searchIn.value = '';

  renderMealTray();
  document.getElementById('mealSheet').classList.remove('hidden');
  pushNavState({ modal: 'meal' });
  switchMealModalTab(state.mealModalTab);
}

function closeMealSheet() {
  stopVoiceDictation();
  state.mealTray = [];
  renderMealTray();
  document.getElementById('mealSheet').classList.add('hidden');
}

function openScannerFromMealSheet(mode = 'meal') {
  const momento = document.getElementById('mealMomentoInput')?.value || 'Comida';
  state.scanTargetMomento = momento;
  closeMealSheet();
  setScanMode(mode);
  switchTab('scanner', 'Escáner');
  toast(`Listo para escanear tu ${momento === 'Colación' ? 'Snack' : momento} 📷`);
}

function toggleManualMealFields() {
  const box = document.getElementById('manualKcalFields');
  if (box) box.classList.toggle('hidden');
}

function fillQuickManualKcal(kcal) {
  const nameIn = document.getElementById('manualFoodName');
  const kcalIn = document.getElementById('mealKcalInput');
  if (kcalIn) kcalIn.value = kcal;
  if (nameIn && !nameIn.value.trim()) nameIn.value = `Registro rápido (${kcal} cal)`;
}

function toggleCustomFoodForm() {
  const f = document.getElementById('customFoodForm');
  if (!f) return;
  f.classList.toggle('hidden');
  if (!f.classList.contains('hidden')) {
    const q = document.getElementById('foodSearchInput')?.value.trim() || '';
    const nIn = document.getElementById('cfNameIn');
    if (nIn && !nIn.value.trim() && q) nIn.value = q;
    nIn?.focus();
  }
}

function calcAtwaterInto(protId, carbsId, fatId, kcalId) {
  const p = Number(document.getElementById(protId)?.value) || 0;
  const c = Number(document.getElementById(carbsId)?.value) || 0;
  const f = Number(document.getElementById(fatId)?.value) || 0;
  const k = computeAtwaterKcal(p, c, f);
  const kEl = document.getElementById(kcalId);
  if (kEl) kEl.value = k;
  toast(`Kcal Atwater: ${k} cal (${p}×4 + ${c}×4 + ${f}×9) ✓`);
}

async function saveCustomFoodItem(foodObj) {
  const p = Math.max(0, Math.round((Number(foodObj.p) || 0) * 10) / 10);
  const ch = Math.max(0, Math.round((Number(foodObj.ch) || 0) * 10) / 10);
  const f = Math.max(0, Math.round((Number(foodObj.f) || 0) * 10) / 10);
  const rawK = Number(foodObj.k) || computeAtwaterKcal(p, ch, f);
  const item = {
    id: foodObj.id || ('cf_' + Date.now()),
    n: String(foodObj.n || 'Alimento propio').trim(),
    c: String(foodObj.c || 'Mis alimentos'),
    u: String(foodObj.u || 'porción').trim(),
    g: Math.max(1, Number(foodObj.g) || 100),
    k: Math.max(0, Math.round(rawK)),
    p,
    ch,
    f,
    na: Math.max(0, Math.round(Number(foodObj.na) || 0)),
    isCustom: true
  };
  state.customFoods = state.customFoods.filter(x => x.id !== item.id && x.n.toLowerCase() !== item.n.toLowerCase());
  state.customFoods.unshift(item);
  localStorage.setItem(uKey('custom_foods'), JSON.stringify(state.customFoods));
  if (state.gasUrl) {
    try { await postGas({ action: 'saveCustomFood', userId: state.currentUserId, data: item }); } catch {}
  }
  return item;
}

async function createCustomFoodFromForm() {
  const n = document.getElementById('cfNameIn')?.value.trim();
  const u = document.getElementById('cfUnitIn')?.value.trim() || 'porción';
  const g = Number(document.getElementById('cfGramsIn')?.value) || 100;
  const p = Number(document.getElementById('cfProtIn')?.value) || 0;
  const ch = Number(document.getElementById('cfCarbsIn')?.value) || 0;
  const f = Number(document.getElementById('cfFatIn')?.value) || 0;
  const k = Number(document.getElementById('cfKcalIn')?.value) || computeAtwaterKcal(p, ch, f);
  const na = Number(document.getElementById('cfSodiumIn')?.value) || 0;
  if (!n || (!k && !na)) return toast('Escribe el nombre y las calorías (o macros)');

  const created = await saveCustomFoodItem({ n, u, g, k, p, ch, f, na });
  ['cfNameIn', 'cfUnitIn', 'cfGramsIn', 'cfKcalIn', 'cfProtIn', 'cfCarbsIn', 'cfFatIn', 'cfSodiumIn'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  toggleCustomFoodForm();
  addFoodToTrayDirect(created, 1, 'unit', 'none', 'none');
  renderFoodSearchList();
  toast(`"${created.n}" guardado en Mis Alimentos y añadido al plato ✓`);
}

async function deleteCustomFood(foodId, ev) {
  if (ev) ev.stopPropagation();
  const target = state.customFoods.find(f => f.id === foodId);
  if (!target || !confirm(`¿Borrar "${target.n}" de Mis Alimentos?`)) return;
  state.customFoods = state.customFoods.filter(f => f.id !== foodId);
  localStorage.setItem(uKey('custom_foods'), JSON.stringify(state.customFoods));
  renderFoodSearchList();
  toast('Alimento eliminado ✓');
  if (state.gasUrl) {
    try { await postGas({ action: 'deleteCustomFood', userId: state.currentUserId, data: target }); } catch {}
  }
}

function bumpFoodFreq(foodId) {
  if (!foodId) return;
  state.foodFreqMap[foodId] = (Number(state.foodFreqMap[foodId]) || 0) + 1;
  if (state.currentUserId) localStorage.setItem(uKey('food_freq'), JSON.stringify(state.foodFreqMap));
}

function switchMealModalTab(tab) {
  state.mealModalTab = tab;
  const panels = {
    search: 'mealTabSearchPanel',
    voice: 'mealTabVoicePanel',
    combos: 'mealTabCombosPanel',
    recipe: 'mealTabRecipePanel'
  };
  Object.keys(panels).forEach(k => {
    document.getElementById(panels[k]).classList.toggle('hidden', k !== tab);
    const btn = document.getElementById('mealTabBtn-' + k);
    if (btn) btn.className = `pressable py-2 rounded-xl text-[11px] font-bold ${k === tab ? 'btn-primary' : 'text-muted'}`;
  });
  if (tab === 'search') { renderFoodCatChips(); renderFoodSearchList(); }
  else if (tab === 'voice') { renderTextCalcOriginChips(); setTimeout(() => document.getElementById('mealNameInput')?.focus(), 80); }
  else if (tab === 'combos') renderCombosAndRecents();
  else if (tab === 'recipe') renderMealRecipePicker();
}

function setFoodSearchCat(cat) {
  state.foodSearchCat = cat;
  renderFoodCatChips();
  renderFoodSearchList();
}

function renderFoodCatChips() {
  const el = document.getElementById('foodCatChips');
  if (!el) return;
  el.innerHTML = FOOD_CATEGORIES.map(c => `
    <button type="button" onclick="window.app.setFoodSearchCat('${c}')" class="pressable px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${state.foodSearchCat === c ? 'btn-primary' : 'card-soft text-muted'}">${c === 'Mis alimentos' ? `⭐ Míos (${state.customFoods.length})` : c}</button>
  `).join('');
}

function renderFoodSearchList() {
  const q = document.getElementById('foodSearchInput')?.value || '';
  const results = searchFoods(q, state.foodSearchCat, state.customFoods, state.foodFreqMap).slice(0, 50);
  const listEl = document.getElementById('foodSearchList');
  if (!listEl) return;
  if (!results.length) {
    listEl.innerHTML = `
      <div class="text-center py-6 space-y-2.5">
        <p class="text-xs text-muted">No encontramos "${escapeHtml(q)}" en el catálogo.</p>
        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" onclick="window.app.toggleCustomFoodForm()" class="pressable px-3.5 py-2 rounded-xl card-soft text-sky-400 text-xs font-bold">+ Crearlo en Mis Alimentos</button>
          <button type="button" onclick="window.app.calculateSearchTextWithAI()" class="pressable px-3.5 py-2 rounded-xl btn-primary text-xs font-bold">✨ Calcular con IA</button>
        </div>
      </div>`;
    return;
  }
  const trimmedQ = q.trim();
  const aiShortcutBanner = trimmedQ.length >= 4
    ? `<button type="button" onclick="window.app.calculateSearchTextWithAI()" class="pressable w-full p-2.5 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-left flex items-center justify-between gap-2 mb-1.5">
         <div class="min-w-0">
           <div class="text-xs font-extrabold text-emerald-400">✨ Calcular calorías con IA</div>
           <div class="text-[11px] text-main truncate">"${escapeHtml(trimmedQ)}"</div>
         </div>
         <span class="px-2.5 py-1 rounded-lg btn-primary text-[11px] font-bold shrink-0">Calcular →</span>
       </button>`
    : '';
  listEl.innerHTML = aiShortcutBanner + results.map(f => {
    const freq = Number(state.foodFreqMap[f.id]) || 0;
    const inTrayCount = state.mealTray.filter(t => t.foodId === f.id).length;
    const naVal = Number(f.na) || 0;
    const naBadge = naVal >= 300 ? 'text-rose-400 font-bold' : (naVal >= 150 ? 'text-amber-400 font-semibold' : 'text-muted');
    return `
      <div onclick="window.app.selectFoodForPortion('${escapeJsStr(f.id)}')" class="pressable card-soft p-2.5 sm:p-3 flex items-center justify-between gap-2 hover:border-emerald-500/40 ${inTrayCount > 0 ? 'border-emerald-500/45 bg-emerald-500/5' : ''}">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5">
            <span class="text-xs sm:text-sm font-bold text-main truncate">${escapeHtml(f.n)}</span>
            ${f.state === 'crudo' ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-400 shrink-0">Crudo</span>' : ''}
            ${f.isCustom ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-500/15 text-sky-400 shrink-0">Mío</span>' : (freq >= 2 ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-400 shrink-0">★</span>' : '')}
            ${inTrayCount > 0 ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-emerald-500 text-white shrink-0">En plato</span>` : ''}
          </div>
          <div class="text-[11px] text-muted mt-0.5">${escapeHtml(f.u)} · <span class="text-emerald-400 font-semibold">${f.p}g P</span> · ${f.ch}g C · ${f.f}g G · <span class="${naBadge}">${naVal}mg Na</span></div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="text-xs sm:text-sm font-extrabold text-main tabular-nums">${f.k} <span class="text-[10px] font-normal text-muted">cal</span></span>
          ${f.isCustom ? `<button type="button" onclick="window.app.deleteCustomFood('${escapeJsStr(f.id)}', event)" class="pressable w-7 h-7 rounded-lg card text-muted hover:text-rose-400 text-[11px] flex items-center justify-center" title="Borrar">✕</button>` : ''}
          <button type="button" onclick="window.app.quickAddFoodToTray('${escapeJsStr(f.id)}', event)" class="pressable w-8 h-8 rounded-xl btn-primary flex items-center justify-center text-base font-extrabold" title="Agregar 1 porción al plato">+</button>
        </div>
      </div>`;
  }).join('');
}

function quickAddFoodToTray(foodId, ev) {
  if (ev) ev.stopPropagation();
  const food = findFoodById(foodId, state.customFoods);
  if (!food) return;
  addFoodToTrayDirect(food, 1, 'unit', 'none', 'none');
  renderFoodSearchList();
}

function addFoodToTrayDirect(food, amount, mode = 'unit', oilOpt = 'none', saltOpt = 'none') {
  bumpFoodFreq(food.id);
  const existing = state.mealTray.find(t => t.foodId === food.id && t.mode === mode && t.oilOpt === oilOpt && t.saltOpt === saltOpt);
  if (existing && mode === 'unit') {
    existing.qty = Math.round((existing.qty + amount) * 4) / 4;
  } else {
    state.mealTray.push({
      uid: 'tr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      foodId: food.id,
      food,
      mode,
      qty: mode === 'unit' ? amount : 1,
      grams: mode === 'grams' ? amount : (food.g || 100),
      oilOpt: oilOpt || 'none',
      saltOpt: saltOpt || 'none'
    });
  }
  renderMealTray();
}

function selectFoodForPortion(foodId) {
  const food = findFoodById(foodId, state.customFoods);
  if (!food) return;
  const preferGrams = food.u === '100 g';
  state.selectedFoodPicker = {
    food,
    mode: preferGrams ? 'grams' : 'unit',
    qty: 1,
    grams: food.g || 100,
    oilOpt: 'none',
    saltOpt: 'none'
  };
  renderFoodPortionPicker();
  const el = document.getElementById('foodPortionPicker');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function switchFoodRawCooked() {
  const p = state.selectedFoodPicker;
  if (!p || !p.food?.pairId) return;
  const paired = findFoodById(p.food.pairId, state.customFoods);
  if (!paired) return;
  p.food = paired;
  p.mode = 'grams';
  p.grams = p.grams || paired.g || 100;
  renderFoodPortionPicker();
  toast(`Cambiado a ${paired.n} ⚖️`);
}

function setPortionMode(mode) {
  if (!state.selectedFoodPicker) return;
  state.selectedFoodPicker.mode = mode;
  renderFoodPortionPicker();
}

function setPortionPreset(val) {
  if (!state.selectedFoodPicker) return;
  if (state.selectedFoodPicker.mode === 'grams') state.selectedFoodPicker.grams = Number(val) || 100;
  else state.selectedFoodPicker.qty = Number(val) || 1;
  renderFoodPortionPicker();
}

function setPortionOilOpt(optId) {
  if (!state.selectedFoodPicker) return;
  state.selectedFoodPicker.oilOpt = optId || 'none';
  renderFoodPortionPicker();
}

function setPortionSaltOpt(optId) {
  if (!state.selectedFoodPicker) return;
  state.selectedFoodPicker.saltOpt = optId || 'none';
  renderFoodPortionPicker();
}

function stepPortionQty(delta) {
  if (!state.selectedFoodPicker) return;
  const p = state.selectedFoodPicker;
  if (p.mode === 'grams') {
    p.grams = Math.max(5, Math.round((p.grams + delta * 10) / 5) * 5);
  } else {
    p.qty = Math.max(0.25, Math.round((p.qty + delta) * 4) / 4);
  }
  renderFoodPortionPicker();
}

function setPortionDirect(val) {
  if (!state.selectedFoodPicker) return;
  const num = Math.max(0, Number(val) || 0);
  if (state.selectedFoodPicker.mode === 'grams') state.selectedFoodPicker.grams = num;
  else state.selectedFoodPicker.qty = num;
  renderFoodPortionPicker();
}

function closeFoodPortionPicker() {
  state.selectedFoodPicker = null;
  const el = document.getElementById('foodPortionPicker');
  if (el) el.classList.add('hidden');
}

function renderFoodPortionPicker() {
  const el = document.getElementById('foodPortionPicker');
  const p = state.selectedFoodPicker;
  if (!el || !p) return;
  const amount = p.mode === 'grams' ? p.grams : p.qty;
  const m = computeFoodMacros(p.food, amount, p.mode, p.oilOpt, p.saltOpt);
  const showPrepOpts = ['Proteína', 'Carbohidrato', 'Verdura', 'Leguminosa', 'Platillo'].includes(p.food.c);
  const paired = p.food.pairId ? findFoodById(p.food.pairId, state.customFoods) : null;

  const unitPresets = [0.5, 1, 1.5, 2, 3];
  const gramPresets = [30, 50, 80, 100, 120, 150, 200];
  const presets = p.mode === 'grams' ? gramPresets : unitPresets;

  el.innerHTML = `
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <div class="text-sm font-extrabold text-main leading-tight">${escapeHtml(p.food.n)}</div>
        <div class="text-[11px] text-muted mt-0.5">Base: ${escapeHtml(p.food.u)} (${p.food.k} cal · ${p.food.na || 0}mg Na)</div>
      </div>
      <button type="button" onclick="window.app.closeFoodPortionPicker()" class="w-7 h-7 rounded-full card-soft text-xs font-bold text-muted shrink-0">✕</button>
    </div>

    ${paired ? `
      <button type="button" onclick="window.app.switchFoodRawCooked()" class="pressable w-full py-1.5 px-3 rounded-xl bg-amber-500/12 border border-amber-500/30 text-amber-400 text-[11px] font-bold flex items-center justify-between">
        <span>⚖️ Estado: <strong>${p.food.state === 'crudo' ? 'CRUDO (en seco)' : 'COCIDO'}</strong></span>
        <span>🔄 Cambiar a ${paired.state === 'crudo' ? 'Crudo' : 'Cocido'}</span>
      </button>` : ''}

    <div class="grid grid-cols-2 gap-1.5">
      <button type="button" onclick="window.app.setPortionMode('unit')" class="pressable py-1.5 rounded-xl text-xs font-bold ${p.mode === 'unit' ? 'btn-primary' : 'card-soft text-muted'}">Por ${escapeHtml(p.food.u.split('(')[0].trim())}</button>
      <button type="button" onclick="window.app.setPortionMode('grams')" class="pressable py-1.5 rounded-xl text-xs font-bold ${p.mode === 'grams' ? 'btn-primary' : 'card-soft text-muted'}">⚖️ Báscula (g / ml)</button>
    </div>

    <div class="flex items-center justify-center gap-1 flex-wrap">
      ${presets.map(v => `
        <button type="button" onclick="window.app.setPortionPreset(${v})" class="pressable qty-chip ${Number(amount) === v ? 'active' : ''}">${p.mode === 'grams' ? (v + 'g') : (v === 0.5 ? '½' : v + '×')}</button>
      `).join('')}
    </div>

    <div class="flex items-center justify-between gap-2">
      <button type="button" onclick="window.app.stepPortionQty(${p.mode === 'grams' ? -1 : -0.5})" class="pressable w-11 h-11 rounded-xl card-soft text-lg font-extrabold text-main">−</button>
      <div class="flex-1 text-center">
        <input type="number" step="${p.mode === 'grams' ? '1' : '0.25'}" min="0" value="${amount}" oninput="window.app.setPortionDirect(this.value)" class="w-24 text-center py-2 font-extrabold text-base tabular-nums" />
        <span class="text-xs text-muted ml-1">${p.mode === 'grams' ? 'g' : 'porc.'}</span>
      </div>
      <button type="button" onclick="window.app.stepPortionQty(${p.mode === 'grams' ? 1 : 0.5})" class="pressable w-11 h-11 rounded-xl btn-primary text-lg font-extrabold">+</button>
    </div>

    ${showPrepOpts ? `
      <div class="space-y-2 pt-1 border-t border-[var(--border)]">
        <div class="space-y-1">
          <div class="text-[10px] font-bold text-muted">🍳 Grasa al cocinar:</div>
          <div class="flex gap-1 overflow-x-auto no-scrollbar pb-0.5">
            ${COOKING_OIL_OPTS.map(o => `
              <button type="button" onclick="window.app.setPortionOilOpt('${o.id}')" class="pressable prep-chip ${p.oilOpt === o.id ? 'active' : ''}">${o.label}${o.kcal ? ` +${o.kcal}` : ''}</button>
            `).join('')}
          </div>
        </div>
        <div class="space-y-1">
          <div class="text-[10px] font-bold text-muted">🧂 Sal / Sodio añadido:</div>
          <div class="flex gap-1 overflow-x-auto no-scrollbar pb-0.5">
            ${COOKING_SALT_OPTS.map(s => `
              <button type="button" onclick="window.app.setPortionSaltOpt('${s.id}')" class="pressable prep-chip ${p.saltOpt === s.id ? 'salt-active' : ''}">${s.label}${s.na ? ` +${s.na}mg` : ''}</button>
            `).join('')}
          </div>
        </div>
      </div>` : ''}

    <div class="grid grid-cols-5 gap-1 text-center text-[11px]">
      <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Kcal</span><strong class="text-main tabular-nums">${m.kcal}</strong></div>
      <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Prot</span><strong class="text-emerald-400 tabular-nums">${m.prot}g</strong></div>
      <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Carbs</span><strong class="text-amber-400 tabular-nums">${m.carbs}g</strong></div>
      <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Grasa</span><strong class="text-sky-400 tabular-nums">${m.fat}g</strong></div>
      <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Sodio</span><strong class="${m.sodium >= 400 ? 'text-rose-400' : 'text-main'} tabular-nums">${m.sodium}mg</strong></div>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <button type="button" onclick="window.app.addSelectedFoodToTray()" class="pressable btn-primary font-bold text-xs sm:text-sm py-3 rounded-xl">+ Al Plato</button>
      <button type="button" onclick="window.app.confirmSelectedFood()" class="pressable btn-emerald font-bold text-xs sm:text-sm py-3 rounded-xl">✓ Guardar ya</button>
    </div>
  `;
  el.classList.remove('hidden');
}

function addSelectedFoodToTray() {
  const p = state.selectedFoodPicker;
  if (!p) return;
  const amount = p.mode === 'grams' ? p.grams : p.qty;
  addFoodToTrayDirect(p.food, amount, p.mode, p.oilOpt, p.saltOpt);
  closeFoodPortionPicker();
  renderFoodSearchList();
  toast(`Añadido al plato ✓`);
}

function formatPrepSuffix(oilOpt, saltOpt) {
  const parts = [];
  const o = getOilOpt(oilOpt);
  const s = getSaltOpt(saltOpt);
  if (o && o.id !== 'none') parts.push(o.short);
  if (s && s.id !== 'none') parts.push(s.short);
  return parts.length ? ` · ${parts.join(' ')}` : '';
}

async function confirmSelectedFood() {
  const p = state.selectedFoodPicker;
  if (!p) return;
  const amount = p.mode === 'grams' ? p.grams : p.qty;
  const m = computeFoodMacros(p.food, amount, p.mode, p.oilOpt, p.saltOpt);
  const momento = document.getElementById('mealMomentoInput').value;
  const descQty = p.mode === 'grams' ? `${amount}g` : `${amount} × ${p.food.u.split('(')[0].trim()}`;
  const alimento = `${p.food.n} (${descQty})${formatPrepSuffix(p.oilOpt, p.saltOpt)}`;
  bumpFoodFreq(p.food.id);
  await pushMealLog({
    momento,
    alimento,
    kcal: m.kcal,
    prot: m.prot,
    carbs: m.carbs,
    fat: m.fat,
    sodium: m.sodium
  });
  closeFoodPortionPicker();
  if (!state.mealTray.length) closeMealSheet();
  toast(`Guardado: +${m.kcal} cal · ${m.sodium} mg Na ✓`);
}

// --- BANDEJA EN VIVO "TU PLATO" (SUMA EXACTA SIN PÉRDIDA DE DECIMALES) ---
function stepTrayItem(idx, delta) {
  const it = state.mealTray[idx];
  if (!it) return;
  if (it.mode === 'grams') {
    it.grams = Math.max(5, Math.round((it.grams + delta * 20) / 5) * 5);
  } else {
    it.qty = Math.round((it.qty + delta) * 4) / 4;
    if (it.qty <= 0) state.mealTray.splice(idx, 1);
  }
  renderMealTray();
  if (state.mealModalTab === 'search') renderFoodSearchList();
}

function removeTrayItem(idx) {
  state.mealTray.splice(idx, 1);
  renderMealTray();
  if (state.mealModalTab === 'search') renderFoodSearchList();
}

function clearMealTray() {
  state.mealTray = [];
  renderMealTray();
  if (state.mealModalTab === 'search') renderFoodSearchList();
}

function renderMealTray() {
  const box = document.getElementById('mealTrayBox');
  if (!box) return;
  if (!state.mealTray.length) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }

  let rawKcal = 0, rawProt = 0, rawCarbs = 0, rawFat = 0, rawNa = 0;
  const rows = state.mealTray.map((it, idx) => {
    const amount = it.mode === 'grams' ? it.grams : it.qty;
    const m = computeFoodMacros(it.food, amount, it.mode, it.oilOpt, it.saltOpt);
    rawKcal += m.rawKcal; rawProt += m.rawProt; rawCarbs += m.rawCarbs; rawFat += m.rawFat; rawNa += m.rawNa;
    const qtyLabel = it.mode === 'grams' ? `${it.grams}g` : `${it.qty}×`;
    const prep = formatPrepSuffix(it.oilOpt, it.saltOpt);
    return `
      <div class="flex items-center justify-between gap-2 text-xs py-1 border-b border-[var(--border)] last:border-0">
        <div class="min-w-0 flex-1 truncate">
          <strong class="text-emerald-400">${qtyLabel}</strong> <span class="text-main font-semibold">${escapeHtml(it.food.n)}</span><span class="text-[10px] text-amber-400">${escapeHtml(prep)}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <span class="text-[10px] font-bold text-muted tabular-nums mr-1">${m.kcal}cal · ${m.sodium}mg</span>
          <button type="button" onclick="window.app.stepTrayItem(${idx}, -0.5)" class="pressable w-6 h-6 rounded-lg card-soft text-xs font-bold text-main">−</button>
          <button type="button" onclick="window.app.stepTrayItem(${idx}, 0.5)" class="pressable w-6 h-6 rounded-lg card-soft text-xs font-bold text-emerald-400">+</button>
          <button type="button" onclick="window.app.removeTrayItem(${idx})" class="pressable w-6 h-6 rounded-lg card-soft text-[10px] text-muted">✕</button>
        </div>
      </div>`;
  }).join('');

  const totKcal = Math.round(rawKcal);
  const totProt = Math.round(rawProt * 10) / 10;
  const totCarbs = Math.round(rawCarbs * 10) / 10;
  const totFat = Math.round(rawFat * 10) / 10;
  const totNa = Math.round(rawNa);

  box.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <div class="text-xs font-extrabold text-main">🍽️ Tu Plato (${state.mealTray.length})</div>
      <button type="button" onclick="window.app.clearMealTray()" class="text-[11px] text-muted font-bold">Limpiar</button>
    </div>
    <div class="text-[11px] font-extrabold tabular-nums flex items-center justify-between card-soft px-2.5 py-1.5">
      <span class="text-emerald-400">${totKcal} cal · ${totProt}g P · ${totCarbs}g C · ${totFat}g G</span>
      <span class="${totNa >= 600 ? 'text-rose-400' : 'text-sky-400'}">🧂 ${totNa} mg</span>
    </div>
    <div class="max-h-28 overflow-y-auto pr-1">${rows}</div>
    <div class="grid grid-cols-3 gap-2">
      <button type="button" onclick="window.app.saveMealTray(false)" class="pressable col-span-2 btn-emerald font-bold text-xs sm:text-sm py-3 rounded-xl">✅ Guardar Plato (${totKcal} cal)</button>
      <button type="button" onclick="window.app.saveMealTray(true)" class="pressable card-soft text-amber-400 font-bold text-xs py-3 rounded-xl">⭐ + Combo</button>
    </div>
  `;
  box.classList.remove('hidden');
}

async function saveMealTray(alsoSaveCombo) {
  if (!state.mealTray.length) return;
  const momento = document.getElementById('mealMomentoInput').value;
  const now = new Date();
  const hora = now.toTimeString().slice(0, 5);
  const targetDate = state.selectedDate || getLocalDateStr(0);

  let rawKcal = 0, rawProt = 0, rawCarbs = 0, rawFat = 0, rawNa = 0;
  const comboParts = [];
  const entries = state.mealTray.map((it, idx) => {
    const amount = it.mode === 'grams' ? it.grams : it.qty;
    const m = computeFoodMacros(it.food, amount, it.mode, it.oilOpt, it.saltOpt);
    rawKcal += m.rawKcal; rawProt += m.rawProt; rawCarbs += m.rawCarbs; rawFat += m.rawFat; rawNa += m.rawNa;
    const descQty = it.mode === 'grams' ? `${it.grams}g` : `${it.qty} × ${it.food.u.split('(')[0].trim()}`;
    const prep = formatPrepSuffix(it.oilOpt, it.saltOpt);
    comboParts.push(`${it.mode === 'grams' ? it.grams + 'g ' : (it.qty === 1 ? '' : it.qty + '× ')}${it.food.n.split('(')[0].trim()}`);
    return {
      id: 'm_' + Date.now() + '_' + idx,
      fecha: targetDate,
      hora,
      momento,
      alimento: `${it.food.n} (${descQty})${prep}`,
      kcal: m.kcal,
      prot: m.prot,
      carbs: m.carbs,
      fat: m.fat,
      sodium: m.sodium
    };
  });

  const totKcal = Math.round(rawKcal);
  const totProt = Math.round(rawProt * 10) / 10;
  const totCarbs = Math.round(rawCarbs * 10) / 10;
  const totFat = Math.round(rawFat * 10) / 10;
  const totNa = Math.round(rawNa);

  entries.forEach(entry => state.mealsHist.unshift(entry));
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();

  const comboLabel = comboParts.join(' + ').slice(0, 75);
  const recents = JSON.parse(localStorage.getItem(uKey('recent_meals')) || '[]').filter(x => x.alimento !== comboLabel);
  recents.unshift({ momento, alimento: comboLabel, kcal: totKcal, prot: totProt, carbs: totCarbs, fat: totFat, sodium: totNa });
  localStorage.setItem(uKey('recent_meals'), JSON.stringify(recents.slice(0, 10)));

  if (alsoSaveCombo) {
    await saveNewCombo({ name: comboLabel, momento, kcal: totKcal, prot: totProt, carbs: totCarbs, fat: totFat, sodium: totNa });
  }

  renderMeals();
  triggerPop('kcalRemainingBig');
  closeMealSheet();
  toast(alsoSaveCombo ? `Plato guardado (+${totKcal} cal · ${totNa}mg Na) y en ⭐ Combos ✓` : `Plato guardado (+${totKcal} cal · ${totNa}mg Na) ✓`);

  if (state.gasUrl) {
    try { await postGas({ action: 'addMealsBatch', userId: state.currentUserId, items: entries }); } catch {}
  }
}

// --- VOZ (WEB SPEECH API) + TRADUCTOR IA A BASE EXACTA ---
function toggleVoiceDictation() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) return toast('Tu navegador no soporta dictado; escribe tu comida arriba');
  if (state.isListening) {
    stopVoiceDictation();
    return;
  }
  try {
    const rec = new SpeechRec();
    rec.lang = 'es-MX';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    state.voiceRecog = rec;
    state.isListening = true;
    const btn = document.getElementById('voiceMicBtn');
    if (btn) btn.classList.add('mic-listening');
    toast('Escuchando... di qué comiste');

    rec.onresult = ev => {
      const transcript = ev.results[0][0].transcript;
      const input = document.getElementById('mealNameInput');
      if (input) input.value = transcript;
      stopVoiceDictation();
      parseMealWithExactDB();
    };
    rec.onerror = () => { stopVoiceDictation(); toast('No se pudo escuchar; intenta de nuevo'); };
    rec.onend = () => stopVoiceDictation();
    rec.start();
  } catch {
    stopVoiceDictation();
    toast('Activa permisos de micrófono para dictar');
  }
}

function stopVoiceDictation() {
  state.isListening = false;
  const btn = document.getElementById('voiceMicBtn');
  if (btn) btn.classList.remove('mic-listening');
  if (state.voiceRecog) {
    try { state.voiceRecog.stop(); } catch {}
    state.voiceRecog = null;
  }
}

function submitQuickHoyMeal(ev) {
  if (ev) ev.preventDefault();
  const inp = document.getElementById('hoyQuickMealInput');
  const txt = (inp?.value || '').trim();
  if (!txt) {
    openMealSheet('voice');
    return;
  }
  inp.value = '';
  openMealSheet('voice');
  const modalInp = document.getElementById('mealNameInput');
  if (modalInp) modalInp.value = txt;
  parseMealWithExactDB();
}

function calculateSearchTextWithAI() {
  const q = (document.getElementById('foodSearchInput')?.value || '').trim();
  switchMealModalTab('voice');
  const modalInp = document.getElementById('mealNameInput');
  if (modalInp && q) modalInp.value = q;
  if (q) parseMealWithExactDB();
}

function setTextCalcOrigin(origin) {
  state.textCalcOrigin = origin || 'auto';
  renderTextCalcOriginChips();
}

function renderTextCalcOriginChips() {
  const el = document.getElementById('textCalcOriginChips');
  if (!el) return;
  const opts = [
    { id: 'auto', label: '✨ Auto' },
    { id: 'casero', label: '🏠 Casero' },
    { id: 'restaurante', label: '🍲 Fonda' },
    { id: 'calle', label: '🌮 Calle' }
  ];
  el.innerHTML = opts.map(o => `
    <button type="button" onclick="window.app.setTextCalcOrigin('${o.id}')" class="pressable py-1.5 px-2 rounded-xl text-[11px] font-bold ${state.textCalcOrigin === o.id ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/45' : 'card-soft text-muted'}">${o.label}</button>
  `).join('');
}

async function parseMealWithExactDB(clarification) {
  const input = document.getElementById('mealNameInput');
  const text = (input?.value || state.parsedMealRawText || '').trim();
  if (!text) return toast('Escribe o dicta qué comiste primero');
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec');

  state.parsedMealRawText = text;
  const btn = document.getElementById('aiQuickSaveBtn');
  const previewBox = document.getElementById('aiMealPreviewBox');
  state.parsedVoiceItems = [];
  state.parsedMealMult = 1;
  if (previewBox) {
    previewBox.innerHTML = '<div class="card-soft p-4 text-center text-xs text-muted">Calculando calorías y macros de <strong class="text-main">"' + escapeHtml(text) + '"</strong>...</div>';
    previewBox.classList.remove('hidden');
  }
  if (btn) { btn.textContent = 'Calculando...'; btn.disabled = true; }

  try {
    const context = {};
    if (state.textCalcOrigin && state.textCalcOrigin !== 'auto') context.origin = state.textCalcOrigin;
    if (clarification) context.clarification = String(clarification).trim();

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = ctrl ? setTimeout(() => ctrl.abort(), 22000) : null;
    const tClientStart = Date.now();
    let res;
    try {
      res = await fetch(state.gasUrl, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'estimateMealText', userId: state.currentUserId, text, context }),
        signal: ctrl ? ctrl.signal : undefined
      });
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
    const rawText = await res.text();
    let data = null;
    try { data = JSON.parse(rawText); } catch {}
    if (!data || data.status !== 'ok' || !data.est) {
      throw new Error(data?.message || 'La IA no devolvió una respuesta válida. Revisa que publicaste la versión v15.7 en Apps Script.');
    }
    const elapsedMs = Date.now() - tClientStart;
    state.parsedMealMeta = data.meta || { model: 'Gemini', ms: elapsedMs, cached: false };
    state.parsedMealMeta.clientMs = elapsedMs;

    const est = data.est;
    const rawList = Array.isArray(est.desglose) && est.desglose.length
      ? est.desglose
      : [{ item: est.alimento || text, porcion: '1 porción', grams: 100, kcal: est.kcal, prot: est.prot, carbs: est.carbs, fat: est.fat, sodium: est.sodium }];

    const items = rawList.map(d => {
      const grams = Math.max(1, Math.round(Number(d.grams) || 100));
      const p = Math.max(0, Number(d.prot) || 0);
      const c = Math.max(0, Number(d.carbs) || 0);
      const f = Math.max(0, Number(d.fat) || 0);
      const na = Math.max(0, Math.round(Number(d.sodium) || 0));
      let k = Math.max(0, Math.round(Number(d.kcal) || 0));
      const atw = computeAtwaterKcal(p, c, f);
      if (atw > 0 && (k === 0 || (Math.abs(k - atw) > 25 && Math.abs(k - atw) / atw > 0.15))) k = atw;
      return {
        name: String(d.item || 'Ingrediente'),
        porcion: String(d.porcion || (grams + 'g')),
        grams,
        baseGrams: grams,
        perG: { k: k / grams, p: p / grams, c: c / grams, f: f / grams, na: na / grams }
      };
    });

    state.parsedVoiceItems = items;
    state.parsedMealTitle = String(est.alimento || text).trim();
    state.parsedMealNote = String(est.nota_calculo || '').trim();
    state.parsedMealConf = String(est.confianza || 'MEDIA').toUpperCase();
    renderParsedVoicePreview();
  } catch (err) {
    const msg = err?.name === 'AbortError'
      ? 'La consulta tardó más de 22s (posible saturación de Google o versión vieja en Apps Script). Toca Reintentar.'
      : (err?.message || 'Error consultando la IA');
    if (previewBox) {
      previewBox.innerHTML = `<div class="card-soft p-3 text-xs text-rose-400 space-y-2"><p>❌ ${escapeHtml(msg)}</p><button type="button" onclick="window.app.parseMealWithExactDB()" class="pressable px-3 py-1.5 rounded-lg card text-main font-bold">🔄 Reintentar</button></div>`;
      previewBox.classList.remove('hidden');
    }
    toast('Error IA: ' + msg);
  } finally {
    if (btn) { btn.textContent = '✨ Calcular Calorías'; btn.disabled = false; }
  }
}

function refineTextMealWithNote() {
  const inp = document.getElementById('textMealRefineInput');
  const note = (inp?.value || '').trim();
  if (!note) return toast('Escribe una aclaración (ej. "sin aceite", "chica", "con salsa")');
  parseMealWithExactDB(note);
}

function scaleParsedMeal(mult) {
  state.parsedMealMult = Number(mult) || 1;
  renderParsedVoicePreview();
}

function stepVoiceItemGrams(idx, delta) {
  const item = state.parsedVoiceItems[idx];
  if (!item) return;
  item.grams = Math.max(5, Math.round((item.grams + delta) / 5) * 5);
  renderParsedVoicePreview();
}

function setVoiceItemGrams(idx, val) {
  const item = state.parsedVoiceItems[idx];
  if (!item) return;
  item.grams = Math.max(0, Math.round(Number(val) || 0));
  renderParsedVoicePreview();
}

function stepVoiceItemQty(idx, delta) {
  const item = state.parsedVoiceItems[idx];
  if (!item) return;
  stepVoiceItemGrams(idx, Math.round(delta * 20));
}

function removeVoiceItem(idx) {
  state.parsedVoiceItems.splice(idx, 1);
  renderParsedVoicePreview();
}

function getParsedMealTotals() {
  const mult = state.parsedMealMult || 1;
  let rk = 0, rp = 0, rc = 0, rf = 0, rna = 0, totG = 0;
  state.parsedVoiceItems.forEach(it => {
    const g = Math.max(0, Number(it.grams) || 0) * mult;
    totG += g;
    rk += it.perG.k * g;
    rp += it.perG.p * g;
    rc += it.perG.c * g;
    rf += it.perG.f * g;
    rna += it.perG.na * g;
  });
  return {
    grams: Math.round(totG),
    kcal: Math.round(rk),
    prot: Math.round(rp * 10) / 10,
    carbs: Math.round(rc * 10) / 10,
    fat: Math.round(rf * 10) / 10,
    sodium: Math.round(rna)
  };
}

function renderParsedVoicePreview() {
  const box = document.getElementById('aiMealPreviewBox');
  if (!box) return;
  if (!state.parsedVoiceItems.length) {
    box.innerHTML = '<p class="text-xs text-muted text-center py-2">No quedaron ingredientes. Escribe de nuevo qué comiste.</p>';
    box.classList.remove('hidden');
    return;
  }

  const mult = state.parsedMealMult || 1;
  const tot = getParsedMealTotals();
  const title = state.parsedMealTitle || state.parsedMealRawText || 'Comida';

  const rowsHtml = state.parsedVoiceItems.map((it, idx) => {
    const effG = Math.max(0, Number(it.grams) || 0) * mult;
    const k = Math.round(it.perG.k * effG);
    const p = Math.round(it.perG.p * effG * 10) / 10;
    const na = Math.round(it.perG.na * effG);
    return `
      <div class="card-soft p-2.5 flex items-center justify-between gap-2">
        <div class="min-w-0 flex-1">
          <div class="text-xs font-bold text-main truncate">${escapeHtml(it.name)}</div>
          <div class="text-[10px] text-muted tabular-nums">${escapeHtml(it.porcion)} · <strong class="text-main">${k} cal</strong> · <span class="text-emerald-400">${p}g P</span> · ${na}mg Na</div>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="window.app.stepVoiceItemGrams(${idx}, -10)" class="pressable w-6 h-7 rounded-lg card text-xs font-bold text-main">−</button>
          <input type="number" min="0" step="5" value="${it.grams}" onchange="window.app.setVoiceItemGrams(${idx}, this.value)" class="w-12 py-1 text-center text-[11px] font-bold tabular-nums" />
          <span class="text-[10px] text-muted">g</span>
          <button type="button" onclick="window.app.stepVoiceItemGrams(${idx}, 10)" class="pressable w-6 h-7 rounded-lg card text-xs font-bold text-emerald-400">+</button>
          <button type="button" onclick="window.app.removeVoiceItem(${idx})" class="pressable w-6 h-7 rounded-lg card text-[10px] text-muted hover:text-rose-400">✕</button>
        </div>
      </div>`;
  }).join('');

  box.innerHTML = `
    <div class="card p-3.5 space-y-2.5 border border-emerald-500/35">
      <div class="flex items-center justify-between gap-2">
        <strong class="text-sm text-main leading-tight">${escapeHtml(title)}</strong>
        <div class="flex items-center gap-1 shrink-0">
          ${state.parsedMealMeta ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-400 tabular-nums">⚡ ${((state.parsedMealMeta.clientMs || state.parsedMealMeta.ms || 0) / 1000).toFixed(1)}s</span>` : ''}
          ${confidenceBadgeHtml(state.parsedMealConf)}
        </div>
      </div>
      <div class="grid grid-cols-5 gap-1 text-center">
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Kcal</span><strong class="text-xs sm:text-sm text-main tabular-nums">${tot.kcal}</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Prot</span><strong class="text-xs sm:text-sm text-emerald-400 tabular-nums">${tot.prot}g</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Carbs</span><strong class="text-xs sm:text-sm text-amber-400 tabular-nums">${tot.carbs}g</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Grasa</span><strong class="text-xs sm:text-sm text-sky-400 tabular-nums">${tot.fat}g</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Sodio</span><strong class="text-xs sm:text-sm ${tot.sodium >= 450 ? 'text-rose-400' : 'text-main'} tabular-nums">${tot.sodium}mg</strong></div>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        ${[0.5, 1, 1.5, 2].map(m => `
          <button type="button" onclick="window.app.scaleParsedMeal(${m})" class="pressable py-1.5 rounded-lg text-[11px] font-bold ${mult === m ? 'btn-primary' : 'card-soft text-muted'}">${m === 0.5 ? '½ porc.' : m + '×'}</button>
        `).join('')}
      </div>
      <div class="space-y-1.5">${rowsHtml}</div>
      ${state.parsedMealNote ? `<p class="text-[11px] text-muted leading-snug">📌 ${escapeHtml(state.parsedMealNote)}</p>` : ''}
      <div class="flex gap-1.5">
        <input id="textMealRefineInput" type="text" placeholder="¿Corregir algo? Ej. sin aceite, chica, con salsa..." class="flex-1 px-2.5 py-2 text-xs" />
        <button type="button" onclick="window.app.refineTextMealWithNote()" class="pressable px-3 py-2 rounded-xl card-soft text-sky-400 text-xs font-bold shrink-0">🔄 Ajustar</button>
      </div>
      <div class="grid grid-cols-4 gap-1.5 pt-1">
        <button type="button" onclick="window.app.confirmParsedVoiceMeal(false, false)" class="pressable col-span-2 btn-emerald font-bold text-xs sm:text-sm py-3 rounded-xl">✅ Guardar (${tot.kcal} cal)</button>
        <button type="button" onclick="window.app.confirmParsedVoiceMeal(true, false)" class="pressable card-soft text-amber-400 font-bold text-[11px] py-3 rounded-xl">⭐ Combo</button>
        <button type="button" onclick="window.app.confirmParsedVoiceMeal(false, true)" class="pressable card-soft text-sky-400 font-bold text-[11px] py-3 rounded-xl">💾 Mío</button>
      </div>
    </div>
  `;
  box.classList.remove('hidden');
}

async function confirmParsedVoiceMeal(alsoSaveCombo, alsoSaveFood) {
  if (!state.parsedVoiceItems.length) return;
  const momento = document.getElementById('mealMomentoInput').value;
  const tot = getParsedMealTotals();
  const mult = state.parsedMealMult || 1;
  const baseTitle = state.parsedMealTitle || state.parsedMealRawText || 'Comida';
  const alimento = mult === 1 ? baseTitle : `${baseTitle} (${mult}×)`;
  const payload = {
    momento,
    alimento,
    kcal: tot.kcal,
    prot: tot.prot,
    carbs: tot.carbs,
    fat: tot.fat,
    sodium: tot.sodium
  };
  await pushMealLog(payload);
  if (alsoSaveCombo) {
    await saveNewCombo({ name: alimento.slice(0, 65), ...payload });
  }
  if (alsoSaveFood) {
    await saveCustomFoodItem({
      n: alimento.slice(0, 65),
      c: 'Mis alimentos',
      u: tot.grams ? `${tot.grams} g` : 'porción',
      g: tot.grams || 100,
      k: tot.kcal,
      p: tot.prot,
      ch: tot.carbs,
      f: tot.fat,
      na: tot.sodium
    });
  }
  const inp = document.getElementById('mealNameInput');
  if (inp) inp.value = '';
  state.parsedVoiceItems = [];
  closeMealSheet();
  const extra = alsoSaveCombo ? ' y guardado en ⭐ Combos' : (alsoSaveFood ? ' y guardado en ⭐ Mis Alimentos' : '');
  toast(`Guardado: +${tot.kcal} cal · ${tot.sodium}mg Na${extra} ✓`);
}

// --- MIS COMBOS / FAVORITOS ---
function toggleNewComboForm() {
  const f = document.getElementById('newComboForm');
  if (f) f.classList.toggle('hidden');
}

async function saveNewCombo(c) {
  const combo = {
    id: 'cb_' + Date.now(),
    name: c.name,
    momento: c.momento || 'Comida',
    kcal: Math.round(Number(c.kcal) || 0),
    prot: Math.round((Number(c.prot) || 0) * 10) / 10,
    carbs: Math.round((Number(c.carbs) || 0) * 10) / 10,
    fat: Math.round((Number(c.fat) || 0) * 10) / 10,
    sodium: Math.round(Number(c.sodium) || 0)
  };
  state.combos.unshift(combo);
  localStorage.setItem(uKey('combos'), JSON.stringify(state.combos));
  if (state.gasUrl) {
    try { await postGas({ action: 'saveCombo', userId: state.currentUserId, data: combo }); } catch {}
  }
  return combo;
}

async function createCustomCombo() {
  const name = document.getElementById('comboNameIn').value.trim();
  const prot = Number(document.getElementById('comboProtIn').value) || 0;
  const carbs = Number(document.getElementById('comboCarbsIn').value) || 0;
  const fat = Number(document.getElementById('comboFatIn').value) || 0;
  const kcal = Number(document.getElementById('comboKcalIn').value) || computeAtwaterKcal(prot, carbs, fat);
  const sodium = Number(document.getElementById('comboSodiumIn')?.value) || 0;
  const momento = document.getElementById('mealMomentoInput').value;
  if (!name || !kcal) return toast('Escribe nombre y calorías del combo');
  await saveNewCombo({ name, momento, kcal, prot, carbs, fat, sodium });
  ['comboNameIn', 'comboKcalIn', 'comboProtIn', 'comboCarbsIn', 'comboFatIn', 'comboSodiumIn'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  toggleNewComboForm();
  renderCombosAndRecents();
  toast('Combo guardado ✓');
}

async function deleteCombo(idx) {
  const c = state.combos[idx];
  if (!c) return;
  state.combos.splice(idx, 1);
  localStorage.setItem(uKey('combos'), JSON.stringify(state.combos));
  renderCombosAndRecents();
  if (state.gasUrl) {
    try { await postGas({ action: 'deleteCombo', userId: state.currentUserId, data: c }); } catch {}
  }
}

async function logComboByIdx(idx) {
  const c = state.combos[idx];
  if (!c) return;
  const momento = document.getElementById('mealMomentoInput')?.value || c.momento || 'Comida';
  await pushMealLog({ momento, alimento: c.name, kcal: c.kcal, prot: c.prot, carbs: c.carbs || 0, fat: c.fat || 0, sodium: c.sodium || 0 });
  closeMealSheet();
  toast(`Agregado: ${c.name} (+${c.kcal} cal) ✓`);
}

function renderCombosAndRecents() {
  const listEl = document.getElementById('combosList');
  if (listEl) {
    listEl.innerHTML = state.combos.map((c, idx) => `
      <div class="card-soft p-2.5 flex items-center justify-between gap-2">
        <div class="min-w-0 flex-1">
          <div class="text-xs sm:text-sm font-bold text-main truncate">${escapeHtml(c.name)}</div>
          <div class="text-[11px] text-muted"><strong class="text-emerald-400">${c.kcal} cal</strong> · ${c.prot}g P · ${c.carbs || 0}g C · ${c.fat || 0}g G${c.sodium ? ` · ${c.sodium}mg Na` : ''}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="window.app.logComboByIdx(${idx})" class="pressable px-3 py-1.5 rounded-xl btn-primary text-xs font-bold">+ Agregar</button>
          <button onclick="window.app.deleteCombo(${idx})" class="pressable w-7 h-7 rounded-lg card text-muted text-xs">✕</button>
        </div>
      </div>
    `).join('') || '<p class="text-xs text-muted text-center py-3">Sin combos aún.</p>';
  }

  const recents = JSON.parse(localStorage.getItem(uKey('recent_meals')) || '[]');
  const recBox = document.getElementById('recentMealsQuickBox');
  const recList = document.getElementById('recentMealsQuickList');
  if (recents.length && recBox && recList) {
    recBox.classList.remove('hidden');
    recList.innerHTML = recents.slice(0, 6).map(m => `
      <div class="card-soft p-2.5 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-bold text-main truncate">${escapeHtml(m.alimento)}</div>
          <div class="text-[11px] text-muted">${m.momento} · <strong class="text-emerald-400">${m.kcal} cal</strong> · ${m.prot}g P${m.sodium ? ` · ${m.sodium}mg Na` : ''}</div>
        </div>
        <button onclick="window.app.pickRecipeForMeal('${escapeJsStr(m.alimento)}','${escapeJsStr(m.momento)}',${m.kcal},${m.prot},${m.carbs || 0},${m.fat || 0},${m.sodium || 0})" class="pressable px-3 py-1.5 rounded-xl btn-emerald text-xs font-bold shrink-0">+ Repetir</button>
      </div>
    `).join('');
  } else if (recBox) {
    recBox.classList.add('hidden');
  }
}

function renderMealRecipePicker() {
  const q = (document.getElementById('mealRecipeSearch')?.value || '').toLowerCase();
  const list = getAllRecipes().filter(r => r.kcal > 0 && (!q || r.title.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q)));
  const el = document.getElementById('mealRecipePickerList');
  if (!list.length) { el.innerHTML = '<p class="text-xs text-muted text-center py-6">No se encontraron recetas.</p>'; return; }
  el.innerHTML = list.map(r => `
    <div class="card-soft p-2.5 flex items-center gap-3">
      <div class="w-11 h-11 rounded-xl overflow-hidden shrink-0 bg-slate-800 flex items-center justify-center">
        ${r.img ? `<img src="${r.img}" alt="${escapeHtml(r.title)}" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : `<span class="text-lg">${r.icon || '🍲'}</span>`}
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-xs font-bold text-main truncate">${escapeHtml(r.title)}</div>
        <div class="text-[11px] text-muted">${r.cat} · <strong class="text-emerald-400">${r.kcal} cal</strong> · ${r.prot}g P · ${r.sodium || 120}mg Na</div>
      </div>
      <button onclick="window.app.pickRecipeForMeal('${escapeJsStr(r.title)}','${escapeJsStr(r.cat)}',${r.kcal},${r.prot},${r.carbs || 0},${r.fat || 0},${r.sodium || 120})" class="pressable px-3 py-1.5 rounded-xl btn-primary text-xs font-bold shrink-0">+ Agregar</button>
    </div>
  `).join('');
}

async function pickRecipeForMeal(title, cat, kcal, prot, carbs = 0, fat = 0, sodium = 0) {
  const momento = cat === 'Salsas' ? 'Comida' : (cat === 'Snacks' ? 'Colación' : (document.getElementById('mealSheet')?.classList.contains('hidden') ? (cat || 'Comida') : (document.getElementById('mealMomentoInput')?.value || cat || 'Comida')));
  await pushMealLog({ momento, alimento: title, kcal: Number(kcal) || 0, prot: Number(prot) || 0, carbs: Number(carbs) || 0, fat: Number(fat) || 0, sodium: Number(sodium) || 0 });
  closeMealSheet();
  toast(`Agregado: ${title} (+${kcal} cal) ✓`);
}

async function addMealManual() {
  const alimento = (document.getElementById('manualFoodName')?.value || document.getElementById('mealNameInput')?.value || '').trim();
  const prot = Number(document.getElementById('mealProtInput').value) || 0;
  const carbs = Number(document.getElementById('mealCarbsInput')?.value) || 0;
  const fat = Number(document.getElementById('mealFatInput')?.value) || 0;
  const kcal = Number(document.getElementById('mealKcalInput').value) || computeAtwaterKcal(prot, carbs, fat);
  const sodium = Number(document.getElementById('mealSodiumInput')?.value) || 0;
  const momento = document.getElementById('mealMomentoInput').value;
  const saveToFoods = Boolean(document.getElementById('manualSaveToFoods')?.checked);
  if (!alimento || (!kcal && !sodium)) return toast('Escribe el alimento y sus calorías (o macros)');

  if (saveToFoods) {
    await saveCustomFoodItem({ n: alimento, u: 'porción', g: 100, k: kcal, p: prot, ch: carbs, f: fat, na: sodium });
  }
  await pushMealLog({ momento, alimento, kcal, prot, carbs, fat, sodium });
  ['manualFoodName', 'mealNameInput', 'mealKcalInput', 'mealProtInput', 'mealCarbsInput', 'mealFatInput', 'mealSodiumInput'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  const chk = document.getElementById('manualSaveToFoods');
  if (chk) chk.checked = false;
  closeMealSheet();
  toast(saveToFoods ? `+${kcal} cal · ${sodium}mg Na y guardado en Mis Alimentos ✓` : `+${kcal} cal · ${sodium}mg Na registradas ✓`);
}

// --- RENDER PRINCIPAL: ANILLO CALORÍAS + 3 MACROS + 7 DÍAS + 4 BLOQUES DE COMIDA ---
function getPrevDateStr(baseDateStr) {
  const [y, m, d] = (baseDateStr || getLocalDateStr(0)).split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function slotMatchesMomento(slotKey, momento) {
  const mom = momento || 'Comida';
  if (slotKey === 'Colación') return mom === 'Colación' || mom === 'Snacks' || mom === 'Snack';
  return mom === slotKey;
}

function hasPrevSlotMeals(slotKey) {
  const prevStr = getPrevDateStr(state.selectedDate);
  return state.mealsHist.some(m => m.fecha === prevStr && slotMatchesMomento(slotKey, m.momento));
}

async function repeatYesterdaySlot(slotKey) {
  const prevStr = getPrevDateStr(state.selectedDate);
  const prevItems = state.mealsHist.filter(m => m.fecha === prevStr && slotMatchesMomento(slotKey, m.momento));
  if (!prevItems.length) return toast('No hay registros de ayer en este bloque');
  const hora = new Date().toTimeString().slice(0, 5);
  const cloned = prevItems.map((pm, idx) => ({
    id: 'm_' + Date.now() + '_' + idx,
    fecha: state.selectedDate,
    hora,
    momento: slotKey,
    alimento: pm.alimento,
    kcal: Number(pm.kcal) || 0,
    prot: Number(pm.prot) || 0,
    carbs: Number(pm.carbs) || 0,
    fat: Number(pm.fat) || 0,
    sodium: Number(pm.sodium) || 0
  }));
  cloned.forEach(entry => state.mealsHist.unshift(entry));
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();
  renderMeals();
  triggerPop('kcalRemainingBig');
  toast(`Repetido ${slotKey === 'Colación' ? 'Snacks' : slotKey} de ayer (${cloned.length}) ✓`);
  if (state.gasUrl) {
    try { await postGas({ action: 'addMealsBatch', userId: state.currentUserId, items: cloned }); } catch {}
  }
}

function renderMeals() {
  const { goals, consumed, remaining } = getTodayTotalsAndRemaining();
  const pct = Math.min(1, consumed.kcal / Math.max(1, goals.kcal));
  const circ = 295.3;

  const ring = document.getElementById('kcalRing');
  ring.style.strokeDashoffset = circ - (circ * pct);

  const remBig = document.getElementById('kcalRemainingBig');
  const remSub = document.getElementById('kcalRemainingSub');
  const statusEl = document.getElementById('kcalStatusPill');

  if (remaining.kcal >= 200) {
    ring.setAttribute('stroke', '#10B981');
    remBig.textContent = remaining.kcal;
    remSub.textContent = 'restantes';
    statusEl.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400';
    statusEl.textContent = 'En objetivo';
  } else if (remaining.kcal >= 0) {
    ring.setAttribute('stroke', '#F59E0B');
    remBig.textContent = remaining.kcal;
    remSub.textContent = 'restantes';
    statusEl.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-400';
    statusEl.textContent = 'Casi al límite';
  } else {
    ring.setAttribute('stroke', '#FB7185');
    remBig.textContent = `+${Math.abs(remaining.kcal)}`;
    remSub.textContent = 'excedidas';
    statusEl.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/15 text-rose-400';
    statusEl.textContent = 'Meta superada';
  }

  document.getElementById('kcalConsumed').textContent = consumed.kcal;
  document.getElementById('kcalGoalText').textContent = `/ ${goals.kcal}`;
  document.getElementById('protConsumed').textContent = `${consumed.prot}/${goals.prot}g`;
  document.getElementById('carbsConsumed').textContent = `${consumed.carbs}/${goals.carbs}g`;
  document.getElementById('fatConsumed').textContent = `${consumed.fat}/${goals.fat}g`;
  document.getElementById('protBar').style.width = Math.min(100, (consumed.prot / Math.max(1, goals.prot)) * 100) + '%';
  document.getElementById('carbsBar').style.width = Math.min(100, (consumed.carbs / Math.max(1, goals.carbs)) * 100) + '%';
  document.getElementById('fatBar').style.width = Math.min(100, (consumed.fat / Math.max(1, goals.fat)) * 100) + '%';

  // Recuadro de Sodio del Día (mg)
  const naCard = document.getElementById('sodiumDayCard');
  const naCons = document.getElementById('sodiumConsumed');
  const naGoal = document.getElementById('sodiumGoalText');
  const naBar = document.getElementById('sodiumBar');
  const naPill = document.getElementById('sodiumStatusPill');
  const naTip = document.getElementById('sodiumTipLine');
  const naPct = Math.min(100, Math.round((consumed.sodium / Math.max(1, goals.sodium)) * 100));
  if (naCons) naCons.textContent = consumed.sodium.toLocaleString('es-MX');
  if (naGoal) naGoal.textContent = `/ ${goals.sodium.toLocaleString('es-MX')} mg`;
  if (naBar) naBar.style.width = naPct + '%';

  if (consumed.sodium <= goals.sodium * 0.75) {
    if (naCard) naCard.className = 'sodium-card space-y-2';
    if (naBar) naBar.className = 'h-full bg-emerald-400 transition-all duration-500 rounded-full';
    if (naPill) { naPill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400'; naPill.textContent = 'Bajo control'; }
    if (naTip) naTip.classList.add('hidden');
  } else if (consumed.sodium <= goals.sodium) {
    if (naCard) naCard.className = 'sodium-card warn space-y-2';
    if (naBar) naBar.className = 'h-full bg-amber-400 transition-all duration-500 rounded-full';
    if (naPill) { naPill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400'; naPill.textContent = 'Cerca del límite'; }
    if (naTip) naTip.classList.add('hidden');
  } else {
    if (naCard) naCard.className = 'sodium-card danger space-y-2';
    if (naBar) naBar.className = 'h-full bg-rose-500 transition-all duration-500 rounded-full';
    if (naPill) { naPill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-400'; naPill.textContent = `+${(consumed.sodium - goals.sodium).toLocaleString('es-MX')} mg exceso`; }
    if (naTip) naTip.classList.remove('hidden');
  }

  // Render 7-Day Weekly Calorie Balance
  const last7 = [];
  for (let i = -6; i <= 0; i++) {
    const f = getLocalDateStr(i);
    const dayKcal = state.mealsHist.filter(m => m.fecha === f).reduce((a, m) => a + (Number(m.kcal) || 0), 0);
    last7.push({ fecha: f, shortDay: getShortDayLetter(f), kcal: Math.round(dayKcal) });
  }
  const activeDays = last7.filter(d => d.kcal > 0);
  const avgKcal = activeDays.length ? Math.round(activeDays.reduce((a, d) => a + d.kcal, 0) / activeDays.length) : 0;
  const avgEl = document.getElementById('weeklyAvgKcalBadge');
  if (avgEl) avgEl.textContent = `Prom: ${avgKcal} kcal`;
  renderWeeklyCalorieBars('weeklyCalorieBars', last7, goals.kcal, state.selectedDate);

  // Render 4 Meal Slots (Desayuno, Comida, Cena, Snacks)
  const slotsBox = document.getElementById('mealSlotsContainer');
  if (!slotsBox) return;

  slotsBox.innerHTML = MEAL_SLOTS.map(slot => {
    const slotMeals = state.mealsToday
      .map((m, idx) => ({ m, idx }))
      .filter(({ m }) => {
        const mom = m.momento || 'Comida';
        if (slot.key === 'Colación') return mom === 'Colación' || mom === 'Snacks' || mom === 'Snack';
        return mom === slot.key;
      });
    const subKcal = slotMeals.reduce((a, x) => a + (Number(x.m.kcal) || 0), 0);
    const subProt = Math.round(slotMeals.reduce((a, x) => a + (Number(x.m.prot) || 0), 0) * 10) / 10;
    const subNa = Math.round(slotMeals.reduce((a, x) => a + (Number(x.m.sodium) || 0), 0));

    return `
      <div class="card p-4 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-9 h-9 rounded-xl card-soft flex items-center justify-center text-base shrink-0">${slot.icon}</span>
            <div class="min-w-0">
              <div class="text-sm font-extrabold text-main leading-tight">${slot.label}</div>
              <div class="text-[11px] text-muted tabular-nums">${subKcal > 0 ? `<strong class="text-main">${subKcal} kcal</strong> · ${subProt}g P${subNa > 0 ? ` · <span class="${subNa >= 600 ? 'text-rose-400 font-bold' : 'text-sky-400'}">${subNa}mg Na</span>` : ''}` : 'Sin registros'}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${!slotMeals.length && hasPrevSlotMeals(slot.key) ? `<button onclick="window.app.repeatYesterdaySlot('${slot.key}')" class="pressable px-2.5 py-2 rounded-xl card-soft text-sky-400 text-[11px] font-bold" title="Repetir lo mismo de ayer">↺ Ayer</button>` : ''}
            <button onclick="window.app.openMealSheet('voice','${slot.key}')" class="pressable px-3 py-2 rounded-xl btn-primary text-xs font-bold flex items-center gap-1">
              <span>+</span> Agregar
            </button>
          </div>
        </div>
        ${slotMeals.length ? `
          <div class="space-y-1.5 pt-1 border-t border-[var(--border)]">
            ${slotMeals.map(({ m, idx }) => `
              <div class="card-soft p-2.5 flex items-center justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <div class="text-xs sm:text-sm font-bold text-main truncate">${escapeHtml(m.alimento)}</div>
                  <div class="text-[10px] text-muted mt-0.5 tabular-nums">${m.hora || ''} · <span class="text-emerald-400 font-semibold">${Math.round((m.prot || 0) * 10) / 10}g P</span>${(m.carbs || m.fat) ? ` · ${Math.round((m.carbs || 0) * 10) / 10}g C · ${Math.round((m.fat || 0) * 10) / 10}g G` : ''}${m.sodium ? ` · <span class="${m.sodium >= 450 ? 'text-rose-400 font-bold' : ''}">${Math.round(m.sodium)}mg Na</span>` : ''}</div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <span class="text-xs sm:text-sm font-extrabold text-main tabular-nums mr-1">${m.kcal}</span>
                  <button onclick="window.app.openEditMealModal(${idx})" class="pressable w-7 h-7 rounded-lg card text-sky-400 flex items-center justify-center text-xs" title="Editar">✎</button>
                  <button onclick="window.app.removeMealLocal(${idx})" class="pressable w-7 h-7 rounded-lg card text-muted hover:text-rose-400 flex items-center justify-center text-xs" title="Borrar">✕</button>
                </div>
              </div>`).join('')}
          </div>` : ''}
      </div>`;
  }).join('');
}

function persistMealsLocal() {
  localStorage.setItem(uKey('meals_hist'), JSON.stringify(state.mealsHist));
  localStorage.setItem(uKey('meals_today'), JSON.stringify(getMealsForDate(getLocalDateStr(0))));
}

async function pushMealLog(m) {
  const now = new Date();
  const targetDate = m.fecha || state.selectedDate || getLocalDateStr(0);
  const entry = {
    id: 'm_' + Date.now(),
    fecha: targetDate,
    hora: now.toTimeString().slice(0, 5),
    momento: m.momento || 'Comida',
    alimento: m.alimento,
    kcal: Math.round(Number(m.kcal) || 0),
    prot: Math.round((Number(m.prot) || 0) * 10) / 10,
    carbs: Math.round((Number(m.carbs) || 0) * 10) / 10,
    fat: Math.round((Number(m.fat) || 0) * 10) / 10,
    sodium: Math.round(Number(m.sodium) || 0)
  };
  state.mealsHist.unshift(entry);
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();
  const recents = JSON.parse(localStorage.getItem(uKey('recent_meals')) || '[]').filter(x => x.alimento !== entry.alimento);
  recents.unshift({ momento: entry.momento, alimento: entry.alimento, kcal: entry.kcal, prot: entry.prot, carbs: entry.carbs, fat: entry.fat, sodium: entry.sodium });
  localStorage.setItem(uKey('recent_meals'), JSON.stringify(recents.slice(0, 10)));
  renderMeals();
  triggerPop('kcalRemainingBig');
  if (state.gasUrl) {
    try { await postGas({ action: 'addMealLog', userId: state.currentUserId, data: entry }); } catch {}
  }
}

function openEditMealModal(idx) {
  const m = state.mealsToday[idx];
  if (!m) return;
  state.editingMeal = {
    idx, fecha: m.fecha, oldAlimento: m.alimento, oldKcal: Number(m.kcal) || 0,
    baseKcal: Number(m.kcal) || 0, baseProt: Number(m.prot) || 0,
    baseCarbs: Number(m.carbs) || 0, baseFat: Number(m.fat) || 0,
    baseSodium: Number(m.sodium) || 0, ref: m
  };
  document.getElementById('editMealName').value = m.alimento;
  document.getElementById('editMealMomento').value = m.momento || 'Comida';
  document.getElementById('editMealKcal').value = m.kcal || 0;
  document.getElementById('editMealProt').value = m.prot || 0;
  document.getElementById('editMealCarbs').value = m.carbs || 0;
  document.getElementById('editMealFat').value = m.fat || 0;
  document.getElementById('editMealSodium').value = m.sodium || 0;
  document.getElementById('editMealModal').classList.remove('hidden');
  pushNavState({ modal: 'editMeal' });
}

function closeEditMealModal() {
  document.getElementById('editMealModal').classList.add('hidden');
  state.editingMeal = null;
}

function scaleEditMeal(mult) {
  const ed = state.editingMeal;
  if (!ed) return;
  document.getElementById('editMealKcal').value = Math.round(ed.baseKcal * mult);
  document.getElementById('editMealProt').value = Math.round(ed.baseProt * mult * 10) / 10;
  document.getElementById('editMealCarbs').value = Math.round(ed.baseCarbs * mult * 10) / 10;
  document.getElementById('editMealFat').value = Math.round(ed.baseFat * mult * 10) / 10;
  document.getElementById('editMealSodium').value = Math.round(ed.baseSodium * mult);
}

async function saveEditingMealAsCombo() {
  const name = document.getElementById('editMealName').value.trim();
  const momento = document.getElementById('editMealMomento').value;
  const kcal = Number(document.getElementById('editMealKcal').value) || 0;
  const prot = Number(document.getElementById('editMealProt').value) || 0;
  const carbs = Number(document.getElementById('editMealCarbs').value) || 0;
  const fat = Number(document.getElementById('editMealFat').value) || 0;
  const sodium = Number(document.getElementById('editMealSodium').value) || 0;
  if (!name) return;
  await saveNewCombo({ name, momento, kcal, prot, carbs, fat, sodium });
  toast('Guardado en ⭐ Mis Combos ✓');
}

async function saveEditedMeal() {
  const ed = state.editingMeal;
  if (!ed) return;
  const alimento = document.getElementById('editMealName').value.trim();
  const momento = document.getElementById('editMealMomento').value;
  const kcal = Math.max(0, Math.round(Number(document.getElementById('editMealKcal').value) || 0));
  const prot = Math.max(0, Math.round((Number(document.getElementById('editMealProt').value) || 0) * 10) / 10);
  const carbs = Math.max(0, Math.round((Number(document.getElementById('editMealCarbs').value) || 0) * 10) / 10);
  const fat = Math.max(0, Math.round((Number(document.getElementById('editMealFat').value) || 0) * 10) / 10);
  const sodium = Math.max(0, Math.round(Number(document.getElementById('editMealSodium').value) || 0));
  if (!alimento) return toast('Escribe el nombre del alimento');

  ed.ref.alimento = alimento; ed.ref.momento = momento;
  ed.ref.kcal = kcal; ed.ref.prot = prot; ed.ref.carbs = carbs; ed.ref.fat = fat; ed.ref.sodium = sodium;
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();
  renderMeals();
  closeEditMealModal();
  toast('Comida actualizada ✓');

  if (state.gasUrl) {
    try {
      await postGas({
        action: 'updateMealLog',
        userId: state.currentUserId,
        data: { fecha: ed.fecha, oldAlimento: ed.oldAlimento, oldKcal: ed.oldKcal, momento, alimento, kcal, prot, carbs, fat, sodium }
      });
    } catch {}
  }
}

async function removeMealLocal(idx) {
  const removed = state.mealsToday[idx];
  if (!removed) return;
  const histIdx = state.mealsHist.indexOf(removed);
  if (histIdx >= 0) state.mealsHist.splice(histIdx, 1);
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();
  renderMeals();
  if (state.gasUrl) {
    try { await postGas({ action: 'deleteMealLog', userId: state.currentUserId, data: removed }); } catch {}
  }
}

// =========================================================================
// SUPERPODERES IA: ¿QUÉ CENO HOY?, COMER FUERA, BATCH PLANNER, LAB & TICKET
// =========================================================================
function openDayCloserModal() {
  const { remaining } = getTodayTotalsAndRemaining();
  const box = document.getElementById('dayCloserStats');
  if (box) {
    box.innerHTML = `
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Te quedan</span><strong class="text-main tabular-nums">${remaining.kcal} cal</strong></div>
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Prot</span><strong class="text-emerald-400 tabular-nums">${remaining.prot}g</strong></div>
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Carbs</span><strong class="text-amber-400 tabular-nums">${remaining.carbs}g</strong></div>
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Grasa</span><strong class="text-sky-400 tabular-nums">${remaining.fat}g</strong></div>`;
  }
  document.getElementById('dayCloserResult').classList.add('hidden');
  document.getElementById('dayCloserModal').classList.remove('hidden');
  pushNavState({ modal: 'dayCloser' });
}
function closeDayCloserModal() { document.getElementById('dayCloserModal').classList.add('hidden'); }

async function runDayCloserAI() {
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec');
  const { remaining } = getTodayTotalsAndRemaining();
  const ingredients = document.getElementById('dayCloserIng')?.value.trim() || '';
  const hr = new Date().getHours();
  const momento = hr < 12 ? 'Desayuno' : hr < 17 ? 'Comida' : 'Cena';
  const btn = document.getElementById('dayCloserBtn');
  const resBox = document.getElementById('dayCloserResult');
  btn.textContent = 'Calculando opciones exactas...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'suggestDayCloser', userId: state.currentUserId, remaining, ingredients, momento, userProfileSummary: buildUserAiProfileSummary(getCurrentUser()) })
    });
    const data = await res.json();
    if (data.status !== 'ok' || !data.plan) throw new Error(data.message);
    const p = data.plan;
    resBox.innerHTML = `
      ${p.mensaje ? `<p class="text-xs text-emerald-400 font-semibold">💡 ${escapeHtml(p.mensaje)}</p>` : ''}
      ${(p.opciones || []).map(op => `
        <div class="card-soft p-3.5 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div><strong class="text-sm text-main">${escapeHtml(op.titulo)}</strong><div class="text-[11px] text-muted">${escapeHtml(op.tiempo || '10 min')}</div></div>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold shrink-0">${op.kcal} cal</span>
          </div>
          <div class="text-[11px] text-muted">${op.prot}g P · ${op.carbs || 0}g C · ${op.fat || 0}g G</div>
          <ul class="list-disc pl-4 text-xs text-main space-y-0.5">${(op.ingredientes || []).map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
          <p class="text-xs text-muted">${escapeHtml(op.pasos || '')}</p>
          <button onclick="window.app.pickRecipeForMeal('${escapeJsStr(op.titulo)}','${momento}',${op.kcal || 0},${op.prot || 0},${op.carbs || 0},${op.fat || 0},${op.sodium || 0}); window.app.closeDayCloserModal();" class="pressable w-full btn-emerald py-2.5 rounded-xl text-xs font-bold">+ Registrar en ${momento} (${op.kcal} cal)</button>
        </div>`).join('')}`;
    resBox.classList.remove('hidden');
  } catch (err) { toast(err?.message ? `Error IA: ${err.message}` : 'Error consultando la IA'); }
  finally { btn.textContent = '✨ Sugerir 2 opciones exactas'; btn.disabled = false; }
}

// Modo Comer Fuera
function openEatingOutModal() {
  document.getElementById('eatingOutResult').classList.add('hidden');
  document.getElementById('eatingOutModal').classList.remove('hidden');
  pushNavState({ modal: 'eatingOut' });
}
function closeEatingOutModal() { document.getElementById('eatingOutModal').classList.add('hidden'); }

async function runEatingOutAI(presetPlace) {
  const place = presetPlace || document.getElementById('eatingOutCustomInput')?.value.trim();
  if (!place) return toast('Elige o escribe el lugar');
  const { remaining } = getTodayTotalsAndRemaining();
  const box = document.getElementById('eatingOutResult');
  box.innerHTML = `<div class="card-soft p-4 text-center text-xs text-muted">Buscando mejores opciones en <strong>${escapeHtml(place)}</strong> para tus ${remaining.kcal} kcal libres...</div>`;
  box.classList.remove('hidden');
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'eatingOutCoach', userId: state.currentUserId, place, remaining, userProfileSummary: buildUserAiProfileSummary(getCurrentUser()) })
    });
    const data = await res.json();
    if (data.status !== 'ok' || !data.coach) throw new Error(data.message);
    const c = data.coach;
    box.innerHTML = `
      <div class="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs text-main"><strong>Tip para ${escapeHtml(place)}:</strong> ${escapeHtml(c.consejo || '')}</div>
      ${(c.evitar || []).length ? `<div class="text-xs text-rose-400"><strong>Evita pedir:</strong> ${c.evitar.map(escapeHtml).join(' · ')}</div>` : ''}
      <div class="space-y-2">
        ${(c.opciones || []).map(op => `
          <div class="card-soft p-3 space-y-1.5">
            <div class="flex justify-between gap-2"><strong class="text-xs sm:text-sm text-main">${escapeHtml(op.nombre)}</strong><span class="text-xs font-extrabold text-emerald-400 shrink-0">${op.kcal} cal</span></div>
            <p class="text-[11px] text-muted">${escapeHtml(op.detalle || '')} · ${op.prot || 0}g P · ${op.carbs || 0}g C · ${op.fat || 0}g G</p>
            <button onclick="window.app.pickRecipeForMeal('${escapeJsStr(op.nombre)}','Comida',${op.kcal || 0},${op.prot || 0},${op.carbs || 0},${op.fat || 0},${op.sodium || 0}); window.app.closeEatingOutModal();" class="pressable w-full btn-primary py-2 rounded-xl text-xs font-bold">+ Registrar si pido esto</button>
          </div>`).join('')}
      </div>`;
  } catch (err) {
    box.innerHTML = `<p class="text-xs text-rose-400 text-center py-3">Error IA: ${escapeHtml(err?.message || 'No se pudo consultar la IA.')}</p>`;
  }
}

// Planificador Semanal Batch por Presupuesto
function openBatchPlanModal() {
  document.getElementById('batchBudgetIn').value = state.superBudget || 900;
  document.getElementById('batchPlanResult').classList.add('hidden');
  document.getElementById('batchPlanModal').classList.remove('hidden');
  pushNavState({ modal: 'batchPlan' });
}
function closeBatchPlanModal() { document.getElementById('batchPlanModal').classList.add('hidden'); }

async function runBatchPlanAI() {
  const budget = Number(document.getElementById('batchBudgetIn').value) || 900;
  const days = Number(document.getElementById('batchDaysIn').value) || 4;
  const people = Number(document.getElementById('batchPeopleIn').value) || 1;
  const notes = document.getElementById('batchNotesIn').value.trim();
  const btn = document.getElementById('batchPlanBtn');
  const box = document.getElementById('batchPlanResult');
  btn.textContent = 'Armando menú y compras...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'planWeeklyBatch', userId: state.currentUserId, budget, days, people, notes, userProfileSummary: buildUserAiProfileSummary(getCurrentUser()) })
    });
    const data = await res.json();
    if (data.status !== 'ok' || !data.plan) throw new Error(data.message);
    state.pendingBatchPlan = data.plan;
    const p = data.plan;
    box.innerHTML = `
      <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-main space-y-1">
        <div class="flex justify-between font-bold"><span class="text-emerald-400">Estrategia Batch</span><span>Est: $${p.costoEstimado || budget}</span></div>
        <p>${escapeHtml(p.resumen || '')}</p>
      </div>
      <div class="space-y-1.5">
        ${(p.menu || []).map(m => `
          <div class="card-soft p-2.5 text-xs">
            <div class="flex justify-between font-bold text-main"><span>${escapeHtml(m.momento)}: ${escapeHtml(m.platillo)}</span><span class="text-emerald-400">${m.kcal} cal</span></div>
            <div class="text-[11px] text-muted mt-0.5">${escapeHtml(m.tipBatch || '')}</div>
          </div>`).join('')}
      </div>
      ${(p.compras || []).length ? `<button onclick="window.app.applyBatchPlanToShopping()" class="pressable w-full btn-emerald py-3 rounded-xl text-xs sm:text-sm font-bold">🛒 Enviar ${(p.compras || []).length} productos a mi Súper ($)</button>` : ''}`;
    box.classList.remove('hidden');
  } catch (err) { toast(err?.message ? `Error IA: ${err.message}` : 'Error armando el plan batch'); }
  finally { btn.textContent = '✨ Armar Menú y Compras'; btn.disabled = false; }
}

function applyBatchPlanToShopping() {
  const p = state.pendingBatchPlan;
  if (!p || !Array.isArray(p.compras)) return;
  state.shoppingItems = p.compras.map((c, idx) => ({
    id: 'bp_' + Date.now() + '_' + idx,
    name: c.name,
    price: Number(c.price) || 0,
    cat: c.cat || 'Batch',
    checked: false,
    isCustom: true
  }));
  saveShoppingLocal();
  renderShopping();
  closeBatchPlanModal();
  switchTab('progreso', 'Súper y Progreso');
  switchSubTab('super');
  toast('Lista del súper actualizada con tu plan Batch ✓');
}

// Lector IA de Foto de Estudios de Laboratorio
async function handleLabPhoto(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const btn = document.getElementById('scanLabBtn');
  const expBox = document.getElementById('labAiExplainBox');
  btn.textContent = 'Leyendo hoja con IA...'; btn.disabled = true;
  try {
    const { base64 } = await compressImageToBase64(file, 1100, 0.78);
    const prevLab = state.labs.length ? state.labs[0] : null;
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'scanLabImage', userId: state.currentUserId, imageBase64: base64, mimeType: 'image/jpeg', prevLab })
    });
    const data = await res.json();
    if (data.status !== 'ok' || !data.lab) throw new Error(data.message);
    const l = data.lab;
    if (l.fecha) document.getElementById('labFecha').value = l.fecha;
    if (l.glucosa !== null && l.glucosa !== undefined) document.getElementById('labGlucosa').value = l.glucosa;
    if (l.trigliceridos !== null && l.trigliceridos !== undefined) document.getElementById('labTrig').value = l.trigliceridos;
    if (l.colesterol !== null && l.colesterol !== undefined) document.getElementById('labCol').value = l.colesterol;
    if (l.alt !== null && l.alt !== undefined) document.getElementById('labAlt').value = l.alt;
    if (l.ast !== null && l.ast !== undefined) document.getElementById('labAst').value = l.ast;
    if (l.hba1c !== null && l.hba1c !== undefined) document.getElementById('labHba1c').value = l.hba1c;
    if (l.notas) document.getElementById('labNotas').value = l.notas;
    if (l.explicacion && expBox) {
      expBox.innerHTML = `<strong class="text-emerald-400 block mb-1">Lectura IA (revisa antes de guardar):</strong>${escapeHtml(l.explicacion)}`;
      expBox.classList.remove('hidden');
    }
    toast('Valores leídos · revisa y toca Guardar ✓');
  } catch { toast('No se pudo leer la hoja; intenta con mejor luz'); }
  finally { btn.textContent = '📷 Leer hoja de laboratorio con IA (auto-rellena)'; btn.disabled = false; }
}

// Lector IA de Ticket del Súper
async function handleReceiptImage(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const btn = document.getElementById('scanReceiptBtn');
  btn.textContent = 'Leyendo ticket con IA...'; btn.disabled = true;
  try {
    const { base64 } = await compressImageToBase64(file, 1100, 0.78);
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'scanReceiptImage', userId: state.currentUserId, imageBase64: base64, mimeType: 'image/jpeg' })
    });
    const data = await res.json();
    if (data.status !== 'ok' || !data.receipt) throw new Error(data.message);
    const items = Array.isArray(data.receipt.items) ? data.receipt.items : [];
    if (!items.length) return toast('No se encontraron alimentos en el ticket');

    let updated = 0, added = 0;
    items.forEach((ri, idx) => {
      const rName = String(ri.name || '').toLowerCase();
      const price = Math.max(0, Math.round(Number(ri.price) || 0));
      const existing = state.shoppingItems.find(si => {
        const w = si.name.toLowerCase().split(' ')[0];
        return w.length >= 4 && rName.includes(w);
      });
      if (existing) {
        existing.price = price;
        existing.checked = true;
        updated++;
      } else {
        state.shoppingItems.unshift({ id: 'rc_' + Date.now() + '_' + idx, name: ri.name, price, cat: ri.cat || 'Ticket', checked: true, isCustom: true });
        added++;
      }
    });
    saveShoppingLocal();
    renderShopping();
    toast(`Ticket leído: ${updated} actualizados, ${added} nuevos ✓`);
  } catch { toast('No se pudo leer el ticket'); }
  finally { btn.textContent = '🧾 Escanear ticket del súper con IA (actualiza precios)'; btn.disabled = false; }
}

// --- HOY (AGUA + HÁBITOS) ---
function renderHoy() {
  const u = getCurrentUser();
  const goalWater = getEffectiveWaterGoal(u);
  const agua = Number(state.hoy.agua) || 0;
  const pct = Math.min(100, Math.round((agua / goalWater) * 100));
  const glasses = Math.round(agua / 250);
  const isGymDay = Boolean(state.hoy.entreno);
  const bonusMl = u.gymWaterBonus !== undefined ? Number(u.gymWaterBonus) : 500;

  document.getElementById('waterLiters').textContent = (agua / 1000).toFixed(2) + ' L';
  document.getElementById('waterPctLabel').textContent = pct + '%';
  document.getElementById('waterGoalLabel').textContent = `Meta: ${(goalWater / 1000).toFixed(1)} L${isGymDay && bonusMl > 0 ? ` (+${bonusMl}ml gym)` : ''} · ${glasses} ${glasses === 1 ? 'vaso' : 'vasos'}`;
  document.getElementById('waterBar').style.width = pct + '%';

  // Tarjeta inteligente Gym del Día en Hoy
  const weekGoal = Number(u.gymWeeklyGoal) || 4;
  const weekDone = getWeeklyGymCount(state.diarioHist, state.gymLogs);
  const wbEl = document.getElementById('gymWeekBadgeHoy');
  if (wbEl) wbEl.textContent = `Esta semana: ${weekDone} / ${weekGoal} sesiones`;
  const toggleEl = document.getElementById('hoyGymToggle');
  if (toggleEl) toggleEl.classList.toggle('on', isGymDay);
  const bonusPill = document.getElementById('gymDayBonusPill');
  if (bonusPill) {
    bonusPill.classList.toggle('hidden', !isGymDay);
    bonusPill.textContent = `🔥 Día de entreno activo: +${bonusMl} ml agua · prioridad proteína (sin inflar calorías)`;
  }
  const crBtn = document.getElementById('hoyCreatinaBtn');
  if (crBtn) {
    const crOn = Boolean(state.hoy.creatina);
    crBtn.className = `pressable py-2 px-2 rounded-xl text-[11px] font-bold ${crOn ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/35' : 'card-soft text-muted'}`;
    crBtn.textContent = crOn ? '⚡ Creatina ✓' : '⚡ Creatina';
  }

  let doneCount = 0;
  document.getElementById('habitsList').innerHTML = HABITS.map(h => {
    const done = Boolean(state.hoy[h.key]);
    if (done) doneCount++;
    return `
      <button onclick="window.app.toggleHabit('${h.key}')" class="pressable w-full p-3.5 rounded-2xl flex items-center justify-between text-left border transition ${done ? 'bg-emerald-500/12 border-emerald-500/30' : 'card-soft'}">
        <div class="flex items-center gap-3 min-w-0">
          <span class="text-lg shrink-0">${h.icon}</span>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-bold truncate ${done ? 'text-emerald-400 line-through' : 'text-main'}">${h.label}</div>
            <div class="text-[11px] text-muted truncate">${h.sub}</div>
          </div>
        </div>
        <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ml-2 transition-all ${done ? 'bg-emerald-500 text-white scale-105' : 'border-2 border-slate-500/35'}">${done ? '✓' : ''}</div>
      </button>`;
  }).join('');

  const hProg = document.getElementById('habitsProgressLabel');
  if (hProg) hProg.textContent = `${doneCount} / ${HABITS.length}`;
}

function addWater(ml) {
  state.hoy.agua = Math.max(0, (Number(state.hoy.agua) || 0) + ml);
  saveHoy();
  triggerPop('waterLiters');
}
function toggleHabit(key) {
  state.hoy[key] = !state.hoy[key];
  saveHoy();
  if (key === 'entreno') {
    renderMeals();
    toast(state.hoy.entreno ? 'Día de entreno activado: +agua y foco en proteína 🏋️' : 'Día de descanso activo');
  }
}

function toggleCreatina() {
  state.hoy.creatina = !state.hoy.creatina;
  saveHoy();
  toast(state.hoy.creatina ? 'Creatina registrada hoy ⚡' : 'Creatina desmarcada');
}

function flushPendingHoyNow(useKeepalive) {
  clearTimeout(state.hoySyncTimer);
  state.hoySyncTimer = null;
  if (!state.hoyDirty || !state.hoyPendingSnapshot || !state.currentUserId || !state.gasUrl) return;
  const snapshot = state.hoyPendingSnapshot;
  const uid = state.currentUserId;
  state.hoyDirty = false;
  state.hoyPendingSnapshot = null;
  postGas({ action: 'saveDaily', userId: uid, data: snapshot }, { keepalive: Boolean(useKeepalive) }).catch(() => {});
}

function saveHoy() {
  state.hoy.fecha = state.selectedDate || getLocalDateStr(0);
  if (state.hoy.fecha === getLocalDateStr(0)) localStorage.setItem(uKey('hoy'), JSON.stringify(state.hoy));
  const idx = state.diarioHist.findIndex(d => d.fecha === state.hoy.fecha);
  if (idx >= 0) state.diarioHist[idx] = { ...state.hoy };
  else state.diarioHist.push({ ...state.hoy });
  state.diarioHist.sort((a, b) => a.fecha.localeCompare(b.fecha));
  state.diarioHist = state.diarioHist.slice(-20);
  localStorage.setItem(uKey('diario_hist'), JSON.stringify(state.diarioHist));
  renderHoy();

  if (!state.gasUrl) return;
  state.hoyDirty = true;
  state.hoyPendingSnapshot = { ...state.hoy };
  updateSyncBadge('Guardando...', 'syncing');

  clearTimeout(state.hoySyncTimer);
  state.hoySyncTimer = setTimeout(() => flushPendingHoyNow(false), 350);
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    if (state.hoyDirty) flushPendingHoyNow(true);
  } else if (document.visibilityState === 'visible') {
    autoSyncSafe();
  }
});
window.addEventListener('pagehide', () => { if (state.hoyDirty) flushPendingHoyNow(true); });

// Analista Semanal + Ajustador Dinámico de Meta
async function generateWeeklyReport() {
  if (!state.gasUrl) return toast('Configura la URL de Apps Script');
  const btn = document.getElementById('weeklyReportBtn');
  const box = document.getElementById('weeklyReportBox');
  btn.disabled = true;
  toast('Analizando tus últimas 2 semanas...');

  // Resumen real diario de calorías y proteína para detectar fugas de fin de semana
  const byDay = {};
  state.mealsHist.forEach(m => {
    if (!byDay[m.fecha]) byDay[m.fecha] = { fecha: m.fecha, kcal: 0, prot: 0, sodium: 0 };
    byDay[m.fecha].kcal += Number(m.kcal) || 0;
    byDay[m.fecha].prot += Number(m.prot) || 0;
    byDay[m.fecha].sodium += Number(m.sodium) || 0;
  });
  const mealsSummary = Object.values(byDay).sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(-14);

  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'weeklyReport', userId: state.currentUserId, userProfile: getCurrentUser(), diarioHist: state.diarioHist, mealsSummary, progreso: state.progreso, labs: state.labs, gymLogs: state.gymLogs })
    });
    const data = await res.json();
    if (data.status !== 'ok') throw new Error(data.message);
    const r = data.report;
    const currGoal = getCurrentUser().kcalGoal;
    const sugGoal = r.metaSugerida ? Number(r.metaSugerida.kcalGoal) : currGoal;

    box.innerHTML = `
      <div class="flex justify-between items-center"><span class="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Analista Semanal IA</span><span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold">${escapeHtml(r.calificacion || '')}</span></div>
      <p class="text-sm text-main leading-relaxed">${escapeHtml(r.resumen || '')}</p>
      <div class="space-y-1"><p class="text-xs font-bold text-amber-400">Patrones detectados:</p><ul class="list-disc pl-5 text-xs text-muted space-y-1">${(r.hallazgos || []).map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
      <div class="space-y-1"><p class="text-xs font-bold text-emerald-400">Plan próxima semana:</p><ul class="list-disc pl-5 text-xs text-main space-y-1">${(r.planProximaSemana || []).map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
      ${r.metaSugerida ? `
        <div class="card-soft p-3 flex items-center justify-between gap-2">
          <div class="text-xs"><strong class="text-sky-400">Meta sugerida: ${sugGoal} kcal</strong><div class="text-[11px] text-muted">${escapeHtml(r.metaSugerida.motivo || '')}</div></div>
          ${sugGoal && sugGoal !== currGoal ? `<button onclick="window.app.applySuggestedKcalGoal(${sugGoal})" class="pressable px-3 py-2 rounded-xl btn-primary text-xs font-bold shrink-0">Aplicar</button>` : ''}
        </div>` : ''}`;
    box.classList.remove('hidden');
  } catch (err) { toast(err?.message ? `Error IA: ${err.message}` : 'Error generando reporte'); }
  finally { btn.disabled = false; }
}

async function applySuggestedKcalGoal(newGoal) {
  const u = getCurrentUser();
  u.kcalGoal = Number(newGoal) || u.kcalGoal;
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  renderMeals();
  toast(`Meta actualizada a ${u.kcalGoal} kcal ✓`);
  try { await postGas({ action: 'updateUser', userId: u.id, data: u }); } catch {}
}

// =========================================================================
// ESCÁNER: CÓDIGO DE BARRAS (OPEN FOOD FACTS) + FOTO IA
// =========================================================================
function setScanOrigin(val) {
  state.scanOrigin = val || 'casero';
  renderScanContextChips();
}

function setScanOil(val) {
  state.scanOil = val || 'auto';
  renderScanContextChips();
}

function renderScanContextChips() {
  const oEl = document.getElementById('scanOriginChips');
  if (oEl) {
    const origins = [
      { id: 'casero', label: '🏠 Casero' },
      { id: 'restaurante', label: '🍲 Fonda/Rest.' },
      { id: 'calle', label: '🌮 Calle' }
    ];
    oEl.innerHTML = origins.map(o => `
      <button type="button" onclick="window.app.setScanOrigin('${o.id}')" class="pressable py-1.5 px-2 rounded-xl text-[11px] font-bold ${state.scanOrigin === o.id ? 'btn-primary' : 'card text-muted'}">${o.label}</button>
    `).join('');
  }
  const fEl = document.getElementById('scanOilChips');
  if (fEl) {
    const oils = [
      { id: 'auto', label: '✨ Auto' },
      { id: 'sin_aceite', label: 'Sin aceite' },
      { id: 'poco', label: 'Poco (1 cdita)' },
      { id: 'guisado', label: 'Guisado/Frito' }
    ];
    fEl.innerHTML = oils.map(o => `
      <button type="button" onclick="window.app.setScanOil('${o.id}')" class="pressable py-1.5 px-2 rounded-xl text-[10.5px] font-bold ${state.scanOil === o.id ? 'bg-amber-500/20 text-amber-400 border border-amber-500/45' : 'card text-muted'}">${o.label}</button>
    `).join('');
  }
}

function setScanMode(mode) {
  if (mode !== 'barcode') stopBarcodeCamera();
  state.scanMode = mode;
  const hints = {
    meal: 'Toma foto a tu plato (45° con un cubierto al lado) · Visión IA calibrada + tabla exacta USDA/SMAE.',
    barcode: 'Escanea el código de barras oficial (Open Food Facts · datos exactos sin IA).',
    label: 'Toma foto nítida a la tabla nutrimental o ingredientes de un producto.',
    menu: 'Toma foto al menú de un restaurante para saber qué pedir.'
  };
  const hEl = document.getElementById('scanModeHint');
  if (hEl) hEl.textContent = hints[mode];
  ['meal', 'barcode', 'label', 'menu'].forEach(m => {
    const b = document.getElementById('scanMode-' + m);
    if (b) b.className = `pressable py-2 rounded-xl text-[11px] sm:text-xs font-bold ${m === mode ? 'btn-primary' : 'text-muted'}`;
  });
  document.getElementById('barcodePanel')?.classList.toggle('hidden', mode !== 'barcode');
  document.getElementById('photoScanPanel')?.classList.toggle('hidden', mode === 'barcode');
  document.getElementById('mealScanContextBox')?.classList.toggle('hidden', mode !== 'meal');
  if (mode === 'meal') renderScanContextChips();
}

async function toggleBarcodeCamera() {
  if (state.barcodeStream) {
    stopBarcodeCamera();
    return;
  }
  const btn = document.getElementById('startBarcodeBtn');
  const wrap = document.getElementById('barcodeVideoWrap');
  const video = document.getElementById('barcodeVideo');

  if (!('BarcodeDetector' in window)) {
    toast('Tu navegador (iPhone Safari) no soporta cámara directa; escribe el número abajo o usa Etiqueta');
    document.getElementById('manualBarcodeInput')?.focus();
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    state.barcodeStream = stream;
    state.barcodeLoopActive = true;
    video.srcObject = stream;
    await video.play();
    wrap.classList.remove('hidden');
    btn.textContent = '⏹️ Cerrar Cámara';

    const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
    const scanFrame = async () => {
      if (!state.barcodeLoopActive || !state.barcodeStream) return;
      try {
        const codes = await detector.detect(video);
        if (codes && codes.length && codes[0].rawValue) {
          const code = codes[0].rawValue;
          stopBarcodeCamera();
          document.getElementById('manualBarcodeInput').value = code;
          lookupBarcode(code);
          return;
        }
      } catch {}
      requestAnimationFrame(scanFrame);
    };
    requestAnimationFrame(scanFrame);
  } catch {
    stopBarcodeCamera();
    toast('No se pudo abrir la cámara; escribe el código de barras abajo');
  }
}

function stopBarcodeCamera() {
  state.barcodeLoopActive = false;
  if (state.barcodeStream) {
    state.barcodeStream.getTracks().forEach(t => t.stop());
    state.barcodeStream = null;
  }
  const wrap = document.getElementById('barcodeVideoWrap');
  if (wrap) wrap.classList.add('hidden');
  const btn = document.getElementById('startBarcodeBtn');
  if (btn) btn.textContent = '📷 Abrir Cámara Barras';
}

function lookupBarcodeManual() {
  const code = (document.getElementById('manualBarcodeInput')?.value || '').trim().replace(/\D/g, '');
  if (code.length < 6) return toast('Escribe un código de barras válido (8 a 13 dígitos)');
  lookupBarcode(code);
}

async function lookupBarcode(code) {
  const box = document.getElementById('scanResultBox');
  box.innerHTML = `<div class="text-center py-6 text-xs text-muted">Consultando tabla oficial para código <strong>${escapeHtml(code)}</strong>...</div>`;
  box.classList.remove('hidden');
  try {
    const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json`);
    const data = await res.json();
    if (!data || data.status !== 1 || !data.product) {
      box.innerHTML = `<div class="space-y-2 text-center py-4"><p class="text-sm font-bold text-amber-400">Producto no encontrado en Open Food Facts</p><p class="text-xs text-muted">Cambia a la pestaña <strong>Etiqueta</strong> arriba para tomarle foto a la tabla nutrimental.</p></div>`;
      return;
    }
    const p = data.product;
    const n = p.nutriments || {};
    const name = p.product_name_es || p.product_name || p.brands || ('Producto ' + code);
    const servSize = p.serving_size || '100 g';
    const hasServing = Number(n['energy-kcal_serving']) > 0;
    const kcal = Math.round(hasServing ? Number(n['energy-kcal_serving']) : (Number(n['energy-kcal_100g']) || 0));
    const prot = Math.round(((hasServing ? Number(n.proteins_serving) : Number(n.proteins_100g)) || 0) * 10) / 10;
    const carbs = Math.round(((hasServing ? Number(n.carbohydrates_serving) : Number(n.carbohydrates_100g)) || 0) * 10) / 10;
    const fat = Math.round(((hasServing ? Number(n.fat_serving) : Number(n.fat_100g)) || 0) * 10) / 10;
    const sugars100 = Number(n.sugars_100g) || 0;
    const sodium100mg = Math.round((Number(n.sodium_100g) || 0) * 1000);
    const sodiumServingMg = Math.round(((hasServing && n.sodium_serving !== undefined) ? Number(n.sodium_serving) : (Number(n.sodium_100g) || 0)) * 1000);

    const alertas = [];
    if (sugars100 > 10) alertas.push(`⚠️ Alto en azúcar (${sugars100.toFixed(1)}g / 100g)`);
    if (sodium100mg > 400) alertas.push(`⚠️ Alto en sodio (${sodium100mg}mg / 100g)`);
    if (!alertas.length) alertas.push('✅ Bajo en azúcares y sodio moderado');

    const veredicto = (sugars100 > 12 || sodium100mg > 500) ? 'ROJO' : (sugars100 > 5 || sodium100mg > 300) ? 'AMARILLO' : 'VERDE';
    state.pendingScanResult = {
      producto: name,
      veredicto,
      confianza: 'ALTA',
      rango_pct: 0,
      baseKcal: kcal,
      baseProt: prot,
      baseCarbs: carbs,
      baseFat: fat,
      baseSodium: sodiumServingMg,
      editableItems: [],
      nota_calculo: `Datos oficiales Open Food Facts · Base: ${hasServing ? servSize : '100 g'} (Código ${code})`,
      resumen: `${p.brands ? p.brands + ' · ' : ''}Azúcar: ${sugars100.toFixed(1)}g/100g · Sodio: ${sodium100mg}mg/100g.`,
      alertas,
      porcion: hasServing ? servSize : '100 g',
      sustituto: veredicto === 'ROJO' ? 'Busca versión natural sin azúcar ni sodio añadido' : 'Buena opción dentro de tus calorías',
      mult: 1
    };
    renderScanResultBox(1);
    state.escaneos.unshift({ fecha: 'Ahora', modo: 'barcode', producto: name, veredicto, resumen: state.pendingScanResult.resumen });
    localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos.slice(0, 15)));
    renderScanHistory();
  } catch {
    box.innerHTML = '<p class="text-xs text-rose-400 text-center py-4">Error consultando Open Food Facts.</p>';
  }
}

async function handleImageSelected(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    // Mayor nitidez (1200px @ 0.84) para ver brillo de aceite, grosor de porciones y letras pequeñas
    const { dataUrl, base64 } = await compressImageToBase64(file, 896, 0.74);
    document.getElementById('scanPreviewImg').src = dataUrl;
    document.getElementById('scanPreviewImg').classList.remove('hidden');
    document.getElementById('scanPlaceholder').classList.add('hidden');
    state.lastScanBase64 = base64;
    const retryBtn = document.getElementById('retryScanBtn');
    if (retryBtn) retryBtn.classList.remove('hidden');
    analyzeWithGemini(base64);
  } catch {
    toast('No se pudo leer esa imagen.');
  }
}

function retryLastScan(overrideNote) {
  if (!state.lastScanBase64) return toast('Primero toma o sube una foto');
  analyzeWithGemini(state.lastScanBase64, overrideNote);
}

function refineScanWithNote() {
  const inp = document.getElementById('scanRefineInput');
  const note = (inp?.value || '').trim();
  if (!note) return toast('Escribe qué corregir (ej. "es queso panela y sin aceite")');
  const preIn = document.getElementById('scanPreNoteInput');
  if (preIn) preIn.value = note;
  retryLastScan(note);
}

// Reconcilia cada ingrediente detectado en la foto contra nuestra tabla exacta USDA/SMAE local
function buildEditableScanItems(rawDesglose) {
  if (!Array.isArray(rawDesglose) || !rawDesglose.length) return [];
  return rawDesglose.map((d, idx) => {
    const grams = Math.max(1, Math.round(Number(d.grams) || 0));
    const food = d.foodId ? findFoodById(d.foodId, state.customFoods) : null;
    if (food && grams > 0) {
      const m = computeFoodMacros(food, grams, 'grams');
      const perG = {
        k: (Number(food.k) || 0) / Math.max(0.1, Number(food.g) || 100),
        p: (Number(food.p) || 0) / Math.max(0.1, Number(food.g) || 100),
        c: (Number(food.ch) || 0) / Math.max(0.1, Number(food.g) || 100),
        f: (Number(food.f) || 0) / Math.max(0.1, Number(food.g) || 100),
        na: (Number(food.na) || 0) / Math.max(0.1, Number(food.g) || 100)
      };
      return {
        uid: 'si_' + idx + '_' + Date.now(),
        item: food.n,
        foodId: food.id,
        fromDb: true,
        grams,
        perG,
        kcal: m.kcal,
        prot: m.prot,
        carbs: m.carbs,
        fat: m.fat,
        sodium: m.sodium
      };
    }
    // Fallback Atwater exacto cuando el ingrediente no está en el catálogo local
    const p = Math.max(0, Number(d.prot) || 0);
    const c = Math.max(0, Number(d.carbs) || 0);
    const f = Math.max(0, Number(d.fat) || 0);
    const na = Math.max(0, Math.round(Number(d.sodium) || 0));
    let k = Math.max(0, Math.round(Number(d.kcal) || 0));
    const atw = computeAtwaterKcal(p, c, f);
    if (atw > 0 && (k === 0 || (Math.abs(k - atw) > 25 && Math.abs(k - atw) / atw > 0.15))) k = atw;
    const refG = grams > 0 ? grams : 100;
    return {
      uid: 'si_' + idx + '_' + Date.now(),
      item: String(d.item || 'Ingrediente'),
      foodId: '',
      fromDb: false,
      grams: refG,
      perG: { k: k / refG, p: p / refG, c: c / refG, f: f / refG, na: na / refG },
      kcal: k,
      prot: Math.round(p * 10) / 10,
      carbs: Math.round(c * 10) / 10,
      fat: Math.round(f * 10) / 10,
      sodium: na
    };
  });
}

function recalcPendingScanFromItems() {
  const r = state.pendingScanResult;
  if (!r || !Array.isArray(r.editableItems) || !r.editableItems.length) return;
  let rk = 0, rp = 0, rc = 0, rf = 0, rna = 0;
  r.editableItems.forEach(it => {
    const g = Math.max(0, Number(it.grams) || 0);
    const k = it.perG.k * g;
    const p = it.perG.p * g;
    const c = it.perG.c * g;
    const f = it.perG.f * g;
    const na = it.perG.na * g;
    it.kcal = Math.round(k);
    it.prot = Math.round(p * 10) / 10;
    it.carbs = Math.round(c * 10) / 10;
    it.fat = Math.round(f * 10) / 10;
    it.sodium = Math.round(na);
    rk += k; rp += p; rc += c; rf += f; rna += na;
  });
  r.baseKcal = Math.round(rk);
  r.baseProt = Math.round(rp * 10) / 10;
  r.baseCarbs = Math.round(rc * 10) / 10;
  r.baseFat = Math.round(rf * 10) / 10;
  r.baseSodium = Math.round(rna);
}

function stepScanItemGrams(idx, delta) {
  const r = state.pendingScanResult;
  const it = r?.editableItems?.[idx];
  if (!it) return;
  it.grams = Math.max(5, Math.round((it.grams + delta) / 5) * 5);
  recalcPendingScanFromItems();
  renderScanResultBox(r.mult || 1);
}

function setScanItemGrams(idx, val) {
  const r = state.pendingScanResult;
  const it = r?.editableItems?.[idx];
  if (!it) return;
  it.grams = Math.max(0, Math.round(Number(val) || 0));
  recalcPendingScanFromItems();
  renderScanResultBox(r.mult || 1);
}

function removeScanItem(idx) {
  const r = state.pendingScanResult;
  if (!r?.editableItems?.[idx]) return;
  r.editableItems.splice(idx, 1);
  if (r.editableItems.length) {
    recalcPendingScanFromItems();
  } else {
    r.baseKcal = 0; r.baseProt = 0; r.baseCarbs = 0; r.baseFat = 0; r.baseSodium = 0;
  }
  renderScanResultBox(r.mult || 1);
}

async function analyzeWithGemini(base64, overrideNote) {
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec en Ajustes');
  const laser = document.getElementById('scanLaser');
  const box = document.getElementById('scanResultBox');
  const retryBtn = document.getElementById('retryScanBtn');
  laser.classList.remove('hidden');
  box.classList.add('hidden');
  if (retryBtn) { retryBtn.disabled = true; retryBtn.textContent = 'Calibrando porciones con IA...'; }

  const preNote = overrideNote !== undefined
    ? String(overrideNote).trim()
    : (document.getElementById('scanPreNoteInput')?.value.trim() || '');
  const scanContext = state.scanMode === 'meal'
    ? { origin: state.scanOrigin, oil: state.scanOil, note: preNote }
    : { note: preNote };
  const catalog = state.scanMode === 'meal'
    ? [...state.customFoods, ...FOODS_DB].map(f => ({ id: f.id, n: f.n.replace(/\s*\([^)]*\)/g, '').trim() }))
    : [];

  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'scanImage',
        userId: state.currentUserId,
        imageBase64: base64,
        mimeType: 'image/jpeg',
        mode: state.scanMode,
        userProfileSummary: buildUserAiProfileSummary(getCurrentUser()),
        scanContext,
        catalog
      })
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch {}
    laser.classList.add('hidden');

    if (!data || data.status !== 'ok' || !data.result) {
      const errMsg = (data && data.message) ? data.message : 'La IA no respondió bien. Intenta de nuevo.';
      box.innerHTML = `<div class="space-y-3 text-left"><h3 class="font-bold text-base text-rose-400">No se pudo analizar</h3><p class="text-xs text-muted">${escapeHtml(errMsg)}</p><button onclick="window.app.retryLastScan()" class="pressable w-full btn-primary font-bold text-sm py-3 rounded-xl">🔄 Reintentar</button></div>`;
      box.classList.remove('hidden');
      return;
    }

    if (data.version) {
      state.syncVersion = String(data.version);
      localStorage.setItem(uKey('sync_ver'), state.syncVersion);
    }
    const r = data.result;
    const editableItems = buildEditableScanItems(r.desglose);
    state.pendingScanResult = {
      ...r,
      baseKcal: Number(r.kcal) || 0,
      baseProt: Number(r.prot) || 0,
      baseCarbs: Number(r.carbs) || 0,
      baseFat: Number(r.fat) || 0,
      baseSodium: Number(r.sodium) || 0,
      editableItems,
      mult: 1
    };
    if (editableItems.length) recalcPendingScanFromItems();
    renderScanResultBox(1);
    state.escaneos.unshift({ fecha: 'Ahora', modo: state.scanMode, ...r, kcal: state.pendingScanResult.baseKcal });
    localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos.slice(0, 15)));
    renderScanHistory();
  } catch (err) {
    laser.classList.add('hidden');
    const detail = err?.message || 'El servidor tardó demasiado o no respondió. Revisa que publicaste la nueva versión en Apps Script.';
    box.innerHTML = `<div class="space-y-3 text-left"><h3 class="font-bold text-base text-rose-400">Error al conectar con la IA</h3><p class="text-xs text-muted">${escapeHtml(detail)}</p><button onclick="window.app.retryLastScan()" class="pressable w-full btn-primary font-bold text-sm py-3 rounded-xl">🔄 Reintentar</button></div>`;
    box.classList.remove('hidden');
  } finally {
    if (retryBtn) { retryBtn.disabled = false; retryBtn.textContent = '🔄 Reanalizar esta misma foto'; }
  }
}

function confidenceBadgeHtml(conf) {
  const c = String(conf || 'MEDIA').toUpperCase();
  if (c === 'ALTA') return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400">Alta</span>';
  if (c === 'BAJA') return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-400">Aprox.</span>';
  return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400">Media</span>';
}

function renderScanResultBox(mult = 1) {
  const box = document.getElementById('scanResultBox');
  const r = state.pendingScanResult;
  if (!box || !r) return;
  r.mult = mult;
  const kcal = Math.round((r.baseKcal || 0) * mult);
  const prot = Math.round((r.baseProt || 0) * mult * 10) / 10;
  const carbs = Math.round((r.baseCarbs || 0) * mult * 10) / 10;
  const fat = Math.round((r.baseFat || 0) * mult * 10) / 10;
  const sodium = Math.round((r.baseSodium || 0) * mult);
  const pctErr = Math.max(0, Math.min(35, Number(r.rango_pct) || (state.scanMode === 'meal' ? 12 : 0)));
  const minKcal = Math.max(0, Math.round(kcal * (1 - pctErr / 100)));
  const maxKcal = Math.round(kcal * (1 + pctErr / 100));

  const colors = {
    VERDE: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    AMARILLO: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    ROJO: 'bg-rose-500/15 text-rose-400 border-rose-500/30'
  };
  const items = Array.isArray(r.editableItems) ? r.editableItems : [];
  const dbMatchCount = items.filter(it => it.fromDb).length;

  box.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <h3 class="font-extrabold text-base text-main">${escapeHtml(r.producto)}</h3>
      <div class="flex items-center gap-1.5 shrink-0">
        ${r.confianza ? confidenceBadgeHtml(r.confianza) : ''}
        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${colors[r.veredicto] || colors.AMARILLO}">${r.veredicto}</span>
      </div>
    </div>

    ${r.baseKcal > 0 ? `
      <div class="grid grid-cols-5 gap-1 text-center">
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Kcal</span><strong class="text-xs sm:text-sm text-main tabular-nums">${kcal}</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Prot</span><strong class="text-xs sm:text-sm text-emerald-400 tabular-nums">${prot}g</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Carbs</span><strong class="text-xs sm:text-sm text-amber-400 tabular-nums">${carbs}g</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Grasa</span><strong class="text-xs sm:text-sm text-sky-400 tabular-nums">${fat}g</strong></div>
        <div class="card-soft p-1.5"><span class="text-[9px] text-muted block">Sodio</span><strong class="text-xs sm:text-sm ${sodium >= 450 ? 'text-rose-400' : 'text-main'} tabular-nums">${sodium}mg</strong></div>
      </div>

      ${pctErr > 0 ? `
        <div class="flex flex-wrap items-center justify-between gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/8 border border-emerald-500/20 text-[11px]">
          <span class="text-muted">Rango visual honesto: <strong class="text-main tabular-nums">${minKcal}–${maxKcal} cal (±${pctErr}%)</strong></span>
          ${dbMatchCount > 0 ? `<span class="text-emerald-400 font-bold">${dbMatchCount}/${items.length} USDA/SMAE</span>` : ''}
        </div>` : ''}

      <div class="grid grid-cols-4 gap-1.5">
        ${[0.5, 0.75, 1, 1.5].map(m => `
          <button type="button" onclick="window.app.scaleScanResult(${m})" class="pressable py-1.5 rounded-lg text-[11px] font-bold ${mult === m ? 'btn-primary' : 'card-soft text-muted'}">${m === 0.5 ? '½ plato' : m === 0.75 ? '¾ plato' : m === 1 ? '1× todo' : '1.5×'}</button>
        `).join('')}
      </div>` : ''}

    ${items.length ? `
      <div class="space-y-1.5 card-soft p-2.5">
        <div class="flex items-center justify-between text-[11px]">
          <span class="font-bold text-main">⚖️ Ajusta gramos por ingrediente (exactitud real):</span>
        </div>
        ${items.map((d, idx) => `
          <div class="flex items-center justify-between gap-1.5 py-1 border-t border-[var(--border)] first:border-0 text-[11px]">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1">
                <span class="font-bold text-main truncate">${escapeHtml(d.item)}</span>
                <span class="px-1 py-0.5 rounded text-[8.5px] font-bold shrink-0 ${d.fromDb ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}">${d.fromDb ? 'USDA' : 'IA'}</span>
              </div>
              <div class="text-[10px] text-muted tabular-nums">${Math.round(d.kcal * mult)} cal · ${Math.round(d.prot * mult * 10) / 10}g P · ${Math.round(d.sodium * mult)}mg Na</div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="window.app.stepScanItemGrams(${idx}, -10)" class="pressable w-6 h-7 rounded-lg card text-xs font-bold text-main">−</button>
              <input type="number" min="0" step="5" value="${d.grams}" onchange="window.app.setScanItemGrams(${idx}, this.value)" class="w-12 py-1 text-center text-[11px] font-bold tabular-nums" />
              <span class="text-[10px] text-muted">g</span>
              <button type="button" onclick="window.app.stepScanItemGrams(${idx}, 10)" class="pressable w-6 h-7 rounded-lg card text-xs font-bold text-emerald-400">+</button>
              <button type="button" onclick="window.app.removeScanItem(${idx})" class="pressable w-6 h-7 rounded-lg card text-[10px] text-muted hover:text-rose-400">✕</button>
            </div>
          </div>`).join('')}
      </div>` : ''}

    ${r.referencia_escala ? `<p class="text-[11px] text-sky-400 leading-snug">📏 Escala usada: ${escapeHtml(r.referencia_escala)}</p>` : ''}
    ${r.nota_calculo ? `<p class="text-[11px] text-muted leading-snug">📌 ${escapeHtml(r.nota_calculo)}</p>` : ''}
    <p class="text-sm text-main leading-relaxed">${escapeHtml(r.resumen || '')}</p>
    ${r.alertas && r.alertas.length ? `<div class="flex flex-wrap gap-1.5">${r.alertas.map(a => `<span class="text-xs px-2.5 py-1 rounded-lg card-soft text-main">${escapeHtml(a)}</span>`).join('')}</div>` : ''}

    ${state.scanMode === 'meal' ? `
      <div class="card-soft p-2.5 space-y-1.5">
        <div class="text-[10px] font-bold text-muted">✍️ ¿La IA confundió algo? Corrígelo sobre la misma foto:</div>
        <div class="flex gap-1.5">
          <input id="scanRefineInput" type="text" placeholder="Ej. era queso panela, sin aceite, eran 2 tortillas..." class="flex-1 px-2.5 py-2 text-xs" />
          <button type="button" onclick="window.app.refineScanWithNote()" class="pressable px-3 py-2 rounded-xl card text-sky-400 text-xs font-bold shrink-0">🔄 Recalcular</button>
        </div>
      </div>` : ''}

    ${r.baseKcal > 0 ? `
      <div class="flex items-center gap-2 pt-1">
        <span class="text-xs text-muted font-semibold shrink-0">Guardar en:</span>
        <select id="scanMomentoSelect" onchange="window.app.setScanTargetMomento(this.value)" class="flex-1 px-2.5 py-2 text-xs font-bold">
          <option value="Desayuno" ${state.scanTargetMomento === 'Desayuno' ? 'selected' : ''}>☀️ Desayuno</option>
          <option value="Comida" ${state.scanTargetMomento === 'Comida' ? 'selected' : ''}>🍽️ Comida</option>
          <option value="Cena" ${state.scanTargetMomento === 'Cena' ? 'selected' : ''}>🌙 Cena</option>
          <option value="Colación" ${state.scanTargetMomento === 'Colación' ? 'selected' : ''}>🍎 Snacks</option>
        </select>
      </div>` : ''}
    <div class="flex flex-wrap gap-2 pt-1">
      ${r.baseKcal > 0 ? `<button onclick="window.app.saveScanToHoy()" class="pressable flex-1 btn-emerald font-bold text-xs sm:text-sm py-3 rounded-xl">+ Guardar (${kcal} cal · ${sodium}mg)</button>` : ''}
      ${r.baseKcal > 0 ? `<button onclick="window.app.saveScanToCustomFoods()" class="pressable px-3.5 py-3 rounded-xl card-soft text-sky-400 font-bold text-xs" title="Guardar en tu buscador local">💾 A Mis Alimentos</button>` : ''}
      ${state.scanMode !== 'barcode' ? `<button onclick="window.app.retryLastScan()" class="pressable px-3.5 py-3 rounded-xl card-soft text-main font-bold text-xs" title="Reanalizar foto">🔄</button>` : ''}
    </div>`;
  box.classList.remove('hidden');
}

function scaleScanResult(mult) { renderScanResultBox(mult); }

function setScanTargetMomento(val) { state.scanTargetMomento = val || 'Comida'; }

async function saveScanToHoy() {
  const r = state.pendingScanResult;
  if (!r) return;
  const mult = r.mult || 1;
  const momento = document.getElementById('scanMomentoSelect')?.value || state.scanTargetMomento || 'Comida';
  await pushMealLog({
    momento,
    alimento: r.producto || 'Escaneado',
    kcal: Math.round((r.baseKcal || 0) * mult),
    prot: Math.round((r.baseProt || 0) * mult * 10) / 10,
    carbs: Math.round((r.baseCarbs || 0) * mult * 10) / 10,
    fat: Math.round((r.baseFat || 0) * mult * 10) / 10,
    sodium: Math.round((r.baseSodium || 0) * mult)
  });
  toast(`Guardado en ${momento === 'Colación' ? 'Snacks' : momento} (+${Math.round((r.baseKcal || 0) * mult)} cal) ✓`);
}

async function saveScanToCustomFoods() {
  const r = state.pendingScanResult;
  if (!r || !r.baseKcal) return;
  const mult = r.mult || 1;
  const totalGrams = (r.editableItems || []).reduce((a, it) => a + (Number(it.grams) || 0), 0);
  const saved = await saveCustomFoodItem({
    n: r.producto || 'Producto escaneado',
    c: 'Mis alimentos',
    u: r.porcion || (totalGrams ? `${Math.round(totalGrams * mult)} g` : 'porción'),
    g: totalGrams ? Math.round(totalGrams * mult) : 100,
    k: Math.round((r.baseKcal || 0) * mult),
    p: Math.round((r.baseProt || 0) * mult * 10) / 10,
    ch: Math.round((r.baseCarbs || 0) * mult * 10) / 10,
    f: Math.round((r.baseFat || 0) * mult * 10) / 10,
    na: Math.round((r.baseSodium || 0) * mult)
  });
  toast(`"${saved.n}" guardado en ⭐ Mis Alimentos ✓`);
}

function renderScanHistory() {
  const el = document.getElementById('scanHistoryList');
  if (!state.escaneos.length) { el.innerHTML = '<p class="text-xs text-muted text-center py-6">Aquí aparecerán tus productos escaneados.</p>'; return; }
  el.innerHTML = state.escaneos.map(s => {
    const dot = s.veredicto === 'VERDE' ? 'bg-emerald-500' : s.veredicto === 'ROJO' ? 'bg-rose-500' : 'bg-amber-500';
    return `<div class="card p-4 flex items-start gap-3"><span class="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${dot}"></span><div class="flex-1 min-w-0"><div class="flex justify-between gap-2"><span class="text-sm font-bold text-main truncate">${escapeHtml(s.producto)}</span><span class="text-xs text-muted shrink-0">${escapeHtml(s.fecha)}</span></div><p class="text-xs text-muted mt-1 leading-snug">${escapeHtml(s.resumen)}</p></div></div>`;
  }).join('');
}

// =========================================================================
// RECETARIO AMPLIADO (39 RECETAS + FILTROS PRÁCTICOS + ESCALADOR 1x/4x/5x)
// =========================================================================
function setRecipeCat(cat) { state.recipeCat = cat; renderRecipes(); }
function toggleRecipeQuickFilter(qf) {
  state.recipeQuickFilter = state.recipeQuickFilter === qf ? '' : qf;
  renderRecipes();
}

function toggleMenuRecipe(id, ev) {
  if (ev) ev.stopPropagation();
  const idx = state.selectedMenuIds.indexOf(id);
  if (idx >= 0) state.selectedMenuIds.splice(idx, 1);
  else state.selectedMenuIds.push(id);
  localStorage.setItem('nutri_menu_ids', JSON.stringify(state.selectedMenuIds));
  renderRecipes();
  if (state.activeRecipeDetail && state.activeRecipeDetail.id === id) {
    renderRecipeDetailModal();
  }
}

function buildShoppingFromMenu() {
  if (!state.selectedMenuIds.length) return toast('Selecciona al menos 1 receta');
  const neededIds = new Set();
  RECIPES.forEach(r => { if (state.selectedMenuIds.includes(r.id) && r.shopIds) r.shopIds.forEach(sid => neededIds.add(sid)); });
  const priceMap = {};
  state.shoppingItems.forEach(i => { priceMap[i.id] = i.price; });
  const customItems = state.shoppingItems.filter(i => i.isCustom);
  const generated = BASE_SHOPPING_CATALOG.filter(i => neededIds.has(i.id)).map(i => ({ ...i, price: priceMap[i.id] ?? i.price, checked: false }));
  state.shoppingItems = [...generated, ...customItems];
  saveShoppingLocal();
  renderShopping();
  switchTab('progreso', 'Súper y Progreso');
  switchSubTab('super');
  toast(`Lista armada (${generated.length} productos) ✓`);
}

function renderRecipes() {
  const cats = ['Todo', 'Desayuno', 'Comida', 'Cena', 'Snacks', 'Salsas'];
  document.getElementById('recipeFilters').innerHTML = cats.map(c => `
    <button onclick="window.app.setRecipeCat('${c}')" class="pressable px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 ${state.recipeCat === c ? 'btn-primary' : 'card text-muted'}">${c}</button>
  `).join('');

  const qFilters = [
    { id: 'lowcal', label: '< 350 kcal' },
    { id: 'hiprot', label: 'Alta proteína (30g+)' },
    { id: 'batch', label: 'Batch 4-5 días' }
  ];
  const qfEl = document.getElementById('recipeQuickFilters');
  if (qfEl) {
    qfEl.innerHTML = qFilters.map(f => `
      <button onclick="window.app.toggleRecipeQuickFilter('${f.id}')" class="pressable px-3 py-2 rounded-xl text-xs font-bold shrink-0 ${state.recipeQuickFilter === f.id ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'card-soft text-muted'}">${f.label}</button>
    `).join('');
  }

  document.getElementById('menuCountBadge').textContent = state.selectedMenuIds.length;

  const q = (document.getElementById('recipeSearchInput')?.value || '').toLowerCase();
  const all = getAllRecipes();
  const list = all.filter(r => {
    if (state.recipeCat !== 'Todo' && r.cat !== state.recipeCat) return false;
    if (state.recipeQuickFilter === 'lowcal' && (r.kcal > 350 || r.kcal === 0)) return false;
    if (state.recipeQuickFilter === 'hiprot' && (r.prot || 0) < 30) return false;
    if (state.recipeQuickFilter === 'batch' && !r.batchReady) return false;
    if (q && !r.title.toLowerCase().includes(q) && !String(r.tag || '').toLowerCase().includes(q)) return false;
    return true;
  });
  state.renderedRecipes = list;

  if (!list.length) {
    document.getElementById('recipesList').innerHTML = '<div class="col-span-full text-center py-8 text-xs text-muted">No hay recetas que coincidan con esos filtros.</div>';
    return;
  }

  document.getElementById('recipesList').innerHTML = list.map((r, idx) => {
    const theme = CATEGORY_THEME[r.cat] || CATEGORY_THEME.Comida;
    const inMenu = r.id && state.selectedMenuIds.includes(r.id);
    return `
      <div onclick="window.app.openRecipeDetailByIdx(${idx})" class="card card-hover overflow-hidden cursor-pointer flex flex-col">
        <div class="relative h-40 w-full bg-gradient-to-br ${theme.grad} overflow-hidden">
          ${r.img ? `<img src="${r.img}" alt="${escapeHtml(r.title)}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : ''}
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
          <div class="absolute top-3 left-3 flex gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-md text-white">${escapeHtml(r.days || r.tag)}</span>
          </div>
          <div class="absolute bottom-3 left-3 right-3">
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-300">${r.cat} · ${r.time}</span>
            <h3 class="text-sm sm:text-base font-extrabold text-white leading-tight drop-shadow">${escapeHtml(r.title)}</h3>
          </div>
        </div>
        <div class="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between text-xs text-muted">
            <span><strong class="text-main">${r.kcal}</strong> cal · <strong class="text-emerald-400">${r.prot}g</strong> P</span>
            <span class="text-emerald-400 font-bold">Ver receta →</span>
          </div>
          <div class="flex gap-2">
            ${r.kcal ? `<button onclick="window.app.quickLogRecipeByIdx(${idx}, event)" class="pressable flex-1 py-2 rounded-xl bg-emerald-500/12 text-emerald-400 text-xs font-bold">+ Comí hoy</button>` : ''}
            ${r.id ? `<button onclick="window.app.toggleMenuRecipe('${r.id}', event)" class="pressable flex-1 py-2 rounded-xl text-xs font-bold ${inMenu ? 'bg-sky-500/15 text-sky-400' : 'card-soft text-muted'}">${inMenu ? '✓ En súper' : '+ Súper'}</button>` : ''}
          </div>
        </div>
      </div>`;
  }).join('');
}

function formatScaledIngredient(item, mult) {
  if (typeof item === 'string') return escapeHtml(item);
  const raw = (Number(item.qty) || 0) * mult;
  const niceQty = raw % 1 === 0 ? String(raw) : raw.toFixed(1).replace(/\.0$/, '');
  return `<strong>${niceQty} ${escapeHtml(item.unit || '')}</strong> ${escapeHtml(item.name || '')}`;
}

function setRecipeDetailScale(mult) {
  state.recipeDetailScale = mult;
  renderRecipeDetailModal();
}

function openRecipeDetailByIdx(idx) {
  const r = state.renderedRecipes[idx];
  if (!r) return;
  state.activeRecipeDetail = { ...r, _idx: idx };
  state.recipeDetailScale = 1;
  renderRecipeDetailModal();
  document.getElementById('recipeDetailModal').classList.remove('hidden');
  pushNavState({ modal: 'recipe' });
}

function renderRecipeDetailModal() {
  const r = state.activeRecipeDetail;
  if (!r) return;
  const mult = state.recipeDetailScale || 1;
  const inMenu = r.id && state.selectedMenuIds.includes(r.id);

  document.getElementById('recipeDetailBody').innerHTML = `
    <div class="relative h-48 -mx-4 -mt-4 sm:-mx-6 sm:-mt-6 mb-4 overflow-hidden rounded-t-[26px] bg-slate-900">
      ${r.img ? `<img src="${r.img}" alt="${escapeHtml(r.title)}" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : ''}
      <div class="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
      <button onclick="window.app.closeRecipeDetail()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white font-bold text-sm">✕</button>
      <div class="absolute bottom-4 left-4 right-4">
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500 text-white">${escapeHtml(r.days || r.cat)}</span>
        <h2 class="text-lg sm:text-xl font-extrabold text-white mt-1 leading-tight">${escapeHtml(r.title)}</h2>
      </div>
    </div>
    <div class="grid grid-cols-4 gap-1.5 text-center mb-3">
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">1 Porción</span><strong class="text-xs sm:text-sm text-main">${r.kcal} cal</strong></div>
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Prot</span><strong class="text-xs sm:text-sm text-emerald-400">${r.prot}g</strong></div>
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Carbs</span><strong class="text-xs sm:text-sm text-amber-400">${r.carbs || 0}g</strong></div>
      <div class="card-soft p-2"><span class="text-[10px] text-muted block">Grasa</span><strong class="text-xs sm:text-sm text-sky-400">${r.fat || 0}g</strong></div>
    </div>
    <div class="flex items-center justify-between gap-2 card-soft p-2 mb-3">
      <span class="text-xs font-bold text-muted pl-1">Escalar ingredientes:</span>
      <div class="flex gap-1">
        ${[1, 2, 4, 5].map(m => `
          <button type="button" onclick="window.app.setRecipeDetailScale(${m})" class="pressable px-2.5 py-1 rounded-lg text-xs font-bold ${mult === m ? 'btn-primary' : 'card text-muted'}">${m === 1 ? '1 día' : m + ' días'}</button>
        `).join('')}
      </div>
    </div>
    <div class="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1 text-xs mb-4">
      <div><strong class="text-emerald-400">Porción diaria:</strong> <span class="text-main">${escapeHtml(r.perDay || '1 porción individual')}</span></div>
      <div><strong class="text-sky-400">Conservación:</strong> <span class="text-main">${escapeHtml(r.storage || 'Mantener en recipiente hermético en refrigeración.')}</span></div>
    </div>
    <div class="space-y-4 text-sm">
      <div><h4 class="font-bold text-main mb-1.5">Ingredientes (${mult === 1 ? '1 porción' : mult + ' porciones / días'}):</h4><ul class="list-disc pl-5 text-muted space-y-1 text-xs sm:text-sm">${(r.ing || []).map(x => `<li>${formatScaledIngredient(x, mult)}</li>`).join('')}</ul></div>
      <div><h4 class="font-bold text-main mb-1.5">Preparación:</h4><ol class="list-decimal pl-5 text-main space-y-1.5 text-xs sm:text-sm">${(r.steps || []).map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ol></div>
    </div>
    <div class="grid grid-cols-2 gap-2.5 pt-5 mt-4 border-t border-[var(--border)]">
      ${r.kcal ? `<button onclick="window.app.quickLogRecipeByIdx(${r._idx}, event); window.app.closeRecipeDetail();" class="pressable py-3 rounded-2xl btn-primary text-xs sm:text-sm font-bold">+ Comí hoy (${r.kcal} cal)</button>` : ''}
      ${r.id ? `<button onclick="window.app.toggleMenuRecipe('${r.id}', event)" class="pressable py-3 rounded-2xl text-xs sm:text-sm font-bold ${inMenu ? 'btn-emerald' : 'card-soft text-main'}">${inMenu ? '✓ En mi Súper' : '+ Agregar al Súper'}</button>` : ''}
    </div>`;
}

function closeRecipeDetail() { document.getElementById('recipeDetailModal').classList.add('hidden'); state.activeRecipeDetail = null; }

async function quickLogRecipeByIdx(idx, ev) {
  if (ev) ev.stopPropagation();
  const r = state.renderedRecipes[idx];
  if (!r) return;
  const momento = r.cat === 'Salsas' ? 'Comida' : (r.cat === 'Snacks' ? 'Colación' : r.cat);
  await pushMealLog({ momento, alimento: r.title, kcal: Number(r.kcal) || 0, prot: Number(r.prot) || 0, carbs: Number(r.carbs) || 0, fat: Number(r.fat) || 0, sodium: Number(r.sodium) || 120 });
  toast(`Agregado a ${momento} (+${r.kcal} cal) ✓`);
}

function openChefModal() { document.getElementById('chefResult').classList.add('hidden'); document.getElementById('chefModal').classList.remove('hidden'); pushNavState({ modal: 'chef' }); }
function closeChefModal() { document.getElementById('chefModal').classList.add('hidden'); }

async function generateAiRecipe() {
  const ingredients = document.getElementById('chefIngredients').value.trim();
  const mealType = document.getElementById('chefMealType').value;
  if (!ingredients) return toast('Escribe al menos 2 ingredientes');
  const btn = document.getElementById('chefGenBtn');
  btn.textContent = 'Creando receta...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'generateRecipe', userId: state.currentUserId, ingredients, mealType, userProfileSummary: buildUserAiProfileSummary(getCurrentUser()) })
    });
    const data = await res.json();
    if (data.status !== 'ok') throw new Error(data.message);
    state.pendingAiRecipe = { ...data.recipe, days: 'Chef IA', perDay: '1 porción', storage: 'Refrigerar en recipiente hermético.' };
    const r = state.pendingAiRecipe;
    document.getElementById('chefResult').innerHTML = `
      <div class="card-soft p-4 space-y-2.5 text-sm">
        <div class="flex justify-between items-center"><strong class="text-main">${escapeHtml(r.title)}</strong><span class="text-emerald-400 font-bold">${r.kcal} cal</span></div>
        <ul class="list-disc pl-5 text-xs text-muted space-y-1">${(r.ing || []).map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
        <button onclick="window.app.savePendingAiRecipe()" class="pressable w-full btn-emerald font-bold py-3 rounded-xl text-sm">Guardar en mi Recetario</button>
      </div>`;
    document.getElementById('chefResult').classList.remove('hidden');
  } catch (err) { toast(err?.message ? `Error IA: ${err.message}` : 'Error generando receta'); }
  finally { btn.textContent = 'Generar Receta con IA'; btn.disabled = false; }
}

async function savePendingAiRecipe() {
  if (!state.pendingAiRecipe) return;
  const r = state.pendingAiRecipe;
  state.customRecipes.unshift(r);
  localStorage.setItem('nutri_custom_recipes', JSON.stringify(state.customRecipes));
  renderRecipes(); closeChefModal(); toast('Receta guardada ✓');
  try { await postGas({ action: 'saveCustomRecipe', userId: state.currentUserId, recipe: r }); } catch {}
}

// --- RESCATE, SEMÁFORO, SÚPER, PESO, LABS, REPORTE MÉDICO ---
function openRescueModal(initialTab) { state.rescueTab = initialTab || 'hambre'; renderRescueContent(); document.getElementById('rescueModal').classList.remove('hidden'); pushNavState({ modal: 'rescue' }); }
function closeRescueModal() { document.getElementById('rescueModal').classList.add('hidden'); }
function setRescueTab(tab) { state.rescueTab = tab; renderRescueContent(); }

function renderRescueContent() {
  const tabs = [{ id: 'hambre', label: 'Antojo / Hambre' }, { id: 'inflamacion', label: 'Pesadez' }, { id: 'estrenimiento', label: 'Fibra' }];
  document.getElementById('rescueTabs').innerHTML = tabs.map(t => `<button onclick="window.app.setRescueTab('${t.id}')" class="pressable flex-1 py-2 px-2 rounded-xl text-xs font-bold ${state.rescueTab === t.id ? 'btn-primary' : 'card-soft text-muted'}">${t.label}</button>`).join('');
  const g = RESCUE_GUIDES[state.rescueTab];
  document.getElementById('rescueBody').innerHTML = `<div class="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs leading-relaxed text-main"><strong>Consejo rápido:</strong> ${g.tip}</div><div class="space-y-2.5">${g.items.map(i => `<div class="card-soft p-3.5"><div class="text-sm font-bold text-main">${i.name}</div><div class="text-xs text-muted mt-0.5">${i.desc}</div></div>`).join('')}</div>`;
}

function setSemaforoCat(cat) { state.semaforoCat = cat; renderSemaforo(); }
function renderSemaforo() {
  const tabs = [{ id: 'ROJO', label: 'Evitar', active: 'bg-rose-500 text-white' }, { id: 'AMARILLO', label: 'Con medida', active: 'bg-amber-500 text-white' }, { id: 'VERDE', label: 'Recomendados', active: 'bg-emerald-500 text-white' }];
  document.getElementById('semaforoTabs').innerHTML = tabs.map(t => `<button onclick="window.app.setSemaforoCat('${t.id}')" class="pressable py-2.5 rounded-2xl text-xs sm:text-sm font-bold ${state.semaforoCat === t.id ? t.active : 'card text-muted'}">${t.label}</button>`).join('');
  const q = (document.getElementById('semaforoSearch')?.value || '').toLowerCase();
  const filtered = SEMAFORO.filter(i => q ? i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) : i.cat === state.semaforoCat);
  document.getElementById('semaforoList').innerHTML = filtered.map(i => {
    const dot = i.cat === 'VERDE' ? 'bg-emerald-500' : i.cat === 'ROJO' ? 'bg-rose-500' : 'bg-amber-500';
    return `<div class="card p-4 flex items-start gap-3"><span class="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${dot}"></span><div><div class="text-sm font-bold text-main">${i.name}</div><div class="text-xs text-muted mt-1 leading-snug">${i.desc}</div></div></div>`;
  }).join('');
}

function saveShoppingLocal() {
  localStorage.setItem('nutri_shopping_v8', JSON.stringify(state.shoppingItems));
  localStorage.setItem('nutri_super_budget', String(state.superBudget));
  if (!state.gasUrl || !state.currentUserId) return;
  clearTimeout(state.shopSyncTimer);
  state.shopSyncTimer = setTimeout(async () => {
    try { await postGas({ action: 'saveShoppingState', userId: state.currentUserId, data: { budget: state.superBudget, items: state.shoppingItems } }); } catch {}
  }, 700);
}
function updateBudget(val) { state.superBudget = Math.max(0, Number(val) || 0); saveShoppingLocal(); renderShoppingSummaryOnly(); }
function updateItemPrice(idx, val) { state.shoppingItems[idx].price = Math.max(0, Number(val) || 0); saveShoppingLocal(); renderShoppingSummaryOnly(); }
function toggleShop(idx) { state.shoppingItems[idx].checked = !state.shoppingItems[idx].checked; saveShoppingLocal(); renderShopping(); }
function removeShopItem(idx) { state.shoppingItems.splice(idx, 1); saveShoppingLocal(); renderShopping(); }
function addCustomShopItem() {
  const n = document.getElementById('newShopName'), p = document.getElementById('newShopPrice');
  if (!n.value.trim()) return toast('Escribe el producto');
  state.shoppingItems.unshift({ id: 'c_' + Date.now(), name: n.value.trim(), price: Math.max(0, Number(p.value) || 0), cat: 'Extra', checked: false, isCustom: true });
  n.value = ''; p.value = ''; saveShoppingLocal(); renderShopping();
}
function resetShopping() { state.shoppingItems = loadDefaultShopping(); saveShoppingLocal(); renderShopping(); toast('Lista base restaurada'); }

function renderShoppingSummaryOnly() {
  const totalEst = state.shoppingItems.reduce((a, i) => a + (Number(i.price) || 0), 0);
  const inCart = state.shoppingItems.filter(i => i.checked).reduce((a, i) => a + (Number(i.price) || 0), 0);
  const budget = state.superBudget || 1, diff = budget - totalEst;
  document.getElementById('budgetInput').value = state.superBudget;
  document.getElementById('totalEstDisplay').textContent = `$${totalEst.toLocaleString('es-MX')}`;
  document.getElementById('inCartDisplay').textContent = `$${inCart.toLocaleString('es-MX')}`;
  const bar = document.getElementById('budgetBar'), badge = document.getElementById('viabilityBadge'), tip = document.getElementById('viabilityTip');
  bar.style.width = Math.min(100, (totalEst / budget) * 100) + '%';
  if (totalEst <= budget * 0.88) { bar.className = 'h-full bg-emerald-500 transition-all duration-500'; badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400'; badge.textContent = `Viable (+$${diff.toLocaleString('es-MX')})`; tip.textContent = 'Tu lista entra cómoda en el presupuesto.'; }
  else if (totalEst <= budget) { bar.className = 'h-full bg-amber-500 transition-all duration-500'; badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400'; badge.textContent = `Justo ($${diff.toLocaleString('es-MX')})`; tip.textContent = 'Cerca del tope. Comprar fruta y verdura en mercado ahorra ~25%.'; }
  else { bar.className = 'h-full bg-rose-500 transition-all duration-500'; badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400'; badge.textContent = `Excede $${Math.abs(diff).toLocaleString('es-MX')}`; tip.textContent = 'Tip: cambia pescado o frutos rojos por pollo, huevo, lentejas y papaya.'; }
}

function renderShopping() {
  renderShoppingSummaryOnly();
  document.getElementById('shoppingList').innerHTML = state.shoppingItems.map((item, idx) => `
    <div class="card p-3 flex items-center gap-2.5">
      <button onclick="window.app.toggleShop(${idx})" class="pressable w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${item.checked ? 'bg-emerald-500 text-white font-bold' : 'border-2 border-slate-500/35'}">${item.checked ? '✓' : ''}</button>
      <div class="flex-1 min-w-0 cursor-pointer" onclick="window.app.toggleShop(${idx})">
        <div class="text-sm font-semibold truncate ${item.checked ? 'line-through text-muted' : 'text-main'}">${escapeHtml(item.name)}</div>
        <div class="text-xs text-muted">${escapeHtml(item.cat || 'Básico')}</div>
      </div>
      <div class="flex items-center card-soft px-2 py-1 shrink-0">
        <span class="text-xs text-muted mr-1">$</span>
        <input type="number" min="0" value="${item.price}" oninput="window.app.updateItemPrice(${idx}, this.value)" class="w-14 !bg-transparent !border-0 text-sm font-bold text-right text-main tabular-nums p-0" />
      </div>
      <button onclick="window.app.removeShopItem(${idx})" class="w-6 h-6 rounded-full text-muted hover:text-rose-400 text-xs shrink-0">✕</button>
    </div>`).join('');
}

async function saveShoppingLog() {
  const total = state.shoppingItems.reduce((a, i) => a + (Number(i.price) || 0), 0);
  try {
    await postGas({ action: 'saveShoppingLog', userId: state.currentUserId, data: { presupuesto: state.superBudget, total, articulos: state.shoppingItems.length, notas: 'Compra semanal' } });
    toast(`Gasto de $${total} guardado ✓`);
  } catch { toast('En cola offline · se subirá al reconectar'); }
}

function setActiveChart(type) {
  state.activeChart = type;
  ['peso', 'cintura'].forEach(t => {
    const el = document.getElementById('chartTab-' + t);
    if (el) el.className = `pressable py-2 rounded-xl text-xs font-bold ${t === type ? 'btn-primary' : 'text-muted'}`;
  });
  renderCharts();
}

function renderCharts() {
  if (state.activeChart === 'cintura') {
    const pts = [...state.progreso].reverse().filter(p => p.cintura).slice(-10).map(p => ({ label: p.fecha.slice(5), value: p.cintura }));
    renderLineChart('mainChart', pts, { color: '#38BDF8', unit: 'cm' });
  } else {
    const pts = [...state.progreso].reverse().filter(p => p.peso).slice(-10).map(p => ({ label: p.fecha.slice(5), value: p.peso }));
    renderLineChart('mainChart', pts, { color: '#10B981', unit: 'kg' });
  }
}

function renderProgress() {
  const u = getCurrentUser();
  const latest = state.progreso.length ? state.progreso[0].peso : u.startWeight;
  document.getElementById('currentWeightDisplay').textContent = latest.toFixed(1) + ' kg';
  const denom = Math.max(1, u.startWeight - u.goalWeight);
  const pct = Math.max(4, Math.min(100, ((u.startWeight - latest) / denom) * 100));
  document.getElementById('weightBar').style.width = pct + '%';

  document.getElementById('weightHistory').innerHTML = state.progreso.map((p, idx) => `
    <div class="card p-4 flex justify-between items-center gap-2">
      <div class="min-w-0"><div class="text-sm font-bold text-main tabular-nums">${p.peso} kg ${p.cintura ? `<span class="text-xs font-normal text-muted">· Cintura ${p.cintura} cm</span>` : ''}</div>${p.notas ? `<div class="text-xs text-muted mt-0.5 truncate">${escapeHtml(p.notas)}</div>` : ''}</div>
      <div class="flex items-center gap-2 shrink-0"><span class="text-xs text-muted tabular-nums">${p.fecha}</span><button onclick="window.app.deleteWeight(${idx})" class="pressable w-7 h-7 rounded-lg card-soft text-muted hover:text-rose-400 flex items-center justify-center text-xs">✕</button></div>
    </div>`).join('');
  const insEl = document.getElementById('gymWeightInsight');
  if (insEl) {
    const weekDone = getWeeklyGymCount(state.diarioHist, state.gymLogs);
    const weekGoal = Number(u.gymWeeklyGoal) || 4;
    const withWaist = state.progreso.filter(p => p.cintura);
    let waistMsg = 'Registra tu cintura cada 1-2 semanas: con pesas, la cintura baja incluso cuando la báscula retiene agua muscular.';
    if (withWaist.length >= 2) {
      const diffW = (withWaist[0].cintura - withWaist[withWaist.length - 1].cintura).toFixed(1);
      waistMsg = diffW <= 0
        ? `Cintura: <strong class="text-emerald-400">${diffW} cm</strong> desde tu primer registro. Excelente señal de pérdida de grasa.`
        : `Cintura actual: <strong>${withWaist[0].cintura} cm</strong> (${diffW > 0 ? '+' : ''}${diffW} cm). Mantén tu déficit y proteína.`;
    }
    insEl.innerHTML = `<strong class="text-main">🏋️ Gym esta semana: ${weekDone}/${weekGoal}</strong> · ${waistMsg}`;
  }
  renderCharts();
}

async function saveWeight() {
  const peso = parseFloat(document.getElementById('inputPeso').value);
  const cintura = parseFloat(document.getElementById('inputCintura').value) || null;
  const notas = document.getElementById('inputNotas').value.trim();
  if (!peso) return toast('Ingresa tu peso en kg');
  const entry = { fecha: getLocalDateStr(0), peso, cintura, notas };
  state.progreso.unshift(entry);
  localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
  renderProgress();
  document.getElementById('inputPeso').value = ''; document.getElementById('inputCintura').value = ''; document.getElementById('inputNotas').value = '';
  try { await postGas({ action: 'saveProgress', userId: state.currentUserId, data: entry }); toast('Pesaje guardado ✓'); }
  catch { toast('Guardado en cola offline'); }
}

async function deleteWeight(idx) {
  const removed = state.progreso[idx];
  if (!removed || !confirm(`¿Borrar pesaje de ${removed.peso} kg (${removed.fecha})?`)) return;
  state.progreso.splice(idx, 1);
  localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
  renderProgress();
  try { await postGas({ action: 'deleteProgress', userId: state.currentUserId, data: removed }); toast('Pesaje eliminado ✓'); }
  catch { toast('Eliminado (en cola offline)'); }
}

function labStatusBadge(key, val) {
  if (val === null || val === undefined || val === '') return '';
  const ref = LAB_REFS[key];
  if (!ref) return '';
  if (val <= ref.okMax) return '<span class="text-emerald-400 font-bold">● Normal</span>';
  if (val <= ref.warnMax) return '<span class="text-amber-400 font-bold">● Límite</span>';
  return '<span class="text-rose-400 font-bold">● Alto</span>';
}

function renderLabs() {
  const el = document.getElementById('labsHistory');
  if (!state.labs.length) { el.innerHTML = '<p class="text-xs text-muted text-center py-6">Aún no has guardado estudios de laboratorio.</p>'; return; }
  el.innerHTML = state.labs.map((l, idx) => `
    <div class="card p-4 space-y-3">
      <div class="flex justify-between items-center border-b border-[var(--border)] pb-2">
        <span class="text-xs font-bold text-emerald-400">Estudio Clínico</span>
        <div class="flex items-center gap-2"><span class="text-xs text-muted tabular-nums">${l.fecha}</span><button onclick="window.app.deleteLab(${idx})" class="pressable w-6 h-6 rounded-lg card-soft text-muted hover:text-rose-400 flex items-center justify-center text-xs">✕</button></div>
      </div>
      <div class="grid grid-cols-2 gap-2.5 text-xs">
        ${['glucosa', 'trigliceridos', 'colesterol', 'alt', 'ast', 'hba1c'].map(k => l[k] !== null && l[k] !== '' ? `<div class="card-soft p-2.5 flex justify-between items-center"><div><span class="text-muted block text-[11px]">${LAB_REFS[k].label}</span><strong class="text-main text-sm tabular-nums">${l[k]}</strong></div><div class="text-[11px]">${labStatusBadge(k, l[k])}</div></div>` : '').join('')}
      </div>
    </div>`).join('');
}

async function saveLab() {
  const entry = {
    fecha: document.getElementById('labFecha').value || getLocalDateStr(0),
    glucosa: document.getElementById('labGlucosa').value ? Number(document.getElementById('labGlucosa').value) : null,
    trigliceridos: document.getElementById('labTrig').value ? Number(document.getElementById('labTrig').value) : null,
    colesterol: document.getElementById('labCol').value ? Number(document.getElementById('labCol').value) : null,
    alt: document.getElementById('labAlt').value ? Number(document.getElementById('labAlt').value) : null,
    ast: document.getElementById('labAst').value ? Number(document.getElementById('labAst').value) : null,
    hba1c: document.getElementById('labHba1c').value ? Number(document.getElementById('labHba1c').value) : null,
    notas: document.getElementById('labNotas').value.trim()
  };
  if (entry.glucosa === null && entry.trigliceridos === null && entry.alt === null && entry.colesterol === null) return toast('Ingresa al menos un valor');
  state.labs.unshift(entry);
  localStorage.setItem(uKey('labs'), JSON.stringify(state.labs));
  renderLabs();
  ['labGlucosa', 'labTrig', 'labCol', 'labAlt', 'labAst', 'labHba1c', 'labNotas'].forEach(id => { document.getElementById(id).value = ''; });
  document.getElementById('labAiExplainBox')?.classList.add('hidden');
  try { await postGas({ action: 'saveLab', userId: state.currentUserId, data: entry }); toast('Estudios guardados ✓'); }
  catch { toast('Guardado en cola offline'); }
}

async function deleteLab(idx) {
  const removed = state.labs[idx];
  if (!removed || !confirm(`¿Borrar estudio del ${removed.fecha}?`)) return;
  state.labs.splice(idx, 1);
  localStorage.setItem(uKey('labs'), JSON.stringify(state.labs));
  renderLabs();
  try { await postGas({ action: 'deleteLab', userId: state.currentUserId, data: removed }); toast('Estudio eliminado ✓'); }
  catch { toast('Eliminado (en cola offline)'); }
}

function printDoctorReport() {
  const u = getCurrentUser();
  const today = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
  const latestWeight = state.progreso.length ? state.progreso[0].peso : u.startWeight;
  const diffWeight = (latestWeight - u.startWeight).toFixed(1);
  const hist = state.diarioHist.slice(-14);
  const avgWater = hist.length ? (hist.reduce((a, d) => a + (d.agua || 0), 0) / hist.length / 1000).toFixed(2) + ' L' : 'Sin datos';
  const weightRows = state.progreso.slice(0, 12).map(p => `<tr><td>${p.fecha}</td><td><strong>${p.peso} kg</strong></td><td>${p.cintura ? p.cintura + ' cm' : '—'}</td><td>${escapeHtml(p.notas || '—')}</td></tr>`).join('') || '<tr><td colspan="4">Sin registros aún.</td></tr>';
  const labRows = state.labs.slice(0, 5).map(l => `<tr><td>${l.fecha}</td><td>${l.glucosa ?? '—'}</td><td>${l.trigliceridos ?? '—'}</td><td>${l.colesterol ?? '—'}</td><td>${l.alt ?? '—'}</td><td>${l.ast ?? '—'}</td><td>${l.hba1c ?? '—'}</td></tr>`).join('') || '<tr><td colspan="7">Sin estudios registrados.</td></tr>';

  document.getElementById('doctorPrintView').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom:2px solid #0F172A; padding-bottom:10px; margin-bottom:16px;">
      <div><div style="font-size:11px; text-transform:uppercase; letter-spacing:1.5px; color:#059669; font-weight:700;">NutriPlan Pro · Resumen Clínico</div><h1 style="margin:4px 0 0 0; font-size:22px;">Reporte para Consulta Médica</h1></div>
      <div style="text-align:right; font-size:12px; color:#475569;"><div><strong>Paciente:</strong> ${escapeHtml(u.name)}</div><div><strong>Fecha:</strong> ${today}</div></div>
    </div>
    <div class="print-card" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px;">
      <div><div style="font-size:10px; color:#64748B;">PESO ACTUAL</div><div style="font-size:18px; font-weight:700;">${latestWeight} kg</div></div>
      <div><div style="font-size:10px; color:#64748B;">CAMBIO</div><div style="font-size:18px; font-weight:700;">${diffWeight > 0 ? '+' : ''}${diffWeight} kg</div></div>
      <div><div style="font-size:10px; color:#64748B;">AGUA PROM.</div><div style="font-size:18px; font-weight:700;">${avgWater}</div></div>
      <div><div style="font-size:10px; color:#64748B;">META CALORÍAS</div><div style="font-size:18px; font-weight:700;">${u.kcalGoal} kcal</div></div>
    </div>
    <div class="print-card"><h2 style="margin:0 0 6px 0; font-size:14px;">Historial de Peso y Cintura</h2><table class="print-table"><thead><tr><th>Fecha</th><th>Peso</th><th>Cintura</th><th>Notas</th></tr></thead><tbody>${weightRows}</tbody></table></div>
    <div class="print-card"><h2 style="margin:0 0 6px 0; font-size:14px;">Estudios de Laboratorio</h2><table class="print-table"><thead><tr><th>Fecha</th><th>Glucosa</th><th>Triglicéridos</th><th>Colesterol</th><th>ALT</th><th>AST</th><th>HbA1c %</th></tr></thead><tbody>${labRows}</tbody></table></div>`;
  window.print();
}

// =========================================================================
// AJUSTES, TELEGRAM INTELIGENTE Y EXPORTACIÓN DE RECORDATORIOS (.ICS)
// =========================================================================
function openSettings() {
  const u = getCurrentUser();
  document.getElementById('profName').value = u.name;
  document.getElementById('profUsername').value = u.username || u.id;
  document.getElementById('profNewPass').value = '';
  document.getElementById('profKcal').value = u.kcalGoal;
  document.getElementById('profWater').value = u.waterGoal;
  document.getElementById('profSodium').value = u.sodiumGoal || 1500;
  document.getElementById('profGoalWeight').value = u.goalWeight;
  document.getElementById('profGymGoal').value = u.gymWeeklyGoal || 4;
  document.getElementById('profGymWater').value = u.gymWaterBonus !== undefined ? u.gymWaterBonus : 500;
  document.getElementById('profTheme').value = u.theme || 'dark';
  document.getElementById('profTelegramChatId').value = u.telegramChatId || '';
  const fs = u.fontSize || 'compact';
  document.getElementById('profFont').value = fs;
  renderFontScaleButtons(fs);
  const pill = document.getElementById('simpleModeToggle');
  if (pill) pill.classList.toggle('on', Boolean(u.simpleMode));
  document.getElementById('gasUrlInput').value = state.gasUrl;
  document.getElementById('settingsModal').classList.remove('hidden');
  pushNavState({ modal: 'settings' });
}
function closeSettings() { document.getElementById('settingsModal').classList.add('hidden'); }

async function saveSettings() {
  const u = getCurrentUser();
  const newUsername = normalizeKey(document.getElementById('profUsername').value);
  const newPass = document.getElementById('profNewPass').value.trim();
  if (newUsername.length < 3) return toast('El usuario debe tener al menos 3 letras o números');
  if (newPass && newPass.length < 4) return toast('La nueva contraseña debe tener mínimo 4 caracteres');

  u.name = document.getElementById('profName').value.trim() || u.name;
  u.username = newUsername;
  if (newPass) u.newPassword = newPass;
  else delete u.newPassword;
  u.kcalGoal = Number(document.getElementById('profKcal').value) || 2000;
  u.waterGoal = Number(document.getElementById('profWater').value) || 3000;
  u.sodiumGoal = Math.max(500, Math.min(4000, Number(document.getElementById('profSodium').value) || 1500));
  u.goalWeight = Number(document.getElementById('profGoalWeight').value) || u.goalWeight;
  u.gymWeeklyGoal = Math.max(1, Math.min(7, Number(document.getElementById('profGymGoal').value) || 4));
  u.gymWaterBonus = Math.max(0, Number(document.getElementById('profGymWater').value) || 0);
  u.theme = document.getElementById('profTheme').value;
  u.fontSize = document.getElementById('profFont').value || 'compact';
  u.telegramChatId = document.getElementById('profTelegramChatId').value.trim();

  state.gasUrl = document.getElementById('gasUrlInput').value.trim() || DEFAULT_GAS_URL;
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  localStorage.setItem('nutri_gas_url', state.gasUrl);

  applyAppearance(u.theme, u.fontSize, u.simpleMode);
  document.getElementById('activeUserBadge').textContent = u.name;
  document.getElementById('sidebarUserName').textContent = u.name;
  const av = document.getElementById('mobileAvatarBtn');
  if (av) av.textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;
  closeSettings();
  renderHoy(); renderMeals(); renderProgress();

  try {
    await postGas({ action: 'updateUser', userId: u.id, data: u });
    delete u.newPassword;
    localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
    savePersistentSession(u);
    toast('Ajustes guardados ✓');
  }
  catch { toast('Guardado en cola offline'); }
}

async function testGeminiConnection() {
  const url = (document.getElementById('gasUrlInput')?.value || state.gasUrl || '').trim();
  const btn = document.getElementById('testGeminiBtn');
  const st = document.getElementById('testGeminiStatus');
  if (!url) return toast('Pega primero tu URL /exec');
  if (btn) { btn.textContent = 'Probando...'; btn.disabled = true; }
  if (st) { st.className = 'text-[11px] text-sky-400'; st.textContent = 'Conectando con Apps Script y Gemini...'; }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'testGemini', userId: state.currentUserId || 'u1' })
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch {}
    if (data && data.status === 'ok') {
      if (st) { st.className = 'text-[11px] text-emerald-400 font-bold'; st.textContent = '✅ ' + (data.message || 'IA conectada correctamente'); }
      toast('¡IA funcionando al 100%! ✓');
    } else {
      const msg = (data && data.message) ? data.message : 'Apps Script respondió pero no devolvió JSON válido (revisa que la versión nueva esté publicada con acceso "Cualquier usuario").';
      if (st) { st.className = 'text-[11px] text-rose-400 font-bold'; st.textContent = '❌ ' + msg; }
    }
  } catch (err) {
    if (st) { st.className = 'text-[11px] text-rose-400 font-bold'; st.textContent = '❌ No se pudo conectar al /exec: ' + (err?.message || 'error de red/CORS'); }
  } finally {
    if (btn) { btn.textContent = '🤖 Probar IA'; btn.disabled = false; }
  }
}

async function testTelegramAlert() {
  const chatId = document.getElementById('profTelegramChatId')?.value.trim();
  if (!chatId) return toast('Pega primero tu Telegram Chat ID');
  const u = getCurrentUser();
  toast('Enviando mensaje de prueba...');
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'testTelegram', userId: u.id, chatId, userName: u.name })
    });
    const data = await res.json();
    if (data.status === 'ok') toast('¡Mensaje enviado a tu Telegram! ✓');
    else toast(data.message || 'Error con Telegram');
  } catch { toast('Error conectando con Apps Script'); }
}

function downloadRemindersICS() {
  const u = getCurrentUser();
  const baseDate = getLocalDateStr(0).replace(/-/g, '');
  const events = [
    { uid: 'np-am', time: '090000', title: '💧 NutriPlan: Desayuno y 1er vaso de agua', desc: 'Anota tu desayuno y arranca tu meta diaria de agua.' },
    { uid: 'np-mid', time: '140000', title: '🍽️ NutriPlan: Anotar comida y tomar agua', desc: 'Registra tu comida en 5 segundos.' },
    { uid: 'np-pm', time: '170000', title: '💧 NutriPlan: Check de hidratación', desc: 'Suma 1 o 2 vasos de agua para acercarte a tu meta.' },
    { uid: 'np-eve', time: '193000', title: '🌙 NutriPlan: ¿Qué ceno hoy? (Cierre)', desc: 'Revisa tus calorías restantes y cierra tu día.' }
  ];
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NutriPlan Pro//ES'];
  events.forEach(ev => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.uid}-${u.id}@nutriplan.local`,
      `DTSTAMP:${baseDate}T080000`,
      `DTSTART:${baseDate}T${ev.time}`,
      'DURATION:PT10M',
      'RRULE:FREQ=DAILY',
      `SUMMARY:${ev.title}`,
      `DESCRIPTION:${ev.desc}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${ev.title}`, 'END:VALARM',
      'END:VEVENT'
    );
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NutriPlan-Recordatorios-${u.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('Archivo .ics descargado · ábrelo para añadir a tu Calendario ✓');
}

// --- SINCRONIZACIÓN ULTRA-RÁPIDA ---
async function syncFromServer(force) {
  if (!state.gasUrl || !state.currentUserId) return;
  if (!force && (state.pendingWrites > 0 || state.hoyDirty)) return;

  if (state.offlineQueue.length > 0) {
    const flushed = await flushOfflineQueue();
    if (!flushed) return;
  }

  if (force) updateSyncBadge('Sincronizando...', 'syncing');

  try {
    let data = null;
    const uid = state.currentUserId;

    if (!force && state.prefetchMap[uid]) {
      data = await state.prefetchMap[uid];
      delete state.prefetchMap[uid];
    }

    if (!data) {
      const vParam = (!force && state.syncVersion) ? `&v=${encodeURIComponent(state.syncVersion)}` : '';
      const fParam = force ? '&force=1' : '';
      const res = await fetch(`${state.gasUrl}?userId=${encodeURIComponent(uid)}${vParam}${fParam}`);
      data = await res.json();
    }

    if (!force && (state.hoyDirty || state.pendingWrites > 0)) return;

    if (data && data.status === 'ok') {
      if (data.version) {
        state.syncVersion = String(data.version);
        localStorage.setItem(uKey('sync_ver'), state.syncVersion);
      }
      if (data.unchanged) { updateSyncBadge(); return; }

      if (data.user && data.user.id) {
        upsertUserLocal(data.user);
      } else if (data.users && data.users.length) {
        const mine = data.users.find(u => u.id === state.currentUserId);
        if (mine) upsertUserLocal(mine);
      }
      if (data.diarioHist) state.diarioHist = data.diarioHist;
      if (data.hoy && !state.diarioHist.some(d => d.fecha === data.hoy.fecha)) state.diarioHist.push(data.hoy);
      state.hoy = getHoyForDate(state.selectedDate);

      if (Array.isArray(data.mealsHist)) state.mealsHist = data.mealsHist;
      else if (Array.isArray(data.mealsToday)) state.mealsHist = data.mealsToday;
      state.mealsToday = getMealsForDate(state.selectedDate);

      if (Array.isArray(data.combos) && data.combos.length) state.combos = data.combos;
      if (Array.isArray(data.customFoods)) {
        state.customFoods = data.customFoods;
        localStorage.setItem(uKey('custom_foods'), JSON.stringify(state.customFoods));
      }
      state.progreso = data.progreso || [];
      state.escaneos = data.escaneos || [];
      if (data.customRecipes) state.customRecipes = data.customRecipes;
      if (data.labs) state.labs = data.labs;
      if (Array.isArray(data.gymRoutine) && data.gymRoutine.length) {
        state.gymRoutine = data.gymRoutine;
        localStorage.setItem(uKey('gym_routine'), JSON.stringify(state.gymRoutine));
      }
      if (Array.isArray(data.gymLogs)) {
        state.gymLogs = data.gymLogs;
        localStorage.setItem(uKey('gym_logs'), JSON.stringify(state.gymLogs));
      }
      if (data.shoppingState && Array.isArray(data.shoppingState.items)) {
        state.shoppingItems = data.shoppingState.items;
        if (data.shoppingState.budget) state.superBudget = Number(data.shoppingState.budget);
        localStorage.setItem('nutri_shopping_v8', JSON.stringify(state.shoppingItems));
        localStorage.setItem('nutri_super_budget', String(state.superBudget));
      }

      localStorage.setItem(uKey('hoy'), JSON.stringify(getHoyForDate(getLocalDateStr(0))));
      localStorage.setItem(uKey('diario_hist'), JSON.stringify(state.diarioHist));
      persistMealsLocal();
      localStorage.setItem(uKey('combos'), JSON.stringify(state.combos));
      localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
      localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos));
      localStorage.setItem('nutri_custom_recipes', JSON.stringify(state.customRecipes));
      localStorage.setItem(uKey('labs'), JSON.stringify(state.labs));

      const u = getCurrentUser();
      document.getElementById('activeUserBadge').textContent = u.name;
      document.getElementById('sidebarUserName').textContent = u.name;
      const av = document.getElementById('mobileAvatarBtn');
      if (av) av.textContent = u.name.charAt(0).toUpperCase();
      document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;

      markAllTabsDirty();
      renderActiveTabIfNeeded(true);
      updateSyncBadge();
    }
  } catch {
    updateSyncBadge(state.offlineQueue.length ? `Pendiente (${state.offlineQueue.length})` : 'Local', state.offlineQueue.length ? 'pending' : 'local');
  }
}

async function manualSync() {
  if (!state.currentUserId) return;
  if (state.hoyDirty) flushPendingHoyNow(false);
  toast('Sincronizando...');
  await syncFromServer(true);
  toast('Sincronizado ✓');
}

let isSyncing = false;
async function autoSyncSafe() {
  if (!state.currentUserId || isSyncing || state.pendingWrites > 0 || state.hoyDirty || document.visibilityState !== 'visible') return;
  const tag = document.activeElement ? document.activeElement.tagName : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  isSyncing = true;
  try { await syncFromServer(false); }
  finally { isSyncing = false; }
}

window.addEventListener('focus', autoSyncSafe);
window.addEventListener('online', autoSyncSafe);
setInterval(autoSyncSafe, 25000);


// =========================================================================
// MÓDULO GYM MINIMALISTA: BITÁCORA, MEMORIA "ÚLTIMA VEZ", PRs, TEMPORIZADOR,
// "MÁQUINA OCUPADA", RUTINA IA, PRE-ENTRENO, WAKE LOCK Y WHATSAPP SÚPER
// =========================================================================
function ensureDayDraft(day) {
  if (!day) return [];
  if (!state.gymDraft[day.id]) {
    state.gymDraft[day.id] = {};
  }
  day.exercises.forEach(ex => {
    if (!Array.isArray(state.gymDraft[day.id][ex.id])) {
      const last = getLastPerformance(state.gymLogs, ex.name);
      const numSets = Math.max(1, Number(ex.sets) || 3);
      const setsArr = [];
      for (let i = 0; i < numSets; i++) {
        const prevSet = last && last.sets && last.sets[i] ? last.sets[i] : (last ? { weight: last.weight, reps: last.reps } : null);
        setsArr.push({
          weight: prevSet && prevSet.weight ? String(prevSet.weight) : '',
          reps: prevSet && prevSet.reps ? String(prevSet.reps) : '',
          done: false
        });
      }
      state.gymDraft[day.id][ex.id] = setsArr;
    }
  });
  return state.gymDraft[day.id];
}

function saveGymDraftLocal() {
  if (state.currentUserId) localStorage.setItem(uKey('gym_draft'), JSON.stringify(state.gymDraft));
}

function selectGymDay(idx) {
  state.activeGymDayIdx = Math.max(0, Math.min(state.gymRoutine.length - 1, idx));
  renderGym();
}

function renderGym() {
  const u = getCurrentUser();
  const weekGoal = Number(u.gymWeeklyGoal) || 4;
  const weekDone = getWeeklyGymCount(state.diarioHist, state.gymLogs);
  const wBig = document.getElementById('gymWeeklyCountBig');
  if (wBig) wBig.textContent = `${weekDone} / ${weekGoal}`;
  const wBar = document.getElementById('gymWeeklyBar');
  if (wBar) wBar.style.width = Math.min(100, Math.round((weekDone / Math.max(1, weekGoal)) * 100)) + '%';
  const gBadge = document.getElementById('gymUserGoalBadge');
  if (gBadge) gBadge.textContent = `🎯 Enfoque: ${getGymGoalLabel(u.gymGoal)} · ${u.gymLevel || 'Principiante'}`;

  if (!state.gymRoutine.length) {
    state.gymRoutine = JSON.parse(JSON.stringify(DEFAULT_GYM_ROUTINE));
  }
  if (state.activeGymDayIdx >= state.gymRoutine.length) state.activeGymDayIdx = 0;
  const day = state.gymRoutine[state.activeGymDayIdx];
  const dayDraft = ensureDayDraft(day);

  // Tabs de días
  const tabsEl = document.getElementById('gymDayTabs');
  if (tabsEl) {
    tabsEl.innerHTML = state.gymRoutine.map((d, i) => `
      <button type="button" onclick="window.app.selectGymDay(${i})" class="pressable px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 ${i === state.activeGymDayIdx ? 'btn-primary' : 'card text-muted'}">${escapeHtml(d.name)}</button>
    `).join('');
  }

  const focusEl = document.getElementById('gymDayFocusHeader');
  if (focusEl && day) {
    focusEl.innerHTML = `
      <div class="min-w-0"><strong class="text-main">${escapeHtml(day.name)}</strong> · <span class="text-muted">${escapeHtml(day.focus || '')}</span></div>
      <span class="text-[11px] font-bold text-emerald-400 shrink-0">${day.exercises.length} ejercicios</span>`;
  }

  // Lista de ejercicios con "Última vez", PR y series 1 mano
  const listEl = document.getElementById('gymExercisesList');
  if (listEl && day) {
    listEl.innerHTML = day.exercises.map((ex, exIdx) => {
      const last = getLastPerformance(state.gymLogs, ex.name);
      const pr = getExercisePR(state.gymLogs, ex.name);
      const sets = dayDraft[ex.id] || [];
      return `
        <div class="card p-4 space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-sm font-extrabold text-main leading-snug">${escapeHtml(ex.name)}</span>
                <span class="px-2 py-0.5 rounded-full card-soft text-[10px] font-bold text-muted">${escapeHtml(ex.muscle || 'Gym')}</span>
              </div>
              <div class="flex items-center gap-2 flex-wrap mt-1 text-[11px]">
                <span class="text-muted">Meta: <strong class="text-main">${ex.sets} × ${escapeHtml(ex.targetReps || '10-12')}</strong></span>
                ${last ? `<span class="text-sky-400 font-semibold">Última vez: ${last.weight} kg × ${last.reps}</span>` : '<span class="text-muted">Primera sesión</span>'}
                ${pr ? `<span class="px-2 py-0.5 rounded-full pr-pill text-[10px] font-bold">🏆 PR: ${pr.weight} kg × ${pr.reps}</span>` : ''}
              </div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="window.app.openGymSwapModal(${exIdx})" class="pressable px-2.5 py-1.5 rounded-xl card-soft text-amber-400 text-[11px] font-bold" title="Máquina ocupada">🔄</button>
              <button type="button" onclick="window.app.removeGymExercise(${exIdx})" class="pressable w-7 h-7 rounded-xl card-soft text-muted hover:text-rose-400 text-xs" title="Quitar ejercicio">✕</button>
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="grid grid-cols-12 gap-1.5 text-[10px] font-bold text-muted uppercase px-1 text-center">
              <div class="col-span-2">Serie</div>
              <div class="col-span-4">Peso (kg)</div>
              <div class="col-span-3">Reps</div>
              <div class="col-span-3">Listo</div>
            </div>
            ${sets.map((s, sIdx) => `
              <div class="grid grid-cols-12 gap-1.5 items-center card-soft p-1.5 transition ${s.done ? 'gym-set-done' : ''}">
                <div class="col-span-2 text-center text-xs font-extrabold text-muted">${sIdx + 1}</div>
                <div class="col-span-4">
                  <input type="number" step="0.5" min="0" inputmode="decimal" placeholder="kg" value="${escapeHtml(s.weight)}" oninput="window.app.updateGymSet('${day.id}','${ex.id}',${sIdx},'weight',this.value)" class="w-full gym-num-input text-sm" />
                </div>
                <div class="col-span-3">
                  <input type="number" step="1" min="0" inputmode="numeric" placeholder="reps" value="${escapeHtml(s.reps)}" oninput="window.app.updateGymSet('${day.id}','${ex.id}',${sIdx},'reps',this.value)" class="w-full gym-num-input text-sm" />
                </div>
                <div class="col-span-3 flex items-center justify-center gap-1">
                  <button type="button" onclick="window.app.toggleGymSetDone('${day.id}','${ex.id}',${sIdx},${Number(ex.restSec) || 90})" class="pressable flex-1 h-9 rounded-xl font-extrabold text-sm flex items-center justify-center ${s.done ? 'bg-emerald-500 text-white' : 'card text-muted'}">✓</button>
                  ${sets.length > 1 ? `<button type="button" onclick="window.app.removeGymSetRow('${day.id}','${ex.id}',${sIdx})" class="pressable w-6 h-9 rounded-lg text-muted text-[10px]">−</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
          <button type="button" onclick="window.app.addGymSetRow('${day.id}','${ex.id}')" class="pressable w-full py-1.5 rounded-xl card-soft text-[11px] font-bold text-muted hover:text-main">+ Agregar serie</button>
        </div>`;
    }).join('');
  }

  // Historial reciente de sesiones
  const histEl = document.getElementById('gymHistoryList');
  if (histEl) {
    if (!state.gymLogs.length) {
      histEl.innerHTML = '<p class="text-xs text-muted text-center py-4 card">Aún no guardas entrenamientos.</p>';
    } else {
      histEl.innerHTML = state.gymLogs.slice(0, 8).map((g, idx) => `
        <div class="card p-3.5 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-extrabold text-main truncate">${escapeHtml(g.dayName)}</div>
              <div class="text-[11px] text-muted tabular-nums">${escapeHtml(g.fecha)} · ${(g.exercises || []).length} ejercicios</div>
            </div>
            <button onclick="window.app.deleteGymSession(${idx})" class="pressable w-7 h-7 rounded-lg card-soft text-muted hover:text-rose-400 text-xs shrink-0">✕</button>
          </div>
          ${(g.prs || []).length ? `<div class="flex flex-wrap gap-1">${g.prs.map(p => `<span class="px-2 py-0.5 rounded-full pr-pill text-[10px] font-bold">🏆 PR ${escapeHtml(p.name)}: ${p.weight}kg×${p.reps}</span>`).join('')}</div>` : ''}
          ${g.notes ? `<div class="text-[11px] text-muted">${escapeHtml(g.notes)}</div>` : ''}
        </div>
      `).join('');
    }
  }
}

function updateGymSet(dayId, exId, setIdx, field, val) {
  if (!state.gymDraft[dayId] || !state.gymDraft[dayId][exId]) return;
  state.gymDraft[dayId][exId][setIdx][field] = val;
  saveGymDraftLocal();
}

function toggleGymSetDone(dayId, exId, setIdx, restSec) {
  if (!state.gymDraft[dayId] || !state.gymDraft[dayId][exId]) return;
  const s = state.gymDraft[dayId][exId][setIdx];
  s.done = !s.done;
  saveGymDraftLocal();
  renderGym();
  if (s.done) {
    startRestTimer(restSec || 90);
  }
}

function addGymSetRow(dayId, exId) {
  if (!state.gymDraft[dayId]) state.gymDraft[dayId] = {};
  const arr = state.gymDraft[dayId][exId] || [];
  const prev = arr.length ? arr[arr.length - 1] : { weight: '', reps: '' };
  arr.push({ weight: prev.weight || '', reps: prev.reps || '', done: false });
  state.gymDraft[dayId][exId] = arr;
  saveGymDraftLocal();
  renderGym();
}

function removeGymSetRow(dayId, exId, setIdx) {
  const arr = state.gymDraft[dayId]?.[exId];
  if (!arr || arr.length <= 1) return;
  arr.splice(setIdx, 1);
  saveGymDraftLocal();
  renderGym();
}

async function finishGymSession() {
  const day = state.gymRoutine[state.activeGymDayIdx];
  if (!day) return;
  const dayDraft = state.gymDraft[day.id] || {};
  const completedExercises = [];
  day.exercises.forEach(ex => {
    const rawSets = dayDraft[ex.id] || [];
    const doneOrFilled = rawSets
      .filter(s => s.done || (Number(s.reps) > 0 && Number(s.weight) >= 0 && (s.reps !== '' || s.weight !== '')))
      .map(s => ({ weight: Number(s.weight) || 0, reps: Number(s.reps) || 0 }));
    if (doneOrFilled.length) {
      completedExercises.push({ name: ex.name, muscle: ex.muscle || '', sets: doneOrFilled });
    }
  });
  if (!completedExercises.length) return toast('Marca al menos 1 serie completada antes de guardar');

  const prs = detectSessionPRs(state.gymLogs, completedExercises);
  const notes = (document.getElementById('gymSessionNotes')?.value || '').trim();
  const entry = {
    id: 'gl_' + Date.now(),
    fecha: getLocalDateStr(0),
    dayName: day.name,
    durationMin: 0,
    exercises: completedExercises,
    prs,
    notes
  };

  state.gymLogs.unshift(entry);
  state.gymLogs = state.gymLogs.slice(0, 40);
  localStorage.setItem(uKey('gym_logs'), JSON.stringify(state.gymLogs));

  // Limpia el borrador de hoy para ese día y apaga temporizador
  delete state.gymDraft[day.id];
  saveGymDraftLocal();
  stopRestTimer();
  const notesEl = document.getElementById('gymSessionNotes');
  if (notesEl) notesEl.value = '';

  // Activa automáticamente Día de Entreno en Hoy (+agua y prioridad proteína)
  if (state.selectedDate === getLocalDateStr(0) && !state.hoy.entreno) {
    state.hoy.entreno = true;
    saveHoy();
    renderMeals();
  }

  renderGym();
  renderProgress();
  toast(prs.length ? `¡Entreno guardado + ${prs.length} nuevo(s) PR! 🏆` : 'Entreno guardado ✓ (+agua activa en Hoy)');

  if (state.gasUrl) {
    try { await postGas({ action: 'saveGymSession', userId: state.currentUserId, data: entry }); } catch {}
  }
}

async function deleteGymSession(idx) {
  const removed = state.gymLogs[idx];
  if (!removed || !confirm(`¿Borrar sesión "${removed.dayName}" (${removed.fecha})?`)) return;
  state.gymLogs.splice(idx, 1);
  localStorage.setItem(uKey('gym_logs'), JSON.stringify(state.gymLogs));
  renderGym();
  renderHoy();
  if (state.gasUrl) {
    try { await postGas({ action: 'deleteGymSession', userId: state.currentUserId, data: removed }); } catch {}
  }
}

// --- TEMPORIZADOR DE DESCANSO ---
function updateRestTimerDisplay() {
  const m = Math.floor(state.restTimerSec / 60);
  const s = state.restTimerSec % 60;
  const el = document.getElementById('restTimerDisplay');
  if (el) el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function startRestTimer(seconds) {
  clearInterval(state.restTimerInterval);
  state.restTimerSec = Math.max(5, Number(seconds) || 90);
  const bar = document.getElementById('restTimerBar');
  if (bar) bar.classList.remove('hidden');
  updateRestTimerDisplay();
  state.restTimerInterval = setInterval(() => {
    state.restTimerSec--;
    if (state.restTimerSec <= 0) {
      stopRestTimer();
      playRestTimerBeep();
      toast('⏱️ ¡Descanso terminado! Siguiente serie 💪');
    } else {
      updateRestTimerDisplay();
    }
  }, 1000);
}

function addRestSeconds(sec) {
  state.restTimerSec = Math.max(5, state.restTimerSec + (Number(sec) || 15));
  updateRestTimerDisplay();
}

function stopRestTimer() {
  clearInterval(state.restTimerInterval);
  state.restTimerInterval = null;
  state.restTimerSec = 0;
  const bar = document.getElementById('restTimerBar');
  if (bar) bar.classList.add('hidden');
}

// --- BOTÓN "🔄 MÁQUINA OCUPADA" (SUSTITUTOS LOCALES + IA) ---
function openGymSwapModal(exIdx) {
  const day = state.gymRoutine[state.activeGymDayIdx];
  const ex = day?.exercises?.[exIdx];
  if (!ex) return;
  state.gymSwapTarget = { dayIdx: state.activeGymDayIdx, exIdx, ex };
  document.getElementById('gymSwapSub').textContent = `Sustituto para: ${ex.name} (${ex.muscle || 'Gym'})`;
  renderGymSwapOptions(getLocalSwapsForExercise(ex));
  document.getElementById('gymSwapModal').classList.remove('hidden');
  pushNavState({ modal: 'gymSwap' });
}
function closeGymSwapModal() { document.getElementById('gymSwapModal').classList.add('hidden'); state.gymSwapTarget = null; }

function renderGymSwapOptions(swaps) {
  const box = document.getElementById('gymSwapList');
  if (!box) return;
  box.innerHTML = (swaps || []).map(s => `
    <div class="card-soft p-3 flex items-center justify-between gap-2.5">
      <div class="min-w-0 flex-1">
        <div class="text-xs sm:text-sm font-bold text-main">${escapeHtml(s.name)}</div>
        <div class="text-[11px] text-muted mt-0.5">${escapeHtml(s.tip || '')}</div>
      </div>
      <button type="button" onclick="window.app.applyExerciseSwap('${escapeJsStr(s.name)}')" class="pressable px-3 py-2 rounded-xl btn-primary text-xs font-bold shrink-0">Usar hoy</button>
    </div>
  `).join('');
}

function applyExerciseSwap(newName) {
  const t = state.gymSwapTarget;
  if (!t) return;
  const day = state.gymRoutine[t.dayIdx];
  const ex = day?.exercises?.[t.exIdx];
  if (!ex) return;
  ex.name = newName;
  delete state.gymDraft[day.id]?.[ex.id];
  saveGymDraftLocal();
  closeGymSwapModal();
  renderGym();
  toast(`Cambiado a: ${newName} 🔄`);
}

async function fetchAiExerciseSwaps() {
  const t = state.gymSwapTarget;
  if (!t || !state.gasUrl) return;
  const btn = document.getElementById('gymSwapAiBtn');
  btn.textContent = 'Buscando alternativas con IA...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'swapExerciseAI', userId: state.currentUserId, exerciseName: t.ex.name, muscle: t.ex.muscle })
    });
    const data = await res.json();
    if (data.status === 'ok' && Array.isArray(data.swaps) && data.swaps.length) {
      renderGymSwapOptions(data.swaps);
    } else {
      toast('No se encontraron más sustitutos');
    }
  } catch { toast('Error consultando la IA'); }
  finally { btn.textContent = '✨ Pedir más alternativas a la IA'; btn.disabled = false; }
}

// --- EDITAR EJERCICIOS + ARMADOR DE RUTINA IA ---
function openGymAddExModal() {
  document.getElementById('newExName').value = '';
  document.getElementById('gymAddExModal').classList.remove('hidden');
  pushNavState({ modal: 'gymAddEx' });
}
function closeGymAddExModal() { document.getElementById('gymAddExModal').classList.add('hidden'); }

async function persistGymRoutine() {
  localStorage.setItem(uKey('gym_routine'), JSON.stringify(state.gymRoutine));
  if (state.gasUrl) {
    try { await postGas({ action: 'saveGymRoutine', userId: state.currentUserId, routine: state.gymRoutine }); } catch {}
  }
}

async function confirmAddGymExercise() {
  const name = document.getElementById('newExName').value.trim();
  const muscle = document.getElementById('newExMuscle').value;
  const sets = Math.max(1, Math.min(8, Number(document.getElementById('newExSets').value) || 3));
  const targetReps = document.getElementById('newExReps').value.trim() || '10-12';
  if (!name) return toast('Escribe el nombre del ejercicio');
  const day = state.gymRoutine[state.activeGymDayIdx];
  if (!day) return;
  day.exercises.push({ id: 'ex_' + Date.now(), name, muscle, sets, targetReps, restSec: 90 });
  closeGymAddExModal();
  renderGym();
  toast('Ejercicio agregado ✓');
  await persistGymRoutine();
}

async function removeGymExercise(exIdx) {
  const day = state.gymRoutine[state.activeGymDayIdx];
  if (!day || !day.exercises[exIdx]) return;
  if (!confirm(`¿Quitar "${day.exercises[exIdx].name}" de ${day.name}?`)) return;
  day.exercises.splice(exIdx, 1);
  renderGym();
  await persistGymRoutine();
}

function openGymAiModal() {
  const u = getCurrentUser();
  const hint = document.getElementById('gymAiProfileHint');
  if (hint) {
    const sexLabel = u.sex === 'F' ? 'Mujer' : 'Hombre';
    hint.textContent = `Personalizada para ${u.name}: ${sexLabel} · ${u.age || 26} años · ${u.startWeight || 75} kg · ${u.heightCm || 170} cm`;
  }
  const gSel = document.getElementById('gymAiGoal');
  if (gSel && u.gymGoal) gSel.value = u.gymGoal;
  const dSel = document.getElementById('gymAiDays');
  if (dSel && u.gymWeeklyGoal >= 2) dSel.value = String(Math.min(6, Math.max(2, u.gymWeeklyGoal)));
  const mSel = document.getElementById('gymAiMins');
  if (mSel && u.gymMinutes) mSel.value = String(u.gymMinutes);
  const lSel = document.getElementById('gymAiLevel');
  if (lSel && u.gymLevel) lSel.value = u.gymLevel;
  const eSel = document.getElementById('gymAiEquip');
  if (eSel && u.gymEquipment) eSel.value = u.gymEquipment;
  const nIn = document.getElementById('gymAiNotes');
  if (nIn) nIn.value = u.gymNotes || '';

  document.getElementById('gymAiResult').classList.add('hidden');
  document.getElementById('gymAiModal').classList.remove('hidden');
  pushNavState({ modal: 'gymAi' });
}
function closeGymAiModal() { document.getElementById('gymAiModal').classList.add('hidden'); }

async function runGymRoutineAI() {
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec');
  const u = getCurrentUser();
  const gymGoal = document.getElementById('gymAiGoal')?.value || u.gymGoal || 'bajar_grasa';
  const days = document.getElementById('gymAiDays').value;
  const minutes = document.getElementById('gymAiMins').value;
  const level = document.getElementById('gymAiLevel').value;
  const equipment = document.getElementById('gymAiEquip').value;
  const notes = document.getElementById('gymAiNotes').value.trim();

  // Guarda preferencias de gym en el perfil del usuario
  u.gymGoal = gymGoal;
  u.gymWeeklyGoal = Number(days) || u.gymWeeklyGoal;
  u.gymMinutes = Number(minutes) || 60;
  u.gymLevel = level;
  u.gymEquipment = equipment;
  u.gymNotes = notes;
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  postGas({ action: 'updateUser', userId: u.id, data: u }).catch(() => {});

  const btn = document.getElementById('gymAiGenBtn');
  const box = document.getElementById('gymAiResult');
  btn.textContent = 'Diseñando rutina personalizada...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'generateGymRoutine', userId: state.currentUserId, days, minutes, level, equipment, notes, gymGoal, userProfile: u })
    });
    const data = await res.json();
    if (data.status !== 'ok' || !data.plan || !Array.isArray(data.plan.days)) throw new Error(data.message);
    state.pendingAiGymRoutine = data.plan.days.map((d, di) => ({
      id: d.id || ('d' + (di + 1)),
      name: d.name || ('Día ' + (di + 1)),
      focus: d.focus || '',
      exercises: (d.exercises || []).map((e, ei) => ({
        id: e.id || ('ex_' + di + '_' + ei + '_' + Date.now()),
        name: e.name,
        muscle: e.muscle || 'Pecho',
        sets: Number(e.sets) || 3,
        targetReps: String(e.targetReps || '10-12'),
        restSec: Number(e.restSec) || 90
      }))
    }));
    box.innerHTML = `
      <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-main">${escapeHtml(data.plan.resumen || 'Rutina personalizada lista.')}</div>
      <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
        ${state.pendingAiGymRoutine.map(d => `
          <div class="card-soft p-2.5 text-xs">
            <div class="font-extrabold text-main">${escapeHtml(d.name)} <span class="font-normal text-muted">· ${escapeHtml(d.focus)}</span></div>
            <div class="text-[11px] text-muted mt-1">${d.exercises.map(e => escapeHtml(e.name)).join(' · ')}</div>
          </div>`).join('')}
      </div>
      <button onclick="window.app.applyAiGymRoutine()" class="pressable w-full btn-emerald py-3 rounded-xl text-sm font-bold">✅ Guardar como mi rutina activa</button>`;
    box.classList.remove('hidden');
  } catch (err) { toast(err?.message ? `Error IA: ${err.message}` : 'Error generando rutina con IA'); }
  finally { btn.textContent = '✨ Generar Mi Rutina'; btn.disabled = false; }
}

async function applyAiGymRoutine() {
  if (!state.pendingAiGymRoutine || !state.pendingAiGymRoutine.length) return;
  state.gymRoutine = state.pendingAiGymRoutine;
  state.activeGymDayIdx = 0;
  state.gymDraft = {};
  saveGymDraftLocal();
  closeGymAiModal();
  renderGym();
  toast('¡Nueva rutina guardada y sincronizada! 🏋️');
  await persistGymRoutine();
}

// --- SNACKS PRE-ENTRENO RÁPIDOS ---
function openPreWorkoutModal() {
  const el = document.getElementById('preWorkoutList');
  if (el) {
    el.innerHTML = PRE_WORKOUT_SNACKS.map((s, i) => `
      <div class="card-soft p-3 flex items-center justify-between gap-2.5">
        <div class="min-w-0 flex-1">
          <div class="text-xs sm:text-sm font-bold text-main">${escapeHtml(s.name)}</div>
          <div class="text-[11px] text-muted mt-0.5">${escapeHtml(s.note)}</div>
          <div class="text-[11px] text-emerald-400 font-semibold mt-0.5">${s.kcal} cal · ${s.prot}g P · ${s.carbs}g C · ${s.fat}g G</div>
        </div>
        <button onclick="window.app.logPreWorkoutSnack(${i})" class="pressable px-3 py-2 rounded-xl btn-primary text-xs font-bold shrink-0">+ Anotar</button>
      </div>`).join('');
  }
  document.getElementById('preWorkoutModal').classList.remove('hidden');
  pushNavState({ modal: 'preWorkout' });
}
function closePreWorkoutModal() { document.getElementById('preWorkoutModal').classList.add('hidden'); }

async function logPreWorkoutSnack(idx) {
  const s = PRE_WORKOUT_SNACKS[idx];
  if (!s) return;
  await pushMealLog({ momento: 'Colación', alimento: `Pre-entreno: ${s.name}`, kcal: s.kcal, prot: s.prot, carbs: s.carbs, fat: s.fat, sodium: s.sodium || 0 });
  closePreWorkoutModal();
  toast(`Pre-entreno anotado (+${s.kcal} cal) 🍌`);
}

// --- WAKE LOCK (PANTALLA ACTIVA EN GYM / COCINA) ---
async function toggleWakeLock() {
  const btn = document.getElementById('gymWakeLockBtn');
  if (state.wakeLockSentinel) {
    try { await state.wakeLockSentinel.release(); } catch {}
    state.wakeLockSentinel = null;
    if (btn) { btn.className = 'pressable px-3 py-2 rounded-xl card-soft text-[11px] font-bold text-muted'; btn.textContent = '🔆 Pantalla'; }
    toast('Bloqueo normal de pantalla');
    return;
  }
  if (!('wakeLock' in navigator)) return toast('Tu navegador no soporta pantalla fija automática');
  try {
    state.wakeLockSentinel = await navigator.wakeLock.request('screen');
    if (btn) { btn.className = 'pressable px-3 py-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/35 text-[11px] font-bold'; btn.textContent = '🔆 Activa'; }
    toast('Pantalla fija activa mientras entrenas 🔆');
    state.wakeLockSentinel.addEventListener('release', () => {
      state.wakeLockSentinel = null;
      if (btn) { btn.className = 'pressable px-3 py-2 rounded-xl card-soft text-[11px] font-bold text-muted'; btn.textContent = '🔆 Pantalla'; }
    });
  } catch { toast('No se pudo mantener la pantalla encendida'); }
}

// --- MANDAR LISTA DEL SÚPER POR WHATSAPP (1 TOQUE) ---
function shareShoppingWhatsApp() {
  const pending = state.shoppingItems.filter(i => !i.checked);
  if (!pending.length) return toast('¡Ya tienes todo en el carrito!');
  const byCat = {};
  pending.forEach(i => {
    const c = i.cat || 'Otros';
    if (!byCat[c]) byCat[c] = [];
    byCat[c].push(i);
  });
  const total = pending.reduce((a, i) => a + (Number(i.price) || 0), 0);
  const lines = ['🛒 *Lista del Súper · NutriPlan Pro*', ''];
  Object.keys(byCat).forEach(cat => {
    lines.push(`*${cat}:*`);
    byCat[cat].forEach(i => {
      lines.push(`• ${i.name}${i.price ? ` ($${i.price})` : ''}`);
    });
    lines.push('');
  });
  lines.push(`💵 *Estimado faltante:* $${total.toLocaleString('es-MX')}`);
  const msg = lines.join('\n');
  const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(() => {});
  toast('Lista abierta en WhatsApp ✓');
}

window.app = {
  switchAuthTab, togglePasswordVis, submitLogin, submitRegister, logoutUser,
  openOnboardingFromSettings, cancelOnboarding, setObSex, selectObGoal, selectObActivity, selectObGymGoal, toggleObDietPref, stepOnboarding,
  toggleQuickTheme, toggleSimpleModePreview, previewFontSize, switchTab, switchSubTab,
  openRescueModal, closeRescueModal, setRescueTab, printDoctorReport,
  addWater, toggleHabit, selectDateDirect, changeSelectedDate, jumpToToday, copyYesterdayMeals,
  openMealSheet, closeMealSheet, switchMealModalTab, toggleManualMealFields, addMealManual,
  openScannerFromMealSheet, fillQuickManualKcal, toggleCustomFoodForm, createCustomFoodFromForm, deleteCustomFood,
  calcAtwaterInto, setFoodSearchCat, renderFoodSearchList, quickAddFoodToTray, selectFoodForPortion, switchFoodRawCooked, setPortionMode, setPortionPreset, setPortionOilOpt, setPortionSaltOpt, stepPortionQty, setPortionDirect, closeFoodPortionPicker, addSelectedFoodToTray, confirmSelectedFood,
  stepTrayItem, removeTrayItem, clearMealTray, saveMealTray, repeatYesterdaySlot, setScanTargetMomento, saveScanToCustomFoods,
  submitQuickHoyMeal, calculateSearchTextWithAI, setTextCalcOrigin, toggleVoiceDictation, parseMealWithExactDB, refineTextMealWithNote, scaleParsedMeal, stepVoiceItemGrams, setVoiceItemGrams, stepVoiceItemQty, removeVoiceItem, confirmParsedVoiceMeal,
  toggleNewComboForm, createCustomCombo, deleteCombo, logComboByIdx,
  renderMealRecipePicker, pickRecipeForMeal, quickLogRecipeByIdx, removeMealLocal,
  openEditMealModal, closeEditMealModal, scaleEditMeal, saveEditedMeal, saveEditingMealAsCombo,
  openDayCloserModal, closeDayCloserModal, runDayCloserAI,
  openEatingOutModal, closeEatingOutModal, runEatingOutAI,
  openBatchPlanModal, closeBatchPlanModal, runBatchPlanAI, applyBatchPlanToShopping,
  handleLabPhoto, handleReceiptImage,
  openRecipeDetailByIdx, closeRecipeDetail, setRecipeDetailScale, setRecipeCat, toggleRecipeQuickFilter, renderRecipes,
  toggleMenuRecipe, buildShoppingFromMenu, openChefModal, closeChefModal, generateAiRecipe, savePendingAiRecipe,
  generateWeeklyReport, applySuggestedKcalGoal,
  setScanOrigin, setScanOil, setScanMode, toggleBarcodeCamera, lookupBarcodeManual, handleImageSelected, retryLastScan, refineScanWithNote, stepScanItemGrams, setScanItemGrams, removeScanItem, scaleScanResult, saveScanToHoy,
  setSemaforoCat, renderSemaforo,
  updateBudget, updateItemPrice, toggleShop, removeShopItem, addCustomShopItem, resetShopping, saveShoppingLog,
  setActiveChart, saveWeight, deleteWeight, saveLab, deleteLab,
  openSettings, closeSettings, saveSettings, testGeminiConnection, testTelegramAlert, downloadRemindersICS, manualSync,
  openGymDirect, toggleCreatina, openPreWorkoutModal, closePreWorkoutModal, logPreWorkoutSnack,
  selectGymDay, updateGymSet, toggleGymSetDone, addGymSetRow, removeGymSetRow, finishGymSession, deleteGymSession,
  startRestTimer, addRestSeconds, stopRestTimer,
  openGymSwapModal, closeGymSwapModal, applyExerciseSwap, fetchAiExerciseSwaps,
  openGymAddExModal, closeGymAddExModal, confirmAddGymExercise, removeGymExercise,
  openGymAiModal, closeGymAiModal, runGymRoutineAI, applyAiGymRoutine,
  toggleWakeLock, shareShoppingWhatsApp
};

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
applyAppearance('dark', 'compact', false);
tryRestoreSession();
