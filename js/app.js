import { DEFAULT_GAS_URL, DEFAULT_USERS, HABITS, RESCUE_GUIDES, CATEGORY_THEME, BASE_SHOPPING_CATALOG, RECIPES, QUICK_MEALS, SEMAFORO, LAB_REFS } from './data.js';
import { renderLineChart } from './charts.js';

function loadDefaultShopping() {
  return BASE_SHOPPING_CATALOG.map(item => ({ ...item, checked: false }));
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
  const [y, m, d] = dateStr.split('-').map(Number);
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const shortStr = `${d} ${months[(m || 1) - 1]}`;
  if (dateStr === today) return `📅 Hoy · ${shortStr}`;
  if (dateStr === yesterday) return `📅 Ayer · ${shortStr}`;
  return `📅 ${shortStr}`;
}

function emptyHoyFor(dateStr) {
  return { fecha: dateStr, agua: 0, fibra: false, caminata: false, entreno: false, ceroAzucar: false, inflamacion: 0, transitoOk: false };
}

const state = {
  gasUrl: DEFAULT_GAS_URL,
  users: JSON.parse(localStorage.getItem('nutri_users_v8') || 'null') || DEFAULT_USERS,
  currentUserId: null,
  selectedLoginUserId: null,
  pinBuffer: '',
  selectedDate: getLocalDateStr(0),
  hoy: null,
  diarioHist: [],
  mealsHist: [],
  mealsToday: [],
  progreso: [],
  escaneos: [],
  customRecipes: JSON.parse(localStorage.getItem('nutri_custom_recipes') || '[]'),
  labs: [],
  superBudget: Number(localStorage.getItem('nutri_super_budget')) || 950,
  shoppingItems: JSON.parse(localStorage.getItem('nutri_shopping_v8') || 'null') || loadDefaultShopping(),
  selectedMenuIds: JSON.parse(localStorage.getItem('nutri_menu_ids') || '["r1","r6","r12","r16"]'),
  recipeCat: 'Todo',
  semaforoCat: 'ROJO',
  scanMode: 'label',
  activeChart: 'peso',
  rescueTab: 'hambre',
  mealModalTab: 'quick',
  pendingAiRecipe: null,
  pendingAiMeal: null,
  pendingScanResult: null,
  editingMeal: null,
  renderedRecipes: [],
  activeRecipeDetail: null,
  currentTab: 'hoy',
  lastBackPress: 0,
  shopSyncTimer: null,
  hoySyncTimer: null,
  lastScanBase64: null,
  syncVersion: '',
  pendingWrites: 0,
  offlineQueue: JSON.parse(localStorage.getItem('nutri_offline_queue_v1') || '[]'),
  dirtyTabs: { hoy: true, recetas: true, scanner: true, semaforo: true, progreso: true }
};

function saveOfflineQueue() {
  localStorage.setItem('nutri_offline_queue_v1', JSON.stringify(state.offlineQueue));
  updateSyncBadge();
}

function updateSyncBadge(overrideText) {
  const badge = document.getElementById('syncBadge');
  if (!badge) return;
  if (overrideText) {
    badge.textContent = overrideText;
    return;
  }
  if (state.offlineQueue.length > 0) {
    badge.className = 'text-xs text-amber-400 font-bold';
    badge.textContent = `Pendiente (${state.offlineQueue.length})`;
  } else {
    badge.className = 'text-xs text-emerald-400 font-bold';
    badge.textContent = 'Guardado ✓';
  }
}

function enqueueOffline(payload) {
  // Deduplicar estados completos para no subir datos obsoletos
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

async function postGas(payload, { queueOnFail = true } = {}) {
  if (!state.gasUrl) return null;
  if (!navigator.onLine) {
    if (queueOnFail) enqueueOffline(payload);
    throw new Error('offline');
  }
  state.pendingWrites++;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch {}
    if (!data || data.status !== 'ok') throw new Error(data?.message || 'Error en servidor');
    if (data.version) state.syncVersion = String(data.version);
    updateSyncBadge();
    return data;
  } catch (err) {
    if (queueOnFail) enqueueOffline(payload);
    throw err;
  } finally {
    state.pendingWrites = Math.max(0, state.pendingWrites - 1);
  }
}

let isFlushingQueue = false;
async function flushOfflineQueue() {
  if (!state.gasUrl || !navigator.onLine || isFlushingQueue || state.offlineQueue.length === 0) return true;
  isFlushingQueue = true;
  updateSyncBadge(`Subiendo (${state.offlineQueue.length})...`);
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
  const titleEl = document.getElementById('mealsDayTitle');
  const today = getLocalDateStr(0);
  const minDate = getLocalDateStr(-14);
  if (label) label.textContent = formatFriendlyDate(state.selectedDate);
  if (jumpBtn) jumpBtn.classList.toggle('hidden', state.selectedDate === today);
  if (nextBtn) nextBtn.disabled = (state.selectedDate >= today);
  if (prevBtn) prevBtn.disabled = (state.selectedDate <= minDate);
  if (titleEl) {
    titleEl.textContent = state.selectedDate === today
      ? 'Lo que has comido hoy'
      : `Comidas (${formatFriendlyDate(state.selectedDate).replace('📅 ', '')})`;
  }
}

function changeSelectedDate(deltaDays) {
  const [y, m, d] = state.selectedDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const nextStr = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const today = getLocalDateStr(0);
  const minDate = getLocalDateStr(-14);
  if (nextStr > today || nextStr < minDate) return;
  state.selectedDate = nextStr;
  state.hoy = getHoyForDate(state.selectedDate);
  state.mealsToday = getMealsForDate(state.selectedDate);
  renderDateBar();
  renderHoy();
  renderMeals();
}

function jumpToToday() {
  state.selectedDate = getLocalDateStr(0);
  state.hoy = getHoyForDate(state.selectedDate);
  state.mealsToday = getMealsForDate(state.selectedDate);
  renderDateBar();
  renderHoy();
  renderMeals();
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
    renderScanHistory();
  } else if (tab === 'semaforo') {
    renderSemaforo();
  } else if (tab === 'progreso') {
    renderShopping();
    renderProgress();
    renderLabs();
  }
  state.dirtyTabs[tab] = false;
}

function uKey(suffix) { return `nutri_${state.currentUserId}_${suffix}`; }
function getCurrentUser() { return state.users.find(u => u.id === state.currentUserId) || state.users[0]; }
function getAllRecipes() { return [...state.customRecipes, ...RECIPES]; }

// --- TEMA OSCURO/CLARO Y ESCALA DE PANTALLA / LETRA ---
function applyAppearance(theme, fontSize) {
  const t = theme || 'dark';
  const f = fontSize || 'compact';
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.setAttribute('data-font', f);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', t === 'light' ? '#F0F5FB' : '#070B14');

  const btn = document.getElementById('quickThemeBtn');
  if (btn) btn.textContent = t === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
  if (state.currentUserId) renderCharts();
}

function toggleQuickTheme() {
  const u = getCurrentUser();
  u.theme = (u.theme || 'dark') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  applyAppearance(u.theme, u.fontSize);
}

function previewFontSize(size) {
  const sel = document.getElementById('profFont');
  if (sel) sel.value = size;
  const u = getCurrentUser();
  u.fontSize = size;
  applyAppearance(document.getElementById('profTheme')?.value || u.theme || 'dark', size);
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


// --- CONTROL DEL BOTÓN ATRÁS EN ANDROID (EVITA SALIRSE DE LA APP) ---
function pushNavState(info) {
  try {
    window.history.pushState({ nutriApp: true, ...info }, '');
  } catch {}
}

function closeAllModalsSilent() {
  const modalIds = ['recipeDetailModal', 'mealSheet', 'editMealModal', 'rescueModal', 'chefModal', 'settingsModal'];
  let closedAny = false;
  modalIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) {
      el.classList.add('hidden');
      closedAny = true;
    }
  });
  state.activeRecipeDetail = null;
  return closedAny;
}

window.addEventListener('popstate', () => {
  // 1. Si está en pantalla de PIN, regresar a selección de usuarios
  const lockScreen = document.getElementById('lockScreen');
  if (lockScreen && !lockScreen.classList.contains('hidden')) {
    const pinStep = document.getElementById('pinPadStep');
    if (pinStep && !pinStep.classList.contains('hidden')) {
      backToUsers(true);
      pushNavState({ screen: 'users' });
    }
    return;
  }

  // 2. Si hay algún modal abierto, cerrarlo primero
  if (closeAllModalsSilent()) {
    pushNavState({ tab: state.currentTab });
    return;
  }

  // 3. Si está en otra pestaña distinta a 'hoy', regresar a 'hoy'
  if (state.currentTab && state.currentTab !== 'hoy') {
    switchTab('hoy', 'Resumen de Hoy', true);
    pushNavState({ tab: 'hoy' });
    return;
  }

  // 4. Si ya está en 'hoy', pedir doble toque para salir en vez de cerrar de golpe
  const now = Date.now();
  if (now - state.lastBackPress < 2000) {
    return;
  }
  state.lastBackPress = now;
  toast('Presiona atrás de nuevo para salir');
  pushNavState({ tab: 'hoy' });
});

// --- PERFILES + PIN ---
function renderUserSelect() {
  document.getElementById('userCards').innerHTML = state.users.map((u, idx) => `
    <button onclick="window.app.selectLoginUser('${u.id}')" class="pressable card card-hover p-5 flex flex-col items-center gap-3 text-center">
      <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${idx === 0 ? 'from-sky-400 to-blue-600' : 'from-emerald-400 to-teal-600'} shadow-lg flex items-center justify-center text-2xl font-extrabold text-white">
        ${u.name.charAt(0).toUpperCase()}
      </div>
      <div>
        <div class="text-base font-bold text-main">${u.name}</div>
        <div class="text-xs text-muted mt-0.5 tabular-nums">Meta: ${u.kcalGoal} cal</div>
      </div>
    </button>
  `).join('');
}

function selectLoginUser(id) {
  state.selectedLoginUserId = id;
  state.pinBuffer = '';
  const u = state.users.find(x => x.id === id);
  document.getElementById('pinUserTitle').textContent = u.name;
  document.getElementById('userSelectStep').classList.add('hidden');
  document.getElementById('pinPadStep').classList.remove('hidden');
  updatePinDots();
  pushNavState({ screen: 'pin' });
}

function backToUsers(fromPop) {
  state.pinBuffer = '';
  document.getElementById('pinPadStep').classList.add('hidden');
  document.getElementById('userSelectStep').classList.remove('hidden');
}

function pressPin(digit) {
  if (state.pinBuffer.length >= 4) return;
  state.pinBuffer += String(digit);
  updatePinDots();
  if (state.pinBuffer.length === 4) setTimeout(verifyPin, 120);
}

function backspacePin() { state.pinBuffer = state.pinBuffer.slice(0, -1); updatePinDots(); }

function updatePinDots() {
  document.querySelectorAll('#pinDots span').forEach((d, i) => {
    d.className = `w-4 h-4 rounded-full transition-all duration-150 ${i < state.pinBuffer.length ? 'bg-sky-400 scale-110 shadow-[0_0_12px_#38BDF8]' : 'bg-slate-400/30'}`;
  });
}

function verifyPin() {
  const u = state.users.find(x => x.id === state.selectedLoginUserId);
  if (u && String(u.pin) === state.pinBuffer) {
    loginSuccess(u.id);
  } else {
    const dotsBox = document.getElementById('pinDots');
    dotsBox.classList.add('shake');
    setTimeout(() => dotsBox.classList.remove('shake'), 300);
    state.pinBuffer = '';
    updatePinDots();
    toast('PIN incorrecto');
  }
}

function loginSuccess(userId) {
  state.currentUserId = userId;
  loadUserLocalData();
  const u = getCurrentUser();
  applyAppearance(u.theme || 'dark', u.fontSize || 'compact');

  document.getElementById('lockScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');

  document.getElementById('activeUserBadge').textContent = u.name;
  document.getElementById('sidebarUserName').textContent = u.name;
  document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;

  state.syncVersion = '';
  state.currentTab = 'hoy';
  markAllTabsDirty();
  checkGuideVisibility();
  renderActiveTabIfNeeded(true);
  pushNavState({ tab: 'hoy' });
  syncFromServer(true);
}

function logoutUser() {
  state.currentUserId = null;
  state.pinBuffer = '';
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('lockScreen').classList.remove('hidden');
  backToUsers();
  renderUserSelect();
}

function loadUserLocalData() {
  const today = getLocalDateStr(0);
  state.selectedDate = today;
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

  state.progreso = JSON.parse(localStorage.getItem(uKey('progreso')) || '[]');
  state.escaneos = JSON.parse(localStorage.getItem(uKey('escaneos')) || '[]');
  state.labs = JSON.parse(localStorage.getItem(uKey('labs')) || '[]');
}

// --- NAVEGACIÓN ---
function switchTab(tab, title, fromPop) {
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
  ['super', 'peso', 'labs'].forEach(id => {
    document.getElementById('sub-' + id).classList.toggle('hidden', id !== sub);
    const btn = document.getElementById('subBtn-' + id);
    btn.className = `pressable py-2.5 rounded-xl text-xs sm:text-sm font-bold ${id === sub ? 'btn-primary' : 'text-muted'}`;
  });
  if (sub === 'peso') renderCharts();
}

// --- BOTÓN DE RESCATE ---
function openRescueModal(initialTab) {
  state.rescueTab = initialTab || 'hambre';
  renderRescueContent();
  document.getElementById('rescueModal').classList.remove('hidden'); pushNavState({ modal: 'rescue' });
}
function closeRescueModal() { document.getElementById('rescueModal').classList.add('hidden'); }
function setRescueTab(tab) { state.rescueTab = tab; renderRescueContent(); }

function renderRescueContent() {
  const tabs = [
    { id: 'hambre', label: 'Tengo hambre' },
    { id: 'inflamacion', label: 'Inflamación' },
    { id: 'estrenimiento', label: 'Estreñimiento' }
  ];
  document.getElementById('rescueTabs').innerHTML = tabs.map(t => `
    <button onclick="window.app.setRescueTab('${t.id}')" class="pressable flex-1 py-2 px-2 rounded-xl text-xs font-bold ${state.rescueTab === t.id ? 'btn-primary' : 'card-soft text-muted'}">${t.label}</button>
  `).join('');

  const g = RESCUE_GUIDES[state.rescueTab];
  document.getElementById('rescueBody').innerHTML = `
    <div class="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/25 text-xs leading-relaxed text-main">
      <strong>Consejo rápido:</strong> ${g.tip}
    </div>
    <div class="space-y-2.5">
      ${g.items.map(i => `<div class="card-soft p-3.5"><div class="text-sm font-bold text-main">${i.name}</div><div class="text-xs text-muted mt-0.5">${i.desc}</div></div>`).join('')}
    </div>`;
}

// --- REPORTE PARA EL DOCTOR ---
function printDoctorReport() {
  const u = getCurrentUser();
  const today = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
  const latestWeight = state.progreso.length ? state.progreso[0].peso : u.startWeight;
  const diffWeight = (latestWeight - u.startWeight).toFixed(1);
  const hist = state.diarioHist.slice(-14);
  const avgWater = hist.length ? (hist.reduce((a, d) => a + (d.agua || 0), 0) / hist.length / 1000).toFixed(2) : 'Sin datos';
  const infDays = hist.filter(d => d.inflamacion > 0);
  const avgInf = infDays.length ? (infDays.reduce((a, d) => a + d.inflamacion, 0) / infDays.length).toFixed(1) + ' / 5' : 'Sin datos';
  const transitOkPct = hist.length ? Math.round((hist.filter(d => d.transitoOk).length / hist.length) * 100) + '%' : 'Sin datos';

  const weightRows = state.progreso.slice(0, 12).map(p => `<tr><td>${p.fecha}</td><td><strong>${p.peso} kg</strong></td><td>${p.cintura ? p.cintura + ' cm' : '—'}</td><td>${p.notas || '—'}</td></tr>`).join('') || '<tr><td colspan="4">Sin registros aún.</td></tr>';
  const labRows = state.labs.slice(0, 5).map(l => `<tr><td>${l.fecha}</td><td>${l.glucosa ?? '—'}</td><td>${l.trigliceridos ?? '—'}</td><td>${l.colesterol ?? '—'}</td><td>${l.alt ?? '—'}</td><td>${l.ast ?? '—'}</td><td>${l.hba1c ?? '—'}</td></tr>`).join('') || '<tr><td colspan="7">Sin estudios registrados.</td></tr>';

  document.getElementById('doctorPrintView').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom:2px solid #0F172A; padding-bottom:10px; margin-bottom:16px;">
      <div><div style="font-size:11px; text-transform:uppercase; letter-spacing:1.5px; color:#0284C7; font-weight:700;">NutriPlan Pro · Resumen Clínico</div><h1 style="margin:4px 0 0 0; font-size:22px;">Reporte para Consulta Médica</h1></div>
      <div style="text-align:right; font-size:12px; color:#475569;"><div><strong>Paciente:</strong> ${u.name}</div><div><strong>Fecha:</strong> ${today}</div></div>
    </div>
    <div class="print-card" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px;">
      <div><div style="font-size:10px; color:#64748B;">PESO ACTUAL</div><div style="font-size:18px; font-weight:700;">${latestWeight} kg</div></div>
      <div><div style="font-size:10px; color:#64748B;">CAMBIO</div><div style="font-size:18px; font-weight:700;">${diffWeight > 0 ? '+' : ''}${diffWeight} kg</div></div>
      <div><div style="font-size:10px; color:#64748B;">META PESO</div><div style="font-size:18px; font-weight:700;">${u.goalWeight} kg</div></div>
      <div><div style="font-size:10px; color:#64748B;">META CALORÍAS</div><div style="font-size:18px; font-weight:700;">${u.kcalGoal} kcal</div></div>
    </div>
    <div class="print-card">
      <h2 style="margin:0 0 8px 0; font-size:14px;">Promedio Digestivo y Hábitos (Últimos ${hist.length || 0} días)</h2>
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; font-size:13px;">
        <div><strong>Agua promedio:</strong> ${avgWater} L</div><div><strong>Inflamación promedio:</strong> ${avgInf}</div><div><strong>Tránsito regular:</strong> ${transitOkPct}</div>
      </div>
    </div>
    <div class="print-card"><h2 style="margin:0 0 6px 0; font-size:14px;">Historial de Peso y Cintura</h2><table class="print-table"><thead><tr><th>Fecha</th><th>Peso</th><th>Cintura</th><th>Notas</th></tr></thead><tbody>${weightRows}</tbody></table></div>
    <div class="print-card"><h2 style="margin:0 0 6px 0; font-size:14px;">Estudios de Laboratorio</h2><table class="print-table"><thead><tr><th>Fecha</th><th>Glucosa</th><th>Triglicéridos</th><th>Colesterol</th><th>ALT</th><th>AST</th><th>HbA1c %</th></tr></thead><tbody>${labRows}</tbody></table></div>`;
  window.print();
}


function dismissGuide() {
  localStorage.setItem('nutri_hide_guide_v9', '1');
  const g = document.getElementById('quickStartGuide');
  if (g) g.classList.add('hidden');
}

function checkGuideVisibility() {
  const g = document.getElementById('quickStartGuide');
  if (g && localStorage.getItem('nutri_hide_guide_v9') === '1') {
    g.classList.add('hidden');
  }
}

// --- REGISTRAR COMIDA (SÚPER RÁPIDO: 1 TOQUE O 1 FRASE IA) ---
function openMealSheet(defaultTab) {
  state.mealModalTab = defaultTab || 'quick';
  state.pendingAiMeal = null;
  const manualBox = document.getElementById('manualKcalFields');
  if (manualBox) manualBox.classList.add('hidden');
  const previewBox = document.getElementById('aiMealPreviewBox');
  if (previewBox) { previewBox.innerHTML = ''; previewBox.classList.add('hidden'); }
  document.getElementById('mealSheet').classList.remove('hidden'); pushNavState({ modal: 'meal' });
  switchMealModalTab(state.mealModalTab);
}
function closeMealSheet() { document.getElementById('mealSheet').classList.add('hidden'); }

function toggleManualMealFields() {
  const box = document.getElementById('manualKcalFields');
  if (box) box.classList.toggle('hidden');
}

function switchMealModalTab(tab) {
  state.mealModalTab = tab;
  const isQuick = tab === 'quick';
  document.getElementById('mealTabQuickPanel').classList.toggle('hidden', !isQuick);
  document.getElementById('mealTabRecipePanel').classList.toggle('hidden', isQuick);
  document.getElementById('mealTabBtn-quick').className = `pressable flex-1 py-2.5 rounded-xl text-xs font-bold ${isQuick ? 'btn-primary' : 'text-muted'}`;
  document.getElementById('mealTabBtn-recipe').className = `pressable flex-1 py-2.5 rounded-xl text-xs font-bold ${!isQuick ? 'btn-primary' : 'text-muted'}`;
  if (isQuick) renderQuickMeals();
  else renderMealRecipePicker();
}

function renderQuickMeals() {
  const recents = JSON.parse(localStorage.getItem(uKey('recent_meals')) || '[]');
  const recBox = document.getElementById('recentMealsQuickBox');
  const recList = document.getElementById('recentMealsQuickList');
  if (recents.length) {
    recBox.classList.remove('hidden');
    recList.innerHTML = recents.slice(0, 4).map(m => `
      <div class="card-soft p-2.5 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs sm:text-sm font-bold text-main truncate">${m.alimento}</div>
          <div class="text-[11px] text-muted">${m.momento} · <strong class="text-sky-400">${m.kcal} cal</strong> · ${m.prot}g prot</div>
        </div>
        <button onclick="window.app.pickRecipeForMeal('${m.alimento.replace(/'/g, "\'")}','${m.momento}',${m.kcal},${m.prot})" class="pressable px-3.5 py-2 rounded-xl btn-emerald text-xs font-bold shrink-0">+ Repetir</button>
      </div>
    `).join('');
  } else {
    recBox.classList.add('hidden');
  }

  document.getElementById('quickMealsList').innerHTML = QUICK_MEALS.map(q => `
    <div class="card-soft p-2.5 flex items-center gap-3">
      <span class="w-10 h-10 rounded-xl card flex items-center justify-center text-xl shrink-0">${q.icon}</span>
      <div class="flex-1 min-w-0">
        <div class="text-xs sm:text-sm font-bold text-main truncate">${q.title}</div>
        <div class="text-[11px] text-muted">${q.cat} · <strong class="text-sky-400">${q.kcal} cal</strong> · ${q.prot}g prot</div>
      </div>
      <button onclick="window.app.pickRecipeForMeal('${q.title.replace(/'/g, "\'")}','${q.cat}',${q.kcal},${q.prot})" class="pressable px-3.5 py-2 rounded-xl btn-primary text-xs font-bold shrink-0">+ Agregar</button>
    </div>
  `).join('');
}

function confidenceBadgeHtml(conf) {
  const c = String(conf || 'MEDIA').toUpperCase();
  if (c === 'ALTA') return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400">Precisión Alta</span>';
  if (c === 'BAJA') return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400">Estimado Aprox.</span>';
  return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400">Precisión Media</span>';
}

function renderAiMealPreview(mult = 1) {
  const box = document.getElementById('aiMealPreviewBox');
  const est = state.pendingAiMeal;
  if (!box || !est) return;
  const kcal = Math.round((Number(est.baseKcal) || 0) * mult);
  const prot = Math.round((Number(est.baseProt) || 0) * mult);
  const items = Array.isArray(est.desglose) ? est.desglose : [];

  box.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <strong class="text-xs sm:text-sm text-main truncate">${est.alimento}</strong>
      ${confidenceBadgeHtml(est.confianza)}
    </div>
    ${items.length ? `
      <div class="space-y-1 text-[11px] bg-black/15 rounded-xl p-2.5">
        ${items.map(d => `
          <div class="flex justify-between gap-2 text-muted">
            <span class="truncate">${d.item}${d.porcion ? ` <span class="opacity-75">(${d.porcion})</span>` : ''}</span>
            <span class="shrink-0 tabular-nums text-main font-semibold">${Math.round((d.kcal || 0) * mult)} cal · ${Math.round((d.prot || 0) * mult)}g</span>
          </div>`).join('')}
      </div>` : ''}
    ${est.nota_calculo ? `<p class="text-[11px] text-muted leading-snug">📌 ${est.nota_calculo}</p>` : ''}
    <div class="grid grid-cols-4 gap-1.5">
      ${[0.5, 0.75, 1, 1.5].map(m => `
        <button type="button" onclick="window.app.scaleAiMeal(${m})" class="pressable py-1.5 rounded-lg text-[11px] font-bold ${mult === m ? 'btn-primary' : 'card text-muted'}">${m === 0.5 ? '½' : m === 0.75 ? '¾' : m + 'x'}</button>
      `).join('')}
    </div>
    <div class="grid grid-cols-2 gap-2">
      <div><label class="text-[10px] text-muted block mb-0.5">Total Calorías (editable)</label><input id="aiPreviewKcal" type="number" min="0" value="${kcal}" class="w-full px-2.5 py-2 text-sm font-bold" /></div>
      <div><label class="text-[10px] text-muted block mb-0.5">Proteína g (editable)</label><input id="aiPreviewProt" type="number" min="0" value="${prot}" class="w-full px-2.5 py-2 text-sm font-bold" /></div>
    </div>
    <button type="button" onclick="window.app.confirmAiMeal()" class="pressable w-full btn-emerald font-bold text-sm py-3 rounded-xl">✅ Confirmar y Guardar</button>
  `;
  box.classList.remove('hidden');
}

function scaleAiMeal(mult) {
  renderAiMealPreview(mult);
}

async function confirmAiMeal() {
  const est = state.pendingAiMeal;
  if (!est) return;
  const alimento = est.alimento || document.getElementById('mealNameInput').value.trim();
  const momento = document.getElementById('mealMomentoInput').value;
  const kcal = Math.max(0, Number(document.getElementById('aiPreviewKcal')?.value) || 0);
  const prot = Math.max(0, Number(document.getElementById('aiPreviewProt')?.value) || 0);
  if (!alimento) return toast('Falta el nombre del alimento');
  await pushMealLog({ momento, alimento, kcal, prot });
  document.getElementById('mealNameInput').value = '';
  state.pendingAiMeal = null;
  closeMealSheet();
  toast(`Guardado: ${alimento} (+${kcal} cal) ✓`);
}

async function quickSaveMealWithAI() {
  const input = document.getElementById('mealNameInput');
  const text = input.value.trim();
  if (!text) return toast('Escribe qué comiste primero');
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec');

  const btn = document.getElementById('aiQuickSaveBtn');
  btn.textContent = 'Analizando ingredientes...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'estimateMealText', userId: state.currentUserId, text })
    });
    const data = await res.json();
    if (data.status === 'ok' && data.est) {
      state.pendingAiMeal = {
        alimento: data.est.alimento || text,
        baseKcal: Number(data.est.kcal) || 0,
        baseProt: Number(data.est.prot) || 0,
        confianza: data.est.confianza || 'MEDIA',
        nota_calculo: data.est.nota_calculo || '',
        desglose: Array.isArray(data.est.desglose) ? data.est.desglose : []
      };
      renderAiMealPreview(1);
    } else {
      toast('No se pudo calcular; revisa tu conexión o usa 1 toque');
    }
  } catch {
    toast('Error de conexión con la IA');
  } finally {
    btn.textContent = '✨ Calcular Calorías Exactas con IA';
    btn.disabled = false;
  }
}

function renderMealRecipePicker() {
  const q = (document.getElementById('mealRecipeSearch').value || '').toLowerCase();
  const list = getAllRecipes().filter(r => r.kcal > 0 && (!q || r.title.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q)));
  const el = document.getElementById('mealRecipePickerList');
  if (!list.length) {
    el.innerHTML = '<p class="text-xs text-muted text-center py-6">No se encontraron recetas con ese nombre.</p>';
    return;
  }
  el.innerHTML = list.map(r => `
    <div class="card-soft p-2.5 flex items-center gap-3">
      <div class="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-800 flex items-center justify-center">
        ${r.img ? `<img src="${r.img}" alt="${r.title}" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : `<span class="text-xl">${r.icon || '🍲'}</span>`}
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-xs font-bold text-main truncate">${r.title}</div>
        <div class="text-[11px] text-muted">${r.cat} · <strong class="text-sky-400">${r.kcal} cal</strong> · ${r.prot}g prot</div>
      </div>
      <button onclick="window.app.pickRecipeForMeal('${r.title.replace(/'/g, "\\'")}','${r.cat}',${r.kcal},${r.prot})" class="pressable px-3 py-2 rounded-xl btn-primary text-xs font-bold shrink-0">+ Agregar</button>
    </div>
  `).join('');
}

async function pickRecipeForMeal(title, cat, kcal, prot) {
  await pushMealLog({ momento: cat === 'Salsas' ? 'Comida' : cat, alimento: title, kcal: Number(kcal) || 0, prot: Number(prot) || 0 });
  closeMealSheet();
  toast(`Agregado: ${title} (+${kcal} cal) ✓`);
}

function renderMeals() {
  const u = getCurrentUser();
  const totalKcal = state.mealsToday.reduce((a, m) => a + (Number(m.kcal) || 0), 0);
  const totalProt = state.mealsToday.reduce((a, m) => a + (Number(m.prot) || 0), 0);
  const goal = u.kcalGoal || 2000;
  const remaining = goal - totalKcal;
  const pct = Math.min(1, totalKcal / goal);
  const circ = 289.02;

  const ring = document.getElementById('kcalRing');
  ring.style.strokeDashoffset = circ - (circ * pct);

  const statusEl = document.getElementById('kcalStatusPill');
  if (remaining >= 200) {
    ring.setAttribute('stroke', '#10B981');
    statusEl.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25';
    statusEl.textContent = `Te quedan ${remaining} cal`;
  } else if (remaining >= 0) {
    ring.setAttribute('stroke', '#F59E0B');
    statusEl.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/25';
    statusEl.textContent = `Casi al límite (${remaining})`;
  } else {
    ring.setAttribute('stroke', '#F43F5E');
    statusEl.className = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400 border border-rose-500/25';
    statusEl.textContent = `Excedido +${Math.abs(remaining)}`;
  }

  document.getElementById('kcalConsumed').textContent = totalKcal;
  document.getElementById('kcalGoalText').textContent = `de ${goal}`;
  document.getElementById('protConsumed').textContent = `${totalProt} g`;
  document.getElementById('mealsCountBadge').textContent = `${state.mealsToday.length} hoy`;

  const list = document.getElementById('mealsTodayList');
  if (!state.mealsToday.length) {
    list.innerHTML = `<div class="text-center py-6 text-xs text-muted">Aún no registras comidas hoy. Toca <strong>+ Registrar comida</strong> para elegir del recetario o escribir.</div>`;
    return;
  }

  list.innerHTML = state.mealsToday.map((m, idx) => `
    <div class="card-soft p-3 flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="text-sm font-semibold text-main truncate">${m.alimento}</div>
        <div class="text-xs text-muted mt-0.5">${m.momento} · ${m.hora || ''} · <span class="text-emerald-400 font-medium">${m.prot}g prot</span></div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <span class="text-sm font-bold text-main tabular-nums">${m.kcal} <span class="text-[11px] font-normal text-muted">cal</span></span>
        <button onclick="window.app.openEditMealModal(${idx})" class="pressable w-7 h-7 rounded-full card text-sky-400 flex items-center justify-center text-xs" title="Editar">✎</button>
        <button onclick="window.app.removeMealLocal(${idx})" class="pressable w-7 h-7 rounded-full card text-muted hover:text-rose-500 flex items-center justify-center text-xs" title="Borrar">✕</button>
      </div>
    </div>
  `).join('');
}

async function estimateMealWithAI() {
  const input = document.getElementById('mealNameInput');
  const text = input.value.trim();
  if (!text) return toast('Escribe qué comiste primero');
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec');

  const btn = document.getElementById('aiEstBtn');
  btn.textContent = 'Calculando...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'estimateMealText', userId: state.currentUserId, text })
    });
    const data = await res.json();
    if (data.status === 'ok' && data.est) {
      input.value = data.est.alimento || text;
      document.getElementById('mealKcalInput').value = data.est.kcal || 0;
      document.getElementById('mealProtInput').value = data.est.prot || 0;
      toast(`IA: ${data.est.kcal} cal · ${data.est.prot}g prot`);
    } else toast('No se pudo calcular');
  } catch { toast('Error de conexión'); }
  finally { btn.textContent = '✨ Calcular Calorías con IA'; btn.disabled = false; }
}

async function addMealManual() {
  const alimento = document.getElementById('mealNameInput').value.trim();
  const kcal = Number(document.getElementById('mealKcalInput').value) || 0;
  const prot = Number(document.getElementById('mealProtInput').value) || 0;
  const momento = document.getElementById('mealMomentoInput').value;
  if (!alimento || !kcal) return toast('Escribe el alimento y sus calorías');
  await pushMealLog({ momento, alimento, kcal, prot });
  document.getElementById('mealNameInput').value = '';
  document.getElementById('mealKcalInput').value = '';
  document.getElementById('mealProtInput').value = '';
  closeMealSheet();
  toast(`+${kcal} calorías registradas ✓`);
}

function persistMealsLocal() {
  localStorage.setItem(uKey('meals_hist'), JSON.stringify(state.mealsHist));
  localStorage.setItem(uKey('meals_today'), JSON.stringify(getMealsForDate(getLocalDateStr(0))));
}

async function pushMealLog(m) {
  const now = new Date();
  const targetDate = m.fecha || state.selectedDate || getLocalDateStr(0);
  const entry = { id: 'm_' + Date.now(), fecha: targetDate, hora: now.toTimeString().slice(0, 5), ...m };
  state.mealsHist.unshift(entry);
  state.mealsToday = getMealsForDate(state.selectedDate);
  persistMealsLocal();
  const recents = JSON.parse(localStorage.getItem(uKey('recent_meals')) || '[]').filter(x => x.alimento !== entry.alimento);
  recents.unshift({ momento: entry.momento, alimento: entry.alimento, kcal: entry.kcal, prot: entry.prot });
  localStorage.setItem(uKey('recent_meals'), JSON.stringify(recents.slice(0, 8)));
  renderMeals();
  if (state.gasUrl) {
    try {
      await postGas({ action: 'addMealLog', userId: state.currentUserId, data: entry });
    } catch {}
  }
}

function openEditMealModal(idx) {
  const m = state.mealsToday[idx];
  if (!m) return;
  state.editingMeal = {
    idx,
    fecha: m.fecha,
    oldAlimento: m.alimento,
    oldKcal: Number(m.kcal) || 0,
    baseKcal: Number(m.kcal) || 0,
    baseProt: Number(m.prot) || 0,
    ref: m
  };
  document.getElementById('editMealName').value = m.alimento;
  document.getElementById('editMealMomento').value = m.momento || 'Comida';
  document.getElementById('editMealKcal').value = m.kcal;
  document.getElementById('editMealProt').value = m.prot;
  document.getElementById('editMealModal').classList.remove('hidden');
  pushNavState({ modal: 'editMeal' });
}

function closeEditMealModal() {
  document.getElementById('editMealModal').classList.add('hidden');
  state.editingMeal = null;
}

function scaleEditMeal(mult) {
  if (!state.editingMeal) return;
  document.getElementById('editMealKcal').value = Math.round(state.editingMeal.baseKcal * mult);
  document.getElementById('editMealProt').value = Math.round(state.editingMeal.baseProt * mult);
}

async function saveEditedMeal() {
  const ed = state.editingMeal;
  if (!ed) return;
  const alimento = document.getElementById('editMealName').value.trim();
  const momento = document.getElementById('editMealMomento').value;
  const kcal = Math.max(0, Number(document.getElementById('editMealKcal').value) || 0);
  const prot = Math.max(0, Number(document.getElementById('editMealProt').value) || 0);
  if (!alimento) return toast('Escribe el nombre del alimento');

  ed.ref.alimento = alimento;
  ed.ref.momento = momento;
  ed.ref.kcal = kcal;
  ed.ref.prot = prot;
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
        data: { fecha: ed.fecha, oldAlimento: ed.oldAlimento, oldKcal: ed.oldKcal, momento, alimento, kcal, prot }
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
    try {
      await postGas({ action: 'deleteMealLog', userId: state.currentUserId, data: removed });
    } catch {}
  }
}

// --- HOY (AGUA, HÁBITOS, BITÁCORA) ---
function renderHoy() {
  const u = getCurrentUser();
  const goalWater = u.waterGoal || 3000;
  const pct = Math.min(100, (state.hoy.agua / goalWater) * 100);
  document.getElementById('waterLiters').textContent = (state.hoy.agua / 1000).toFixed(2) + ' L';
  document.getElementById('waterGoalLabel').textContent = `Meta diaria: ${(goalWater / 1000).toFixed(1)} litros`;
  document.getElementById('waterBar').style.width = pct + '%';

  document.getElementById('habitsList').innerHTML = HABITS.map(h => {
    const done = state.hoy[h.key];
    return `
      <button onclick="window.app.toggleHabit('${h.key}')" class="pressable w-full p-3.5 rounded-2xl flex items-center justify-between text-left border transition ${done ? 'bg-emerald-500/15 border-emerald-500/35' : 'card-soft'}">
        <div class="flex items-center gap-3 min-w-0">
          <span class="text-xl shrink-0">${h.icon}</span>
          <div class="min-w-0">
            <div class="text-sm font-semibold truncate ${done ? 'text-emerald-400 line-through' : 'text-main'}">${h.label}</div>
            <div class="text-xs text-muted truncate">${h.sub}</div>
          </div>
        </div>
        <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ml-2 ${done ? 'bg-emerald-500 text-white' : 'border-2 border-slate-400/40'}">${done ? '✓' : ''}</div>
      </button>`;
  }).join('');

  const infLabels = ['', 'Plano', 'Poco', 'Medio', 'Alto', 'Mucho'];
  document.getElementById('inflamacionButtons').innerHTML = [1, 2, 3, 4, 5].map(n => `
    <button onclick="window.app.setInflamacion(${n})" class="pressable flex-1 py-2 rounded-xl border transition flex flex-col items-center leading-tight ${state.hoy.inflamacion === n ? 'btn-primary border-sky-400' : 'card-soft text-muted'}">
      <span class="text-sm font-extrabold">${n}</span>
      <span class="text-[10px] font-semibold mt-0.5">${infLabels[n]}</span>
    </button>
  `).join('');

  const transitoBtn = document.getElementById('transitoBtn');
  transitoBtn.className = `pressable w-full py-3 rounded-xl text-xs sm:text-sm font-bold border transition ${state.hoy.transitoOk ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400' : 'card-soft text-main'}`;
  transitoBtn.textContent = state.hoy.transitoOk ? 'Tránsito intestinal hoy: Regular ✓' : 'Marcar tránsito intestinal regular hoy';
}

function addWater(ml) { state.hoy.agua = Math.max(0, state.hoy.agua + ml); saveHoy(); }
function toggleHabit(key) { state.hoy[key] = !state.hoy[key]; saveHoy(); }
function setInflamacion(val) { state.hoy.inflamacion = val; saveHoy(); }
function toggleTransito() { state.hoy.transitoOk = !state.hoy.transitoOk; saveHoy(); }

function saveHoy() {
  state.hoy.fecha = state.selectedDate || getLocalDateStr(0);
  if (state.hoy.fecha === getLocalDateStr(0)) {
    localStorage.setItem(uKey('hoy'), JSON.stringify(state.hoy));
  }
  const idx = state.diarioHist.findIndex(d => d.fecha === state.hoy.fecha);
  if (idx >= 0) state.diarioHist[idx] = { ...state.hoy };
  else state.diarioHist.push({ ...state.hoy });
  state.diarioHist.sort((a, b) => a.fecha.localeCompare(b.fecha));
  state.diarioHist = state.diarioHist.slice(-20);
  localStorage.setItem(uKey('diario_hist'), JSON.stringify(state.diarioHist));
  renderHoy();
  if (!state.gasUrl) return;
  updateSyncBadge('Guardando...');
  const snapshot = { ...state.hoy };
  clearTimeout(state.hoySyncTimer);
  state.hoySyncTimer = setTimeout(async () => {
    try {
      await postGas({ action: 'saveDaily', userId: state.currentUserId, data: snapshot });
      updateSyncBadge();
    } catch {
      updateSyncBadge();
    }
  }, 650);
}

async function generateWeeklyReport() {
  if (!state.gasUrl) return toast('Configura la URL de Apps Script');
  const btn = document.getElementById('weeklyReportBtn');
  const box = document.getElementById('weeklyReportBox');
  btn.textContent = 'Analizando tu semana...'; btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'weeklyReport', userId: state.currentUserId, userProfile: getCurrentUser(), diarioHist: state.diarioHist, progreso: state.progreso, labs: state.labs })
    });
    const data = await res.json();
    if (data.status !== 'ok') throw new Error(data.message);
    const r = data.report;
    box.innerHTML = `
      <div class="flex justify-between items-center"><span class="text-xs font-bold uppercase tracking-wider text-sky-400">Consulta Semanal IA</span><span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">${r.calificacion}</span></div>
      <p class="text-sm text-main leading-relaxed">${r.resumen}</p>
      <div class="space-y-1"><p class="text-xs font-bold text-amber-400">Patrones detectados:</p><ul class="list-disc pl-5 text-xs text-muted space-y-1">${(r.hallazgos || []).map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="space-y-1"><p class="text-xs font-bold text-emerald-400">Plan próxima semana:</p><ul class="list-disc pl-5 text-xs text-main space-y-1">${(r.planProximaSemana || []).map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    box.classList.remove('hidden');
  } catch { toast('Error generando reporte'); }
  finally { btn.textContent = '🩺 Generar Consulta Semanal con IA'; btn.disabled = false; }
}

// --- ESCÁNER IA ---
function setScanMode(mode) {
  state.scanMode = mode;
  const hints = {
    label: 'Toma foto a la tabla nutrimental o ingredientes de un producto del súper.',
    meal: 'Toma foto a tu plato servido para calcular calorías y ver si te conviene.',
    menu: 'Toma foto al menú de un restaurante para saber qué pedir sin inflamarte.'
  };
  document.getElementById('scanModeHint').textContent = hints[mode];
  ['label', 'meal', 'menu'].forEach(m => {
    document.getElementById('scanMode-' + m).className = `pressable py-2.5 rounded-xl text-xs sm:text-sm font-bold ${m === mode ? 'btn-primary' : 'text-muted'}`;
  });
}

function handleImageSelected(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxDim = 800;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.68);
      document.getElementById('scanPreviewImg').src = dataUrl;
      document.getElementById('scanPreviewImg').classList.remove('hidden');
      document.getElementById('scanPlaceholder').classList.add('hidden');
      state.lastScanBase64 = dataUrl.split(',')[1];
      const retryBtn = document.getElementById('retryScanBtn');
      if (retryBtn) retryBtn.classList.remove('hidden');
      analyzeWithGemini(state.lastScanBase64);
    };
    img.onerror = () => toast('No se pudo leer esa imagen. Intenta con otra foto.');
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}

function retryLastScan() {
  if (!state.lastScanBase64) return toast('Primero toma o sube una foto');
  analyzeWithGemini(state.lastScanBase64);
}

async function analyzeWithGemini(base64) {
  if (!state.gasUrl) return toast('Falta configurar el enlace /exec en Ajustes');
  const laser = document.getElementById('scanLaser');
  const box = document.getElementById('scanResultBox');
  const retryBtn = document.getElementById('retryScanBtn');
  laser.classList.remove('hidden');
  box.classList.add('hidden');
  if (retryBtn) { retryBtn.disabled = true; retryBtn.textContent = 'Analizando foto...'; }

  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'scanImage', userId: state.currentUserId, imageBase64: base64, mimeType: 'image/jpeg', mode: state.scanMode })
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch {}
    laser.classList.add('hidden');

    if (!data || data.status !== 'ok' || !data.result) {
      const errMsg = (data && data.message) ? data.message : 'La IA no respondió bien. Intenta de nuevo.';
      box.innerHTML = `
        <div class="space-y-3 text-left">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-bold text-base text-rose-400">⚠️ No se pudo analizar</h3>
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400">Error</span>
          </div>
          <p class="text-xs text-muted leading-relaxed">${errMsg}</p>
          <button onclick="window.app.retryLastScan()" class="pressable w-full btn-primary font-bold text-sm py-3 rounded-xl">🔄 Reintentar sin tomar otra foto</button>
        </div>`;
      box.classList.remove('hidden');
      return;
    }

    const r = data.result;
    state.pendingScanResult = { ...r, baseKcal: Number(r.kcal) || 0, baseProt: Number(r.prot) || 0, mult: 1 };
    renderScanResultBox(1);
    state.escaneos.unshift({ fecha: 'Ahora', modo: state.scanMode, ...r });
    localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos.slice(0, 15)));
    renderScanHistory();
  } catch (err) {
    laser.classList.add('hidden');
    box.innerHTML = `
      <div class="space-y-3 text-left">
        <h3 class="font-bold text-base text-rose-400">⚠️ Error de conexión</h3>
        <p class="text-xs text-muted">No se pudo conectar con el servidor de IA. Tu foto sigue guardada arriba.</p>
        <button onclick="window.app.retryLastScan()" class="pressable w-full btn-primary font-bold text-sm py-3 rounded-xl">🔄 Reintentar sin tomar otra foto</button>
      </div>`;
    box.classList.remove('hidden');
  } finally {
    if (retryBtn) { retryBtn.disabled = false; retryBtn.textContent = '🔄 Reintentar con esta misma foto'; }
  }
}

function renderScanResultBox(mult = 1) {
  const box = document.getElementById('scanResultBox');
  const r = state.pendingScanResult;
  if (!box || !r) return;
  r.mult = mult;
  const kcal = Math.round((r.baseKcal || 0) * mult);
  const prot = Math.round((r.baseProt || 0) * mult);
  const colors = {
    VERDE: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35',
    AMARILLO: 'bg-amber-500/15 text-amber-400 border-amber-500/35',
    ROJO: 'bg-rose-500/15 text-rose-400 border-rose-500/35'
  };
  const items = Array.isArray(r.desglose) ? r.desglose : [];
  box.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <h3 class="font-bold text-base text-main">${r.producto}</h3>
      <div class="flex items-center gap-1.5 shrink-0">
        ${r.confianza ? confidenceBadgeHtml(r.confianza) : ''}
        <span class="px-3 py-1 rounded-full text-xs font-bold border ${colors[r.veredicto] || colors.AMARILLO}">${r.veredicto}</span>
      </div>
    </div>
    ${r.baseKcal > 0 ? `
      <div class="grid grid-cols-2 gap-2 text-center">
        <div class="card-soft p-2.5"><span class="text-[11px] text-muted block">Calorías (${mult === 0.5 ? '½' : mult === 0.75 ? '¾' : mult + 'x'})</span><strong class="text-base text-sky-400">${kcal} cal</strong></div>
        <div class="card-soft p-2.5"><span class="text-[11px] text-muted block">Proteína</span><strong class="text-base text-emerald-400">${prot} g</strong></div>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        ${[0.5, 0.75, 1, 1.5].map(m => `
          <button type="button" onclick="window.app.scaleScanResult(${m})" class="pressable py-1.5 rounded-lg text-[11px] font-bold ${mult === m ? 'btn-primary' : 'card-soft text-muted'}">${m === 0.5 ? '½' : m === 0.75 ? '¾' : m + 'x'}</button>
        `).join('')}
      </div>` : ''}
    ${items.length ? `
      <div class="space-y-1 text-[11px] card-soft p-2.5">
        <div class="font-bold text-main mb-1">Desglose por ingrediente:</div>
        ${items.map(d => `
          <div class="flex justify-between gap-2 text-muted">
            <span class="truncate">${d.item}${d.porcion ? ` (${d.porcion})` : ''}</span>
            <span class="shrink-0 tabular-nums text-main font-semibold">${Math.round((d.kcal || 0) * mult)} cal · ${Math.round((d.prot || 0) * mult)}g</span>
          </div>`).join('')}
      </div>` : ''}
    ${r.nota_calculo ? `<p class="text-[11px] text-muted leading-snug">📌 ${r.nota_calculo}</p>` : ''}
    <p class="text-sm text-main leading-relaxed">${r.resumen}</p>
    ${r.alertas && r.alertas.length ? `<div class="flex flex-wrap gap-1.5">${r.alertas.map(a => `<span class="text-xs px-2.5 py-1 rounded-lg card-soft text-main">${a}</span>`).join('')}</div>` : ''}
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
      <div class="card-soft p-3"><span class="text-muted block mb-0.5">Recomendación</span><strong class="text-main">${r.porcion}</strong></div>
      <div class="card-soft p-3"><span class="text-muted block mb-0.5">Alternativa</span><strong class="text-sky-400">${r.sustituto}</strong></div>
    </div>
    <div class="flex gap-2 pt-2">
      ${r.baseKcal > 0 ? `<button onclick="window.app.saveScanToHoy()" class="pressable flex-1 btn-emerald font-bold text-xs sm:text-sm py-3 rounded-xl">+ Guardar (${kcal} cal)</button>` : ''}
      <button onclick="window.app.retryLastScan()" class="pressable px-4 py-3 rounded-xl card-soft text-main font-bold text-xs">🔄 Reanalizar</button>
    </div>`;
  box.classList.remove('hidden');
}

function scaleScanResult(mult) {
  renderScanResultBox(mult);
}

async function saveScanToHoy() {
  const r = state.pendingScanResult;
  if (!r) return;
  const kcal = Math.round((r.baseKcal || 0) * (r.mult || 1));
  const prot = Math.round((r.baseProt || 0) * (r.mult || 1));
  await pickRecipeForMeal(r.producto || 'Platillo escaneado', 'Comida', kcal, prot);
}

function renderScanHistory() {
  const el = document.getElementById('scanHistoryList');
  if (!state.escaneos.length) { el.innerHTML = '<p class="text-xs text-muted text-center py-6">Aquí aparecerán tus productos escaneados.</p>'; return; }
  el.innerHTML = state.escaneos.map(s => {
    const dot = s.veredicto === 'VERDE' ? 'bg-emerald-500' : s.veredicto === 'ROJO' ? 'bg-rose-500' : 'bg-amber-500';
    return `<div class="card p-4 flex items-start gap-3"><span class="w-3 h-3 rounded-full mt-1 shrink-0 ${dot}"></span><div class="flex-1 min-w-0"><div class="flex justify-between gap-2"><span class="text-sm font-bold text-main truncate">${s.producto}</span><span class="text-xs text-muted shrink-0">${s.fecha}</span></div><p class="text-xs text-muted mt-1 leading-snug">${s.resumen}</p></div></div>`;
  }).join('');
}

// --- RECETARIO VISUAL + BATCH COOKING ---
function setRecipeCat(cat) { state.recipeCat = cat; renderRecipes(); }
function toggleMenuRecipe(id, ev) {
  if (ev) ev.stopPropagation();
  const idx = state.selectedMenuIds.indexOf(id);
  if (idx >= 0) state.selectedMenuIds.splice(idx, 1);
  else state.selectedMenuIds.push(id);
  localStorage.setItem('nutri_menu_ids', JSON.stringify(state.selectedMenuIds));
  renderRecipes();
  if (state.activeRecipeDetail && state.activeRecipeDetail.id === id) openRecipeDetailByIdx(state.renderedRecipes.findIndex(x => x.id === id));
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
  toast(`Lista del súper armada (${generated.length} productos) ✓`);
}

function renderRecipes() {
  const cats = ['Todo', 'Desayuno', 'Comida', 'Cena', 'Salsas'];
  document.getElementById('recipeFilters').innerHTML = cats.map(c => `
    <button onclick="window.app.setRecipeCat('${c}')" class="pressable px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 ${state.recipeCat === c ? 'btn-primary' : 'card text-muted'}">${c}</button>
  `).join('');
  document.getElementById('menuCountBadge').textContent = state.selectedMenuIds.length;

  const all = getAllRecipes();
  const list = state.recipeCat === 'Todo' ? all : all.filter(r => r.cat === state.recipeCat);
  state.renderedRecipes = list;

  document.getElementById('recipesList').innerHTML = list.map((r, idx) => {
    const theme = CATEGORY_THEME[r.cat] || CATEGORY_THEME.Comida;
    const inMenu = r.id && state.selectedMenuIds.includes(r.id);
    return `
      <div onclick="window.app.openRecipeDetailByIdx(${idx})" class="card card-hover overflow-hidden cursor-pointer flex flex-col">
        <div class="relative h-40 w-full bg-gradient-to-br ${theme.grad} overflow-hidden">
          ${r.img ? `<img src="${r.img}" alt="${r.title}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : ''}
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
          <div class="absolute top-3 left-3 flex gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-md text-white">${r.days || r.tag}</span>
          </div>
          <div class="absolute bottom-3 left-3 right-3">
            <span class="text-[10px] font-bold uppercase tracking-wider text-sky-300">${r.cat} · ${r.time}</span>
            <h3 class="text-sm sm:text-base font-extrabold text-white leading-tight drop-shadow">${r.title}</h3>
          </div>
        </div>
        <div class="p-3.5 flex-1 flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between text-xs text-muted">
            <span><strong class="text-main">${r.kcal}</strong> cal · <strong class="text-emerald-400">${r.prot}g</strong> prot</span>
            <span class="text-sky-400 font-bold">Ver receta →</span>
          </div>
          <div class="flex gap-2">
            ${r.kcal ? `<button onclick="window.app.quickLogRecipeByIdx(${idx}, event)" class="pressable flex-1 py-2 rounded-xl bg-sky-500/15 text-sky-400 text-xs font-bold">+ Comí hoy</button>` : ''}
            ${r.id ? `<button onclick="window.app.toggleMenuRecipe('${r.id}', event)" class="pressable flex-1 py-2 rounded-xl text-xs font-bold ${inMenu ? 'bg-emerald-500/20 text-emerald-400' : 'card-soft text-muted'}">${inMenu ? '✓ En súper' : '+ Súper'}</button>` : ''}
          </div>
        </div>
      </div>`;
  }).join('');
}

function openRecipeDetailByIdx(idx) {
  const r = state.renderedRecipes[idx];
  if (!r) return;
  state.activeRecipeDetail = r;
  const inMenu = r.id && state.selectedMenuIds.includes(r.id);

  document.getElementById('recipeDetailBody').innerHTML = `
    <div class="relative h-48 -mx-4 -mt-4 sm:-mx-6 sm:-mt-6 mb-4 overflow-hidden rounded-t-[26px] bg-slate-900">
      ${r.img ? `<img src="${r.img}" alt="${r.title}" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : ''}
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
      <button onclick="window.app.closeRecipeDetail()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white font-bold text-sm">✕</button>
      <div class="absolute bottom-4 left-4 right-4">
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500 text-white">${r.days || r.cat}</span>
        <h2 class="text-lg sm:text-xl font-extrabold text-white mt-1 leading-tight">${r.title}</h2>
      </div>
    </div>
    <div class="grid grid-cols-3 gap-2 text-center mb-4">
      <div class="card-soft p-2.5"><span class="text-[11px] text-muted block">Porción / día</span><strong class="text-sm text-main">${r.kcal} cal</strong></div>
      <div class="card-soft p-2.5"><span class="text-[11px] text-muted block">Proteína</span><strong class="text-sm text-emerald-400">${r.prot} g</strong></div>
      <div class="card-soft p-2.5"><span class="text-[11px] text-muted block">Fibra</span><strong class="text-sm text-amber-400">${r.fibra || 0} g</strong></div>
    </div>
    <div class="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-500/25 space-y-1.5 text-xs mb-4">
      <div><strong class="text-sky-400">🍽️ Porción diaria:</strong> <span class="text-main">${r.perDay || '1 porción individual'}</span></div>
      <div><strong class="text-emerald-400">❄️ Conservación:</strong> <span class="text-main">${r.storage || 'Mantener en recipiente hermético en refrigeración.'}</span></div>
    </div>
    <div class="space-y-4 text-sm">
      <div><h4 class="font-bold text-main mb-1.5">Ingredientes (${r.days || 'Receta'}):</h4><ul class="list-disc pl-5 text-muted space-y-1 text-xs sm:text-sm">${(r.ing || []).map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div><h4 class="font-bold text-main mb-1.5">Preparación paso a paso:</h4><ol class="list-decimal pl-5 text-main space-y-1.5 text-xs sm:text-sm">${(r.steps || []).map(x => `<li>${x}</li>`).join('')}</ol></div>
    </div>
    <div class="grid grid-cols-2 gap-2.5 pt-5 mt-4 border-t border-[var(--border)]">
      ${r.kcal ? `<button onclick="window.app.quickLogRecipeByIdx(${idx}, event); window.app.closeRecipeDetail();" class="pressable py-3 rounded-2xl btn-primary text-xs sm:text-sm font-bold">+ Comí hoy (${r.kcal} cal)</button>` : ''}
      ${r.id ? `<button onclick="window.app.toggleMenuRecipe('${r.id}', event)" class="pressable py-3 rounded-2xl text-xs sm:text-sm font-bold ${inMenu ? 'btn-emerald' : 'card-soft text-main'}">${inMenu ? '✓ En mi Súper' : '+ Agregar al Súper'}</button>` : ''}
    </div>`;
  document.getElementById('recipeDetailModal').classList.remove('hidden'); pushNavState({ modal: 'recipe' });
}

function closeRecipeDetail() { document.getElementById('recipeDetailModal').classList.add('hidden'); state.activeRecipeDetail = null; }

async function quickLogRecipeByIdx(idx, ev) {
  if (ev) ev.stopPropagation();
  const r = state.renderedRecipes[idx];
  if (!r) return;
  await pushMealLog({ momento: r.cat === 'Salsas' ? 'Comida' : r.cat, alimento: r.title, kcal: Number(r.kcal) || 0, prot: Number(r.prot) || 0 });
  toast(`Agregado a Hoy (+${r.kcal} cal) ✓`);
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
      body: JSON.stringify({ action: 'generateRecipe', userId: state.currentUserId, ingredients, mealType })
    });
    const data = await res.json();
    if (data.status !== 'ok') throw new Error(data.message);
    state.pendingAiRecipe = { ...data.recipe, days: 'Chef IA', perDay: '1 porción', storage: 'Refrigerar en recipiente hermético.' };
    const r = state.pendingAiRecipe;
    document.getElementById('chefResult').innerHTML = `
      <div class="card-soft p-4 space-y-2.5 text-sm">
        <div class="flex justify-between items-center"><strong class="text-main">${r.title}</strong><span class="text-sky-400 font-bold">${r.kcal} cal</span></div>
        <ul class="list-disc pl-5 text-xs text-muted space-y-1">${r.ing.map(x => `<li>${x}</li>`).join('')}</ul>
        <button onclick="window.app.savePendingAiRecipe()" class="pressable w-full btn-emerald font-bold py-3 rounded-xl text-sm">Guardar en mi Recetario</button>
      </div>`;
    document.getElementById('chefResult').classList.remove('hidden');
  } catch { toast('Error generando receta'); }
  finally { btn.textContent = 'Generar Receta con IA'; btn.disabled = false; }
}

async function savePendingAiRecipe() {
  if (!state.pendingAiRecipe) return;
  const r = state.pendingAiRecipe;
  state.customRecipes.unshift(r);
  localStorage.setItem('nutri_custom_recipes', JSON.stringify(state.customRecipes));
  renderRecipes(); closeChefModal(); toast('Receta guardada ✓');
  try {
    await postGas({ action: 'saveCustomRecipe', userId: state.currentUserId, recipe: r });
  } catch {}
}

// --- SEMÁFORO ---
function setSemaforoCat(cat) { state.semaforoCat = cat; renderSemaforo(); }
function renderSemaforo() {
  const tabs = [
    { id: 'ROJO', label: 'Evitar', active: 'bg-rose-500 text-white shadow-md shadow-rose-500/30' },
    { id: 'AMARILLO', label: 'Con medida', active: 'bg-amber-500 text-white shadow-md shadow-amber-500/30' },
    { id: 'VERDE', label: 'Recomendados', active: 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30' }
  ];
  document.getElementById('semaforoTabs').innerHTML = tabs.map(t => `
    <button onclick="window.app.setSemaforoCat('${t.id}')" class="pressable py-2.5 rounded-2xl text-xs sm:text-sm font-bold ${state.semaforoCat === t.id ? t.active : 'card text-muted'}">${t.label}</button>
  `).join('');
  const q = (document.getElementById('semaforoSearch').value || '').toLowerCase();
  const filtered = SEMAFORO.filter(i => q ? i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) : i.cat === state.semaforoCat);
  document.getElementById('semaforoList').innerHTML = filtered.map(i => {
    const dot = i.cat === 'VERDE' ? 'bg-emerald-500' : i.cat === 'ROJO' ? 'bg-rose-500' : 'bg-amber-500';
    return `<div class="card p-4 flex items-start gap-3"><span class="w-3 h-3 rounded-full mt-1.5 shrink-0 ${dot}"></span><div><div class="text-sm font-bold text-main">${i.name}</div><div class="text-xs text-muted mt-1 leading-snug">${i.desc}</div></div></div>`;
  }).join('');
}

// --- SÚPER + PRECIOS + PRESUPUESTO ---
function saveShoppingLocal() {
  localStorage.setItem('nutri_shopping_v8', JSON.stringify(state.shoppingItems));
  localStorage.setItem('nutri_super_budget', String(state.superBudget));
  if (!state.gasUrl || !state.currentUserId) return;
  clearTimeout(state.shopSyncTimer);
  state.shopSyncTimer = setTimeout(async () => {
    try {
      await postGas({
        action: 'saveShoppingState',
        userId: state.currentUserId,
        data: { budget: state.superBudget, items: state.shoppingItems }
      });
    } catch {}
  }, 900);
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
  if (totalEst <= budget * 0.88) {
    bar.className = 'h-full bg-emerald-500 transition-all duration-500';
    badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400';
    badge.textContent = `Viable (Sobran $${diff.toLocaleString('es-MX')})`;
    tip.textContent = 'Tu lista entra cómoda en el presupuesto semanal.';
  } else if (totalEst <= budget) {
    bar.className = 'h-full bg-amber-500 transition-all duration-500';
    badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400';
    badge.textContent = `Justo (Quedan $${diff.toLocaleString('es-MX')})`;
    tip.textContent = 'Cerca del tope. Comprar fruta y verdura en mercado ahorra ~25%.';
  } else {
    bar.className = 'h-full bg-rose-500 transition-all duration-500';
    badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400';
    badge.textContent = `Excede por $${Math.abs(diff).toLocaleString('es-MX')}`;
    tip.textContent = 'Tip ahorro: cambia pescado o frutos rojos por pollo, huevo, lentejas y papaya.';
  }
}

function renderShopping() {
  renderShoppingSummaryOnly();
  document.getElementById('shoppingList').innerHTML = state.shoppingItems.map((item, idx) => `
    <div class="card p-3 flex items-center gap-2.5">
      <button onclick="window.app.toggleShop(${idx})" class="pressable w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${item.checked ? 'bg-sky-500 text-white font-bold' : 'border-2 border-slate-400/40'}">${item.checked ? '✓' : ''}</button>
      <div class="flex-1 min-w-0 cursor-pointer" onclick="window.app.toggleShop(${idx})">
        <div class="text-sm font-semibold truncate ${item.checked ? 'line-through text-muted' : 'text-main'}">${item.name}</div>
        <div class="text-xs text-muted">${item.cat || 'Básico'}</div>
      </div>
      <div class="flex items-center card-soft px-2 py-1 shrink-0">
        <span class="text-xs text-muted mr-1">$</span>
        <input type="number" min="0" value="${item.price}" oninput="window.app.updateItemPrice(${idx}, this.value)" class="w-14 !bg-transparent !border-0 text-sm font-bold text-right text-main tabular-nums p-0" />
      </div>
      <button onclick="window.app.removeShopItem(${idx})" class="w-6 h-6 rounded-full text-muted hover:text-rose-500 text-xs shrink-0">✕</button>
    </div>`).join('');
}

async function saveShoppingLog() {
  const total = state.shoppingItems.reduce((a, i) => a + (Number(i.price) || 0), 0);
  try {
    await postGas({ action: 'saveShoppingLog', userId: state.currentUserId, data: { presupuesto: state.superBudget, total, articulos: state.shoppingItems.length, notas: 'Compra semanal' } });
    toast(`Gasto de $${total} guardado en Sheets ✓`);
  } catch { toast('En cola offline · se subirá al reconectar'); }
}

// --- PROGRESO + GRÁFICAS + LABS ---
function setActiveChart(type) {
  state.activeChart = type;
  ['peso', 'cintura', 'inflamacion'].forEach(t => {
    document.getElementById('chartTab-' + t).className = `pressable flex-1 py-2 rounded-xl text-xs font-bold ${t === type ? 'btn-primary' : 'text-muted'}`;
  });
  renderCharts();
}

function renderCharts() {
  if (state.activeChart === 'peso') {
    const pts = [...state.progreso].reverse().filter(p => p.peso).slice(-10).map(p => ({ label: p.fecha.slice(5), value: p.peso }));
    renderLineChart('mainChart', pts, { color: '#0EA5E9', unit: 'kg' });
  } else if (state.activeChart === 'cintura') {
    const pts = [...state.progreso].reverse().filter(p => p.cintura).slice(-10).map(p => ({ label: p.fecha.slice(5), value: p.cintura }));
    renderLineChart('mainChart', pts, { color: '#10B981', unit: 'cm' });
  } else {
    const pts = state.diarioHist.filter(d => d.inflamacion > 0).slice(-10).map(d => ({ label: d.fecha.slice(5), value: d.inflamacion }));
    renderLineChart('mainChart', pts, { color: '#F59E0B', unit: '/5' });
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
      <div class="min-w-0"><div class="text-sm font-bold text-main tabular-nums">${p.peso} kg ${p.cintura ? `<span class="text-xs font-normal text-muted">· Cintura ${p.cintura} cm</span>` : ''}</div>${p.notas ? `<div class="text-xs text-muted mt-0.5 truncate">${p.notas}</div>` : ''}</div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="text-xs text-muted tabular-nums">${p.fecha}</span>
        <button onclick="window.app.deleteWeight(${idx})" class="pressable w-7 h-7 rounded-full card-soft text-muted hover:text-rose-500 flex items-center justify-center text-xs" title="Borrar pesaje">✕</button>
      </div>
    </div>`).join('');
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
  try {
    await postGas({ action: 'saveProgress', userId: state.currentUserId, data: entry });
    toast('Guardado en Sheets ✓');
  } catch { toast('Guardado en cola offline'); }
}

async function deleteWeight(idx) {
  const removed = state.progreso[idx];
  if (!removed || !confirm(`¿Borrar pesaje de ${removed.peso} kg (${removed.fecha})?`)) return;
  state.progreso.splice(idx, 1);
  localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
  renderProgress();
  try {
    await postGas({ action: 'deleteProgress', userId: state.currentUserId, data: removed });
    toast('Pesaje eliminado ✓');
  } catch { toast('Eliminado (en cola offline)'); }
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
        <span class="text-xs font-bold text-sky-400">Estudio Clínico</span>
        <div class="flex items-center gap-2">
          <span class="text-xs text-muted tabular-nums">${l.fecha}</span>
          <button onclick="window.app.deleteLab(${idx})" class="pressable w-6 h-6 rounded-full card-soft text-muted hover:text-rose-500 flex items-center justify-center text-xs" title="Borrar estudio">✕</button>
        </div>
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
  try {
    await postGas({ action: 'saveLab', userId: state.currentUserId, data: entry });
    toast('Estudios guardados ✓');
  } catch { toast('Guardado en cola offline'); }
}

async function deleteLab(idx) {
  const removed = state.labs[idx];
  if (!removed || !confirm(`¿Borrar estudio del ${removed.fecha}?`)) return;
  state.labs.splice(idx, 1);
  localStorage.setItem(uKey('labs'), JSON.stringify(state.labs));
  renderLabs();
  try {
    await postGas({ action: 'deleteLab', userId: state.currentUserId, data: removed });
    toast('Estudio eliminado ✓');
  } catch { toast('Eliminado (en cola offline)'); }
}

// --- SETTINGS ---
function openSettings() {
  const u = getCurrentUser();
  document.getElementById('profName').value = u.name;
  document.getElementById('profPin').value = u.pin;
  document.getElementById('profKcal').value = u.kcalGoal;
  document.getElementById('profWater').value = u.waterGoal;
  document.getElementById('profGoalWeight').value = u.goalWeight;
  document.getElementById('profTheme').value = u.theme || 'dark';
  const fs = u.fontSize || 'compact';
  document.getElementById('profFont').value = fs;
  renderFontScaleButtons(fs);
  document.getElementById('gasUrlInput').value = state.gasUrl;
  document.getElementById('settingsModal').classList.remove('hidden'); pushNavState({ modal: 'settings' });
}
function closeSettings() { document.getElementById('settingsModal').classList.add('hidden'); }

async function saveSettings() {
  const u = getCurrentUser();
  const newPin = document.getElementById('profPin').value.trim();
  if (!/^\d{4}$/.test(newPin)) return toast('El PIN debe ser de 4 números');

  u.name = document.getElementById('profName').value.trim() || u.name;
  u.pin = newPin;
  u.kcalGoal = Number(document.getElementById('profKcal').value) || 2000;
  u.waterGoal = Number(document.getElementById('profWater').value) || 3000;
  u.goalWeight = Number(document.getElementById('profGoalWeight').value) || u.goalWeight;
  u.theme = document.getElementById('profTheme').value;
  u.fontSize = document.getElementById('profFont').value || 'compact';

  state.gasUrl = document.getElementById('gasUrlInput').value.trim() || DEFAULT_GAS_URL;
  localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
  localStorage.setItem('nutri_gas_url', state.gasUrl);

  applyAppearance(u.theme, u.fontSize);
  document.getElementById('activeUserBadge').textContent = u.name;
  document.getElementById('sidebarUserName').textContent = u.name;
  document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;
  closeSettings();
  renderHoy(); renderMeals(); renderProgress();

  try {
    await postGas({ action: 'updateUser', userId: u.id, data: u });
    toast('Perfil actualizado ✓');
  } catch { toast('Perfil guardado en cola offline'); }
}

async function syncFromServer(force) {
  if (!state.gasUrl || !state.currentUserId) return;
  if (!force && state.pendingWrites > 0) return;

  // 1. Subir primero cualquier cambio pendiente offline para jamás sobrescribirlo
  if (state.offlineQueue.length > 0) {
    const flushed = await flushOfflineQueue();
    if (!flushed) return;
  }

  if (force) updateSyncBadge('Sincronizando...');

  try {
    const vParam = (!force && state.syncVersion) ? `&v=${encodeURIComponent(state.syncVersion)}` : '';
    const fParam = force ? '&force=1' : '';
    const res = await fetch(`${state.gasUrl}?userId=${encodeURIComponent(state.currentUserId)}${vParam}${fParam}`);
    const data = await res.json();

    if (data.status === 'ok') {
      if (data.version) state.syncVersion = String(data.version);
      if (data.unchanged) {
        updateSyncBadge();
        return;
      }

      if (data.users && data.users.length) {
        const prefs = {};
        state.users.forEach(u => { prefs[u.id] = { theme: u.theme, fontSize: u.fontSize }; });
        state.users = data.users.map(u => ({ ...u, ...(prefs[u.id] || { theme: 'dark', fontSize: 'compact' }) }));
        localStorage.setItem('nutri_users_v8', JSON.stringify(state.users));
      }
      if (data.diarioHist) state.diarioHist = data.diarioHist;
      if (data.hoy && !state.diarioHist.some(d => d.fecha === data.hoy.fecha)) {
        state.diarioHist.push(data.hoy);
      }
      state.hoy = getHoyForDate(state.selectedDate);

      if (Array.isArray(data.mealsHist)) {
        state.mealsHist = data.mealsHist;
      } else if (Array.isArray(data.mealsToday)) {
        state.mealsHist = data.mealsToday;
      }
      state.mealsToday = getMealsForDate(state.selectedDate);

      state.progreso = data.progreso || [];
      state.escaneos = data.escaneos || [];
      if (data.customRecipes) state.customRecipes = data.customRecipes;
      if (data.labs) state.labs = data.labs;
      if (data.shoppingState && Array.isArray(data.shoppingState.items)) {
        state.shoppingItems = data.shoppingState.items;
        if (data.shoppingState.budget) state.superBudget = Number(data.shoppingState.budget);
        localStorage.setItem('nutri_shopping_v8', JSON.stringify(state.shoppingItems));
        localStorage.setItem('nutri_super_budget', String(state.superBudget));
      }

      localStorage.setItem(uKey('hoy'), JSON.stringify(getHoyForDate(getLocalDateStr(0))));
      localStorage.setItem(uKey('diario_hist'), JSON.stringify(state.diarioHist));
      persistMealsLocal();
      localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
      localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos));
      localStorage.setItem('nutri_custom_recipes', JSON.stringify(state.customRecipes));
      localStorage.setItem(uKey('labs'), JSON.stringify(state.labs));

      const u = getCurrentUser();
      document.getElementById('activeUserBadge').textContent = u.name;
      document.getElementById('sidebarUserName').textContent = u.name;
      document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;

      markAllTabsDirty();
      renderActiveTabIfNeeded(true);
      updateSyncBadge();
    }
  } catch {
    updateSyncBadge(state.offlineQueue.length ? `Pendiente (${state.offlineQueue.length})` : 'Local');
  }
}

async function manualSync() {
  if (!state.currentUserId) return;
  toast('Sincronizando datos...');
  await syncFromServer(true);
  toast('Datos actualizados ✓');
}

let isSyncing = false;

async function autoSyncSafe() {
  if (!state.currentUserId || isSyncing || state.pendingWrites > 0 || document.visibilityState !== 'visible') return;
  const tag = document.activeElement ? document.activeElement.tagName : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  isSyncing = true;
  try {
    await syncFromServer();
  } finally {
    isSyncing = false;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') autoSyncSafe();
});
window.addEventListener('focus', autoSyncSafe);
window.addEventListener('online', autoSyncSafe);
setInterval(autoSyncSafe, 30000);

window.app = {
  selectLoginUser, backToUsers, pressPin, backspacePin, logoutUser,
  toggleQuickTheme, previewFontSize, switchTab, switchSubTab, openRescueModal, closeRescueModal, setRescueTab,
  printDoctorReport, addWater, toggleHabit, setInflamacion, toggleTransito,
  openMealSheet, closeMealSheet, switchMealModalTab, renderMealRecipePicker, pickRecipeForMeal,
  estimateMealWithAI, quickSaveMealWithAI, toggleManualMealFields, dismissGuide, addMealManual, quickLogRecipeByIdx, removeMealLocal,
  openRecipeDetailByIdx, closeRecipeDetail,
  generateWeeklyReport, setScanMode, handleImageSelected, retryLastScan, setRecipeCat,
  toggleMenuRecipe, buildShoppingFromMenu, openChefModal, closeChefModal,
  generateAiRecipe, savePendingAiRecipe, setSemaforoCat, renderSemaforo,
  updateBudget, updateItemPrice, toggleShop, removeShopItem, addCustomShopItem,
  resetShopping, saveShoppingLog, setActiveChart, saveWeight, saveLab,
  openSettings, closeSettings, saveSettings, manualSync,
  changeSelectedDate, jumpToToday, scaleAiMeal, confirmAiMeal,
  openEditMealModal, closeEditMealModal, scaleEditMeal, saveEditedMeal,
  scaleScanResult, saveScanToHoy, deleteWeight, deleteLab
};

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
applyAppearance('dark', 'compact');
renderUserSelect();
