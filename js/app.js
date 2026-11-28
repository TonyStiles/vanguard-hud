// js/app.js — entry point: wires parser, state, render and events
// ↓ Bump this whenever you publish an update (keep in sync with CACHE in sw.js)
const APP_VERSION = 10;

import { parseClassDefinition }  from './parser.js';
import * as state                 from './state.js';
import * as render                from './render.js';
import * as classMds              from '../classes/index.js';

// ─── Class registry ───────────────────────────────────────────────────────────

const CLASSES = {};

function register(md) {
  const data = parseClassDefinition(md);
  CLASSES[data.meta.name] = data;
}

for (const md of Object.values(classMds)) {
  register(md);
}

const classNames = Object.keys(CLASSES);

// ─── Active state ─────────────────────────────────────────────────────────────

let activeClass = state.getCurrentClass();
if (!activeClass || !CLASSES[activeClass]) activeClass = classNames[0];
state.setCurrentClass(activeClass);
state.initClassStats(activeClass, CLASSES[activeClass].stats);

let activeTab = 'hud';
const tabScrollPositions = {};

// ─── Initial render ───────────────────────────────────────────────────────────

function fullRender() {
  document.getElementById('app').innerHTML =
    render.renderShell(CLASSES[activeClass], classNames, activeTab, state);
}

fullRender();

// ─── Event delegation ─────────────────────────────────────────────────────────

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (btn) handleAction(btn.dataset, btn);
});

document.addEventListener('keydown', e => {
  if (e.key === ' ' || e.key === 'Enter') {
    const item = e.target.closest('.checklist-item[data-action="checklist"]');
    if (item) { e.preventDefault(); handleAction(item.dataset, item); }
  }
});

document.addEventListener('change', e => {
  if (e.target.id === 'class-select') switchClass(e.target.value);
});

// ─── Action handler ───────────────────────────────────────────────────────────

function handleAction(data, el) {
  switch (data.action) {
    case 'tab':          switchTab(data.tab);           break;
    case 'stat-adj':     adjustStat(data.stat, parseInt(data.delta)); break;
    case 'stat-reset':   resetStat(data.stat);          break;
    case 'env-toggle':   toggleEnv(data.stat);          break;
    case 'checklist':    toggleChecklist(parseInt(data.checklist)); break;
    case 'checklist-reset': resetChecklist();           break;
    case 'ability-toggle': {
      const row = el?.closest('.ability-row');
      if (!row || row.classList.contains('info-row')) break;
      if (window.matchMedia('(max-width: 600px)').matches) {
        row.classList.toggle('ab-open');
      } else {
        row.classList.toggle('ab-collapsed');
      }
      break;
    }
    case 'section-fold': {
      const section = el?.closest('.combat-section, .ref-section');
      if (!section) break;
      const rows = [...section.querySelectorAll('.ability-row:not(.info-row)')];
      if (window.matchMedia('(max-width: 600px)').matches) {
        const anyOpen = rows.some(r => r.classList.contains('ab-open'));
        rows.forEach(r => r.classList.toggle('ab-open', !anyOpen));
        if (el) el.textContent = anyOpen ? 'ALL +' : 'ALL −';
      } else {
        const anyCollapsed = rows.some(r => r.classList.contains('ab-collapsed'));
        rows.forEach(r => r.classList.toggle('ab-collapsed', !anyCollapsed));
        if (el) el.textContent = anyCollapsed ? 'ALL −' : 'ALL +';
      }
      break;
    }
  }
}

// ─── Tab switching ────────────────────────────────────────────────────────────

function switchTab(tab) {
  const content = document.getElementById('tab-content');
  if (content) tabScrollPositions[activeTab] = content.scrollTop;

  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => {
    const isActive = b.dataset.tab === tab;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-selected', isActive);
  });
  content.innerHTML = render.renderTab(tab, CLASSES[activeClass], state);
  content.scrollTop = tabScrollPositions[tab] || 0;
}

// ─── Stat adjustments ────────────────────────────────────────────────────────

function adjustStat(statKey, delta) {
  const statDef = CLASSES[activeClass].stats.find(s => s.key === statKey);
  if (!statDef) return;
  const max     = render.statMax(statDef, state.getEnv());
  const current = state.getStat(activeClass, statKey) ?? statDef.start;
  const newVal  = Math.max(0, Math.min(max, current + delta));
  state.setStat(activeClass, statKey, newVal);
  render.updateStatGauge(statKey, newVal, max);
}

function resetStat(statKey) {
  const statDef = CLASSES[activeClass].stats.find(s => s.key === statKey);
  if (!statDef) return;
  const max = render.statMax(statDef, state.getEnv());
  state.setStat(activeClass, statKey, max);
  render.updateStatGauge(statKey, max, max);
}

function toggleEnv(statKey) {
  const newEnv  = state.getEnv() === 'outdoor' ? 'indoor' : 'outdoor';
  state.setEnv(newEnv);

  const statDef = CLASSES[activeClass].stats.find(s => s.key === statKey);
  if (statDef) {
    const max     = render.statMax(statDef, newEnv);
    const current = Math.min(state.getStat(activeClass, statKey) ?? max, max);
    state.setStat(activeClass, statKey, current);
    render.updateStatGauge(statKey, current, max);
  }

  const btn = document.querySelector(`[data-action="env-toggle"][data-stat="${statKey}"]`);
  if (btn) btn.textContent = newEnv === 'outdoor' ? 'OUT' : 'IN';
}

// ─── Checklist ────────────────────────────────────────────────────────────────

function toggleChecklist(index) {
  state.toggleChecklist(activeClass, index);
  const item = document.querySelector(`.checklist-item[data-checklist="${index}"]`);
  if (item) {
    const done = !!state.getChecklist(activeClass)[index];
    item.classList.toggle('done', done);
    item.setAttribute('aria-checked', done);
  }
}

function resetChecklist() {
  state.resetChecklist(activeClass);
  document.querySelectorAll('.checklist-item').forEach(el => {
    el.classList.remove('done');
    el.setAttribute('aria-checked', 'false');
  });
}

// ─── Willpower ────────────────────────────────────────────────────────────────

function spendWillpower() {
  const statDef = CLASSES[activeClass].stats.find(s => s.key === 'Willpower');
  if (!statDef) return;
  const current = state.getStat(activeClass, 'Willpower') ?? statDef.start;
  if (current <= 0) {
    showToast('No Willpower remaining');
    return;
  }
  const newVal = current - 1;
  state.setStat(activeClass, 'Willpower', newVal);
  render.updateStatGauge('Willpower', newVal, statDef.max);
  showToast('1 Willpower spent');
}

function showToast(msg) {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.id = 'toast';
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('toast-visible'), 10);
  setTimeout(() => { t.classList.remove('toast-visible'); setTimeout(() => t.remove(), 300); }, 2000);
}

// ─── Class switching ──────────────────────────────────────────────────────────

function switchClass(name) {
  if (!CLASSES[name] || name === activeClass) return;

  const ok = confirm(
    `Switch to ${name}?\n\nThis will reset ${activeClass}'s current stats to their starting values.`
  );
  if (!ok) {
    const sel = document.getElementById('class-select');
    if (sel) sel.value = activeClass;
    return;
  }

  // Reset the class you're LEAVING so it's clean next time
  state.resetClassStats(activeClass, CLASSES[activeClass].stats);

  activeClass = name;
  state.setCurrentClass(name);
  state.initClassStats(name, CLASSES[name].stats);
  fullRender();
}

// ─── Lightning canvas ─────────────────────────────────────────────────────────

function initLightning() {
  const canvas = document.getElementById('lightning-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function boltSegments(x1, y1, x2, y2, depth) {
    if (depth === 0) {
      const segs = [[x1, y1, x2, y2]];
      if (Math.random() > 0.55) {
        segs.push([x2, y2, x2 + (Math.random() - 0.5) * 80, y2 + 60 + Math.random() * 40]);
      }
      return segs;
    }
    const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * 60;
    const my = (y1 + y2) / 2;
    return [...boltSegments(x1, y1, mx, my, depth - 1), ...boltSegments(mx, my, x2, y2, depth - 1)];
  }

  function drawSegs(segs, alpha) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#4fc3f7';
    ctx.lineWidth   = 1;
    ctx.shadowColor = '#4fc3f7';
    ctx.shadowBlur  = 12;
    for (const [x1, y1, x2, y2] of segs) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.restore();
  }

  function flash() {
    const x    = Math.random() * canvas.width;
    const segs = boltSegments(x, 0, x + (Math.random() - 0.5) * 160, canvas.height, 4);
    let alpha  = 0.14;
    drawSegs(segs, alpha);
    const fade = setInterval(() => {
      alpha -= 0.014;
      if (alpha <= 0) { ctx.clearRect(0, 0, canvas.width, canvas.height); clearInterval(fade); return; }
      drawSegs(segs, alpha);
    }, 50);
    setTimeout(flash, 2500 + Math.random() * 5000);
  }

  setTimeout(flash, 800 + Math.random() * 2000);
}

initLightning();

// ─── Service worker ───────────────────────────────────────────────────────────

if ('serviceWorker' in navigator) {
  // Versioned URL forces the browser to treat each release as a new SW,
  // bypassing CDN and browser caches that might serve the old sw.js.
  navigator.serviceWorker.register(`./sw.js?v=${APP_VERSION}`).then(reg => {
    // When a new SW version installs and activates, auto-reload so players
    // always get fresh class files after a publisher bumps the cache version.
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'activated') {
          showToast('Update ready — reloading…');
          setTimeout(() => location.reload(), 1200);
        }
      });
    });
  }).catch(() => {});
}
