# Vanguard HUD — Class Definition Language

Each character class lives in a `.js` file inside `classes/` and exports a
single template-literal string as its default export:

```js
export default `
# CLASS
name: MyClass
...
`;
```

---

## Sections

A section begins with `# SECTION_NAME` on its own line (all-caps, underscores).
Blank lines and lines beginning with `//` are ignored everywhere.

---

### # CLASS  *(required)*
Key-value pairs. Required keys: `name`, `flavor`, `icon`.

    name: Ronin
    flavor: Orcish Kindred sword-and-lightning fighter
    icon: ⚡

---

### # STATS  *(required)*
Pipe-separated rows: `Key | Max | Display Label [| options]`

Options (space-separated within the final field):
- `start=N`      — initial value for a new character (default: Max)
- `secondary=N`  — secondary maximum (e.g. indoor move); shows an OUT/IN toggle

    AP        | 10  | Action Points (refreshes each round)
    SP        | 10  | Shield Points (take damage first)
    HP        | 2   | Hull Points
    MP        | 300 | Movement (outdoor / indoor) | secondary=75
    Willpower | 5   | Emergency resource
    UltCharge | 10  | Ultimate Charge | start=0

---

### # WILLPOWER_ACTIONS  *(required)*
One action per line.  `:: note` appended inline is a sub-note.

    Restore all AP
    Restore all SP :: only if unhit last round / just lost HP
    Heal 1 HP :: works at 0 HP

---

### # ABILITIES  *(required)*
May contain `## Sub-section Name` headers to group rows into panels.
Each ability row: `Name | AP | Type | Dmg/Pierce | Description [| star]`

- **AP**: number, `free`, `+N`, `N+U` (uses Ultimate charge), or any text
- **Type**: MELEE · MAGIC · RANGE · REACT · PASSIVE · SCAN
- **Dmg/Pierce**: displayed as-is (`4/—`, `3/3`, `1×8/0`, `+2/+1`)
- **`star`** as the final field marks a signature move (gold highlight)
- A line beginning with `▸` on the line *after* a row appends a warning note

    ## Strip Shields & AP
    Stun Bolt | 1 | MAGIC | 4/— | EMP ×2. | star
    ▸ Blocked: 2 dmg, EMP ×1

---

### # CHECKLIST  *(required)*
Turn-flow items shown with tick-boxes on the Turn tab.
Format: `[icon] Label | Notes [:: warning]`

- Icon prefix: `★` (signature) or `⚠` (warning) — or blank
- `:: warning` inline after the notes is a warning sub-note
- A `▸` line following appends/replaces the warning

    ★ Reserve AP | End turn with ≥1 AP — Recentre +2 = 3 = Swordsight. :: Protects allies

---

### # PASSIVES  *(optional)*
`Name | Description`

---

### # STATUS_EFFECTS  *(optional)*
`Name | Description`

---

### # EXPERTISE  *(optional)*
`Skill Name | Modifier`

    Threat assessment | +5

---

### # CONVICTIONS  *(optional)*
`Conviction | Modifier [| Note]`

    Never Break Under Terror | +5/−5
    Protect the Vulnerable   | +2/−2 | Aura of Terror: −2 to reassure mortals

---

### # OTHER_ACTIONS  *(optional)*
Abilities used rarely; shown on the Reference tab.
Same pipe format as ABILITIES rows (no sub-sections, no `star`).

    Forward Scan | 2 | SCAN | — | 90° cone through weather (5km) and foliage (500m).
    ▸ Stealth returns if LOS breaks

---

### # WAGERS  *(optional)*
`Name | AP | Description`

---

### # INTERCEPT  *(optional)*
Reference rules for intercept/overwatch on the Reference tab.
`Rule Name | AP | Description`
`▸` lines append a warning to the previous row.
