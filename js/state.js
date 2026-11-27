// js/state.js — localStorage-backed character state

const STORAGE_KEY = 'vanguard-hud-v1';

let _s = _load();

function _load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || _default();
  } catch {
    return _default();
  }
}

function _default() {
  return { currentClass: null, classes: {}, env: 'outdoor' };
}

function _save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(_s));
}

function _ensureClass(name) {
  if (!_s.classes[name]) _s.classes[name] = { stats: {}, checklist: {} };
}

// ─── Class selection ──────────────────────────────────────────────────────────

export function getCurrentClass()      { return _s.currentClass; }
export function setCurrentClass(name)  { _s.currentClass = name; _save(); }

// ─── Environment (outdoor / indoor — affects MP max) ─────────────────────────

export function getEnv()              { return _s.env || 'outdoor'; }
export function setEnv(e)             { _s.env = e; _save(); }

// ─── Stats ───────────────────────────────────────────────────────────────────

export function getStat(className, key) {
  return _s.classes[className]?.stats?.[key] ?? null;
}

export function setStat(className, key, val) {
  _ensureClass(className);
  _s.classes[className].stats[key] = val;
  _save();
}

// Seed any stats not yet stored (preserves existing values across sessions)
export function initClassStats(className, statsArray) {
  _ensureClass(className);
  for (const stat of statsArray) {
    if (_s.classes[className].stats[stat.key] === undefined) {
      _s.classes[className].stats[stat.key] = stat.start;
    }
  }
  _save();
}

export function resetClassStats(className, statsArray) {
  _ensureClass(className);
  _s.classes[className].stats = {};
  _s.classes[className].checklist = {};
  for (const stat of statsArray) {
    _s.classes[className].stats[stat.key] = stat.start;
  }
  _save();
}

// ─── Checklist ───────────────────────────────────────────────────────────────

export function getChecklist(className) {
  return _s.classes[className]?.checklist || {};
}

export function toggleChecklist(className, index) {
  _ensureClass(className);
  const c = _s.classes[className].checklist;
  c[index] = !c[index];
  _save();
}

export function resetChecklist(className) {
  _ensureClass(className);
  _s.classes[className].checklist = {};
  _save();
}
