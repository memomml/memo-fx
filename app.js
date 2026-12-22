// MEMO FX — Institutional Pure-RR Workspace Engine (Zero Emojis, Crisp SVG Icons)
const ICONS = {
  moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  copy: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  chart: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  camera: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
  zoom: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  check: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>',
  bolt: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  note: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  grid: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  cal: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',
  bell: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  spark: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>',
  arrowR: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  trash: '<svg class="ico-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>'
};

const ECON_EVENTS = [
  { time: 'Tue 20:30', ccy: 'USD', impact: 'HIGH', title: 'Core Durable Goods Orders (MoM)', note: 'อาจสะบัด 8–15 เหรียญใน 5 นาที ระวัง SL แคบ' },
  { time: 'Wed 20:30', ccy: 'USD', impact: 'HIGH', title: 'US GDP Final (QoQ) & Initial Jobless Claims', note: 'ตัวเลขแรงงานกระทบ DXY และทองคำโดยตรง' },
  { time: 'Wed 22:00', ccy: 'USD', impact: 'MEDIUM', title: 'CB Consumer Confidence', note: 'ผันผวนปานกลางช่วงต้นตลาดนิวยอร์ก' },
  { time: 'Thu 20:30', ccy: 'USD', impact: 'HIGH', title: 'Core PCE Price Index (MoM / YoY)', note: 'ตัวเลขเงินเฟ้อหลักของ Fed — ห้ามถือไม้ SL แคบชนข่าว' },
  { time: 'Fri 22:00', ccy: 'USD', impact: 'MEDIUM', title: 'Michigan Consumer Sentiment', note: 'ระวังการปิดทำกำไรท้ายสัปดาห์' }
];

const DEFAULT_ALERTS = [
  { id: 1, price: 3633.00, cond: 'ABOVE', note: 'SL Invalidation — โครงสร้างขาลงระยะสั้นเสียทรง', active: true },
  { id: 2, price: 3628.00, cond: 'ABOVE', note: 'Sniper SELL Zone — รอแท่ง 5m/15m ปฏิเสธราคา', active: true },
  { id: 3, price: 3603.00, cond: 'BELOW', note: 'TP 1 (+5R) — แบ่งปิด 50% + เลื่อน SL กันหน้าทุน', active: true },
  { id: 4, price: 3588.00, cond: 'BELOW', note: 'TP 2 (+8R) — แบ่งปิดเพิ่ม 30%', active: true },
  { id: 5, price: 3568.00, cond: 'BELOW', note: 'TP 3 (+12R) — Major Support ปิดทั้งหมด', active: true }
];

const STORAGE_KEY = 'memofx_rr_overrides_v1';
const ALERTS_KEY = 'memofx_alerts_v1';

function loadOverrides() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; } }
function saveOverrides(obj) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch {} }
function loadAlerts() { try { return JSON.parse(localStorage.getItem(ALERTS_KEY) || 'null') || DEFAULT_ALERTS; } catch { return DEFAULT_ALERTS; } }
function saveAlerts(arr) { try { localStorage.setItem(ALERTS_KEY, JSON.stringify(arr)); } catch {} }

function getTrades() {
  const ov = loadOverrides();
  const source = window._LIVE_TRADES || window.TRADES || [];
  return source.map(base => {
    const o = ov[base.id] || {};
    const merged = { ...base, ...o };
    if (o.checklistChecked && base.checklist) {
      merged.checklist = base.checklist.map((c, i) => ({ ...c, checked: !!o.checklistChecked[i] }));
    }
    if (o.hitTPIndex !== undefined) {
      merged.tps = base.tps.map((tp, i) => ({ ...tp, hit: i <= o.hitTPIndex }));
    }
    return merged;
  });
}

/* Real-Time Gold Price Stream + Auto-Sync Journal Data */
let liveGoldPrice = null;
let liveGoldChangePct = null;
let lastAlertFired = {};

function applyLivePrice(price, chgPct) {
  if (!price || isNaN(price)) return;
  const prev = liveGoldPrice;
  liveGoldPrice = Number(price);
  if (chgPct !== undefined && !isNaN(chgPct)) liveGoldChangePct = Number(chgPct);

  const pill = document.getElementById('live-price-pill');
  const priceEl = document.getElementById('live-xau-price');
  const chgEl = document.getElementById('live-xau-chg');
  if (priceEl) priceEl.textContent = fmt(liveGoldPrice);
  if (chgEl && liveGoldChangePct !== null) {
    chgEl.textContent = `${liveGoldChangePct >= 0 ? '+' : ''}${liveGoldChangePct.toFixed(2)}%`;
    chgEl.className = liveGoldChangePct >= 0 ? 'text-blue' : 'text-coral';
  }
  if (pill && prev !== null && liveGoldPrice !== prev) {
    const cls = liveGoldPrice > prev ? 'tick-up' : 'tick-down';
    pill.classList.remove('tick-up', 'tick-down');
    void pill.offsetWidth;
    pill.classList.add(cls);
    setTimeout(() => pill.classList.remove(cls), 450);
  }

  // Update live distance in detail view if open
  const distEl = document.getElementById('live-entry-dist');
  if (distEl && distEl.dataset.entry) {
    const entry = parseFloat(distEl.dataset.entry);
    const diff = liveGoldPrice - entry;
    distEl.textContent = `Live: ${fmt(liveGoldPrice)} (${diff >= 0 ? '+' : ''}${diff.toFixed(2)} pts จาก Entry)`;
  }

  // Check active price alerts in real time
  if (prev !== null) {
    loadAlerts().forEach(a => {
      if (!a.active) return;
      const crossedUp = a.cond === 'ABOVE' && prev < a.price && liveGoldPrice >= a.price;
      const crossedDn = a.cond === 'BELOW' && prev > a.price && liveGoldPrice <= a.price;
      const now = Date.now();
      if ((crossedUp || crossedDn) && (!lastAlertFired[a.id] || now - lastAlertFired[a.id] > 60000)) {
        lastAlertFired[a.id] = now;
        showToast(`ALERT ${fmt(a.price)}: ${a.note}`);
      }
    });
  }
}

function startLivePriceFeed() {
  // 1. Primary: Exact Spot Gold XAU/USD (matches OANDA:XAUUSD) every 8s
  async function pollSpot() {
    try {
      const r = await fetch('https://api.gold-api.com/price/XAU', { cache: 'no-store' });
      if (r.ok) {
        const d = await r.json();
        if (d && d.price) {
          applyLivePrice(Number(d.price));
          return;
        }
      }
    } catch {}
    // Fallback if primary fails
    try {
      const r2 = await fetch('https://data-api.binance.vision/api/v3/ticker/24hr?symbol=PAXGUSDT', { cache: 'no-store' });
      if (r2.ok) {
        const d2 = await r2.json();
        if (d2 && d2.lastPrice) applyLivePrice(parseFloat(d2.lastPrice), parseFloat(d2.priceChangePercent));
      }
    } catch {}
  }

  // 2. Fetch 24h % change badge from Binance public market data CDN
  async function pollChange() {
    try {
      const r = await fetch('https://data-api.binance.vision/api/v3/ticker/24hr?symbol=PAXGUSDT', { cache: 'no-store' });
      if (r.ok) {
        const d = await r.json();
        if (d && d.priceChangePercent) {
          liveGoldChangePct = parseFloat(d.priceChangePercent);
          const chgEl = document.getElementById('live-xau-chg');
          if (chgEl) {
            chgEl.textContent = `${liveGoldChangePct >= 0 ? '+' : ''}${liveGoldChangePct.toFixed(2)}%`;
            chgEl.className = liveGoldChangePct >= 0 ? 'text-blue' : 'text-coral';
          }
        }
      }
    } catch {}
  }

  pollSpot();
  pollChange();
  setInterval(pollSpot, 8000);
  setInterval(pollChange, 30000);
}

let lastSyncedStamp = null;
async function syncJournalRealtime() {
  try {
    const res = await fetch(`./trades.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !Array.isArray(data.trades)) return;
    if (lastSyncedStamp !== null && data.updatedAt !== lastSyncedStamp) {
      window._LIVE_TRADES = data.trades;
      renderAll();
      showToast('อัปเดตข้อมูล Journal ใหม่เรียลไทม์แล้ว');
    } else {
      window._LIVE_TRADES = data.trades;
    }
    lastSyncedStamp = data.updatedAt;
  } catch {}
}

let activeView = 'dashboard';
let lastListView = 'dashboard';
let dashFilter = 'ALL';
let journalFilter = 'ALL';
let econFilter = 'ALL';
let searchQuery = '';

function fmt(n) { return Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = `<span class="status-dot" style="background:var(--blue-bright);"></span><span>${msg}</span>`;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

function statusBadge(s) {
  const m = {
    PENDING: '<span class="badge b-pending"><span class="status-dot" style="background:var(--amber);"></span>PENDING</span>',
    OPEN: '<span class="badge b-pending"><span class="status-dot" style="background:var(--emerald);"></span>OPEN</span>',
    WIN: '<span class="badge b-win"><span class="status-dot" style="background:var(--blue-bright);"></span>WIN</span>',
    LOSS: '<span class="badge b-loss"><span class="status-dot" style="background:var(--coral);"></span>LOSS</span>',
    BE: '<span class="badge b-be"><span class="status-dot" style="background:#94a3b8;"></span>BE</span>',
    CANCELLED: '<span class="badge b-cancel"><span class="status-dot" style="background:#64748b;"></span>CANCELLED</span>'
  };
  return m[s] || s;
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const colors = ['#1d7afc', '#22d3ee', '#f5b942', '#10b981', '#ffffff'];
  const pieces = Array.from({ length: 85 }, () => ({
    x: canvas.width * 0.5 + (Math.random() - 0.5) * 260, y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 14, vy: Math.random() * -14 - 4,
    size: Math.random() * 6 + 4, color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360, vrot: (Math.random() - 0.5) * 12, life: 90
  }));
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      if (p.life <= 0) return;
      alive = true; p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.rot += p.vrot; p.life--;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.globalAlpha = Math.min(1, p.life / 24); ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55); ctx.restore();
    });
    if (alive) requestAnimationFrame(frame); else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  frame();
}

document.addEventListener('mousemove', e => {
  document.querySelectorAll('.card').forEach(card => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

function syncThemeIcon() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.getElementById('theme-toggle').innerHTML = isDark ? ICONS.moon : ICONS.sun;
}
function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  syncThemeIcon();
  showToast(next === 'dark' ? 'Dark Terminal Mode' : 'Clean Light Mode');
}

function switchView(name) {
  activeView = name;
  if (name !== 'detail') lastListView = name;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');

  document.querySelectorAll('.rail-btn').forEach(b => b.classList.remove('active'));
  const navId = name === 'detail' ? 'nav-journal' : `nav-${name}`;
  const navEl = document.getElementById(navId);
  if (navEl) navEl.classList.add('active');

  const labels = {
    dashboard: 'Workspace / <strong>Dashboard</strong>',
    analytics: 'Workspace / <strong>Analytics Pro</strong>',
    journal: 'Workspace / <strong>Journal & Recaps</strong>',
    charts: 'Workspace / <strong>Live Charts</strong>',
    calendar: 'Workspace / <strong>RR & Economic Calendar</strong>',
    backtest: 'Workspace / <strong>Backtesting & Edge Lab</strong>',
    ai: 'Workspace / <strong>MEMO AI Coach</strong>',
    alerts: 'Workspace / <strong>Price Alerts</strong>',
    detail: 'Workspace / Journal / <strong>Trade Recap</strong>'
  };
  document.getElementById('breadcrumb').innerHTML = labels[name] || '';
  if (name === 'charts') {
    const tvFrame = document.getElementById('tv-live-iframe');
    if (tvFrame && tvFrame.getAttribute('src') === 'about:blank' && tvFrame.dataset.src) {
      tvFrame.setAttribute('src', tvFrame.dataset.src);
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function goBack() { switchView(lastListView || 'dashboard'); }

/* Ticker */
function renderTicker() {
  const trades = getTrades();
  const latest = trades[trades.length - 1];
  const closed = trades.filter(t => ['WIN', 'LOSS', 'BE'].includes(t.status));
  const netRR = closed.reduce((s, t) => s + (Number(t.resultRR) || 0), 0);
  const items = [
    `<span class="ticker-item"><span class="pulse-dot"></span><strong style="color:var(--text);">MEMO FX LIVE</strong></span>`,
    `<span class="ticker-item">PAIR: <strong class="text-amber">OANDA:XAUUSD</strong></span>`,
    latest ? `<span class="ticker-item">SETUP #${latest.id}: <strong class="${latest.side === 'SELL' ? 'text-coral' : 'text-blue'}">${latest.side} ${fmt(latest.entry)}</strong> (SL ${fmt(latest.sl)})</span>` : '',
    latest ? `<span class="ticker-item">TARGET RR: <strong class="text-cyan">1 : ${latest.maxRR}</strong></span>` : '',
    `<span class="ticker-item">NET RR: <strong class="${netRR >= 0 ? 'text-blue' : 'text-coral'}">${netRR >= 0 ? '+' : ''}${netRR.toFixed(2)} R</strong></span>`,
    `<span class="ticker-item">MODE: <strong class="text-blue">PURE RR · NO CAPITAL</strong></span>`
  ].filter(Boolean).join('');
  document.getElementById('ticker-track').innerHTML = items + items;
}

/* 12-Month Strip */
function renderMonthStrip() {
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const trades = getTrades();
  document.getElementById('month-strip').innerHTML = months.map((m, idx) => {
    const mm = String(idx + 1).padStart(2, '0');
    const list = trades.filter(t => t.date.slice(5, 7) === mm);
    const closed = list.filter(t => t.resultRR !== null);
    const rr = closed.reduce((s, t) => s + (Number(t.resultRR) || 0), 0);
    const isCur = idx === 11;
    const valTxt = closed.length ? `${rr >= 0 ? '+' : ''}${rr.toFixed(1)}R` : list.length ? 'Pending' : '—';
    const valCls = closed.length ? (rr >= 0 ? 'text-blue' : 'text-coral') : list.length ? 'text-amber' : 'text-dim';
    return `
      <div class="m-cell ${isCur ? 'active-m' : ''}">
        <div class="m-name mono">${m}</div>
        <div class="m-val mono ${valCls}">${valTxt}</div>
        <div class="m-cnt">${list.length} trades</div>
      </div>
    `;
  }).join('');
}

/* KPIs */
function renderKPIs() {
  const trades = getTrades();
  const closed = trades.filter(t => ['WIN', 'LOSS', 'BE'].includes(t.status));
  const wins = closed.filter(t => t.status === 'WIN').length;
  const losses = closed.filter(t => t.status === 'LOSS').length;
  const bes = closed.filter(t => t.status === 'BE').length;
  const pending = trades.filter(t => ['PENDING', 'OPEN'].includes(t.status)).length;
  const netRR = closed.reduce((s, t) => s + (Number(t.resultRR) || 0), 0);
  const avgRR = closed.length ? (netRR / closed.length) : null;
  const bestMaxRR = trades.length ? Math.max(...trades.map(t => t.maxRR || 0)) : 0;

  document.getElementById('kpi-row').innerHTML = `
    <div class="card kpi-card">
      <div class="card-sub">Net Return (Pure RR)</div>
      <div class="kpi-val mono ${netRR > 0 ? 'text-blue' : netRR < 0 ? 'text-coral' : ''}">${netRR >= 0 ? '+' : ''}${netRR.toFixed(2)} R</div>
      <div class="kpi-meta"><span>เก็บผลเป็น R ล้วน ไม่มีทุน</span></div>
    </div>
    <div class="card kpi-card">
      <div class="card-sub">Trade Count</div>
      <div class="kpi-val mono">${trades.length}</div>
      <div class="kpi-meta"><span class="text-blue">${wins}W</span> · <span class="text-coral">${losses}L</span> · <span>${bes}BE</span> · <span class="text-amber">${pending} Pending</span></div>
    </div>
    <div class="card kpi-card">
      <div class="card-sub">Expectancy / Avg RR</div>
      <div class="kpi-val mono ${avgRR > 0 ? 'text-cyan' : avgRR < 0 ? 'text-coral' : ''}">${avgRR === null ? '—' : (avgRR >= 0 ? '+' : '') + avgRR.toFixed(2) + ' R'}</div>
      <div class="kpi-meta"><span>ค่าเฉลี่ย R ต่อออเดอร์ที่ปิดแล้ว</span></div>
    </div>
    <div class="card kpi-card">
      <div class="card-sub">Top Sniper Setup RR</div>
      <div class="kpi-val mono text-blue">1 : ${bestMaxRR}</div>
      <div class="kpi-meta"><span>SL แคบตามโครงสร้าง · TP 3 ระดับ</span></div>
    </div>
  `;
}

/* Curve */
function renderCurve() {
  const trades = getTrades();
  const closed = trades.filter(t => ['WIN', 'LOSS', 'BE'].includes(t.status));
  const box = document.getElementById('curve-canvas');
  document.getElementById('curve-status').textContent = `${closed.length} Closed`;
  if (!closed.length) {
    box.innerHTML = `
      <div style="text-align:center;color:var(--text-muted);font-size:12.5px;">
        <div class="ico-chip" style="width:36px;height:36px;margin:0 auto 8px;">${ICONS.chart}</div>
        <div>รอปิดออเดอร์ไม้ #1 เพื่อเริ่มวาดเส้น Cumulative R Curve</div>
        <div style="font-size:11px;color:var(--text-dim);margin-top:4px;">คลิกเข้าไปในไม้ #1 เพื่อทดลองอัปเดตผลดูได้</div>
      </div>`;
    return;
  }
  const pts = [0]; let sum = 0;
  closed.forEach(t => { sum += (Number(t.resultRR) || 0); pts.push(sum); });
  const W = 540, H = 165, pad = 22;
  const minV = Math.min(0, ...pts), maxV = Math.max(1, ...pts), rng = (maxV - minV) || 1;
  const coords = pts.map((v, i) => [pad + (i / (pts.length - 1)) * (W - pad * 2), H - pad - ((v - minV) / rng) * (H - pad * 2), v]);
  const lineD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${coords[coords.length - 1][0].toFixed(1)} ${H - pad} L ${coords[0][0].toFixed(1)} ${H - pad} Z`;
  const zeroY = H - pad - ((0 - minV) / rng) * (H - pad * 2);
  const col = sum >= 0 ? '#3b93ff' : '#f05a3e';
  box.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%">
      <defs><linearGradient id="twGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${col}" stop-opacity="0.38"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
      <line x1="${pad}" y1="${zeroY}" x2="${W - pad}" y2="${zeroY}" stroke="#293c63" stroke-dasharray="4 4"/>
      <path d="${areaD}" fill="url(#twGrad)"/>
      <path d="${lineD}" fill="none" stroke="${col}" stroke-width="2.8" stroke-linecap="round"/>
      ${coords.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#fff" stroke="${col}" stroke-width="2.2"><title>${c[2].toFixed(2)}R</title></circle>`).join('')}
    </svg>`;
}

/* Gauge & Streak */
function renderGaugeAndStreak() {
  const trades = getTrades();
  const closed = trades.filter(t => ['WIN', 'LOSS', 'BE'].includes(t.status));
  const wins = closed.filter(t => t.status === 'WIN');
  const losses = closed.filter(t => t.status === 'LOSS');
  const wr = closed.length ? (wins.length / closed.length) * 100 : 0;
  const arcLen = 201, dashOffset = arcLen - (arcLen * (wr / 100));

  document.getElementById('gauge-wrap').innerHTML = `
    <svg width="176" height="110" viewBox="0 0 176 110">
      <defs><linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1d7afc"/><stop offset="100%" stop-color="#22d3ee"/></linearGradient></defs>
      <path d="M 24 92 A 64 64 0 0 1 152 92" fill="none" stroke="rgba(41,60,99,0.6)" stroke-width="12" stroke-linecap="round"/>
      <path d="M 24 92 A 64 64 0 0 1 152 92" fill="none" stroke="url(#gaugeGrad)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${arcLen}" stroke-dashoffset="${dashOffset.toFixed(1)}" style="transition: stroke-dashoffset 0.7s ease;"/>
      <text x="88" y="77" text-anchor="middle" fill="currentColor" font-size="24" font-weight="800" class="mono">${closed.length ? wr.toFixed(1) + '%' : '—'}</text>
      <text x="88" y="96" text-anchor="middle" fill="#8fa1bc" font-size="11">${closed.length ? `${wins.length}W / ${losses.length}L` : 'รอปิดไม้แรก'}</text>
    </svg>`;

  let curW = 0, bestW = 0, curL = 0, worstL = 0;
  closed.forEach(t => {
    if (t.status === 'WIN') { curW++; bestW = Math.max(bestW, curW); curL = 0; }
    else if (t.status === 'LOSS') { curL++; worstL = Math.max(worstL, curL); curW = 0; }
  });
  const avgWinR = wins.length ? (wins.reduce((s, t) => s + (t.resultRR || 0), 0) / wins.length) : 0;
  const avgLossR = losses.length ? Math.abs(losses.reduce((s, t) => s + (t.resultRR || 0), 0) / losses.length) : 0;
  const totalBar = (avgWinR + avgLossR) || 1;
  const winPct = avgWinR ? (avgWinR / totalBar) * 100 : 50;

  document.getElementById('streak-panel').innerHTML = `
    <div class="streak-grid">
      <div class="streak-pill"><div class="lbl text-blue">Best Win Streak</div><div class="num mono text-blue">${bestW}</div></div>
      <div class="streak-pill"><div class="lbl text-coral">Worst Loss Streak</div><div class="num mono text-coral">${worstL}</div></div>
    </div>
    <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;">
      <span>Avg Win: <strong class="mono text-blue">+${avgWinR.toFixed(1)}R</strong></span>
      <span>Avg Loss: <strong class="mono text-coral">-${avgLossR.toFixed(1)}R</strong></span>
    </div>
    <div class="split-bar">
      <div style="width:${winPct}%;background:linear-gradient(90deg,var(--blue),var(--cyan));transition:width 0.4s;"></div>
      <div style="width:${100 - winPct}%;background:var(--coral);transition:width 0.4s;"></div>
    </div>
    <div style="font-size:11px;color:var(--text-dim);margin-top:8px;">จุดคุ้มทุนสำหรับ RR 1:12 อยู่ที่ Winrate เพียง <strong class="mono text-cyan">7.7%</strong></div>`;
}

/* Session Clock */
function updateClock() {
  const now = new Date();
  const utcH = now.getUTCHours();
  const thTime = now.toLocaleTimeString('th-TH', { timeZone: 'Asia/Bangkok', hour12: false });
  const utcTime = now.toLocaleTimeString('en-GB', { timeZone: 'UTC', hour12: false });
  const clockEl = document.getElementById('live-clock');
  if (clockEl) clockEl.textContent = `TH ${thTime} · UTC ${utcTime}`;

  const sessions = [
    { name: 'SYDNEY', hours: '04:00–13:00 TH', live: utcH >= 21 || utcH < 6 },
    { name: 'TOKYO', hours: '07:00–16:00 TH', live: utcH >= 0 && utcH < 9 },
    { name: 'LONDON', hours: '15:00–00:00 TH', live: utcH >= 8 && utcH < 17 },
    { name: 'NEW YORK', hours: '20:00–05:00 TH', live: utcH >= 13 && utcH < 22 }
  ];
  const grid = document.getElementById('sessions-grid');
  if (grid) {
    grid.innerHTML = sessions.map(s => `
      <div class="sess-card ${s.live ? 'live' : ''}">
        <div class="sess-top">
          <span class="sess-name display">${s.name}</span>
          ${s.live ? '<span class="sess-live-tag"><span class="pulse-dot" style="width:5px;height:5px;"></span>LIVE</span>' : '<span class="sess-off-tag">CLOSED</span>'}
        </div>
        <div class="mono" style="font-size:10.5px;color:var(--text-muted);">${s.hours}</div>
      </div>`).join('');
  }
}

/* Economic Calendar */
function renderEcon() {
  const mini = document.getElementById('dash-econ-mini');
  if (mini) {
    mini.innerHTML = ECON_EVENTS.slice(0, 3).map(e => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid rgba(34,50,84,0.45);gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:600;">${e.title}</div>
          <div class="mono" style="font-size:11px;color:var(--text-muted);">${e.time} TH · ${e.ccy}</div>
        </div>
        <span class="badge ${e.impact === 'HIGH' ? 'b-loss' : 'b-pending'}">${e.impact}</span>
      </div>`).join('');
  }

  const list = econFilter === 'ALL' ? ECON_EVENTS : ECON_EVENTS.filter(e => e.impact === econFilter);
  const tbody = document.getElementById('econ-tbody');
  if (tbody) {
    tbody.innerHTML = list.map(e => `
      <tr>
        <td class="mono">${e.time}</td>
        <td class="mono" style="font-weight:700;">${e.ccy}</td>
        <td><span class="badge ${e.impact === 'HIGH' ? 'b-loss' : 'b-pending'}">${e.impact}</span></td>
        <td style="font-weight:600;">${e.title}</td>
        <td style="font-size:12px;color:var(--text-muted);">${e.note}</td>
      </tr>`).join('');
  }
}

/* Analytics Pro Widgets */
function renderAnalytics() {
  const trades = getTrades();
  const closed = trades.filter(t => t.resultRR !== null);

  // 1. Net Daily RR Bars
  const barsBox = document.getElementById('daily-bars');
  if (!closed.length) {
    barsBox.innerHTML = `<div style="color:var(--text-muted);font-size:12.5px;text-align:center;">รอปิดไม้ #1 เพื่อแสดงแท่ง Net Daily RR</div>`;
  } else {
    const maxAbs = Math.max(1, ...closed.map(t => Math.abs(t.resultRR)));
    const W = 480, H = 155, midY = 95;
    const bw = Math.min(44, (W - 60) / closed.length - 10);
    barsBox.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%">
        <line x1="20" y1="${midY}" x2="${W - 20}" y2="${midY}" stroke="#293c63" stroke-dasharray="4 4"/>
        ${closed.map((t, i) => {
          const x = 35 + i * (bw + 14);
          const h = (Math.abs(t.resultRR) / maxAbs) * 68;
          const y = t.resultRR >= 0 ? midY - h : midY;
          const col = t.resultRR >= 0 ? '#2f8eff' : '#f05a3e';
          return `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(4, h)}" rx="4" fill="${col}"><title>#${t.id}: ${t.resultRR}R</title></rect>
                  <text x="${x + bw / 2}" y="${t.resultRR >= 0 ? y - 5 : y + h + 12}" text-anchor="middle" fill="${col}" font-size="10" class="mono">${t.resultRR > 0 ? '+' : ''}${t.resultRR}R</text>`;
        }).join('')}
      </svg>`;
  }

  // 2. Setup Tags Donut
  const tagMap = {};
  trades.forEach(t => (t.tags || []).forEach(tg => { tagMap[tg] = (tagMap[tg] || 0) + 1; }));
  const entries = Object.entries(tagMap);
  const totalTags = entries.reduce((s, [, v]) => s + v, 0) || 1;
  const palette = ['#1d7afc', '#22d3ee', '#8b5cf6', '#f5b942', '#10b981', '#f05a3e'];
  let offset = 0;
  const circ = 2 * Math.PI * 52;
  document.getElementById('tags-donut').innerHTML = `
    <svg width="146" height="146" viewBox="0 0 146 146">
      ${entries.map(([k, v], i) => {
        const dash = (v / totalTags) * circ;
        const seg = `<circle cx="73" cy="73" r="52" fill="none" stroke="${palette[i % palette.length]}" stroke-width="16" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 73 73)"/>`;
        offset += dash; return seg;
      }).join('')}
      <text x="73" y="70" text-anchor="middle" fill="currentColor" font-size="20" font-weight="800" class="mono">${trades.length}</text>
      <text x="73" y="86" text-anchor="middle" fill="#8fa1bc" font-size="10">SETUPS</text>
    </svg>
    <div style="display:flex;flex-direction:column;gap:7px;min-width:160px;">
      ${entries.map(([k, v], i) => `
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;gap:14px;">
          <span style="display:inline-flex;align-items:center;gap:7px;"><span class="status-dot" style="background:${palette[i % palette.length]};width:8px;height:8px;"></span>${k}</span>
          <strong class="mono">${Math.round((v / totalTags) * 100)}%</strong>
        </div>`).join('')}
    </div>`;

  // 3. Symbol Session Matrix
  const sessList = ['SYDNEY', 'TOKYO', 'LONDON', 'NEW YORK'];
  document.getElementById('session-matrix').innerHTML = `
    <div class="matrix-grid" style="margin-bottom:6px;color:var(--text-dim);font-size:10px;font-weight:700;">
      <div>SYMBOL</div>${sessList.map(s => `<div style="text-align:center;">${s}</div>`).join('')}
    </div>
    <div class="matrix-grid">
      <div class="mono" style="font-weight:700;">XAUUSD</div>
      ${sessList.map(s => {
        const st = trades.filter(t => (t.session || '').toUpperCase() === s);
        if (!st.length) return `<div class="mx-tile mono" style="color:var(--text-dim);">—</div>`;
        const cl = st.filter(t => t.resultRR !== null);
        if (!cl.length) return `<div class="mx-tile pend mono">1:${st[0].maxRR}</div>`;
        const r = cl.reduce((a, b) => a + b.resultRR, 0);
        return `<div class="mx-tile ${r >= 0 ? 'pos' : 'neg'} mono">${r >= 0 ? '+' : ''}${r.toFixed(1)}R</div>`;
      }).join('')}
    </div>`;

  // 4. Trade Frequency Heatmap (Mon–Fri x 12 2-hour buckets)
  const days = ['MON','TUE','WED','THU','FRI'];
  let hm = `<div></div>${Array.from({ length: 12 }, (_, i) => `<div class="mono" style="text-align:center;color:var(--text-dim);font-size:9px;">${String(i * 2).padStart(2, '0')}</div>`).join('')}`;
  days.forEach((d, di) => {
    hm += `<div class="mono" style="color:var(--text-muted);font-weight:600;">${d}</div>`;
    for (let b = 0; b < 12; b++) {
      // Highlight active trade bucket (Tue 22:00 -> di=1, b=11)
      const active = (di === 1 && b === 11) ? 'hm-l3' : '';
      hm += `<div class="hm-cell ${active}" title="${d} ${String(b * 2).padStart(2, '0')}:00"></div>`;
    }
  });
  document.getElementById('freq-heatmap').innerHTML = `<div class="heatmap-grid">${hm}</div>`;

  // 5. Hourly Breakdown Table
  document.getElementById('hourly-tbody').innerHTML = sessList.map(s => {
    const st = trades.filter(t => (t.session || '').toUpperCase() === s);
    const cl = st.filter(t => t.resultRR !== null);
    const r = cl.reduce((a, b) => a + b.resultRR, 0);
    const wr = cl.length ? ((cl.filter(t => t.status === 'WIN').length / cl.length) * 100).toFixed(1) + '%' : '—';
    const exp = cl.length ? (r / cl.length).toFixed(2) + 'R' : '—';
    return `<tr>
      <td class="mono" style="font-weight:700;">${s}</td>
      <td class="mono ${r > 0 ? 'text-blue' : r < 0 ? 'text-coral' : ''}">${cl.length ? (r >= 0 ? '+' : '') + r.toFixed(2) + 'R' : '—'}</td>
      <td class="mono">${wr}</td>
      <td class="mono">${st.length}</td>
      <td class="mono text-cyan">${exp}</td>
    </tr>`;
  }).join('');
}

/* Backtesting / Monte Carlo RR Lab */
function runMonteCarlo() {
  const wr = Number(document.getElementById('sim-wr').value);
  const rr = Number(document.getElementById('sim-rr').value);
  const n = Number(document.getElementById('sim-n').value);
  document.getElementById('sim-wr-val').textContent = `${wr}%`;
  document.getElementById('sim-rr-val').textContent = `1 : ${rr}`;
  document.getElementById('sim-n-val').textContent = `${n} ไม้`;

  const exp = (wr / 100) * rr - (1 - wr / 100) * 1;
  const be = (1 / (1 + rr)) * 100;

  // Simulate 5 random RR paths
  const paths = [];
  for (let p = 0; p < 5; p++) {
    const arr = [0]; let cur = 0;
    for (let i = 0; i < n; i++) {
      cur += (Math.random() * 100 < wr) ? rr : -1;
      arr.push(cur);
    }
    paths.push(arr);
  }
  const avgEnd = paths.reduce((s, a) => s + a[a.length - 1], 0) / paths.length;

  document.getElementById('sim-stats').innerHTML = `
    <div class="sim-pill"><span>Expectancy / ไม้</span><strong class="mono ${exp >= 0 ? 'text-blue' : 'text-coral'}">${exp >= 0 ? '+' : ''}${exp.toFixed(2)}R</strong></div>
    <div class="sim-pill"><span>จุดคุ้มทุน (Breakeven)</span><strong class="mono text-amber">${be.toFixed(1)}%</strong></div>
    <div class="sim-pill"><span>คาดการณ์เฉลี่ย (${n} ไม้)</span><strong class="mono ${exp * n >= 0 ? 'text-cyan' : 'text-coral'}">${exp * n >= 0 ? '+' : ''}${(exp * n).toFixed(1)}R</strong></div>
    <div class="sim-pill"><span>ค่าเฉลี่ยผลสุ่ม 5 เส้น</span><strong class="mono ${avgEnd >= 0 ? 'text-emerald' : 'text-coral'}">${avgEnd >= 0 ? '+' : ''}${avgEnd.toFixed(1)}R</strong></div>`;

  const allVals = paths.flat();
  const minV = Math.min(0, ...allVals), maxV = Math.max(2, ...allVals), rng = (maxV - minV) || 1;
  const W = 760, H = 215, pad = 22;
  const zeroY = H - pad - ((0 - minV) / rng) * (H - pad * 2);
  const colors = ['#2f8eff', '#22d3ee', '#8b5cf6', '#10b981', '#f5b942'];

  document.getElementById('mc-canvas').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%">
      <line x1="${pad}" y1="${zeroY}" x2="${W - pad}" y2="${zeroY}" stroke="#293c63" stroke-dasharray="4 4"/>
      ${paths.map((arr, pi) => {
        const d = arr.map((v, i) => {
          const x = pad + (i / (arr.length - 1)) * (W - pad * 2);
          const y = H - pad - ((v - minV) / rng) * (H - pad * 2);
          return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ');
        return `<path d="${d}" fill="none" stroke="${colors[pi]}" stroke-width="${pi === 0 ? 2.6 : 1.6}" opacity="${pi === 0 ? 1 : 0.6}"/>`;
      }).join('')}
    </svg>`;
}

/* MEMO AI Coach */
function renderAI() {
  const trades = getTrades();
  const latest = trades[trades.length - 1];
  const totalChk = trades.reduce((s, t) => s + (t.checklist ? t.checklist.length : 0), 0);
  const doneChk = trades.reduce((s, t) => s + (t.checklist ? t.checklist.filter(c => c.checked).length : 0), 0);
  const discPct = totalChk ? Math.round((doneChk / totalChk) * 100) : 0;

  document.getElementById('ai-grid').innerHTML = `
    <div class="ai-insight">
      <h4>RR Edge Analysis</h4>
      <p>แผนปัจจุบันของ MEMO FX ใช้ SL แคบ (${latest ? latest.slDistance : 5} pts) เทียบเป้าสูงสุด 1:${latest ? latest.maxRR : 12} ทำให้จุดคุ้มทุนต่ำเพียง <strong class="mono text-cyan">7.7%</strong> ขอแค่รักษาวินัยไม่ขยับ SL และแบ่งปิดที่ TP 1 (+5R) พอร์ตมีโอกาสเติบโตเป็นบวกสูงมากในระยะยาว</p>
    </div>
    <div class="ai-insight">
      <h4>Checklist Discipline Score: <span class="mono text-cyan">${discPct}%</span></h4>
      <p>ผ่านเงื่อนไขแล้ว ${doneChk} จาก ${totalChk} ข้อ — ข้อที่ยังรออยู่คือ <strong>"รอแท่งเทียนคอนเฟิร์ม TF 5m/15m ที่โซนก่อนเข้า"</strong> เพื่อเลี่ยง Stop Hunt เหนือเลขกลม 3,630</p>
    </div>
    <div class="ai-insight">
      <h4>Volatility & News Guard</h4>
      <p>สัปดาห์นี้มีข่าว High Impact ของ USD (Core PCE, GDP, Durable Goods) ช่วง 20:30 น. หลีกเลี่ยงการตั้ง Limit ทิ้งไว้ชนข่าวด้วย SL 5 เหรียญ แนะนำรอข่าวออกแล้วดูโครงสร้างค่อยเข้า</p>
    </div>
    <div class="ai-insight">
      <h4>Next Action Suggestion</h4>
      <p>จับตาแท่ง 1H ที่กำลังทดสอบโซน 3,615–3,630 หากราคาขึ้นแตะ 3,628 แล้วทิ้งไส้บนใน 5m/15m ให้ติ๊ก Checklist ข้อสุดท้ายและเริ่มบันทึกผลจริงในหน้ารีแคป</p>
    </div>`;
}

/* Alerts */
function renderAlerts() {
  const alerts = loadAlerts();
  document.getElementById('alert-list').innerHTML = alerts.map(a => `
    <div class="alert-item">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <span class="badge ${a.cond === 'ABOVE' ? 'b-sell' : 'b-win'} mono">${a.cond}</span>
        <strong class="mono" style="font-size:15px;">${fmt(a.price)}</strong>
        <span style="font-size:12.5px;color:var(--text-muted);">${a.note}</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="badge ${a.active ? 'b-win' : 'b-be'}">${a.active ? 'ACTIVE' : 'PAUSED'}</span>
        <button class="icon-btn" onclick="deleteAlert(${a.id})" title="ลบ Alert">${ICONS.trash}</button>
      </div>
    </div>`).join('');
}
function addAlert() {
  const price = parseFloat(document.getElementById('al-price').value);
  const cond = document.getElementById('al-cond').value;
  const note = document.getElementById('al-note').value.trim() || 'Key Level Alert';
  if (!price) { showToast('กรุณากรอกราคาก่อนเพิ่ม Alert'); return; }
  const alerts = loadAlerts();
  alerts.unshift({ id: Date.now(), price, cond, note, active: true });
  saveAlerts(alerts);
  document.getElementById('al-price').value = '';
  document.getElementById('al-note').value = '';
  renderAlerts();
  showToast(`เพิ่ม Alert ที่ ${fmt(price)} เรียบร้อย`);
}
function deleteAlert(id) {
  saveAlerts(loadAlerts().filter(a => a.id !== id));
  renderAlerts();
  showToast('ลบ Alert แล้ว');
}

/* Calendar */
function renderCalendar(targetId, year = 2026, month = 11) {
  const trades = getTrades();
  const firstDay = new Date(year, month, 1).getDay();
  const mondayOffset = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const byDate = {};
  trades.forEach(t => { (byDate[t.date] ||= []).push(t); });

  let html = '';
  for (let i = 0; i < mondayOffset; i++) html += '<div class="cal-cell empty"></div>';
  let monthRR = 0, monthClosed = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const list = byDate[key] || [];
    if (!list.length) { html += `<div class="cal-cell"><span class="cal-day mono">${d}</span></div>`; continue; }
    const first = list[0];
    const hasClosed = list.some(x => x.resultRR !== null);
    const dayRR = list.reduce((s, x) => s + (Number(x.resultRR) || 0), 0);
    if (hasClosed) { monthRR += dayRR; monthClosed += list.filter(x => x.resultRR !== null).length; }
    const cls = !hasClosed ? 'pending' : dayRR > 0 ? 'win' : dayRR < 0 ? 'loss' : '';
    const rrTxt = !hasClosed ? `1:${first.maxRR}` : `${dayRR > 0 ? '+' : ''}${dayRR.toFixed(1)}R`;
    const rrColor = !hasClosed ? 'text-amber' : dayRR > 0 ? 'text-blue' : 'text-coral';
    html += `<div class="cal-cell has-trade ${cls}" onclick="openTradeDetail(${first.id})" title="ดูรีแคปไม้ #${first.id}"><span class="cal-day mono">${d}</span><span class="cal-rr mono ${rrColor}">${rrTxt}</span></div>`;
  }
  document.getElementById(targetId).innerHTML = html;
  const sumEl = document.getElementById('cal-month-summary');
  if (sumEl) sumEl.textContent = monthClosed ? `Month Net: ${monthRR >= 0 ? '+' : ''}${monthRR.toFixed(2)}R (${monthClosed} Closed)` : `${trades.length} Active Setup · 0 Closed`;
}

/* Tables & Journal Grid */
function filterTrades(filter) {
  return getTrades().filter(t => {
    const matchF = filter === 'ALL' || t.status === filter;
    const q = searchQuery.trim().toLowerCase();
    const matchQ = !q || t.setupName.toLowerCase().includes(q) || t.date.includes(q) || t.side.toLowerCase().includes(q) || (t.tags || []).some(tg => tg.toLowerCase().includes(q));
    return matchF && matchQ;
  });
}

function renderDashTable() {
  const list = filterTrades(dashFilter);
  const tbody = document.getElementById('dash-tbody');
  if (!list.length) { tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">ไม่พบออเดอร์ที่ตรงกับเงื่อนไข</td></tr>`; return; }
  tbody.innerHTML = [...list].reverse().map(t => `
    <tr class="clickable" onclick="openTradeDetail(${t.id})">
      <td class="mono text-blue" style="font-weight:700;">#${t.id}</td>
      <td class="mono">${t.date}</td>
      <td><span class="badge ${t.side === 'SELL' ? 'b-sell' : 'b-buy'}">${t.side}</span></td>
      <td><div style="font-weight:600;">${t.setupName}</div><div style="font-size:11px;color:var(--text-muted);">${t.pair} · ${t.timeframe}</div></td>
      <td class="mono"><div>${fmt(t.entry)}</div><div style="font-size:11px;color:var(--coral);">SL ${fmt(t.sl)}</div></td>
      <td class="mono text-cyan" style="font-weight:700;">1:${t.maxRR}</td>
      <td>${statusBadge(t.status)}</td>
      <td class="mono" style="font-weight:800;">${t.resultRR === null ? '<span style="color:var(--text-dim);">—</span>' : `<span class="${t.resultRR > 0 ? 'text-blue' : t.resultRR < 0 ? 'text-coral' : ''}">${t.resultRR > 0 ? '+' : ''}${t.resultRR}R</span>`}</td>
    </tr>`).join('');
}

function renderJournalGrid() {
  const list = filterTrades(journalFilter);
  const grid = document.getElementById('journal-grid');
  if (!list.length) { grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:34px;">ไม่พบออเดอร์ที่ตรงกับเงื่อนไข</div>`; return; }
  grid.innerHTML = [...list].reverse().map(t => `
    <article class="j-card" onclick="openTradeDetail(${t.id})">
      <div class="j-card-img"><img src="${t.chartImage}" alt="Trade #${t.id}" /></div>
      <div class="j-card-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="display:flex;gap:6px;align-items:center;"><span class="mono" style="font-weight:800;font-size:13px;">#${t.id}</span><span class="badge ${t.side === 'SELL' ? 'b-sell' : 'b-buy'}">${t.side}</span>${statusBadge(t.status)}</div>
          <span class="mono text-cyan" style="font-weight:800;font-size:13px;">Max 1:${t.maxRR}</span>
        </div>
        <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${t.setupName}</div>
        <div class="mono" style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${t.date} · Entry ${fmt(t.entry)} · SL ${fmt(t.sl)} (${t.slDistance} pts)</div>
        <div style="font-size:12px;color:var(--blue-bright);font-weight:600;display:inline-flex;align-items:center;gap:5px;">เปิดหน้ารีแคปเต็ม ${ICONS.arrowR}</div>
      </div>
    </article>`).join('');
}

/* Trade Detail Recap */
function setTradeResult(id, status, resultRR, hitTPIndex) {
  const ov = loadOverrides();
  ov[id] = { ...(ov[id] || {}), status, resultRR, hitTPIndex };
  saveOverrides(ov);
  renderAll();
  openTradeDetail(id);
  if (status === 'WIN') { launchConfetti(); showToast(`บันทึกผลไม้ #${id}: WIN (+${resultRR}R)`); }
  else if (status === 'LOSS') showToast(`บันทึกผลไม้ #${id}: SL (-1R)`);
  else if (status === 'BE') showToast(`บันทึกผลไม้ #${id}: Breakeven (0R)`);
  else showToast(`รีเซ็ตไม้ #${id} กลับเป็น Pending`);
}

function toggleCheckItem(id, idx) {
  const t = getTrades().find(x => x.id === id);
  if (!t || !t.checklist) return;
  const arr = t.checklist.map((c, i) => i === idx ? !c.checked : c.checked);
  const ov = loadOverrides();
  ov[id] = { ...(ov[id] || {}), checklistChecked: arr };
  saveOverrides(ov);
  renderAI();
  openTradeDetail(id);
}

function copyTradePlan(id) {
  const t = getTrades().find(x => x.id === id);
  if (!t) return;
  const text = [
    `MEMO FX — Trade #${t.id} (${t.date})`,
    `${t.side} ${t.pair} (TF ${t.timeframe})`,
    `Setup: ${t.setupName}`,
    `Entry: ${fmt(t.entry)} | SL: ${fmt(t.sl)} (${t.slDistance} pts)`,
    ...t.tps.map(tp => `${tp.label}: ${fmt(tp.price)} (+${tp.rr}R | Win Est ${tp.winEst})`),
    `Chart: ${t.tvSnapshotUrl}`
  ].join('\n');
  navigator.clipboard?.writeText(text).then(() => showToast('ก๊อปแผนเทรดลงคลิปบอร์ดแล้ว'));
}

function openTradeDetail(id) {
  const trades = getTrades();
  const idx = trades.findIndex(t => t.id === id);
  const t = trades[idx];
  if (!t) return;
  const prev = trades[idx - 1], next = trades[idx + 1];
  document.getElementById('detail-nav-btns').innerHTML = `
    ${prev ? `<button class="pill-btn" onclick="openTradeDetail(${prev.id})">← ไม้ #${prev.id}</button>` : ''}
    ${next ? `<button class="pill-btn" onclick="openTradeDetail(${next.id})">ไม้ #${next.id} →</button>` : ''}
    <button class="pill-btn" onclick="copyTradePlan(${t.id})">${ICONS.copy} ก๊อปแผนส่งเพื่อน</button>
    <a class="pill-btn" href="${t.tvLayoutUrl}" target="_blank" rel="noopener">${ICONS.chart} TradingView</a>
    <a class="pill-btn pill-btn-primary" href="${t.tvSnapshotUrl}" target="_blank" rel="noopener">${ICONS.camera} Snapshot</a>`;

  const checkedCount = (t.checklist || []).filter(c => c.checked).length;
  const totalChecks = (t.checklist || []).length || 1;
  const checkPct = Math.round((checkedCount / totalChecks) * 100);

  document.getElementById('detail-content').innerHTML = `
    <div class="detail-grid">
      <div class="card">
        <div class="card-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="mono" style="font-weight:800;font-size:15px;">TRADE #${t.id}</span>
            <span class="badge ${t.side === 'SELL' ? 'b-sell' : 'b-buy'}">${t.side} ${t.pair}</span>
            ${statusBadge(t.status)}
            <span class="card-sub">${t.date} · ${t.time} · ${t.session || ''}</span>
          </div>
          <span class="mono text-cyan" style="font-weight:700;font-size:12.5px;">TF ${t.timeframe}</span>
        </div>
        <div class="chart-frame">
          <img src="${t.chartImage}" alt="Trade #${t.id}" onclick="openLightbox('${t.chartImage}')" />
          <div class="chart-footer">
            <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.zoom} คลิกที่รูปกราฟเพื่อขยายดูเต็มจอ</span>
            <span class="mono text-cyan" id="live-entry-dist" data-entry="${t.entry}">${liveGoldPrice !== null ? `Live: ${fmt(liveGoldPrice)} (${(liveGoldPrice - t.entry) >= 0 ? '+' : ''}${(liveGoldPrice - t.entry).toFixed(2)} pts จาก Entry)` : `SL Distance: ${t.slDistance.toFixed(2)} pts (-1R)`}</span>
          </div>
        </div>
        <div class="rr-strip">
          <div class="rr-metric"><span>Entry Price</span><strong class="mono">${fmt(t.entry)}</strong></div>
          <div class="rr-metric"><span>Stop Loss (-1R)</span><strong class="mono text-coral">${fmt(t.sl)}</strong></div>
          <div class="rr-metric"><span>Target Max RR</span><strong class="mono text-cyan">1 : ${t.maxRR}</strong></div>
          <div class="rr-metric"><span>ผลลัพธ์จริง (R)</span><strong class="mono ${t.resultRR > 0 ? 'text-blue' : t.resultRR < 0 ? 'text-coral' : 'text-amber'}">${t.resultRR === null ? 'Pending' : (t.resultRR > 0 ? '+' : '') + t.resultRR + ' R'}</strong></div>
        </div>
        <div class="result-bar">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:600;display:flex;align-items:center;gap:6px;">${ICONS.bolt} อัปเดตผลออเดอร์แบบเร็ว (เก็บเป็น RR ล้วน — กราฟและ Winrate อัปเดตทันที)</div>
          <div class="result-btns">
            <button class="res-btn ${t.status === 'PENDING' ? 'active-pending' : ''}" onclick="setTradeResult(${t.id}, 'PENDING', null, -1)">Pending</button>
            ${t.tps.map((tp, i) => `<button class="res-btn ${t.status === 'WIN' && t.resultRR === tp.rr ? 'active-win' : ''}" onclick="setTradeResult(${t.id}, 'WIN', ${tp.rr}, ${i})">${tp.label} (+${tp.rr}R)</button>`).join('')}
            <button class="res-btn ${t.status === 'BE' ? 'active-be' : ''}" onclick="setTradeResult(${t.id}, 'BE', 0, -1)">BE (0R)</button>
            <button class="res-btn ${t.status === 'LOSS' ? 'active-loss' : ''}" onclick="setTradeResult(${t.id}, 'LOSS', -1, -1)">SL (-1R)</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="display" style="font-size:17px;font-weight:700;margin-bottom:10px;">${t.setupName}</div>
        <div class="tags-row">${(t.tags || []).map(tag => `<span class="tag"># ${tag}</span>`).join('')}</div>
        <div class="tp-cards">
          ${t.tps.map(tp => `
            <div class="tp-card ${tp.hit ? 'hit' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <span style="font-size:11.5px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${tp.hit ? '<span class="status-dot" style="background:var(--blue-bright);"></span>' : ''}${tp.label}</span>
                <span class="mono text-cyan" style="font-size:11.5px;font-weight:800;">+${tp.rr}R</span>
              </div>
              <div class="mono" style="font-size:16px;font-weight:800;">${fmt(tp.price)}</div>
              <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">Win Est: <strong>${tp.winEst}</strong></div>
              <div style="font-size:11px;color:var(--text-dim);margin-top:2px;">${tp.note}</div>
            </div>`).join('')}
        </div>
        <div class="note-section"><h4>Market Structure</h4><p>${t.analysis.structure}</p></div>
        <div class="note-section"><h4>Confluence Zone</h4><p>${t.analysis.confluence}</p></div>
        <div class="note-section"><h4>Execution Plan</h4><p>${t.analysis.executionPlan}</p></div>
        ${t.checklist ? `
          <div class="note-section" style="margin-top:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;"><h4>Setup Checklist (คลิกติ๊กได้)</h4><span class="mono text-cyan" style="font-size:11px;font-weight:700;">${checkedCount}/${t.checklist.length} (${checkPct}%)</span></div>
            <div class="check-progress"><div class="check-progress-fill" style="width:${checkPct}%"></div></div>
            <div class="checklist">${t.checklist.map((c, i) => `<div class="check-item" onclick="toggleCheckItem(${t.id}, ${i})"><span class="check-dot ${c.checked ? 'done' : 'todo'}">${ICONS.check}</span><span>${c.text}</span></div>`).join('')}</div>
          </div>` : ''}
        <div class="recap-callout">
          <div style="display:flex;align-items:center;gap:6px;font-weight:700;color:var(--blue-bright);margin-bottom:4px;font-size:12px;">${ICONS.note} DAILY RECAP</div>
          <div>${t.recap}</div>
        </div>
      </div>
    </div>`;
  switchView('detail');
}

/* Command Palette */
function openCmd() {
  document.getElementById('cmd-modal').classList.add('open');
  const inp = document.getElementById('cmd-input'); inp.value = ''; renderCmdList('');
  setTimeout(() => inp.focus(), 40);
}
function closeCmd() { document.getElementById('cmd-modal').classList.remove('open'); }
function renderCmdList(q) {
  const s = q.toLowerCase();
  const cmds = [
    { icon: ICONS.grid, label: 'Dashboard', sub: 'View', action: () => { switchView('dashboard'); closeCmd(); } },
    { icon: ICONS.chart, label: 'Analytics Pro (Heatmap & Matrix)', sub: 'View', action: () => { switchView('analytics'); closeCmd(); } },
    { icon: ICONS.note, label: 'Journal & Daily Recaps', sub: 'View', action: () => { switchView('journal'); closeCmd(); } },
    { icon: ICONS.chart, label: 'Live XAUUSD Chart Terminal', sub: 'View', action: () => { switchView('charts'); closeCmd(); } },
    { icon: ICONS.cal, label: 'RR & Economic Calendar', sub: 'View', action: () => { switchView('calendar'); closeCmd(); } },
    { icon: ICONS.bolt, label: 'Backtesting & Monte Carlo RR Lab', sub: 'View', action: () => { switchView('backtest'); closeCmd(); } },
    { icon: ICONS.spark, label: 'MEMO AI Trading Coach', sub: 'View', action: () => { switchView('ai'); closeCmd(); } },
    { icon: ICONS.bell, label: 'Price Alerts Manager', sub: 'View', action: () => { switchView('alerts'); closeCmd(); } },
    { icon: ICONS.moon, label: 'สลับโหมด Dark / Light', sub: 'Theme', action: () => { toggleTheme(); closeCmd(); } },
    ...getTrades().map(t => ({ icon: ICONS.chart, label: `เปิดรีแคป Trade #${t.id} — ${t.side} ${t.pair} (${t.date})`, sub: `1:${t.maxRR}`, action: () => { openTradeDetail(t.id); closeCmd(); } }))
  ].filter(c => !s || c.label.toLowerCase().includes(s));

  const box = document.getElementById('cmd-list');
  box.innerHTML = cmds.map((c, i) => `<div class="cmd-item" data-idx="${i}"><span class="cmd-item-left">${c.icon}<span>${c.label}</span></span><span class="mono" style="font-size:11px;color:var(--text-dim);">${c.sub}</span></div>`).join('');
  box.querySelectorAll('.cmd-item').forEach((el, i) => el.onclick = cmds[i].action);
}

function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('open');
}

function renderAll() {
  renderTicker();
  renderMonthStrip();
  renderKPIs();
  renderCurve();
  renderGaugeAndStreak();
  renderEcon();
  renderCalendar('mini-cal');
  renderCalendar('full-cal');
  renderDashTable();
  renderJournalGrid();
  renderAnalytics();
  renderAI();
  renderAlerts();
}

// Bindings
document.querySelectorAll('#dash-filters .f-pill').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#dash-filters .f-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); dashFilter = btn.dataset.filter; renderDashTable();
}));
document.querySelectorAll('#journal-filters .f-pill').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#journal-filters .f-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); journalFilter = btn.dataset.filter; renderJournalGrid();
}));
document.querySelectorAll('#econ-filters .f-pill').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#econ-filters .f-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); econFilter = btn.dataset.imp; renderEcon();
}));
document.getElementById('search-input').addEventListener('input', e => { searchQuery = e.target.value; renderDashTable(); renderJournalGrid(); });
['sim-wr', 'sim-rr', 'sim-n'].forEach(id => document.getElementById(id).addEventListener('input', runMonteCarlo));
document.getElementById('cmd-input').addEventListener('input', e => renderCmdList(e.target.value));
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
  if (e.key === 'Escape') { closeCmd(); document.getElementById('lightbox').classList.remove('open'); }
});

// Init
syncThemeIcon();
renderAll();
runMonteCarlo();
updateClock();
setInterval(updateClock, 1000);
startLivePriceFeed();
syncJournalRealtime();
setInterval(syncJournalRealtime, 20000);

/* 60fps Dynamic Interactive Background (Quant Waves + Constellation Particles + Grid Data Pulses) */
(function initDynamicBg() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, t = 0;
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  // Floating quant nodes
  const NODE_COUNT = 52;
  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: Math.random() * 1.8 + 1.0,
    cyan: Math.random() > 0.65
  }));

  // Travelling cyber-grid light pulses
  const pulses = Array.from({ length: 10 }, () => ({
    horiz: Math.random() > 0.5,
    lane: Math.floor(Math.random() * 28) * 44,
    pos: Math.random() * 1400,
    speed: 1.4 + Math.random() * 2.2,
    len: 70 + Math.random() * 90
  }));

  function animate() {
    t += 0.012;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.clearRect(0, 0, W, H);

    // 1. Flowing TraderWaves-style Quant Sine Ribbons
    for (let w = 0; w < 3; w++) {
      ctx.beginPath();
      const baseY = H * (0.28 + w * 0.24);
      const amp = 26 + w * 14;
      const freq = 0.0028 + w * 0.0009;
      for (let x = 0; x <= W; x += 18) {
        const y = baseY + Math.sin(x * freq + t * (1.1 + w * 0.35) + w * 2) * amp
                        + Math.cos(x * freq * 0.5 - t * 0.7) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, 'rgba(29, 122, 252, 0)');
      grad.addColorStop(0.3, isLight ? 'rgba(29, 122, 252, 0.14)' : 'rgba(29, 122, 252, 0.22)');
      grad.addColorStop(0.7, isLight ? 'rgba(34, 211, 238, 0.14)' : 'rgba(34, 211, 238, 0.22)');
      grad.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // 2. Cyber-Grid Data Pulses
    pulses.forEach(p => {
      p.pos += p.speed;
      if (p.horiz && p.pos - p.len > W) { p.pos = -p.len; p.lane = Math.floor(Math.random() * Math.ceil(H / 44)) * 44; }
      if (!p.horiz && p.pos - p.len > H) { p.pos = -p.len; p.lane = Math.floor(Math.random() * Math.ceil(W / 44)) * 44; }
      ctx.beginPath();
      if (p.horiz) {
        const g = ctx.createLinearGradient(p.pos - p.len, p.lane, p.pos, p.lane);
        g.addColorStop(0, 'rgba(34,211,238,0)');
        g.addColorStop(1, isLight ? 'rgba(29,122,252,0.35)' : 'rgba(34,211,238,0.55)');
        ctx.strokeStyle = g;
        ctx.moveTo(p.pos - p.len, p.lane);
        ctx.lineTo(p.pos, p.lane);
      } else {
        const g = ctx.createLinearGradient(p.lane, p.pos - p.len, p.lane, p.pos);
        g.addColorStop(0, 'rgba(29,122,252,0)');
        g.addColorStop(1, isLight ? 'rgba(29,122,252,0.32)' : 'rgba(69,156,255,0.5)');
        ctx.strokeStyle = g;
        ctx.moveTo(p.lane, p.pos - p.len);
        ctx.lineTo(p.lane, p.pos);
      }
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });

    // 3. Interactive Constellation Particles
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1;
      if (a.y < 0 || a.y > H) a.vy *= -1;

      // Mouse connection
      const mdx = mouse.x - a.x, mdy = mouse.y - a.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < 170) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mdist / 170) * (isLight ? 0.25 : 0.42)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        a.x += mdx * 0.0025;
        a.y += mdy * 0.0025;
      }

      // Node-to-node links
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(29, 122, 252, ${(1 - dist / 130) * (isLight ? 0.14 : 0.24)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = a.cyan
        ? (isLight ? 'rgba(6, 182, 212, 0.5)' : 'rgba(34, 211, 238, 0.78)')
        : (isLight ? 'rgba(29, 122, 252, 0.45)' : 'rgba(69, 156, 255, 0.75)');
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }
  animate();
})();
