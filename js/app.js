import { DEFAULT_GAS_URL, HABITS, RECIPES, SEMAFORO, SHOPPING_ITEMS } from './data.js';

const state = {
  gasUrl: localStorage.getItem('nutri_gas_url') || DEFAULT_GAS_URL,
  hoy: JSON.parse(localStorage.getItem('nutri_hoy') || 'null') || {
    fecha: new Date().toISOString().slice(0, 10),
    agua: 0,
    fibra: false,
    caminata: false,
    entreno: false,
    ceroAzucar: false
  },
  progreso: JSON.parse(localStorage.getItem('nutri_progreso') || '[]'),
  escaneos: JSON.parse(localStorage.getItem('nutri_escaneos') || '[]'),
  shopping: JSON.parse(localStorage.getItem('nutri_shopping') || '{}'),
  recipeCat: 'Todo',
  semaforoCat: 'ROJO'
};

// --- UI & NAV ---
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
}

function switchSubTab(sub) {
  const isSuper = sub === 'super';
  document.getElementById('sub-super').classList.toggle('hidden', !isSuper);
  document.getElementById('sub-peso').classList.toggle('hidden', isSuper);
  document.getElementById('subBtnSuper').className = `pressable py-2 rounded-xl text-xs font-semibold ${isSuper ? 'bg-[#0070D1] text-white' : 'text-slate-400'}`;
  document.getElementById('subBtnPeso').className = `pressable py-2 rounded-xl text-xs font-semibold ${!isSuper ? 'bg-[#0070D1] text-white' : 'text-slate-400'}`;
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('opacity-0');
  setTimeout(() => t.classList.add('opacity-0'), 2400);
}

// --- HOY (AGUA Y HÁBITOS) ---
function renderHoy() {
  const pct = Math.min(state.hoy.agua / 3000, 1);
  const circ = 263.89;
  document.getElementById('waterRing').style.strokeDashoffset = circ - (circ * pct);
  document.getElementById('waterLiters').textContent = (state.hoy.agua / 1000).toFixed(2) + ' L';

  document.getElementById('habitsList').innerHTML = HABITS.map(h => {
    const done = state.hoy[h.key];
    return `
      <button onclick="window.app.toggleHabit('${h.key}')" class="pressable w-full p-3.5 rounded-2xl flex items-center justify-between text-left transition ${done ? 'bg-emerald-500/15 border border-emerald-500/30' : 'bg-white/5 border border-transparent'}">
        <div>
          <div class="text-sm font-medium ${done ? 'text-emerald-300 line-through' : 'text-white'}">${h.label}</div>
          <div class="text-[11px] text-slate-400">${h.sub}</div>
        </div>
        <div class="w-6 h-6 rounded-full flex items-center justify-center ${done ? 'bg-emerald-500 text-slate-950' : 'border border-slate-600'}">
          ${done ? '✓' : ''}
        </div>
      </button>`;
  }).join('');
}

function addWater(ml) {
  state.hoy.agua = Math.max(0, state.hoy.agua + ml);
  saveHoy();
}

function toggleHabit(key) {
  state.hoy[key] = !state.hoy[key];
  saveHoy();
}

async function saveHoy() {
  localStorage.setItem('nutri_hoy', JSON.stringify(state.hoy));
  renderHoy();
  if (!state.gasUrl) return;
  document.getElementById('syncBadge').textContent = 'Guardando...';
  try {
    await fetch(state.gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'saveDaily', data: state.hoy })
    });
    document.getElementById('syncBadge').textContent = 'Sincronizado ✓';
  } catch {
    document.getElementById('syncBadge').textContent = 'Offline';
  }
}

// --- ESCÁNER IA ---
function handleImageSelected(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (!state.gasUrl) {
    toast('Configura primero la URL de Apps Script (⚙️)');
    openSettings();
    return;
  }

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
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
      const base64 = dataUrl.split(',')[1];

      document.getElementById('scanPreviewImg').src = dataUrl;
      document.getElementById('scanPreviewImg').classList.remove('hidden');
      document.getElementById('scanPlaceholder').classList.add('hidden');
      analyzeWithGemini(base64);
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
      body: JSON.stringify({ action: 'scanLabel', imageBase64: base64, mimeType: 'image/jpeg' })
    });
    const data = await res.json();
    laser.classList.add('hidden');

    if (data.status !== 'ok') {
      toast('Error: ' + (data.message || 'No se pudo analizar'));
      return;
    }
    const r = data.result;
    const colors = {
      VERDE: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
      AMARILLO: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
      ROJO: 'border-rose-500/50 bg-rose-500/10 text-rose-300'
    };
    const badge = colors[r.veredicto] || colors.AMARILLO;

    box.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-bold text-base text-white">${r.producto}</h3>
        <span class="px-3 py-1 rounded-full text-xs font-bold border ${badge}">${r.veredicto}</span>
      </div>
      <p class="text-xs text-slate-200 leading-relaxed">${r.resumen}</p>
      ${r.alertas && r.alertas.length ? `<div class="space-y-1"><p class="text-[11px] font-semibold text-rose-400">Alertas detectadas:</p><div class="flex flex-wrap gap-1.5">${r.alertas.map(a => `<span class="text-[11px] px-2 py-0.5 rounded-lg bg-rose-500/15 text-rose-300">${a}</span>`).join('')}</div></div>` : ''}
      <div class="grid grid-cols-2 gap-2 pt-1 text-[11px]">
        <div class="p-2.5 rounded-xl bg-white/5"><span class="text-slate-400 block">Porción</span><strong class="text-white">${r.porcion}</strong></div>
        <div class="p-2.5 rounded-xl bg-white/5"><span class="text-slate-400 block">Alternativa</span><strong class="text-sky-300">${r.sustituto}</strong></div>
      </div>`;
    box.classList.remove('hidden');

    state.escaneos.unshift({ fecha: 'Ahora', ...r });
    localStorage.setItem('nutri_escaneos', JSON.stringify(state.escaneos.slice(0, 15)));
    renderScanHistory();
  } catch {
    laser.classList.add('hidden');
    toast('Error de conexión con el backend');
  }
}

function renderScanHistory() {
  const el = document.getElementById('scanHistoryList');
  if (!state.escaneos.length) {
    el.innerHTML = '<p class="text-xs text-slate-500 text-center py-4">Aún no hay etiquetas escaneadas.</p>';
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

// --- RECETARIO ---
function setRecipeCat(cat) {
  state.recipeCat = cat;
  renderRecipes();
}

function renderRecipes() {
  const cats = ['Todo', 'Desayuno', 'Comida', 'Cena', 'Salsas'];
  document.getElementById('recipeFilters').innerHTML = cats.map(c => `
    <button onclick="window.app.setRecipeCat('${c}')" class="pressable px-4 py-2 rounded-full text-xs font-semibold shrink-0 ${state.recipeCat === c ? 'bg-[#0070D1] text-white' : 'glass text-slate-300'}">${c}</button>
  `).join('');

  const list = state.recipeCat === 'Todo' ? RECIPES : RECIPES.filter(r => r.cat === state.recipeCat);
  document.getElementById('recipesList').innerHTML = list.map(r => `
    <details class="glass rounded-3xl p-4 group">
      <summary class="list-none flex items-center justify-between cursor-pointer">
        <div>
          <span class="text-[10px] uppercase tracking-wider text-sky-400 font-semibold">${r.cat} · ${r.time}</span>
          <h3 class="text-sm font-bold text-white mt-0.5">${r.title}</h3>
        </div>
        <span class="text-slate-400 text-lg transition-transform group-open:rotate-45">+</span>
      </summary>
      <div class="mt-3 pt-3 border-t border-white/10 space-y-3 text-xs">
        <div>
          <p class="font-semibold text-slate-300 mb-1">Ingredientes:</p>
          <ul class="list-disc pl-4 space-y-0.5 text-slate-400">${r.ing.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div>
          <p class="font-semibold text-slate-300 mb-1">Preparación:</p>
          <ol class="list-decimal pl-4 space-y-1 text-slate-300">${r.steps.map(x => `<li>${x}</li>`).join('')}</ol>
        </div>
      </div>
    </details>`).join('');
}

// --- SEMÁFORO ---
function setSemaforoCat(cat) {
  state.semaforoCat = cat;
  renderSemaforo();
}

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
  const filtered = SEMAFORO.filter(item =>
    q ? item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) : item.cat === state.semaforoCat
  );
  document.getElementById('semaforoList').innerHTML = filtered.map(i => `
    <div class="glass rounded-2xl p-3.5">
      <div class="text-sm font-semibold text-white">${i.name}</div>
      <div class="text-xs text-slate-400 mt-0.5">${i.desc}</div>
    </div>`).join('');
}

// --- SÚPER Y PROGRESO ---
function renderShopping() {
  document.getElementById('shoppingList').innerHTML = SHOPPING_ITEMS.map((item, idx) => {
    const checked = !!state.shopping[idx];
    return `
      <button onclick="window.app.toggleShop(${idx})" class="pressable w-full glass rounded-2xl p-3.5 flex items-center gap-3 text-left">
        <div class="w-5 h-5 rounded-md flex items-center justify-center text-xs ${checked ? 'bg-sky-500 text-slate-950 font-bold' : 'border border-slate-600'}">${checked ? '✓' : ''}</div>
        <span class="text-xs ${checked ? 'line-through text-slate-500' : 'text-slate-200'}">${item}</span>
      </button>`;
  }).join('');
}

function toggleShop(idx) {
  state.shopping[idx] = !state.shopping[idx];
  localStorage.setItem('nutri_shopping', JSON.stringify(state.shopping));
  renderShopping();
}

function resetShopping() {
  state.shopping = {};
  localStorage.setItem('nutri_shopping', '{}');
  renderShopping();
  toast('Lista del súper reiniciada');
}

function renderProgress() {
  const latest = state.progreso.length ? state.progreso[0].peso : 98.0;
  document.getElementById('currentWeightDisplay').textContent = latest.toFixed(1) + ' kg';
  const pct = Math.max(4, Math.min(100, ((98 - latest) / (98 - 88)) * 100));
  document.getElementById('weightBar').style.width = pct + '%';

  document.getElementById('weightHistory').innerHTML = state.progreso.map(p => `
    <div class="glass rounded-2xl p-3.5 flex justify-between items-center">
      <div>
        <div class="text-sm font-bold">${p.peso} kg ${p.cintura ? `<span class="text-xs font-normal text-slate-400">· ${p.cintura} cm</span>` : ''}</div>
        ${p.notas ? `<div class="text-[11px] text-slate-400">${p.notas}</div>` : ''}
      </div>
      <span class="text-[11px] text-slate-400">${p.fecha}</span>
    </div>`).join('');
}

async function saveWeight() {
  const peso = parseFloat(document.getElementById('inputPeso').value);
  const cintura = parseFloat(document.getElementById('inputCintura').value) || null;
  const notas = document.getElementById('inputNotas').value.trim();
  if (!peso) return toast('Ingresa tu peso en kg');

  const entry = { fecha: new Date().toISOString().slice(0, 10), peso, cintura, notas };
  state.progreso.unshift(entry);
  localStorage.setItem('nutri_progreso', JSON.stringify(state.progreso));
  renderProgress();
  document.getElementById('inputPeso').value = '';
  document.getElementById('inputCintura').value = '';
  document.getElementById('inputNotas').value = '';

  if (state.gasUrl) {
    try {
      await fetch(state.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'saveProgress', data: entry })
      });
      toast('Guardado en Google Sheets ✓');
    } catch {
      toast('Guardado localmente (offline)');
    }
  } else {
    toast('Guardado localmente');
  }
}

// --- SETTINGS & SYNC ---
function openSettings() {
  document.getElementById('gasUrlInput').value = state.gasUrl;
  document.getElementById('settingsModal').classList.remove('hidden');
}

function closeSettings() {
  document.getElementById('settingsModal').classList.add('hidden');
}

function saveSettings() {
  state.gasUrl = document.getElementById('gasUrlInput').value.trim();
  localStorage.setItem('nutri_gas_url', state.gasUrl);
  closeSettings();
  syncFromServer();
}

async function syncFromServer() {
  if (!state.gasUrl) return;
  document.getElementById('syncBadge').textContent = 'Sincronizando...';
  try {
    const res = await fetch(state.gasUrl);
    const data = await res.json();
    if (data.status === 'ok') {
      state.hoy = data.hoy;
      state.progreso = data.progreso;
      state.escaneos = data.escaneos;
      localStorage.setItem('nutri_hoy', JSON.stringify(state.hoy));
      localStorage.setItem('nutri_progreso', JSON.stringify(state.progreso));
      localStorage.setItem('nutri_escaneos', JSON.stringify(state.escaneos));
      renderHoy();
      renderProgress();
      renderScanHistory();
      document.getElementById('syncBadge').textContent = 'Sincronizado ✓';
      toast('Conectado a Google Sheets');
    }
  } catch {
    document.getElementById('syncBadge').textContent = 'Modo Local';
  }
}

// Exponer acciones al HTML
window.app = {
  switchTab,
  switchSubTab,
  addWater,
  toggleHabit,
  handleImageSelected,
  setRecipeCat,
  setSemaforoCat,
  renderSemaforo,
  toggleShop,
  resetShopping,
  saveWeight,
  openSettings,
  closeSettings,
  saveSettings
};

// Inicialización
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
renderHoy();
renderRecipes();
renderSemaforo();
renderShopping();
renderProgress();
renderScanHistory();
syncFromServer();
