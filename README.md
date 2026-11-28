# Vanguard HUD

An offline-capable, mobile-friendly in-game character tracker for the **Vanguard** tabletop RPG.  
No server required. No build step. Works on any device with a browser.

---

## Features

- **7 tabs**: HUD · OFFENCE · REACT · MISC · EMRG · REF · CLASS
- Live stat trackers with configurable step sizes (AP, SP, HP, DEF, MP, Willpower, Ult Charge)
- Start-of-turn checklist with tick-off and reset
- Ability tables: collapsible rows, fold-all button, type-coloured badges, EMP highlighting
- Emergency (Willpower) quick-reference panel
- Passives displayed on the HUD
- Class switching with confirm + stat reset
- Full offline support via Service Worker (PWA installable)
- Ambient animations: arc gauges breathe, panel shimmers, lightning canvas, scanlines

---

## Deploying to GitHub Pages

**First time:**

1. Push this repo to GitHub (public or private with Pages access).
2. In the repo → **Settings** → **Pages** → Source: **Deploy from branch** → branch: `main` → folder: `/ (root)` → **Save**.
3. After ~1 minute, your app is live at `https://your-username.github.io/vanguard-hud/`.

**That's it.** No build step, no npm install.

---

## Publishing Updates

Whenever you change any files (class definitions, CSS, JS), players automatically get the update:

1. **Bump the version number in two places** — use the same number in both:

   `sw.js` (first line):
   ```js
   const CACHE = "vanguard-hud-v10"; // ← increment
   ```
   `js/app.js` (third line):
   ```js
   const APP_VERSION = 10;            // ← same number
   ```

2. Push all changed files to GitHub.

3. Players visiting the page receive the update automatically — a brief "Update ready — reloading…" toast appears and the page refreshes with fresh content.

> **If a player is still seeing the old version** after a minute or two, they need to clear site data once:
> - **Android Chrome**: Menu (⋮) → Settings → Privacy → Clear browsing data → Cached images and files
> - **iOS Safari**: Settings → Safari → Advanced → Website Data → delete your domain

---

## Local Development

Serve the project over HTTP (ES modules require a web server, not `file://`):

```bash
# Python with no-cache headers (recommended — avoids stale-file headaches)
uv run python -c "
import http.server, os
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-store'); super().end_headers()
    def log_message(self,*a): pass
http.server.test(HandlerClass=H, port=7474)
"
# Then open: http://localhost:7474
# Hard refresh (Ctrl+Shift+R) after edits to bypass the SW cache.
```

### Check JS for syntax errors before pushing

```bash
node --check js/render.js && node --check js/app.js && node --check js/parser.js && node --check js/state.js && node --check sw.js && echo OK
```

This catches stray braces and typos before they reach users.

---

## Adding a New Class

1. Create `classes/my-class.js` using the DSL — copy `classes/ronin.js` as a template.
2. Add **one line** to `classes/index.js`:
   ```js
   export { default as MyClass } from "./my-class.js";
   ```
3. Bump the cache version in `sw.js` and push to GitHub.
   The new class appears in the dropdown immediately — no other files need touching.

---

## Class Definition DSL

Each class file exports a single template-literal string.  
Full specification: see [`DSL-SPEC.md`](DSL-SPEC.md).

### Quick reference

```
# CLASS
name: Ronin
flavor: One-line description shown on the Class tab
icon: ⚡

# STATS
StatKey | Max | Display label [| options]

Options:
  start=N      — initial value (default: Max)
  secondary=N  — secondary max (adds an OUT/IN toggle, used for indoor MP)
  steps=A,B    — custom button step sizes (default: 1,5)

Examples:
  AP        | 10  | Action Points (refreshes each round)
  HP        | 2   | Hull Points
  MP        | 300 | Movement (outdoor / indoor) | secondary=75 steps=5,20
  UltCharge | 10  | Ultimate Charge             | start=0

# WILLPOWER_ACTIONS
Restore all AP
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP

# ABILITIES
## Section Title
AbilityName | AP | Type | Dmg/Pierce | Description [| star]
▸ Warning or note (appears on the line after the ability)

## Defend & React [react]        ← [react] routes this section to the REACT tab

# CHECKLIST
★ Reserve AP | Notes here :: Warning shown in italic
⚠ Battojutsu? | Description :: Confirm timing with GM

# PASSIVES
Passive Name | Description

# STATUS_EFFECTS
Status Name | Description

# EXPERTISE
Skill Name | +5

# CONVICTIONS
Never Break Under Terror | +5/−5

# INTERCEPT
Rule Name | — | Description
▸ Warning note

# OTHER_ACTIONS
Action Name | AP | Type | Dmg | Description
▸ Warning note

# WAGERS
Wager Name | AP | Description

# REST
Half-day | +2 Willpower. Swap loadout items.
Full-day | +5 Willpower, full recovery.
```

### Type values (colour-coded)

| Type      | Colour                               |
| --------- | ------------------------------------ |
| `MELEE`   | Red                                  |
| `MAGIC`   | Purple                               |
| `RANGE`   | Green                                |
| `REACT`   | Blue                                 |
| `PASSIVE` | Grey                                 |
| `SCAN`    | Cyan                                 |
| `INFO`    | Gold banner (non-row reference note) |

### Section tags

- `## Section Title [react]` — routes this abilities section to the REACT tab.
- Everything else goes to the OFFENCE tab.

### DSL symbols

| Symbol | Meaning                                                   |
| ------ | --------------------------------------------------------- |
| `\|`   | Column separator                                          |
| `▸`    | Warning/note line (appears after the row it annotates)    |
| `::`   | Inline warning (checklist items)                          |
| `star` | Final field — marks ability as signature (gold highlight) |

---

## Project Structure

```
index.html              Entry point (no build step)
manifest.json           PWA manifest (name, icons, theme colour)
sw.js                   Service worker — cache version lives here
DSL-SPEC.md             Full DSL specification

classes/
  ronin.js              Ronin class definition
  sentinel.js           Sentinel class definition

js/
  app.js                Entry point: wires parser, state, render, events
  parser.js             Parses class DSL → structured object
  state.js              localStorage-backed stat & checklist state
  render.js             All HTML generation + targeted DOM updates

css/
  theme.css             Design tokens, fonts (Orbitron + Rajdhani)
  layout.css            Responsive grid, sticky header/tab-bar
  panels.css            Panel, gauge, table, badge, button components
  animations.css        Shimmers, arc breathe, lightning, scanlines
```

---

## Stat Keys & Colours

| Key       | Colour        | Notes                                    |
| --------- | ------------- | ---------------------------------------- |
| AP        | Electric blue | Action Points                            |
| SP        | Cyan          | Shield Points                            |
| HP        | Red           | Hull Points                              |
| DEF       | Steel grey    | Defence / Armour Class                   |
| MP        | Green         | Movement; supports `secondary` + `steps` |
| Willpower | Gold          | Emergency resource                       |
| UltCharge | Purple        | Starts at 0; needs 10                    |

Add any additional stat key to `STAT_COLORS` in `js/render.js` to give it a custom colour.

---

## Credits

Built for the Vanguard RPG system. Offline-first PWA — no backend, no dependencies, no build tooling.
