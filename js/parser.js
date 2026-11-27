// js/parser.js — parses the class definition DSL into a structured object

export function parseClassDefinition(md) {
  const sections = splitSections(md);

  return {
    meta:            parseKeyValue(sections.CLASS || ''),
    stats:           parseStats(sections.STATS || ''),
    willpowerActions: parseWillpowerActions(sections.WILLPOWER_ACTIONS || ''),
    abilities:       parseAbilities(sections.ABILITIES || ''),
    checklist:       parseChecklist(sections.CHECKLIST || ''),
    passives:        parsePipeTable(sections.PASSIVES || ''),
    statusEffects:   parsePipeTable(sections.STATUS_EFFECTS || ''),
    expertise:       parsePipeTable(sections.EXPERTISE || ''),
    convictions:     parsePipeTable(sections.CONVICTIONS || ''),
    otherActions:    parseAbilityRows(sections.OTHER_ACTIONS || ''),
    wagers:          parsePipeTable(sections.WAGERS || ''),
    intercept:       parsePipeTable(sections.INTERCEPT || ''),
    rest:            parsePipeTable(sections.REST || ''),
  };
}

// ─── Section splitter ────────────────────────────────────────────────────────

function splitSections(md) {
  const sections = {};
  let current = null;
  const buf = [];

  for (const raw of md.split('\n')) {
    const line = raw.trimEnd();
    const m = line.match(/^# ([A-Z_]+)\s*$/);
    if (m) {
      if (current) sections[current] = buf.join('\n');
      current = m[1];
      buf.length = 0;
    } else if (current) {
      buf.push(line);
    }
  }
  if (current) sections[current] = buf.join('\n');
  return sections;
}

// ─── Section parsers ──────────────────────────────────────────────────────────

function parseKeyValue(text) {
  const result = {};
  for (const line of lines(text)) {
    const m = line.match(/^(\w+):\s*(.+)/);
    if (m) result[m[1]] = m[2].trim();
  }
  return result;
}

function parseStats(text) {
  const stats = [];
  for (const line of lines(text)) {
    const parts = splitPipe(line);
    if (parts.length < 3) continue;
    const [key, maxStr, label, ...opts] = parts;
    const max = parseInt(maxStr) || 0;
    const stat = { key, max, start: max, label, secondary: null, steps: null };

    for (const opt of opts.join(' ').split(/\s+/)) {
      const o = opt.match(/^(\w+)=(.+)$/);
      if (!o) continue;
      if (o[1] === 'start')     stat.start     = parseInt(o[2]);
      if (o[1] === 'secondary') stat.secondary = parseInt(o[2]);
      if (o[1] === 'steps')     stat.steps     = o[2].split(',').map(Number);
    }
    stats.push(stat);
  }
  return stats;
}

function parseWillpowerActions(text) {
  const result = [];
  for (const line of lines(text)) {
    const [textPart, notePart] = line.split('::').map(s => s.trim());
    if (textPart) result.push({ text: textPart, note: notePart || null });
  }
  return result;
}

function parseAbilities(text) {
  const sections = [];
  let current = null;

  for (const line of rawLines(text)) {
    if (!line.trim() || line.trimStart().startsWith('//')) continue;

    const sub = line.match(/^## (.+?)(?:\s*\[(\w+)\])?\s*$/);
    if (sub) {
      if (current) sections.push(current);
      current = { title: sub[1].trim(), rows: [], tag: sub[2] || null };
      continue;
    }

    if (!current) {
      current = { title: 'Actions', rows: [] };
    }

    if (/^▸/.test(line)) {
      if (current.rows.length) {
        current.rows[current.rows.length - 1].warning = line.replace(/^▸\s*/, '').trim();
      }
      continue;
    }

    const row = parseAbilityLine(line);
    if (row) current.rows.push(row);
  }

  if (current && current.rows.length) sections.push(current);
  return sections;
}

function parseAbilityLine(line) {
  const parts = splitPipe(line);
  if (parts.length < 4) return null;
  const [name, ap, type, dmg, desc = '', ...rest] = parts;
  return {
    name: name.trim(),
    ap:   ap.trim(),
    type: type.trim(),
    dmg:  dmg.trim(),
    desc: desc.trim(),
    star: rest.some(r => r.trim() === 'star'),
    warning: null,
  };
}

// Same as parseAbilities rows but no sub-sections or star flag
function parseAbilityRows(text) {
  const rows = [];
  for (const line of rawLines(text)) {
    if (!line.trim() || line.trimStart().startsWith('//')) continue;
    if (/^▸/.test(line)) {
      if (rows.length) rows[rows.length - 1].warning = line.replace(/^▸\s*/, '').trim();
      continue;
    }
    const row = parseAbilityLine(line);
    if (row) rows.push(row);
  }
  return rows;
}

function parseChecklist(text) {
  const items = [];
  for (const line of rawLines(text)) {
    if (!line.trim() || line.trimStart().startsWith('//') || line.match(/^## /)) continue;
    if (/^▸/.test(line)) {
      if (items.length) items[items.length - 1].warning = line.replace(/^▸\s*/, '').trim();
      continue;
    }

    let icon = '';
    let rest = line;
    if (line.startsWith('★')) { icon = '★'; rest = line.slice(1).trimStart(); }
    else if (line.startsWith('⚠')) { icon = '⚠'; rest = line.slice(1).trimStart(); }

    const pipeIdx = rest.indexOf('|');
    if (pipeIdx === -1) continue;
    const label = rest.slice(0, pipeIdx).trim();
    const afterPipe = rest.slice(pipeIdx + 1);
    const [notesPart, warningPart] = afterPipe.split('::').map(s => s.trim());

    items.push({
      icon,
      label,
      notes:   notesPart   || '',
      warning: warningPart || null,
    });
  }
  return items;
}

// Generic pipe table — returns [{ cols: string[], warning: string|null }]
function parsePipeTable(text) {
  const rows = [];
  for (const line of rawLines(text)) {
    if (!line.trim() || line.trimStart().startsWith('//')) continue;
    if (/^▸/.test(line)) {
      if (rows.length) rows[rows.length - 1].warning = line.replace(/^▸\s*/, '').trim();
      continue;
    }
    const parts = splitPipe(line);
    if (parts.length >= 1) rows.push({ cols: parts, warning: null });
  }
  return rows;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function lines(text) {
  return text.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'));
}

function rawLines(text) {
  return text.split('\n').map(l => l.trimEnd());
}

function splitPipe(line) {
  return line.split('|').map(s => s.trim());
}
