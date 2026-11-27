// js/render.js — HTML generation and targeted DOM updates

const ARC_R             = 38;
const ARC_CIRCUMFERENCE = 2 * Math.PI * ARC_R; // 238.76

const STAT_COLORS = {
  AP:        '#4fc3f7',
  SP:        '#26c6da',
  HP:        '#ef5350',
  DEF:       '#90a4ae',
  MP:        '#81c784',
  Willpower: '#ffc947',
  UltCharge: '#ce93d8',
};

const TABS = [
  { id: 'hud',       long: 'HUD',     short: 'HUD'  },
  { id: 'offence',   long: 'OFFENCE', short: 'ATK'  },
  { id: 'react',     long: 'REACT',   short: 'RCT'  },
  { id: 'misc',      long: 'MISC',    short: 'MSC'  },
  { id: 'emergency', long: 'EMRG',    short: 'EMG'  },
  { id: 'reference', long: 'REF',     short: 'REF'  },
  { id: 'class',     long: 'CLASS',   short: 'CLS'  },
];

// ─── Shell ────────────────────────────────────────────────────────────────────

export function renderShell(classData, classNames, activeTab, state) {
  return `
    <header class="app-header">
      <div class="header-left">
        <span class="char-icon">${esc(classData.meta.icon || '◈')}</span>
        <span class="char-name">${esc(classData.meta.name)}</span>
      </div>
      <select id="class-select" class="class-select" title="Switch class" aria-label="Select class">
        ${classNames.map(n => `<option value="${esc(n)}"${n === classData.meta.name ? ' selected' : ''}>${esc(n)}</option>`).join('')}
      </select>
    </header>
    ${renderStatusBar(classData, state)}
    <nav class="tab-bar" role="tablist" aria-label="Sections">
      ${TABS.map(({ id, long, short }) => `
        <button class="tab-btn${id === activeTab ? ' active' : ''}"
          data-action="tab" data-tab="${id}"
          role="tab" aria-selected="${id === activeTab}">
          <span class="tl-long">${long}</span>
          <span class="tl-short">${short}</span>
        </button>`).join('')}
    </nav>
    <main id="tab-content" class="tab-content" role="tabpanel">
      ${renderTab(activeTab, classData, state)}
    </main>
  `;
}

export function renderTab(tab, classData, state) {
  switch (tab) {
    case 'hud':       return renderHUD(classData, state);
    case 'emergency': return renderEmergency(classData);
    case 'offence':   return renderOffence(classData);
    case 'react':     return renderReact(classData);
    case 'misc':      return renderMisc(classData);
    case 'reference': return renderReference(classData);
    case 'class':     return renderClassInfo(classData);
    default:          return '';
  }
}

// ─── HUD ──────────────────────────────────────────────────────────────────────

export function renderHUD(classData, state) {
  const env  = state.getEnv();
  const name = classData.meta.name;

  const statsHtml = classData.stats.map((stat, i) => {
    const max = statMax(stat, env);
    const val = state.getStat(name, stat.key) ?? stat.start;
    return renderStatTracker(stat, val, max, env, i);
  }).join('');

  return `
    <div class="hud-tab">
      <div class="stat-grid">${statsHtml}</div>
      ${renderPassivesPanel(classData)}
      ${renderChecklistPanel(classData, state)}
    </div>`;
}

function renderPassivesPanel(classData) {
  if (!classData.passives.length) return '';
  const items = classData.passives.map(r => `
    <div class="passive-item">
      <span class="passive-name">${esc(r.cols[0] || '')}</span>
      <span class="passive-desc">${esc(r.cols[1] || '')}</span>
    </div>`).join('');
  return `
    <div class="panel passives-panel">
      <div class="section-title">PASSIVES</div>
      <div class="passive-list">${items}</div>
    </div>`;
}

// ─── Emergency tab ────────────────────────────────────────────────────────────

export function renderEmergency(classData) {
  const willHtml = classData.willpowerActions.map(a => `
    <div class="will-item">
      <span class="will-text">${esc(a.text)}</span>
      ${a.note ? `<span class="will-note">ⓘ ${esc(a.note)}</span>` : ''}
    </div>`).join('');

  return `
    <div class="emergency-tab">
      <div class="panel emergency-panel">
        <div class="emergency-header">
          <span class="emergency-icon">⚡</span>
          <span class="emergency-title">SPEND 1 WILLPOWER — pick one, any time</span>
        </div>
        <p class="emergency-subtitle">Use during your turn, the enemy's turn, or in response to any event.</p>
        <div class="will-actions">${willHtml}</div>
      </div>
    </div>`;
}

// ─── Checklist panel (used inside HUD tab) ────────────────────────────────────

function renderChecklistPanel(classData, state) {
  const name       = classData.meta.name;
  const checkState = state.getChecklist(name);

  const listHtml = classData.checklist.map((item, i) => {
    const done = !!checkState[i];
    const cls  = ['checklist-item', done ? 'done' : '', item.icon === '★' ? 'star-item' : '', item.icon === '⚠' ? 'warn-item' : ''].filter(Boolean).join(' ');
    return `
      <div class="${cls}" data-checklist="${i}" data-action="checklist"
        role="checkbox" aria-checked="${done}" tabindex="0">
        <div class="check-box">
          <svg class="check-tick" viewBox="0 0 20 20" aria-hidden="true">
            <polyline points="3,10 8,16 17,5"/>
          </svg>
        </div>
        <div class="check-body">
          <div class="check-label">
            ${item.icon ? `<span class="item-icon">${item.icon}</span>` : ''}
            <span class="item-label-text">${esc(item.label)}</span>
          </div>
          ${item.notes   ? `<div class="check-notes">${esc(item.notes)}</div>` : ''}
          ${item.warning ? `<div class="check-warning">▸ ${esc(item.warning)}</div>` : ''}
        </div>
      </div>`;
  }).join('');

  return `
    <div class="panel turn-panel">
      <div class="turn-header">
        <h2 class="turn-title">START OF TURN</h2>
        <button class="btn-reset-all" data-action="checklist-reset">Reset</button>
      </div>
      <div class="checklist" role="group" aria-label="Turn checklist">
        ${listHtml}
      </div>
    </div>`;
}

function renderStatTracker(stat, value, max, env, index = 0) {
  const color        = STAT_COLORS[stat.key] || '#4fc3f7';
  const pct          = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const offset       = (ARC_CIRCUMFERENCE * (1 - pct)).toFixed(2);
  const isLow        = pct > 0 && pct <= 0.25;
  const [small, big] = stat.steps || [1, 5];

  return `
    <div class="stat-tracker${isLow ? ' low' : ''}" data-stat="${stat.key}"
      style="--i:${index}"
      role="group" aria-label="${stat.key}: ${value} of ${max}">
      <div class="gauge-wrap">
        <svg class="stat-gauge" viewBox="0 0 100 100" aria-hidden="true">
          <g transform="rotate(-90 50 50)">
            <circle class="arc-bg" cx="50" cy="50" r="${ARC_R}"/>
            <circle class="arc-fill" cx="50" cy="50" r="${ARC_R}"
              stroke="${color}" style="stroke-dashoffset:${offset}"/>
          </g>
          <text class="gauge-num" x="50" y="45" fill="${color}">${value}</text>
          <text class="gauge-denom" x="50" y="61">/${max}</text>
        </svg>
        <div class="stat-name-row">
          <span class="stat-key">${esc(stat.key)}</span>
          ${stat.secondary ? `
            <button class="env-btn" data-action="env-toggle" data-stat="${stat.key}"
              aria-label="Toggle indoor/outdoor movement" title="Toggle indoor / outdoor">
              ${env === 'outdoor' ? 'OUT' : 'IN'}
            </button>` : ''}
        </div>
      </div>
      <div class="stat-bar-wrap" aria-hidden="true">
        <div class="stat-bar-fill" style="width:${(pct * 100).toFixed(1)}%;background:${color}"></div>
      </div>
      <div class="stat-controls" aria-label="Adjust ${stat.key}">
        <button class="btn-adj neg" data-action="stat-adj" data-stat="${stat.key}" data-delta="-${big}">−${big}</button>
        <button class="btn-adj neg" data-action="stat-adj" data-stat="${stat.key}" data-delta="-${small}">−${small}</button>
        <button class="btn-adj rst" data-action="stat-reset" data-stat="${stat.key}" title="Reset to max">↺</button>
        <button class="btn-adj pos" data-action="stat-adj" data-stat="${stat.key}" data-delta="${small}">+${small}</button>
        <button class="btn-adj pos" data-action="stat-adj" data-stat="${stat.key}" data-delta="${big}">+${big}</button>
      </div>
    </div>`;
}

export function updateStatGauge(statKey, value, max) {
  // Status bar is always in the DOM — update it regardless of active tab
  updateStatusIndicator(statKey, value, max);

  const tracker = document.querySelector(`.stat-tracker[data-stat="${statKey}"]`);
  if (!tracker) return; // HUD gauge only present on HUD tab

  const pct    = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const offset = (ARC_CIRCUMFERENCE * (1 - pct)).toFixed(2);

  const fill = tracker.querySelector('.arc-fill');
  if (fill) fill.style.strokeDashoffset = offset;

  const num = tracker.querySelector('.gauge-num');
  if (num) num.textContent = value;

  const den = tracker.querySelector('.gauge-denom');
  if (den) den.textContent = `/${max}`;

  const bar = tracker.querySelector('.stat-bar-fill');
  if (bar) bar.style.width = `${(pct * 100).toFixed(1)}%`;

  tracker.classList.toggle('low', pct > 0 && pct <= 0.25);
  tracker.setAttribute('aria-label', `${statKey}: ${value} of ${max}`);

  // Flash
  tracker.classList.remove('stat-flash');
  void tracker.offsetWidth;
  tracker.classList.add('stat-flash');
}

// ─── Offence & React tabs ──────────────────────────────────────────────────────

export function renderOffence(classData) {
  const sections = classData.abilities.filter(s => s.tag !== 'react');
  return `<div class="combat-tab">${sections.map(renderAbilitySection).join('')}</div>`;
}

export function renderReact(classData) {
  const sections = classData.abilities.filter(s => s.tag === 'react');
  if (!sections.length) return `<div class="combat-tab empty-tab">No react abilities defined for this class.</div>`;
  return `<div class="combat-tab">${sections.map(renderAbilitySection).join('')}</div>`;
}

// ─── Misc / Other Actions tab ─────────────────────────────────────────────────

export function renderMisc(classData) {
  return `
    <div class="reference-tab">
      ${refSection('MISC ACTIONS', renderAbilityRefTable(classData.otherActions), true)}
    </div>`;
}

function renderAbilitySection(section) {
  return `
    <section class="combat-section panel">
      <div class="section-header-bar">
        <h3 class="section-title">${esc(section.title)}</h3>
        <button class="fold-btn" data-action="section-fold">ALL ±</button>
      </div>
      <div class="table-wrap">
        <table class="ability-table">
          <thead>
            <tr>
              <th class="col-name">Ability</th>
              <th class="col-ap">AP</th>
              <th class="col-type">Type</th>
              <th class="col-dmg">Dmg / Pierce</th>
              <th class="col-desc">Notes</th>
            </tr>
          </thead>
          <tbody>
            ${section.rows.map(renderAbilityRow).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
}

function renderAbilityRow(row) {
  if (row.type === 'INFO') {
    return `
      <tr class="ability-row info-row">
        <td colspan="5" class="info-cell">
          <span class="info-label">${esc(row.name)}:</span>
          ${esc(row.desc)}
        </td>
      </tr>`;
  }
  const typeKey = row.type.toLowerCase().replace(/[^a-z]/g, '');
  return `
    <tr class="ability-row${row.star ? ' star-row' : ''}" data-action="ability-toggle">
      <td class="col-name" data-label="Ability">
        ${row.star ? '<span class="star-badge">★</span>' : ''}
        <span class="ab-name">${esc(row.name)}</span>
        <span class="row-summary">${esc(row.ap)} AP · ${esc(row.type)}${row.dmg && row.dmg !== '—' && row.dmg !== '—/—' ? ' · ' + esc(row.dmg) : ''}</span>
        ${row.warning ? `<div class="row-warning">▸ ${esc(row.warning)}</div>` : ''}
      </td>
      <td class="col-ap" data-label="AP">${esc(row.ap)}</td>
      <td class="col-type" data-label="Type">
        <span class="type-badge type-${typeKey}">${esc(row.type)}</span>
      </td>
      <td class="col-dmg" data-label="Dmg/Pierce">${esc(row.dmg)}</td>
      <td class="col-desc" data-label="Notes">${renderDesc(row.desc)}</td>
    </tr>`;
}

// ─── Reference ────────────────────────────────────────────────────────────────

export function renderReference(classData) {
  return `
    <div class="reference-tab">
      ${coreRulesSection()}
      ${refSection('STATUS EFFECTS',        renderTwoColTable(classData.statusEffects, 'Status', 'Effect'))}
      ${classData.rest?.length ? refSection('REST & RECOVERY', renderTwoColTable(classData.rest, 'Period', 'Effect')) : ''}
      ${refSection('WAGERS',                renderRefTable(classData.wagers, ['Wager','AP','Notes']))}
      ${refSection('INTERCEPT / OVERWATCH', renderRefTable(classData.intercept, ['Rule','AP','Notes']))}
    </div>`;
}

function refSection(title, innerHtml, foldBtn = false) {
  if (!innerHtml) return '';
  const headerExtra = foldBtn ? `<button class="fold-btn" data-action="section-fold">ALL +</button>` : '';
  return `
    <section class="ref-section panel">
      <div class="section-header-bar">
        <h3 class="section-title">${title}</h3>
        ${headerExtra}
      </div>
      ${innerHtml}
    </section>`;
}

function renderRefTable(rows, [h1, h2, h3]) {
  if (!rows.length) return '';
  return `
    <div class="table-wrap">
      <table class="ref-table">
        <thead><tr><th>${h1}</th><th>${h2}</th><th>${h3}</th></tr></thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td class="ref-name" data-label="${h1}">${esc(r.cols[0] || '')}</td>
              <td class="ref-ap"   data-label="${h2}">${esc(r.cols[1] || '')}</td>
              <td class="ref-desc" data-label="${h3}">
                ${renderDesc(r.cols[2] || '')}
                ${r.warning ? `<div class="row-warning">▸ ${esc(r.warning)}</div>` : ''}
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function renderAbilityRefTable(rows) {
  if (!rows.length) return '';
  return `
    <div class="table-wrap">
      <table class="ability-table ref-ability-table">
        <thead>
          <tr>
            <th class="col-name">Action</th>
            <th class="col-ap">AP</th>
            <th class="col-type">Type</th>
            <th class="col-dmg">Dmg/Pierce</th>
            <th class="col-desc">Notes</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(renderAbilityRow).join('')}
        </tbody>
      </table>
    </div>`;
}

function renderTwoColTable(rows, h1, h2) {
  if (!rows.length) return '';
  return `
    <div class="table-wrap">
      <table class="ref-table two-col">
        <thead><tr><th>${h1}</th><th>${h2}</th></tr></thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td class="ref-name" data-label="${h1}">${esc(r.cols[0] || '')}</td>
              <td class="ref-desc" data-label="${h2}">
                ${esc(r.cols[1] || '')}
                ${r.warning ? `<div class="row-warning">▸ ${esc(r.warning)}</div>` : ''}
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function coreRulesSection() {
  const rules = [
    'SP takes damage first — Defence rating does not guard SP.',
    'Overflow past 0 SP = 1 HP damage.',
    'Unblockable attacks → dodge (Tactical Dodge) or hit SP.',
    'Unevadable attacks → block or take full damage.',
    'At 0 HP: target is immobilised, not dead.',
    'Soul Weapon hit on 0-HP target = TRUE DEATH.',
  ];
  return `
    <section class="ref-section panel">
      <h3 class="section-title">CORE RULES</h3>
      <ul class="rules-list">
        ${rules.map(r => `<li class="rule-item">${r}</li>`).join('')}
      </ul>
    </section>`;
}

// ─── Class info ───────────────────────────────────────────────────────────────

export function renderClassInfo(classData) {
  const statRows = classData.stats.map(s => `
    <div class="stat-summary-row">
      <span class="ss-key" style="color:${STAT_COLORS[s.key] || '#4fc3f7'}">${esc(s.key)}</span>
      <span class="ss-val">${s.secondary ? `${s.max} / ${s.secondary}` : s.max}</span>
      <span class="ss-label">${esc(s.label)}</span>
    </div>`).join('');

  const expertHtml = classData.expertise.length ? `
    <section class="class-section panel">
      <h3 class="section-title">EXPERTISE</h3>
      <div class="expertise-grid">
        ${classData.expertise.map(r => `
          <div class="exp-item">
            <span class="exp-skill">${esc(r.cols[0] || '')}</span>
            <span class="exp-mod">${esc(r.cols[1] || '')}</span>
          </div>`).join('')}
      </div>
    </section>` : '';

  const convHtml = classData.convictions.length ? `
    <section class="class-section panel">
      <h3 class="section-title">CONVICTIONS</h3>
      <div class="table-wrap">
        <table class="ref-table">
          <tbody>
            ${classData.convictions.map(r => `
              <tr>
                <td class="ref-name">${esc(r.cols[0] || '')}</td>
                <td class="ref-ap conviction-mod">${esc(r.cols[1] || '')}</td>
                <td class="ref-desc">${esc(r.cols[2] || '')}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>` : '';

  return `
    <div class="class-tab">
      <div class="class-masthead panel">
        <div class="class-icon-lg">${esc(classData.meta.icon || '')}</div>
        <div class="class-meta">
          <div class="class-name-lg">${esc(classData.meta.name)}</div>
          ${classData.meta.flavor ? `<div class="class-flavor">${esc(classData.meta.flavor)}</div>` : ''}
        </div>
      </div>
      <section class="class-section panel">
        <h3 class="section-title">BASE STATS</h3>
        <div class="stat-summary">${statRows}</div>
      </section>
      ${expertHtml}
      ${convHtml}
    </div>`;
}

// ─── Status bar ───────────────────────────────────────────────────────────────

const STATUS_KEYS = ['AP', 'SP', 'HP', 'Willpower', 'UltCharge'];
const SHORT_LABEL = { Willpower: 'WP', UltCharge: 'ULT' };

function renderStatusBar(classData, state) {
  const name = classData.meta.name;
  const env  = state.getEnv();

  const items = classData.stats
    .filter(s => STATUS_KEYS.includes(s.key))
    .map(s => {
      const max   = statMax(s, env);
      const val   = state.getStat(name, s.key) ?? s.start;
      const color = STAT_COLORS[s.key] || '#4fc3f7';
      const pct   = max > 0 ? Math.max(0, Math.min(1, val / max)) : 0;
      const isLow = pct > 0 && pct <= 0.25;
      const label = SHORT_LABEL[s.key] || s.key;
      return `
        <div class="si-item${isLow ? ' si-low' : ''}" data-stat-indicator="${s.key}">
          <span class="si-label">${label}</span>
          <div class="si-track" aria-hidden="true">
            <div class="si-fill" style="width:${(pct*100).toFixed(1)}%;background:${color}"></div>
          </div>
          <span class="si-val" style="color:${color}">${val}</span>
        </div>`;
    }).join('');

  return `<div class="status-bar" id="status-bar" aria-label="Quick stats">${items}</div>`;
}

function updateStatusIndicator(statKey, value, max) {
  const item = document.querySelector(`[data-stat-indicator="${statKey}"]`);
  if (!item) return;
  const pct = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const valEl  = item.querySelector('.si-val');
  if (valEl) valEl.textContent = value;
  const fillEl = item.querySelector('.si-fill');
  if (fillEl) fillEl.style.width = `${(pct * 100).toFixed(1)}%`;
  item.classList.toggle('si-low', pct > 0 && pct <= 0.25);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

// Escapes HTML then highlights game-critical inline terms
function renderDesc(text) {
  return esc(text)
    .replace(/EMP\s*[×x]\s*\d+/gi, m => `<span class="emp-tag">${m}</span>`)
    .replace(/\b(UNBLOCKABLE|TRUE DEATH)\b/g, m => `<span class="keyword-tag">${m}</span>`);
}

export function statMax(stat, env) {
  if (stat.secondary && env === 'indoor') return stat.secondary;
  return stat.max;
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
