const STORAGE_KEY = 'stunden-zv31-2-pwa-v2';
const LEGACY_KEYS = ['stunden-zv31-2-pwa-v1', 'bka_v3'];

const DEFAULT_STATE = {
  accounts: { da1: 10.25, da2: 2.65, url: 31, meh: 10, ft: 38 },
  settings: { urlaubTotal: 27, appTitle: 'Stunden · ZV31-2' },
  history: [],
  days: {},
  da1months: [],
  annualCredits: []
};

const MONTHS_DE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];

const HOLIDAYS_2026 = {
  '2026-01-01':'Neujahr',
  '2026-04-03':'Karfreitag',
  '2026-04-05':'Ostersonntag',
  '2026-04-06':'Ostermontag',
  '2026-05-01':'Tag der Arbeit',
  '2026-05-14':'Christi Himmelfahrt',
  '2026-05-24':'Pfingstsonntag',
  '2026-05-25':'Pfingstmontag',
  '2026-06-04':'Fronleichnam',
  '2026-10-03':'Tag der Deutschen Einheit',
  '2026-10-31':'Reformationstag',
  '2026-11-01':'Allerheiligen',
  '2026-12-25':'1. Weihnachtstag',
  '2026-12-26':'2. Weihnachtstag'
};

const BASE_PLAN = {
  '2026-01-03':{t:'spaet'},'2026-01-04':{t:'fn'},'2026-01-07':{t:'spaet'},'2026-01-08':{t:'fn'},'2026-01-11':{t:'spaet'},'2026-01-12':{t:'fn'},'2026-01-15':{t:'spaet'},'2026-01-16':{t:'fn'},'2026-01-19':{t:'spaet'},'2026-01-20':{t:'fn'},'2026-01-23':{t:'spaet'},'2026-01-24':{t:'fn'},'2026-01-27':{t:'spaet'},'2026-01-28':{t:'fn'},'2026-01-31':{t:'spaet'},
  '2026-02-01':{t:'fn'},'2026-02-04':{t:'spaet'},'2026-02-05':{t:'fn'},'2026-02-08':{t:'spaet'},'2026-02-09':{t:'fn'},'2026-02-12':{t:'spaet'},'2026-02-13':{t:'fn'},'2026-02-16':{t:'spaet'},'2026-02-17':{t:'fn'},'2026-02-20':{t:'spaet'},'2026-02-21':{t:'fn'},'2026-02-24':{t:'spaet'},'2026-02-25':{t:'fn'},'2026-02-28':{t:'spaet'},
  '2026-03-01':{t:'fn'},'2026-03-04':{t:'spaet'},'2026-03-05':{t:'fn'},'2026-03-08':{t:'spaet'},'2026-03-09':{t:'fn'},'2026-03-12':{t:'spaet'},'2026-03-13':{t:'fn'},'2026-03-16':{t:'spaet'},'2026-03-17':{t:'fn'},'2026-03-20':{t:'spaet'},'2026-03-21':{t:'fn'},'2026-03-24':{t:'spaet'},'2026-03-25':{t:'fn'},'2026-03-28':{t:'spaet'},'2026-03-29':{t:'fn'},
  '2026-04-01':{t:'spaet'},'2026-04-02':{t:'fn'},'2026-04-05':{t:'feiertag',n:'Ostersonntag · Spät +8h'},'2026-04-06':{t:'feiertag',n:'Ostermontag · F/N +10h'},'2026-04-09':{t:'spaet'},'2026-04-10':{t:'fn'},'2026-04-13':{t:'spaet'},'2026-04-14':{t:'fn'},'2026-04-17':{t:'spaet'},'2026-04-18':{t:'fn'},'2026-04-21':{t:'spaet'},'2026-04-22':{t:'fn'},'2026-04-25':{t:'spaet'},'2026-04-26':{t:'fn'},'2026-04-29':{t:'spaet'},'2026-04-30':{t:'fn'},
  '2026-05-03':{t:'spaet'},'2026-05-04':{t:'fn'},'2026-05-07':{t:'spaet'},'2026-05-08':{t:'fn'},'2026-05-11':{t:'spaet'},'2026-05-12':{t:'fn'},'2026-05-15':{t:'spaet'},'2026-05-16':{t:'fn'},'2026-05-19':{t:'spaet'},'2026-05-20':{t:'fn'},'2026-05-23':{t:'spaet'},'2026-05-24':{t:'feiertag',n:'Pfingstsonntag · F/N +10h'},'2026-05-27':{t:'spaet'},'2026-05-28':{t:'fn'},'2026-05-31':{t:'spaet'},
  '2026-06-01':{t:'fn'},'2026-06-04':{t:'feiertag',n:'Fronleichnam · Spät +8h'},'2026-06-05':{t:'fn'},'2026-06-08':{t:'spaet'},'2026-06-09':{t:'fn'},'2026-06-12':{t:'spaet'},'2026-06-13':{t:'fn'},'2026-06-16':{t:'spaet'},'2026-06-17':{t:'fn'},'2026-06-20':{t:'spaet'},'2026-06-21':{t:'fn'},'2026-06-24':{t:'spaet'},'2026-06-25':{t:'fn'},'2026-06-28':{t:'spaet'},'2026-06-29':{t:'fn'},
  '2026-07-02':{t:'spaet'},'2026-07-03':{t:'fn'},'2026-07-06':{t:'spaet'},'2026-07-07':{t:'fn'},'2026-07-10':{t:'spaet'},'2026-07-11':{t:'fn'},'2026-07-14':{t:'spaet'},'2026-07-15':{t:'fn'},'2026-07-18':{t:'spaet'},'2026-07-19':{t:'fn'},'2026-07-22':{t:'spaet'},'2026-07-23':{t:'fn'},'2026-07-26':{t:'spaet'},'2026-07-27':{t:'fn'},'2026-07-30':{t:'spaet'},'2026-07-31':{t:'fn'},
  '2026-08-03':{t:'spaet'},'2026-08-04':{t:'fn'},'2026-08-07':{t:'spaet'},'2026-08-08':{t:'fn'},'2026-08-11':{t:'spaet'},'2026-08-12':{t:'fn'},'2026-08-15':{t:'spaet'},'2026-08-16':{t:'fn'},'2026-08-19':{t:'spaet'},'2026-08-20':{t:'fn'},'2026-08-23':{t:'spaet'},'2026-08-24':{t:'fn'},'2026-08-27':{t:'spaet'},'2026-08-28':{t:'fn'},'2026-08-31':{t:'spaet'},
  '2026-09-01':{t:'fn'},'2026-09-04':{t:'spaet'},'2026-09-05':{t:'fn'},'2026-09-08':{t:'spaet'},'2026-09-09':{t:'fn'},'2026-09-12':{t:'spaet'},'2026-09-13':{t:'fn'},'2026-09-16':{t:'spaet'},'2026-09-17':{t:'fn'},'2026-09-20':{t:'spaet'},'2026-09-21':{t:'fn'},'2026-09-24':{t:'spaet'},'2026-09-25':{t:'fn'},'2026-09-28':{t:'spaet'},'2026-09-29':{t:'fn'},
  '2026-10-02':{t:'spaet'},'2026-10-03':{t:'feiertag',n:'Tag d. Einheit · F/N +10h'},'2026-10-06':{t:'spaet'},'2026-10-07':{t:'fn'},'2026-10-10':{t:'spaet'},'2026-10-11':{t:'fn'},'2026-10-14':{t:'spaet'},'2026-10-15':{t:'fn'},'2026-10-18':{t:'spaet'},'2026-10-19':{t:'fn'},'2026-10-22':{t:'spaet'},'2026-10-23':{t:'fn'},'2026-10-26':{t:'spaet'},'2026-10-27':{t:'fn'},'2026-10-30':{t:'spaet'},'2026-10-31':{t:'feiertag',n:'Reformationstag · F/N +10h'},
  '2026-11-03':{t:'spaet'},'2026-11-04':{t:'fn'},'2026-11-07':{t:'spaet'},'2026-11-08':{t:'fn'},'2026-11-11':{t:'spaet'},'2026-11-12':{t:'fn'},'2026-11-15':{t:'spaet'},'2026-11-16':{t:'fn'},'2026-11-19':{t:'spaet'},'2026-11-20':{t:'fn'},'2026-11-23':{t:'spaet'},'2026-11-24':{t:'fn'},'2026-11-27':{t:'spaet'},'2026-11-28':{t:'fn'},
  '2026-12-01':{t:'spaet'},'2026-12-02':{t:'fn'},'2026-12-05':{t:'spaet'},'2026-12-06':{t:'fn'},'2026-12-09':{t:'spaet'},'2026-12-10':{t:'fn'},'2026-12-13':{t:'spaet'},'2026-12-14':{t:'fn'},'2026-12-17':{t:'spaet'},'2026-12-18':{t:'fn'},'2026-12-21':{t:'spaet'},'2026-12-22':{t:'fn'},'2026-12-25':{t:'feiertag',n:'1. Weihnachtstag · Spät +8h'},'2026-12-26':{t:'feiertag',n:'2. Weihnachtstag · F/N +10h'},'2026-12-29':{t:'spaet'},'2026-12-30':{t:'fn'}
};

const DAY_TYPES = {
  spaet: { label: 'Spät', className: 't-spaet', short: 'S' },
  fn: { label: 'Früh+Nacht', className: 't-fn', short: 'F/N' },
  frei: { label: 'Frei', className: 't-frei', short: '' },
  urlaub: { label: 'Urlaub', className: 't-urlaub', short: 'Url' },
  krank: { label: 'Krank', className: 't-krank', short: 'Kr' },
  lehrgang: { label: 'Lehrgang', className: 't-lehrgang', short: 'Lhr' },
  beton: { label: 'Beton-Abbau', className: 't-beton', short: 'Btn' },
  wunsch: { label: 'Wunsch', className: 't-wunsch', short: '?' },
  feiertag: { label: 'Feiertag', className: 't-feiertag', short: '🎉' }
};

const QUICK_ACTIONS = {
  spaet: { konto: 'da2', wert: 10 / 60, sign: '+', label: 'Spät-Schicht', icon: '🌆' },
  fn: { konto: 'da2', wert: 20 / 60, sign: '+', label: 'Früh+Nacht', icon: '🌅🌙' },
  turn: { konto: 'da2', wert: 0.5, sign: '+', label: 'Ganzer Turn (Spät+F/N)', icon: '🔄' },
  urlaub: { konto: 'url', wert: 1, sign: '-', label: 'Urlaub', icon: '🌴' },
  ft_spaet: { konto: 'ft', wert: 8, sign: '+', label: 'Feiertag Spät (+8h)', icon: '🎉🌆' },
  ft_fn: { konto: 'ft', wert: 10, sign: '+', label: 'Feiertag Früh+Nacht (+10h)', icon: '🎉🌅' },
  ft_nacht: { konto: 'ft', wert: 6, sign: '+', label: 'Feiertag Nacht ab 0h (+6h)', icon: '🎉🌙' },
  mehrarbeit: { konto: 'meh', wert: null, sign: '+', label: 'Mehrarbeit', icon: '⚡' },
  lehrgang: { konto: 'da2', wert: null, sign: '+', label: 'Lehrgang DA2', icon: '📚' },
  beton: { konto: 'da1', wert: 8, sign: '-', label: 'Beton Abbau (8h)', icon: '🔶' }
};

let state = loadState();
let selectedKonto = 'da1';
let selectedPM = '+';
let currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedDateKey = null;
let selectedDayType = 'frei';
let deferredInstallPrompt = null;

function fallbackClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return normalizeState(JSON.parse(raw));
    } catch {}
  }
  for (const key of LEGACY_KEYS) {
    const legacy = localStorage.getItem(key);
    if (!legacy) continue;
    try {
      const parsed = JSON.parse(legacy);
      return normalizeState(parsed);
    } catch {}
  }
  return fallbackClone(DEFAULT_STATE);
}

function normalizeState(parsed) {
  const s = fallbackClone(DEFAULT_STATE);
  if (parsed.accounts || parsed.konto) s.accounts = { ...s.accounts, ...(parsed.accounts || parsed.konto || {}) };
  if (parsed.settings) s.settings = { ...s.settings, ...parsed.settings };
  if (typeof parsed.uJ === 'number') s.settings.urlaubTotal = parsed.uJ;
  if (typeof parsed.settings?.appTitle === 'string') s.settings.appTitle = parsed.settings.appTitle;
  s.history = Array.isArray(parsed.history) ? parsed.history : Array.isArray(parsed.buchungen) ? parsed.buchungen.map(mapLegacyBooking) : [];
  s.days = parsed.days && typeof parsed.days === 'object' ? parsed.days : parsed.kalTage && typeof parsed.kalTage === 'object' ? remapLegacyDays(parsed.kalTage) : {};
  s.da1months = Array.isArray(parsed.da1months) ? parsed.da1months : [];
  s.annualCredits = Array.isArray(parsed.annualCredits) ? parsed.annualCredits : Array.isArray(parsed.jgutschriften) ? parsed.jgutschriften.map(mapLegacyCredit) : [];
  return s;
}

function mapLegacyBooking(entry) {
  return {
    id: entry.id || crypto.randomUUID(),
    konto: entry.konto,
    amount: entry.sign === '-' ? -Math.abs(Number(entry.wert || 0)) : Math.abs(Number(entry.wert || 0)),
    note: entry.label || 'Buchung',
    source: 'Import',
    icon: entry.icon || '⏱️',
    createdAt: entry.createdAt || new Date().toISOString()
  };
}

function remapLegacyDays(days) {
  const out = {};
  Object.entries(days).forEach(([key, value]) => {
    out[key] = { type: value.t, note: value.n };
  });
  return out;
}

function mapLegacyCredit(entry) {
  return {
    date: entry.datum,
    amount: Number(entry.wert || 0),
    konto: entry.konto,
    label: entry.label || 'Gutschrift',
    applied: Boolean(entry.applied)
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function fmt(value, konto = 'h') {
  const decimals = konto === 'url' ? (Number.isInteger(Number(value)) ? 0 : 1) : 2;
  return Number(value || 0).toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function parseNum(value) {
  const cleaned = String(value ?? '').trim().replace(/\s/g, '').replace(',', '.').replace(/[^0-9.-]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function prettyDate(date) {
  return new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}

function prettyDateLong(date) {
  return new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: '2-digit', month: 'long' }).format(date);
}

function currentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function addHistoryEntry({ konto, amount, note, source, icon }) {
  state.history.unshift({
    id: crypto.randomUUID(),
    konto,
    amount,
    note,
    source,
    icon,
    createdAt: new Date().toISOString()
  });
  if (state.history.length > 200) state.history = state.history.slice(0, 200);
}

function applyBooking({ konto, amount, note, source, icon }, show = true) {
  state.accounts[konto] = Number((state.accounts[konto] + amount).toFixed(2));
  addHistoryEntry({ konto, amount, note, source, icon });
  saveState();
  renderAll();
  if (show) showToast(`${note} gebucht`);
}

function removeBooking(id) {
  const index = state.history.findIndex((entry) => entry.id === id);
  if (index === -1) return;
  const entry = state.history[index];
  state.accounts[entry.konto] = Number((state.accounts[entry.konto] - entry.amount).toFixed(2));
  state.history.splice(index, 1);
  saveState();
  renderAll();
  showToast('Buchung gelöscht');
}

function applyAutomaticUpdates() {
  const monthNow = currentMonthKey();
  state.da1months.forEach((entry) => {
    if (entry.month < monthNow && !entry.applied) {
      state.accounts.da1 = Number((state.accounts.da1 + Number(entry.value || 0)).toFixed(2));
      entry.applied = true;
    }
  });
  const today = dateKey(new Date());
  state.annualCredits.forEach((entry) => {
    if (entry.date <= today && !entry.applied) {
      const amount = Number(entry.amount || 0);
      state.accounts[entry.konto] = Number((state.accounts[entry.konto] + amount).toFixed(2));
      addHistoryEntry({ konto: entry.konto, amount, note: `🎁 ${entry.label} (auto)`, source: 'Automatik', icon: '🎁' });
      entry.applied = true;
    }
  });
  saveState();
}

function initHeader() {
  document.getElementById('hdrDate').textContent = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'short' }).format(new Date());
  document.querySelector('.hdr h1').textContent = state.settings.appTitle;
  document.title = state.settings.appTitle;
  document.getElementById('appTitle').value = state.settings.appTitle;
  document.getElementById('urlaubTotal').value = state.settings.urlaubTotal;
}

function getNextHolidayLabel() {
  const today = dateKey(new Date());
  const keys = Object.keys(HOLIDAYS_2026).filter((d) => d >= today).sort();
  const next = keys[0];
  if (!next) return '–';
  const d = new Date(`${next}T12:00:00`);
  return `${new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'short' }).format(d)} · ${HOLIDAYS_2026[next]}`;
}

function renderAccounts() {
  document.getElementById('vDA1').textContent = fmt(state.accounts.da1, 'da1');
  document.getElementById('vDA2').textContent = fmt(state.accounts.da2, 'da2');
  document.getElementById('vUrl').textContent = fmt(state.accounts.url, 'url');
  document.getElementById('vMeh').textContent = fmt(state.accounts.meh, 'meh');
  document.getElementById('vFt').textContent = fmt(state.accounts.ft, 'ft');
  const total = Math.max(1, Number(state.settings.urlaubTotal || 1));
  const pct = Math.max(0, Math.min(100, (state.accounts.url / total) * 100));
  const fill = document.getElementById('urlFill');
  fill.style.width = `${pct}%`;
  fill.style.background = pct < 20 ? 'var(--rd)' : pct < 40 ? 'var(--or)' : 'var(--gn)';
  document.getElementById('naechFt').textContent = getNextHolidayLabel();

  document.getElementById('setDA1').value = state.accounts.da1;
  document.getElementById('setDA2').value = state.accounts.da2;
  document.getElementById('setUrl').value = state.accounts.url;
  document.getElementById('setMeh').value = state.accounts.meh;
  document.getElementById('setFt').value = state.accounts.ft;

  const now = new Date();
  const janToMar = now.getMonth() <= 2;
  const warn = document.getElementById('warnEl');
  if (janToMar && state.accounts.da1 > 40) {
    warn.innerHTML = '⚠️ <strong>Achtung!</strong> Dein DA1-Konto ist über 40h — Stunden könnten am 31. März verfallen. Bitte Beton-Abbau planen.';
    warn.classList.add('show');
  } else {
    warn.classList.remove('show');
    warn.textContent = '';
  }
}

function historyMarkup(entry) {
  const pos = entry.amount >= 0;
  const unit = entry.konto === 'url' ? 'T' : 'h';
  return `
    <div class="vi">
      <div class="vi-icon">${entry.icon || '⏱️'}</div>
      <div class="vi-info">
        <div class="vi-titel">${entry.note}</div>
        <div class="vi-datum">${prettyDate(new Date(entry.createdAt))} · ${entry.source} · ${(entry.konto || '').toUpperCase()}</div>
      </div>
      <div class="vi-wert ${pos ? 'pos' : 'neg'}">${pos ? '+' : '−'}${fmt(Math.abs(entry.amount), entry.konto)}${unit}</div>
      <button class="vi-del" data-del-id="${entry.id}" title="Löschen">×</button>
    </div>
  `;
}

function renderHistory() {
  const preview = document.getElementById('verlaufPreview');
  const full = document.getElementById('verlaufFull');
  if (!state.history.length) {
    const empty = '<div class="empty">Noch keine Buchungen vorhanden</div>';
    preview.innerHTML = empty;
    full.innerHTML = empty;
    return;
  }
  preview.innerHTML = state.history.slice(0, 20).map(historyMarkup).join('');
  full.innerHTML = state.history.map(historyMarkup).join('');
  document.querySelectorAll('[data-del-id]').forEach((btn) => {
    btn.onclick = () => removeBooking(btn.dataset.delId);
  });
}

function setSelectedKonto(konto) {
  selectedKonto = konto;
  document.querySelectorAll('.kw').forEach((btn) => btn.classList.toggle('sel', btn.dataset.konto === konto));
  document.getElementById('manUnit').textContent = konto === 'url' ? 'T' : 'h';
}

function setSelectedPM(pm) {
  selectedPM = pm;
  document.querySelectorAll('.pm-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.pm === pm));
}

function handleManualBooking() {
  const amount = parseNum(document.getElementById('manStd').value);
  const note = document.getElementById('manNotiz').value.trim() || 'Manuelle Buchung';
  if (!selectedKonto || !Number.isFinite(amount) || amount <= 0) {
    showToast('Bitte Konto und Wert eingeben');
    return;
  }
  const signed = selectedPM === '+' ? amount : -amount;
  applyBooking({
    konto: selectedKonto,
    amount: signed,
    note,
    source: 'Manuell',
    icon: selectedPM === '+' ? '➕' : '➖'
  });
  document.getElementById('manStd').value = '';
  document.getElementById('manNotiz').value = '';
}

function handleQuickAction(type) {
  const action = QUICK_ACTIONS[type];
  if (!action) return;
  if (action.wert === null) {
    setSelectedKonto(action.konto);
    setSelectedPM(action.sign);
    document.getElementById('manNotiz').value = action.label;
    document.getElementById('manStd').focus();
    showToast('Bitte Stunden eingeben und buchen');
    return;
  }
  const amount = action.sign === '+' ? action.wert : -action.wert;
  applyBooking({ konto: action.konto, amount, note: action.label, source: 'Schnellbuchung', icon: action.icon });
}

function bindHomeControls() {
  document.querySelectorAll('[data-quick]').forEach((btn) => btn.onclick = () => handleQuickAction(btn.dataset.quick));
  document.querySelectorAll('.kw').forEach((btn) => btn.onclick = () => setSelectedKonto(btn.dataset.konto));
  document.querySelectorAll('.pm-btn').forEach((btn) => btn.onclick = () => setSelectedPM(btn.dataset.pm));
  document.getElementById('btnMan').onclick = handleManualBooking;
}

function effectiveDayEntry(key) {
  if (state.days[key]) return { ...state.days[key] };
  if (BASE_PLAN[key]) return { type: BASE_PLAN[key].t, note: BASE_PLAN[key].n || '' };
  if (HOLIDAYS_2026[key]) return { type: 'feiertag', note: HOLIDAYS_2026[key] };
  return { type: 'frei', note: '' };
}

function buildDayCell(day, otherMonth) {
  const key = dateKey(day);
  const entry = effectiveDayEntry(key);
  const today = key === dateKey(new Date());
  const type = DAY_TYPES[entry.type] || DAY_TYPES.frei;
  return `
    <button class="cd ${otherMonth ? 'oth' : ''} ${today ? 'tod' : ''} ${type.className}" data-date-key="${key}">
      <div class="dn">${day.getDate()}</div>
      <div class="tag-typ">${type.short}</div>
    </button>
  `;
}

function renderMonthStats() {
  const y = currentMonth.getFullYear();
  const m = currentMonth.getMonth();
  let spaet = 0, fn = 0, urlaub = 0, krank = 0;
  const dim = new Date(y, m + 1, 0).getDate();
  for (let d = 1; d <= dim; d++) {
    const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const type = effectiveDayEntry(key).type;
    if (type === 'spaet') spaet++;
    if (type === 'fn') fn++;
    if (type === 'urlaub') urlaub++;
    if (type === 'krank') krank++;
  }
  document.getElementById('mStat').innerHTML = [
    ['Spät', spaet, '#93c5fd'],
    ['F/N', fn, '#bfdbfe'],
    ['Urlaub', urlaub, '#fdba74'],
    ['Krank', krank, '#86efac']
  ].map(([label, count, color]) => `<div class="ms-pill"><span style="color:${color}">${label}</span>: ${count}</div>`).join('');
}

function renderCalendar() {
  const title = `${MONTHS_DE[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;
  document.getElementById('mTit').textContent = title;
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startOffset = (first.getDay() + 6) % 7;
  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(buildDayCell(new Date(year, month, 1 - (startOffset - i)), true));
  }
  for (let day = 1; day <= last.getDate(); day++) {
    cells.push(buildDayCell(new Date(year, month, day), false));
  }
  while (cells.length % 7 !== 0) {
    cells.push(buildDayCell(new Date(year, month + 1, cells.length - (startOffset + last.getDate()) + 1), true));
  }
  document.getElementById('calGrid').innerHTML = cells.join('');
  document.querySelectorAll('.cd').forEach((cell) => cell.onclick = () => openDayModal(cell.dataset.dateKey));
  renderMonthStats();
}

function renderTypeButtons() {
  const grid = document.getElementById('typGrid');
  grid.innerHTML = Object.entries(DAY_TYPES).map(([key, value]) => `
    <button class="tb ${value.className} ${selectedDayType === key ? 'sel' : ''}" data-type="${key}">${value.label}</button>
  `).join('');
  grid.querySelectorAll('[data-type]').forEach((btn) => btn.onclick = () => {
    selectedDayType = btn.dataset.type;
    renderTypeButtons();
  });
}

function openDayModal(key) {
  selectedDateKey = key;
  const entry = effectiveDayEntry(key);
  selectedDayType = entry.type;
  const holiday = HOLIDAYS_2026[key];
  document.getElementById('modalDate').textContent = prettyDateLong(new Date(`${key}T12:00:00`)) + (holiday ? ` · 🎉 ${holiday}` : '');
  document.getElementById('dayNote').value = entry.note || '';
  renderTypeButtons();
  document.getElementById('modalBg').classList.add('open');
}

function closeDayModal() {
  document.getElementById('modalBg').classList.remove('open');
}

function saveDayEntry() {
  if (!selectedDateKey) return;
  const previous = effectiveDayEntry(selectedDateKey).type;
  if (previous === 'urlaub' && selectedDayType !== 'urlaub') state.accounts.url = Number((state.accounts.url + 1).toFixed(0));
  if (selectedDayType === 'urlaub' && previous !== 'urlaub') state.accounts.url = Number((state.accounts.url - 1).toFixed(0));
  state.days[selectedDateKey] = { type: selectedDayType, note: document.getElementById('dayNote').value.trim() || '' };
  saveState();
  renderAll();
  closeDayModal();
  showToast(selectedDayType === 'urlaub' ? `Urlaub eingetragen · Resturlaub: ${state.accounts.url} Tage` : 'Tag gespeichert');
}

function resetDayEntry() {
  if (!selectedDateKey) return;
  const existing = state.days[selectedDateKey];
  if (existing?.type === 'urlaub') state.accounts.url = Number((state.accounts.url + 1).toFixed(0));
  delete state.days[selectedDateKey];
  saveState();
  renderAll();
  closeDayModal();
  showToast('Tag zurückgesetzt');
}

function bindCalendarControls() {
  document.getElementById('prevMonth').onclick = () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    renderCalendar();
  };
  document.getElementById('nextMonth').onclick = () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    renderCalendar();
  };
  document.getElementById('goToday').onclick = () => {
    currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    renderCalendar();
  };
  document.getElementById('saveDayBtn').onclick = saveDayEntry;
  document.getElementById('resetDayBtn').onclick = resetDayEntry;
  document.getElementById('modalBg').onclick = (event) => {
    if (event.target.id === 'modalBg') closeDayModal();
  };
}

function switchPage(page) {
  document.querySelectorAll('.page').forEach((el) => el.classList.toggle('active', el.id === `pg-${page}`));
  document.querySelectorAll('.bn').forEach((el) => el.classList.toggle('active', el.dataset.page === page));
  if (page === 'einst') {
    renderDa1List();
    renderAnnualCredits();
  }
}

function bindNav() {
  document.querySelectorAll('.bn').forEach((btn) => btn.onclick = () => switchPage(btn.dataset.page));
}

function renderDa1List() {
  const el = document.getElementById('da1List');
  if (!state.da1months.length) {
    el.innerHTML = '<div class="empty">Noch keine DA1-Monate gespeichert</div>';
    return;
  }
  const cur = currentMonthKey();
  el.innerHTML = state.da1months.map((entry, index) => {
    const past = entry.month < cur || entry.applied;
    const color = Number(entry.value) < 0 ? 'var(--rd)' : past ? 'var(--ac)' : 'var(--mu)';
    return `
      <div class="setting-list-item">
        <div>
          <div class="item-title">${monthLabel(entry.month)}</div>
          <div class="item-sub">Monatsgutschrift</div>
        </div>
        <div class="item-right" style="color:${color}">${Number(entry.value) >= 0 ? '+' : ''}${fmt(entry.value)}h ${past ? '✓' : '⏳'}</div>
        <button class="vi-del" data-da1-del="${index}">×</button>
      </div>
    `;
  }).join('');
  document.querySelectorAll('[data-da1-del]').forEach((btn) => btn.onclick = () => deleteDa1Month(Number(btn.dataset.da1Del)));
}

function monthLabel(ym) {
  const [year, month] = ym.split('-');
  return `${MONTHS_DE[Number(month) - 1]} ${year}`;
}

function saveDa1Month() {
  const month = document.getElementById('da1Sel').value;
  const value = parseNum(document.getElementById('da1Val').value);
  if (!month || !Number.isFinite(value)) {
    showToast('Bitte Monat und Stunden eingeben');
    return;
  }
  state.da1months = state.da1months.filter((entry) => entry.month !== month);
  state.da1months.push({ month, value, applied: false });
  state.da1months.sort((a, b) => a.month.localeCompare(b.month));
  applyAutomaticUpdates();
  renderAll();
  document.getElementById('da1Val').value = '';
  renderDa1List();
  showToast('DA1-Monat gespeichert');
}

function deleteDa1Month(index) {
  const entry = state.da1months[index];
  if (!entry) return;
  if (entry.applied) state.accounts.da1 = Number((state.accounts.da1 - Number(entry.value || 0)).toFixed(2));
  state.da1months.splice(index, 1);
  saveState();
  renderAll();
  renderDa1List();
  showToast('DA1-Monat gelöscht');
}

function renderAnnualCredits() {
  const el = document.getElementById('jgList');
  if (!state.annualCredits.length) {
    el.innerHTML = '<div class="empty">Noch keine Gutschriften gespeichert</div>';
    return;
  }
  const today = dateKey(new Date());
  const accountNames = { da1: 'DA1', da2: 'DA2', meh: 'Mehr.', ft: 'FT' };
  el.innerHTML = state.annualCredits.map((entry, index) => {
    const col = entry.date <= today ? 'var(--gn)' : 'var(--mu)';
    return `
      <div class="setting-list-item">
        <div>
          <div class="item-title">${entry.label}</div>
          <div class="item-sub">${prettyDate(new Date(`${entry.date}T12:00:00`))} · ${accountNames[entry.konto] || entry.konto}</div>
        </div>
        <div class="item-right" style="color:${col}">+${fmt(entry.amount)}h ${entry.applied ? '✓' : '⏳'}</div>
        <button class="vi-del" data-jg-del="${index}">×</button>
      </div>
    `;
  }).join('');
  document.querySelectorAll('[data-jg-del]').forEach((btn) => btn.onclick = () => deleteAnnualCredit(Number(btn.dataset.jgDel)));
}

function saveAnnualCredit() {
  const date = document.getElementById('jgDat').value;
  const amount = parseNum(document.getElementById('jgVal').value);
  const konto = document.getElementById('jgKonto').value;
  const label = document.getElementById('jgNotiz').value.trim() || 'Gutschrift';
  if (!date || !Number.isFinite(amount) || amount <= 0) {
    showToast('Bitte Datum und Stunden eingeben');
    return;
  }
  state.annualCredits.push({ date, amount, konto, label, applied: false });
  state.annualCredits.sort((a, b) => a.date.localeCompare(b.date));
  applyAutomaticUpdates();
  renderAll();
  renderAnnualCredits();
  document.getElementById('jgDat').value = '';
  document.getElementById('jgVal').value = '';
  document.getElementById('jgNotiz').value = '';
  showToast('Gutschrift gespeichert');
}

function deleteAnnualCredit(index) {
  const entry = state.annualCredits[index];
  if (!entry) return;
  if (entry.applied) state.accounts[entry.konto] = Number((state.accounts[entry.konto] - Number(entry.amount || 0)).toFixed(2));
  state.annualCredits.splice(index, 1);
  saveState();
  renderAll();
  renderAnnualCredits();
  showToast('Gutschrift gelöscht');
}

function saveSettings() {
  const title = document.getElementById('appTitle').value.trim() || DEFAULT_STATE.settings.appTitle;
  const total = Number(document.getElementById('urlaubTotal').value || DEFAULT_STATE.settings.urlaubTotal);
  state.settings.appTitle = title;
  state.settings.urlaubTotal = total;
  saveState();
  renderAll();
  showToast('Grundeinstellungen gespeichert');
}

function saveAccounts() {
  state.accounts.da1 = Number(document.getElementById('setDA1').value || 0);
  state.accounts.da2 = Number(document.getElementById('setDA2').value || 0);
  state.accounts.url = Number(document.getElementById('setUrl').value || 0);
  state.accounts.meh = Number(document.getElementById('setMeh').value || 0);
  state.accounts.ft = Number(document.getElementById('setFt').value || 0);
  saveState();
  renderAll();
  showToast('Kontostände gespeichert');
}

function exportState() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'stunden-backup.json';
  link.click();
  URL.revokeObjectURL(url);
  showToast('Export gestartet');
}

function importState(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = normalizeState(JSON.parse(String(reader.result || '{}')));
      applyAutomaticUpdates();
      saveState();
      renderAll();
      renderDa1List();
      renderAnnualCredits();
      showToast('Import erfolgreich');
    } catch {
      showToast('Import fehlgeschlagen');
    }
  };
  reader.readAsText(file);
}

function clearHistory() {
  if (!window.confirm('Alle Buchungen löschen?')) return;
  state.history = [];
  saveState();
  renderAll();
  showToast('Verlauf gelöscht');
}

function resetAll() {
  if (!window.confirm('Alle Daten wirklich zurücksetzen?')) return;
  state = fallbackClone(DEFAULT_STATE);
  saveState();
  applyAutomaticUpdates();
  renderAll();
  renderDa1List();
  renderAnnualCredits();
  setSelectedKonto('da1');
  setSelectedPM('+');
  showToast('Alle Daten wurden zurückgesetzt');
}

function bindSettings() {
  document.getElementById('saveSettings').onclick = saveSettings;
  document.getElementById('saveAccounts').onclick = saveAccounts;
  document.getElementById('saveDA1MBtn').onclick = saveDa1Month;
  document.getElementById('saveJGBtn').onclick = saveAnnualCredit;
  document.getElementById('exportBtn').onclick = exportState;
  document.getElementById('clearHistoryBtn').onclick = clearHistory;
  document.getElementById('resetDemo').onclick = resetAll;
  document.getElementById('importFile').onchange = (event) => {
    const file = event.target.files?.[0];
    if (file) importState(file);
    event.target.value = '';
  };
}

function initInstallPrompt() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (ios && !standalone) document.getElementById('iosTip').classList.remove('hidden');

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    document.getElementById('installBtn').classList.remove('hidden');
  });

  document.getElementById('installBtn').onclick = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('installBtn').classList.add('hidden');
  };

  window.addEventListener('appinstalled', () => {
    showToast('App wurde installiert');
    document.getElementById('installBtn').classList.add('hidden');
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => undefined);
  }
}

function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
}

function renderAll() {
  initHeader();
  renderAccounts();
  renderHistory();
  renderCalendar();
  renderDa1List();
  renderAnnualCredits();
}

function init() {
  applyAutomaticUpdates();
  currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  initHeader();
  setSelectedKonto(selectedKonto);
  setSelectedPM(selectedPM);
  bindHomeControls();
  bindCalendarControls();
  bindNav();
  bindSettings();
  initInstallPrompt();
  registerServiceWorker();
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
