import { DEFAULT_GAS_URL, DEFAULT_USERS, HABITS, CATEGORY_THEME, BASE_SHOPPING_CATALOG, RECIPES, SEMAFORO, LAB_REFS } from './data.js';
import { renderLineChart } from './charts.js';

function loadDefaultShopping() {
  return BASE_SHOPPING_CATALOG.map(item => ({ ...item, checked: false }));
}

const state = {
  gasUrl: localStorage.getItem('nutri_gas_url') || DEFAULT_GAS_URL,
  users: JSON.parse(localStorage.getItem('nutri_users') || 'null') || DEFAULT_USERS,
  currentUserId: null,
  selectedLoginUserId: null,
  pinBuffer: '',
  hoy: null,
  diarioHist: [],
  mealsToday: [],
  progreso: [],
  escaneos: [],
  customRecipes: JSON.parse(localStorage.getItem('nutri_custom_recipes') || '[]'),
  labs: [],
  superBudget: Number(localStorage.getItem('nutri_super_budget')) || 950,
  shoppingItems: JSON.parse(localStorage.getItem('nutri_shopping_v4') || 'null') || loadDefaultShopping(),
  selectedMenuIds: JSON.parse(localStorage.getItem('nutri_menu_ids') || '["r1","r6","r12","r16"]'),
  recipeCat: 'Todo',
  semaforoCat: 'ROJO',
  scanMode: 'label',
  activeChart: 'peso',
  pendingAiRecipe: null
};

function uKey(suffix) {
  return `nutri_${state.currentUserId}_${suffix}`;
}

function getCurrentUser() {
  return state.users.find(u => u.id === state.currentUserId) || state.users[0];
}

// --- PANTALLA DE PERFILES + PIN ---
function renderUserSelect() {
  document.getElementById('userCards').innerHTML = state.users.map((u, idx) => `
    <button onclick="window.app.selectLoginUser('${u.id}')" class="pressable glass rounded-3xl p-5 flex flex-col items-center gap-3 border border-white/10 hover:border-sky-500/40">
      <div class="w-16 h-16 rounded-full bg-gradient-to-br ${idx === 0 ? 'from-sky-500 to-blue-600' : 'from-emerald-500 to-teal-600'} flex items-center justify-center text-2xl font-bold text-white shadow-lg">
        ${u.name.charAt(0).toUpperCase()}
      </div>
      <div class="text-center">
        <div class="text-sm font-bold text-white">${u.name}</div>
        <div class="text-[11px] text-slate-400">Meta ${u.kcalGoal} kcal</div>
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
}

function backToUsers() {
  state.pinBuffer = '';
  document.getElementById('pinPadStep').classList.add('hidden');
  document.getElementById('userSelectStep').classList.remove('hidden');
}

function pressPin(digit) {
  if (state.pinBuffer.length >= 4) return;
  state.pinBuffer += String(digit);
  updatePinDots();
  if (state.pinBuffer.length === 4) {
    setTimeout(verifyPin, 120);
  }
}

function backspacePin() {
  state.pinBuffer = state.pinBuffer.slice(0, -1);
  updatePinDots();
}

function updatePinDots() {
  const dots = document.querySelectorAll('#pinDots span');
  dots.forEach((d, i) => {
    d.className = `w-3.5 h-3.5 rounded-full transition-all ${i < state.pinBuffer.length ? 'bg-sky-400 scale-110' : 'bg-white/15'}`;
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
  document.getElementById('lockScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');

  const u = getCurrentUser();
  document.getElementById('activeUserBadge').textContent = u.name;
  document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;

  renderHoy();
  renderMeals();
  renderRecipes();
  renderSemaforo();
  renderShopping();
  renderProgress();
  renderLabs();
  renderScanHistory();
  syncFromServer();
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
  const today = new Date().toISOString().slice(0, 10);
  const savedHoy = JSON.parse(localStorage.getItem(uKey('hoy')) || 'null');
  state.hoy = (savedHoy && savedHoy.fecha === today) ? savedHoy : {
    fecha: today, agua: 0, fibra: false, caminata: false, entreno: false, ceroAzucar: false, inflamacion: 0, transitoOk: false
  };
  state.diarioHist = JSON.parse(localStorage.getItem(uKey('diario_hist')) || '[]');
  const savedMeals = JSON.parse(localStorage.getItem(uKey('meals_today')) || '[]');
  state.mealsToday = savedMeals.filter(m => m.fecha === today);
  state.progreso = JSON.parse(localStorage.getItem(uKey('progreso')) || '[]');
  state.escaneos = JSON.parse(localStorage.getItem(uKey('escaneos')) || '[]');
  state.labs = JSON.parse(localStorage.getItem(uKey('labs')) || '[]');
}

// --- NAV & TOAST ---
function switchTab(tab, title) {
  document.querySelectorAll('.tab-view').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('headerTitle').textContent = title;
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const isTarget = btn.dataset.tab === tab;
    if (btn.dataset.tab !== 'scanner') {
      btn.classList.toggle('text-sky-400', isTarget);
      btn.classList.toggle('text-slate-400', !isTarget);
    }
  });
  if (tab === 'progreso') renderCharts();
}

function switchSubTab(sub) {
  ['super', 'peso', 'labs'].forEach(id => {
    document.getElementById('sub-' + id).classList.toggle('hidden', id !== sub);
    const btn = document.getElementById('subBtn-' + id);
    btn.className = `pressable py-2 rounded-xl text-xs font-semibold ${id === sub ? 'bg-[#0070D1] text-white' : 'text-slate-400'}`;
  });
  if (sub === 'peso') renderCharts();
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('opacity-0');
  setTimeout(() => t.classList.add('opacity-0'), 2500);
}

// --- CONTADOR DE CALORÍAS Y COMIDAS DE HOY ---
function renderMeals() {
  const u = getCurrentUser();
  const totalKcal = state.mealsToday.reduce((a, m) => a + (Number(m.kcal) || 0), 0);
  const totalProt = state.mealsToday.reduce((a, m) => a + (Number(m.prot) || 0), 0);
  const goal = u.kcalGoal || 2000;
  const remaining = goal - totalKcal;
  const pct = Math.min(100, (totalKcal / goal) * 100);

  document.getElementById('kcalConsumed').textContent = totalKcal;
  document.getElementById('kcalGoalText').textContent = `/ ${goal} kcal`;
  document.getElementById('protConsumed').textContent = `${totalProt} g prot`;

  const bar = document.getElementById('kcalBar');
  const remEl = document.getElementById('kcalRemaining');
  bar.style.width = pct + '%';

  if (remaining >= 200) {
    bar.className = 'h-full bg-emerald-400 transition-all duration-500';
    remEl.className = 'text-[11px] font-semibold text-emerald-300';
    remEl.textContent = `Te quedan ${remaining} kcal hoy`;
  } else if (remaining >= 0) {
    bar.className = 'h-full bg-amber-400 transition-all duration-500';
    remEl.className = 'text-[11px] font-semibold text-amber-300';
    remEl.textContent = `Casi en tu límite (quedan ${remaining} kcal)`;
  } else {
    bar.className = 'h-full bg-rose-500 transition-all duration-500';
    remEl.className = 'text-[11px] font-semibold text-rose-400';
    remEl.textContent = `Te pasaste por ${Math.abs(remaining)} kcal`;
  }

  const list = document.getElementById('mealsTodayList');
  if (!state.mealsToday.length) {
    list.innerHTML = '<p class="text-[11px] text-slate-500 text-center py-2">Aún no registras comidas hoy. Agrega arriba o desde Recetas.</p>';
    return;
  }
  list.innerHTML = state.mealsToday.map((m, idx) => `
    <div class="p-2.5 rounded-xl bg-white/5 flex items-center justify-between gap-2 text-xs">
      <div class="min-w-0">
        <div class="font-medium text-white truncate">${m.alimento}</div>
        <div class="text-[10px] text-slate-400">${m.momento} · ${m.hora || ''} · ${m.prot}g prot</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="font-bold text-sky-300">${m.kcal} kcal</span>
        <button onclick="window.app.removeMealLocal(${idx})" class="text-slate-500 hover:text-rose-400 text-xs">✕</button>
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
  btn.textContent = '...';
  btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'estimateMealText', userId: state.currentUserId, text })
    });
    const data = await res.json();
    if (data.status === 'ok' && data.est) {
      input.value = data.est.alimento || text;
      document.getElementById('mealKcalInput').value = data.est.kcal || 0;
      document.getElementById('mealProtInput').value = data.est.prot || 0;
      toast(`IA estimó: ${data.est.kcal} kcal · ${data.est.prot}g prot`);
    } else toast('No se pudo estimar');
  } catch { toast('Error de conexión'); }
  finally { btn.textContent = '✨ IA'; btn.disabled = false; }
}

async function addMealManual() {
  const alimento = document.getElementById('mealNameInput').value.trim();
  const kcal = Number(document.getElementById('mealKcalInput').value) || 0;
  const prot = Number(document.getElementById('mealProtInput').value) || 0;
  const momento = document.getElementById('mealMomentoInput').value;
  if (!alimento || !kcal) return toast('Escribe el alimento y sus calorías (o usa ✨ IA)');

  await pushMealLog({ momento, alimento, kcal, prot });
  document.getElementById('mealNameInput').value = '';
  document.getElementById('mealKcalInput').value = '';
  document.getElementById('mealProtInput').value = '';
}

async function quickLogRecipe(title, cat, kcal, prot, ev) {
  ev.stopPropagation();
  await pushMealLog({ momento: cat, alimento: title, kcal: Number(kcal) || 0, prot: Number(prot) || 0 });
  toast(`+${kcal} kcal agregadas a tu día ✓`);
}

async function pushMealLog(m) {
  const now = new Date();
  const entry = {
    id: 'm_' + Date.now(),
    fecha: now.toISOString().slice(0, 10),
    hora: now.toTimeString().slice(0, 5),
    ...m
  };
  state.mealsToday.unshift(entry);
  localStorage.setItem(uKey('meals_today'), JSON.stringify(state.mealsToday));
  renderMeals();

  if (state.gasUrl) {
    try {
      await fetch(state.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'addMealLog', userId: state.currentUserId, data: entry })
      });
    } catch {}
  }
}

function removeMealLocal(idx) {
  state.mealsToday.splice(idx, 1);
  localStorage.setItem(uKey('meals_today'), JSON.stringify(state.mealsToday));
  renderMeals();
}

// --- HOY (AGUA, HÁBITOS, BITÁCORA Y REPORTE IA) ---
function renderHoy() {
  const u = getCurrentUser();
  const goalWater = u.waterGoal || 3000;
  const pct = Math.min(state.hoy.agua / goalWater, 1);
  const circ = 263.89;
  document.getElementById('waterRing').style.strokeDashoffset = circ - (circ * pct);
  document.getElementById('waterLiters').textContent = (state.hoy.agua / 1000).toFixed(2) + ' L';
  document.getElementById('waterGoalLabel').textContent = `Meta ${(goalWater / 1000).toFixed(1)} L`;

  document.getElementById('habitsList').innerHTML = HABITS.map(h => {
    const done = state.hoy[h.key];
    return `
      <button onclick="window.app.toggleHabit('${h.key}')" class="pressable w-full p-3.5 rounded-2xl flex items-center justify-between text-left transition ${done ? 'bg-emerald-500/15 border border-emerald-500/30' : 'bg-white/5 border border-transparent'}">
        <div>
          <div class="text-sm font-medium ${done ? 'text-emerald-300 line-through' : 'text-white'}">${h.label}</div>
          <div class="text-[11px] text-slate-400">${h.sub}</div>
        </div>
        <div class="w-6 h-6 rounded-full flex items-center justify-center ${done ? 'bg-emerald-500 text-slate-950' : 'border border-slate-600'}">${done ? '✓' : ''}</div>
      </button>`;
  }).join('');

  document.getElementById('inflamacionButtons').innerHTML = [1, 2, 3, 4, 5].map(n => `
    <button onclick="window.app.setInflamacion(${n})" class="pressable flex-1 py-2 rounded-xl text-xs font-bold border ${state.hoy.inflamacion === n ? 'bg-sky-500/25 border-sky-400 text-sky-300' : 'bg-white/5 border-transparent text-slate-400'}">${n}</button>
  `).join('');

  const transitoBtn = document.getElementById('transitoBtn');
  transitoBtn.className = `pressable w-full py-2.5 rounded-xl text-xs font-semibold border ${state.hoy.transitoOk ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-white/5 border-transparent text-slate-300'}`;
  transitoBtn.textContent = state.hoy.transitoOk ? 'Tránsito intestinal hoy: Regular ✓' : 'Marcar tránsito intestinal regular hoy';
}

function addWater(ml) { state.hoy.agua = Math.max(0, state.hoy.agua + ml); saveHoy(); }
function toggleHabit(key) { state.hoy[key] = !state.hoy[key]; saveHoy(); }
function setInflamacion(val) { state.hoy.inflamacion = val; saveHoy(); }
function toggleTransito() { state.hoy.transitoOk = !state.hoy.transitoOk; saveHoy(); }

async function saveHoy() {
  localStorage.setItem(uKey('hoy'), JSON.stringify(state.hoy));
  const idx = state.diarioHist.findIndex(d => d.fecha === state.hoy.fecha);
  if (idx >= 0) state.diarioHist[idx] = { ...state.hoy };
  else state.diarioHist.push({ ...state.hoy });
  state.diarioHist = state.diarioHist.slice(-14);
  localStorage.setItem(uKey('diario_hist'), JSON.stringify(state.diarioHist));
  renderHoy();

  if (!state.gasUrl) return;
  document.getElementById('syncBadge').textContent = 'Guardando...';
  try {
    await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveDaily', userId: state.currentUserId, data: state.hoy })
    });
    document.getElementById('syncBadge').textContent = 'Sincronizado ✓';
  } catch { document.getElementById('syncBadge').textContent = 'Offline'; }
}

async function generateWeeklyReport() {
  if (!state.gasUrl) return toast('Configura la URL de Apps Script');
  const btn = document.getElementById('weeklyReportBtn');
  const box = document.getElementById('weeklyReportBox');
  btn.textContent = 'Analizando tu semana con IA...';
  btn.disabled = true;
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'weeklyReport',
        userId: state.currentUserId,
        userProfile: getCurrentUser(),
        diarioHist: state.diarioHist,
        progreso: state.progreso,
        labs: state.labs
      })
    });
    const data = await res.json();
    if (data.status !== 'ok') throw new Error(data.message);
    const r = data.report;
    box.innerHTML = `
      <div class="flex justify-between items-center">
        <span class="text-xs font-bold uppercase tracking-wider text-sky-400">Consulta Semanal IA</span>
        <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">${r.calificacion}</span>
      </div>
      <p class="text-xs text-slate-200 leading-relaxed">${r.resumen}</p>
      <div class="space-y-1"><p class="text-[11px] font-semibold text-amber-300">Patrones:</p><ul class="list-disc pl-4 text-[11px] text-slate-300">${(r.hallazgos || []).map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="space-y-1"><p class="text-[11px] font-semibold text-emerald-300">Foco próxima semana:</p><ul class="list-disc pl-4 text-[11px] text-slate-200">${(r.planProximaSemana || []).map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    box.classList.remove('hidden');
  } catch { toast('Error generando reporte'); }
  finally { btn.textContent = '🩺 Generar Consulta Semanal IA'; btn.disabled = false; }
}

// --- ESCÁNER IA MULTI-MODO ---
function setScanMode(mode) {
  state.scanMode = mode;
  const hints = {
    label: 'Enfoca la tabla nutrimental o lista de ingredientes del súper.',
    meal: 'Toma foto a tu plato servido para estimar calorías y proteína.',
    menu: 'Toma foto a la carta del restaurante para saber qué pedir.'
  };
  document.getElementById('scanModeHint').textContent = hints[mode];
  ['label', 'meal', 'menu'].forEach(m => {
    document.getElementById('scanMode-' + m).className = `pressable py-2 rounded-xl text-[11px] font-semibold ${m === mode ? 'bg-[#0070D1] text-white' : 'text-slate-400'}`;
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
      const maxDim = 1024;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
      document.getElementById('scanPreviewImg').src = dataUrl;
      document.getElementById('scanPreviewImg').classList.remove('hidden');
      document.getElementById('scanPlaceholder').classList.add('hidden');
      analyzeWithGemini(dataUrl.split(',')[1]);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

async function analyzeWithGemini(base64) {
  const laser = document.getElementById('scanLaser');
  const box = document.getElementById('scanResultBox');
  laser.classList.remove('hidden');
  box.classList.add('hidden');
  try {
    const res = await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'scanImage', userId: state.currentUserId, imageBase64: base64, mimeType: 'image/jpeg', mode: state.scanMode })
    });
    const data = await res.json();
    laser.classList.add('hidden');
    if (data.status !== 'ok') return toast('Error: ' + (data.message || 'No se pudo analizar'));
    const r = data.result;
    const colors = {
      VERDE: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
      AMARILLO: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
      ROJO: 'border-rose-500/50 bg-rose-500/10 text-rose-300'
    };
    box.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-bold text-base text-white">${r.producto}</h3>
        <span class="px-3 py-1 rounded-full text-xs font-bold border ${colors[r.veredicto] || colors.AMARILLO}">${r.veredicto}</span>
      </div>
      <p class="text-xs text-slate-200 leading-relaxed">${r.resumen}</p>
      ${r.alertas && r.alertas.length ? `<div class="flex flex-wrap gap-1.5">${r.alertas.map(a => `<span class="text-[11px] px-2 py-0.5 rounded-lg bg-white/10 text-slate-200">${a}</span>`).join('')}</div>` : ''}
      <div class="grid grid-cols-2 gap-2 pt-1 text-[11px]">
        <div class="p-2.5 rounded-xl bg-white/5"><span class="text-slate-400 block">Porción / Macros</span><strong class="text-white">${r.porcion}</strong></div>
        <div class="p-2.5 rounded-xl bg-white/5"><span class="text-slate-400 block">Alternativa</span><strong class="text-sky-300">${r.sustituto}</strong></div>
      </div>`;
    box.classList.remove('hidden');
    state.escaneos.unshift({ fecha: 'Ahora', modo: state.scanMode, ...r });
    localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos.slice(0, 15)));
    renderScanHistory();
  } catch { laser.classList.add('hidden'); toast('Error de conexión'); }
}

function renderScanHistory() {
  const el = document.getElementById('scanHistoryList');
  if (!state.escaneos.length) {
    el.innerHTML = '<p class="text-xs text-slate-500 text-center py-4">Aún no hay análisis guardados.</p>';
    return;
  }
  el.innerHTML = state.escaneos.map(s => {
    const dot = s.veredicto === 'VERDE' ? 'bg-emerald-400' : s.veredicto === 'ROJO' ? 'bg-rose-500' : 'bg-amber-400';
    return `<div class="glass rounded-2xl p-3.5 flex items-start gap-3">
      <span class="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${dot}"></span>
      <div class="flex-1">
        <div class="flex justify-between"><span class="text-xs font-semibold">${s.producto}</span><span class="text-[10px] text-slate-400">${s.fecha}</span></div>
        <p class="text-[11px] text-slate-400 mt-0.5">${s.resumen}</p>
      </div>
    </div>`;
  }).join('');
}

// --- RECETARIO + CHEF IA ---
function setRecipeCat(cat) { state.recipeCat = cat; renderRecipes(); }
function toggleMenuRecipe(id, ev) {
  ev.stopPropagation();
  const idx = state.selectedMenuIds.indexOf(id);
  if (idx >= 0) state.selectedMenuIds.splice(idx, 1);
  else state.selectedMenuIds.push(id);
  localStorage.setItem('nutri_menu_ids', JSON.stringify(state.selectedMenuIds));
  renderRecipes();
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
  switchTab('progreso', 'Súper y Meta');
  switchSubTab('super');
  toast(`Súper armado (${generated.length} básicos) ✓`);
}

function renderRecipes() {
  const cats = ['Todo', 'Desayuno', 'Comida', 'Cena', 'Salsas'];
  document.getElementById('recipeFilters').innerHTML = cats.map(c => `
    <button onclick="window.app.setRecipeCat('${c}')" class="pressable px-4 py-2 rounded-full text-xs font-semibold shrink-0 ${state.recipeCat === c ? 'bg-[#0070D1] text-white' : 'glass text-slate-300'}">${c}</button>
  `).join('');
  document.getElementById('menuCountBadge').textContent = state.selectedMenuIds.length;

  const all = [...state.customRecipes, ...RECIPES];
  const list = state.recipeCat === 'Todo' ? all : all.filter(r => r.cat === state.recipeCat);

  document.getElementById('recipesList').innerHTML = list.map(r => {
    const theme = CATEGORY_THEME[r.cat] || CATEGORY_THEME.Comida;
    const inMenu = r.id && state.selectedMenuIds.includes(r.id);
    const safeTitle = r.title.replace(/'/g, "\'");
    const visualBanner = r.img
      ? `<div class="relative h-28 w-full overflow-hidden rounded-2xl mb-3"><img src="${r.img}" alt="${r.title}" class="w-full h-full object-cover" /></div>`
      : `<div class="relative h-20 w-full rounded-2xl mb-3 bg-gradient-to-br ${theme.grad} border border-white/5 flex items-center justify-between px-4">
          <div class="space-y-1"><span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/35 ${theme.accent}">${r.tag || r.cat}</span><div class="text-[11px] text-slate-300">${r.time}${r.kcal ? ` · ${r.kcal} kcal` : ''}</div></div>
          <div class="text-4xl">${r.icon || theme.icon}</div>
        </div>`;

    return `
      <details class="glass rounded-3xl p-4">
        <summary class="list-none cursor-pointer">
          ${visualBanner}
          <div class="flex items-center justify-between gap-2">
            <div class="flex-1">
              <span class="text-[10px] uppercase tracking-wider text-sky-400 font-semibold">${r.cat}</span>
              <h3 class="text-sm font-bold text-white leading-snug">${r.title}</h3>
            </div>
            <div class="flex gap-1.5 shrink-0">
              ${r.kcal ? `<button onclick="window.app.quickLogRecipe('${safeTitle}','${r.cat}',${r.kcal},${r.prot},event)" class="pressable px-2 py-1.5 rounded-xl text-[10px] font-bold bg-sky-500/20 border border-sky-400/40 text-sky-300">+ Comí</button>` : ''}
              ${r.id ? `<button onclick="window.app.toggleMenuRecipe('${r.id}',event)" class="pressable px-2 py-1.5 rounded-xl text-[10px] font-bold border ${inMenu ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-white/5 border-white/10 text-slate-300'}">${inMenu ? '✓ Súper' : '+ Súper'}</button>` : ''}
            </div>
          </div>
        </summary>
        <div class="mt-3 pt-3 border-t border-white/10 space-y-2.5 text-xs">
          ${r.kcal ? `<div class="grid grid-cols-3 gap-2 text-center text-[11px]"><div class="p-2 rounded-xl bg-white/5"><span class="text-slate-400 block">Kcal</span><strong>${r.kcal}</strong></div><div class="p-2 rounded-xl bg-white/5"><span class="text-slate-400 block">Prot</span><strong class="text-emerald-300">${r.prot}g</strong></div><div class="p-2 rounded-xl bg-white/5"><span class="text-slate-400 block">Fibra</span><strong class="text-amber-300">${r.fibra}g</strong></div></div>` : ''}
          <div><p class="font-semibold text-slate-300 mb-1">Ingredientes:</p><ul class="list-disc pl-4 text-slate-400">${(r.ing || []).map(x => `<li>${x}</li>`).join('')}</ul></div>
          <div><p class="font-semibold text-slate-300 mb-1">Preparación:</p><ol class="list-decimal pl-4 text-slate-300">${(r.steps || []).map(x => `<li>${x}</li>`).join('')}</ol></div>
        </div>
      </details>`;
  }).join('');
}

function openChefModal() { document.getElementById('chefResult').classList.add('hidden'); document.getElementById('chefModal').classList.remove('hidden'); }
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
    state.pendingAiRecipe = data.recipe;
    const r = data.recipe;
    document.getElementById('chefResult').innerHTML = `
      <div class="p-3.5 rounded-2xl bg-white/5 space-y-2 text-xs">
        <div class="flex justify-between"><strong>${r.title}</strong><span class="text-sky-400 font-semibold">${r.kcal} kcal</span></div>
        <ul class="list-disc pl-4 text-slate-300">${r.ing.map(x => `<li>${x}</li>`).join('')}</ul>
        <button onclick="window.app.savePendingAiRecipe()" class="pressable w-full bg-emerald-500 text-slate-950 font-bold py-2.5 rounded-xl">Guardar en Recetario</button>
      </div>`;
    document.getElementById('chefResult').classList.remove('hidden');
  } catch { toast('Error generando receta'); }
  finally { btn.textContent = 'Generar con IA'; btn.disabled = false; }
}

async function savePendingAiRecipe() {
  if (!state.pendingAiRecipe) return;
  const r = state.pendingAiRecipe;
  state.customRecipes.unshift(r);
  localStorage.setItem('nutri_custom_recipes', JSON.stringify(state.customRecipes));
  renderRecipes(); closeChefModal(); toast('Receta guardada ✓');
  try {
    await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveCustomRecipe', userId: state.currentUserId, recipe: r })
    });
  } catch {}
}

// --- SEMÁFORO ---
function setSemaforoCat(cat) { state.semaforoCat = cat; renderSemaforo(); }
function renderSemaforo() {
  const tabs = [
    { id: 'ROJO', label: 'Evitar', active: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
    { id: 'AMARILLO', label: 'Medir', active: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
    { id: 'VERDE', label: 'Base', active: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' }
  ];
  document.getElementById('semaforoTabs').innerHTML = tabs.map(t => `
    <button onclick="window.app.setSemaforoCat('${t.id}')" class="pressable py-2 rounded-xl text-xs font-semibold border ${state.semaforoCat === t.id ? t.active : 'glass border-transparent text-slate-400'}">${t.label}</button>
  `).join('');
  const q = (document.getElementById('semaforoSearch').value || '').toLowerCase();
  const filtered = SEMAFORO.filter(i => q ? i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) : i.cat === state.semaforoCat);
  document.getElementById('semaforoList').innerHTML = filtered.map(i => `<div class="glass rounded-2xl p-3.5"><div class="text-sm font-semibold text-white">${i.name}</div><div class="text-xs text-slate-400 mt-0.5">${i.desc}</div></div>`).join('');
}

// --- SÚPER + PRECIOS + PRESUPUESTO ---
function saveShoppingLocal() {
  localStorage.setItem('nutri_shopping_v4', JSON.stringify(state.shoppingItems));
  localStorage.setItem('nutri_super_budget', String(state.superBudget));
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
    bar.className = 'h-full bg-emerald-400 transition-all duration-500';
    badge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    badge.textContent = `Viable (Sobran $${diff.toLocaleString('es-MX')})`;
    tip.textContent = 'Tu menú semanal entra cómodo en el presupuesto.';
  } else if (totalEst <= budget) {
    bar.className = 'h-full bg-amber-400 transition-all duration-500';
    badge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30';
    badge.textContent = `Justo (Quedan $${diff.toLocaleString('es-MX')})`;
    tip.textContent = 'Cerca del límite. Comprar verdura/fruta en mercado ahorra ~25%.';
  } else {
    bar.className = 'h-full bg-rose-500 transition-all duration-500';
    badge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30';
    badge.textContent = `Excede por $${Math.abs(diff).toLocaleString('es-MX')}`;
    tip.textContent = 'Tip ahorro: cambia pescado/frutos rojos por pollo, huevo, lentejas y papaya.';
  }
}

function renderShopping() {
  renderShoppingSummaryOnly();
  document.getElementById('shoppingList').innerHTML = state.shoppingItems.map((item, idx) => `
    <div class="glass rounded-2xl p-3 flex items-center gap-2.5">
      <button onclick="window.app.toggleShop(${idx})" class="pressable w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0 ${item.checked ? 'bg-sky-500 text-slate-950 font-bold' : 'border border-slate-600'}">${item.checked ? '✓' : ''}</button>
      <div class="flex-1 min-w-0" onclick="window.app.toggleShop(${idx})">
        <div class="text-xs font-medium truncate ${item.checked ? 'line-through text-slate-500' : 'text-slate-100'}">${item.name}</div>
        <div class="text-[10px] text-slate-400">${item.cat || 'Básico'}</div>
      </div>
      <div class="flex items-center bg-white/5 border border-white/10 rounded-xl px-2 py-1 shrink-0">
        <span class="text-[11px] text-slate-400 mr-1">$</span>
        <input type="number" min="0" value="${item.price}" oninput="window.app.updateItemPrice(${idx}, this.value)" class="w-12 bg-transparent text-xs font-semibold text-right text-white focus:outline-none" />
      </div>
      <button onclick="window.app.removeShopItem(${idx})" class="text-slate-500 hover:text-rose-400 text-xs px-1">✕</button>
    </div>`).join('');
}

async function saveShoppingLog() {
  const total = state.shoppingItems.reduce((a, i) => a + (Number(i.price) || 0), 0);
  try {
    await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveShoppingLog', userId: state.currentUserId, data: { presupuesto: state.superBudget, total, articulos: state.shoppingItems.length, notas: 'Compra semanal' } })
    });
    toast(`Gasto de $${total} guardado en Sheets ✓`);
  } catch { toast('Guardado localmente'); }
}

// --- PROGRESO + GRÁFICAS + LABS ---
function setActiveChart(type) {
  state.activeChart = type;
  ['peso', 'cintura', 'inflamacion'].forEach(t => {
    document.getElementById('chartTab-' + t).className = `pressable flex-1 py-1.5 rounded-lg text-[11px] font-semibold ${t === type ? 'bg-[#0070D1] text-white' : 'text-slate-400'}`;
  });
  renderCharts();
}

function renderCharts() {
  if (state.activeChart === 'peso') {
    const pts = [...state.progreso].reverse().filter(p => p.peso).slice(-10).map(p => ({ label: p.fecha.slice(5), value: p.peso }));
    renderLineChart('mainChart', pts, { color: '#38BDF8', unit: 'kg' });
  } else if (state.activeChart === 'cintura') {
    const pts = [...state.progreso].reverse().filter(p => p.cintura).slice(-10).map(p => ({ label: p.fecha.slice(5), value: p.cintura }));
    renderLineChart('mainChart', pts, { color: '#34D399', unit: 'cm' });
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

  document.getElementById('weightHistory').innerHTML = state.progreso.map(p => `
    <div class="glass rounded-2xl p-3.5 flex justify-between items-center">
      <div><div class="text-sm font-bold">${p.peso} kg ${p.cintura ? `<span class="text-xs font-normal text-slate-400">· ${p.cintura} cm</span>` : ''}</div>${p.notas ? `<div class="text-[11px] text-slate-400">${p.notas}</div>` : ''}</div>
      <span class="text-[11px] text-slate-400">${p.fecha}</span>
    </div>`).join('');
  renderCharts();
}

async function saveWeight() {
  const peso = parseFloat(document.getElementById('inputPeso').value);
  const cintura = parseFloat(document.getElementById('inputCintura').value) || null;
  const notas = document.getElementById('inputNotas').value.trim();
  if (!peso) return toast('Ingresa tu peso en kg');
  const entry = { fecha: new Date().toISOString().slice(0, 10), peso, cintura, notas };
  state.progreso.unshift(entry);
  localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
  renderProgress();
  document.getElementById('inputPeso').value = ''; document.getElementById('inputCintura').value = ''; document.getElementById('inputNotas').value = '';
  try {
    await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveProgress', userId: state.currentUserId, data: entry })
    });
    toast('Guardado en Sheets ✓');
  } catch { toast('Guardado localmente'); }
}

function labStatusBadge(key, val) {
  if (val === null || val === undefined || val === '') return '';
  const ref = LAB_REFS[key];
  if (!ref) return '';
  if (val <= ref.okMax) return '<span class="text-emerald-400">● Normal</span>';
  if (val <= ref.warnMax) return '<span class="text-amber-400">● Límite</span>';
  return '<span class="text-rose-400">● Alto</span>';
}

function renderLabs() {
  const el = document.getElementById('labsHistory');
  if (!state.labs.length) { el.innerHTML = '<p class="text-xs text-slate-500 text-center py-4">Sin estudios registrados aún.</p>'; return; }
  el.innerHTML = state.labs.map(l => `
    <div class="glass rounded-3xl p-4 space-y-2">
      <div class="flex justify-between border-b border-white/10 pb-2"><span class="text-xs font-bold text-sky-400">Estudio Clínico</span><span class="text-xs text-slate-400">${l.fecha}</span></div>
      <div class="grid grid-cols-2 gap-2 text-[11px]">
        ${['glucosa', 'trigliceridos', 'colesterol', 'alt', 'ast', 'hba1c'].map(k => l[k] !== null && l[k] !== '' ? `<div class="p-2 rounded-xl bg-white/5 flex justify-between items-center"><div><span class="text-slate-400 block">${LAB_REFS[k].label.split(' ')[0]}</span><strong class="text-white text-xs">${l[k]}</strong></div><div class="text-[10px]">${labStatusBadge(k, l[k])}</div></div>` : '').join('')}
      </div>
    </div>`).join('');
}

async function saveLab() {
  const entry = {
    fecha: document.getElementById('labFecha').value || new Date().toISOString().slice(0, 10),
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
    await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveLab', userId: state.currentUserId, data: entry })
    });
    toast('Estudios guardados en Sheets ✓');
  } catch { toast('Guardado localmente'); }
}

// --- SETTINGS (PERFIL + PIN + GAS URL) ---
function openSettings() {
  const u = getCurrentUser();
  document.getElementById('profName').value = u.name;
  document.getElementById('profPin').value = u.pin;
  document.getElementById('profKcal').value = u.kcalGoal;
  document.getElementById('profWater').value = u.waterGoal;
  document.getElementById('profGoalWeight').value = u.goalWeight;
  document.getElementById('gasUrlInput').value = state.gasUrl;
  document.getElementById('settingsModal').classList.remove('hidden');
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

  state.gasUrl = document.getElementById('gasUrlInput').value.trim() || DEFAULT_GAS_URL;
  localStorage.setItem('nutri_users', JSON.stringify(state.users));
  localStorage.setItem('nutri_gas_url', state.gasUrl);

  document.getElementById('activeUserBadge').textContent = u.name;
  document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;
  closeSettings();
  renderHoy(); renderMeals(); renderProgress();

  try {
    await fetch(state.gasUrl, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'updateUser', userId: u.id, data: u })
    });
    toast('Perfil y PIN actualizados ✓');
  } catch { toast('Perfil guardado localmente'); }
}

async function syncFromServer() {
  if (!state.gasUrl || !state.currentUserId) return;
  document.getElementById('syncBadge').textContent = 'Sincronizando...';
  try {
    const res = await fetch(`${state.gasUrl}?userId=${encodeURIComponent(state.currentUserId)}`);
    const data = await res.json();
    if (data.status === 'ok') {
      if (data.users && data.users.length) {
        state.users = data.users;
        localStorage.setItem('nutri_users', JSON.stringify(state.users));
      }
      state.hoy = data.hoy;
      if (data.diarioHist) state.diarioHist = data.diarioHist;
      if (data.mealsToday) state.mealsToday = data.mealsToday;
      state.progreso = data.progreso;
      state.escaneos = data.escaneos;
      if (data.customRecipes) state.customRecipes = data.customRecipes;
      if (data.labs) state.labs = data.labs;

      localStorage.setItem(uKey('hoy'), JSON.stringify(state.hoy));
      localStorage.setItem(uKey('diario_hist'), JSON.stringify(state.diarioHist));
      localStorage.setItem(uKey('meals_today'), JSON.stringify(state.mealsToday));
      localStorage.setItem(uKey('progreso'), JSON.stringify(state.progreso));
      localStorage.setItem(uKey('escaneos'), JSON.stringify(state.escaneos));
      localStorage.setItem('nutri_custom_recipes', JSON.stringify(state.customRecipes));
      localStorage.setItem(uKey('labs'), JSON.stringify(state.labs));

      const u = getCurrentUser();
      document.getElementById('activeUserBadge').textContent = u.name;
      document.getElementById('goalWeightDisplay').textContent = `${u.goalWeight.toFixed(1)} kg`;
      renderHoy(); renderMeals(); renderRecipes(); renderProgress(); renderScanHistory(); renderLabs();
      document.getElementById('syncBadge').textContent = 'Sincronizado ✓';
    }
  } catch { document.getElementById('syncBadge').textContent = 'Modo Local'; }
}

window.app = {
  selectLoginUser, backToUsers, pressPin, backspacePin, logoutUser,
  switchTab, switchSubTab, addWater, toggleHabit, setInflamacion, toggleTransito,
  estimateMealWithAI, addMealManual, quickLogRecipe, removeMealLocal,
  generateWeeklyReport, setScanMode, handleImageSelected, setRecipeCat,
  toggleMenuRecipe, buildShoppingFromMenu, openChefModal, closeChefModal,
  generateAiRecipe, savePendingAiRecipe, setSemaforoCat, renderSemaforo,
  updateBudget, updateItemPrice, toggleShop, removeShopItem, addCustomShopItem,
  resetShopping, saveShoppingLog, setActiveChart, saveWeight, saveLab,
  openSettings, closeSettings, saveSettings
};

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
renderUserSelect();
