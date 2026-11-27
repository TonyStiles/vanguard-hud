export default `
# CLASS
name: Sentinel
flavor: Heavy power-armor operator. Slow but almost indestructible — soak punishment, hold chokepoints, and protect allies. Where the Ronin strikes like lightning, the Sentinel stands like a wall.
icon: 🛡

# STATS
AP        | 7   | Action Points (refreshes each round)
SP        | 20  | Shield Points (take damage first)
HP        | 4   | Hull Points
DEF       | 5   | Defence (armour class — pierce must equal or exceed to damage hull) | start=5
MP        | 150 | Movement (outdoor / indoor) | secondary=50 steps=5,20
Willpower | 4   | Emergency resource
UltCharge | 10  | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Emergency shields: +5 SP instantly
Restore all AP
Armor Surge: +2 Defence for 1 round :: stacks with existing armour
Heal 1 HP :: cannot exceed max HP
+3 Ult charge
Suppress: enemy within 50m loses 2 AP next turn

# ABILITIES

## Strip Shields & AP
Plasma Burst   | 2    | RANGE | 8/0   | 100m. Burst: spend +2 AP to fire twice.
Ion Grenade    | 3    | RANGE | 5/—   | 20m radius zone. EMP ×3. Zone lands — not targeted.
▸ Check allies in blast zone
Missile Pod    | 4    | RANGE | 12/0  | 300m. Guided: add +2 AP to track a moving target.
▸ Leaves little AP for defence
Void Beam      | 4+U  | MAGIC | —/—   | Spend 10 Ult charge. All SP in LOS (5km) drops to 0. | star
▸ Area effect — confirm allies are out of line of sight

## Break Armour
Shield Bash    | 2    | MELEE | 4/5   | Knockback 5m. Target loses their next reaction.
Mace Strike    | 1    | MELEE | 4/4   | Reach 2m. High piercing — reliable against armoured hull.
Siege Blow     | 4    | MELEE | 15/5  | Cannot move this round. | star
▸ Beats Defence 5 — declare at start of turn
Heavy Stomp    | 2    | MELEE | 6/4   | Affects all within 5m. Knockdown check on each target.

## Finish
Finishing Blow | 2    | MELEE | as mace  | Mace strike on a 0-HP target. True Death.
Execute        | 4    | MELEE | as siege | Siege Blow on a 0-HP immobilised target. True Death. | star

## Defend & React [react]
Fortress       | 3    | REACT   | —/—   | +2 Defence until your next turn. Stacks with armour rating. | star
▸ Activate early in enemy turn for maximum value
Shield Wall    | 1    | REACT   | Def:5 | Block melee and burst fire. Allies within 3m share the benefit.
▸ Must be stationary to maintain
Intercept      | 1    | REACT   | as mace | Strike an attacker targeting any ally within your move range. | star
Overwatch      | 2    | REACT   | gun   | Set 90° cone; fire automatically at any target entering it.
▸ Telegraphed: target may avoid the cone
Counter-blast  | 1    | REACT   | gun   | Reactive plasma shot on an enemy in LOS acting against you.
Clash!         | 1+   | REACT   | —/—   | Oppose enemy Ultimate: +1 tally per AP.

# CHECKLIST
Refresh        | AP back to 7. Ult +2 (unless Ultimate spent and not restarted). Check status effects.
Check state    | SP / HP. If SP < 5 and unattacked last round, Shield Recharge (1 AP → +2 SP).
Read field     | Priority threat? Who needs protection? Mark chokepoints.
⚠ Fortress?   | Activating early in your turn costs 3 AP but covers the whole enemy turn. :: Decide before acting
★ Reserve AP  | Keep ≥2 AP: 1 for Intercept + 1 for Clash. :: Covers allies and counters Ultimates
⚠ Siege Blow? | Siege Blow requires no movement this round. Decide now before spending any MP. :: Declare before moving

# PASSIVES
Power Armor     | Incoming melee damage reduced by 2 (min 1).
Reactive Shields | On taking HP damage: auto-recharge +3 SP.
Iron Will       | Immune to rout. Allies within 10m have a morale floor of 3.

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start.
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. Sentinel immune.
Mental Health | 20 base; reaching 0 risks Cannibal transformation.

# EXPERTISE
Threat assessment | +5
Heavy weapons     | +5
Fortification     | +5
Intimidation      | +5
Engineering       | +5
Medic             | +3

# CONVICTIONS
No soldier left behind | +5/−5
Hold the line          | +5/−5
Protect civilians      | +2/−2

# INTERCEPT
How it works     | —    | On your turn, prime any attack. Fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | —    | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent; Sentinel's lower speed limits intercept zone
Ranged Intercept | —    | Pick 1 of 8 compass directions (telegraphed). Hits if they move or act inside that line.
▸ Combine with Overwatch for overlapping coverage
AOE Intercept    | —    | Pick a grid zone; the attack drops there when triggered.
▸ Sentinel excels here — missile pod AOE on a doorway is devastating

# OTHER_ACTIONS
Forward Scan     | 2   | SCAN | — | 90° cone through weather (5km) and foliage (500m).
Piercing Scan    | 2   | SCAN | — | See through 100m destructible / 50m fortified walls.
Seismic Scan     | 3   | SCAN | — | Reveal layout of a building or underground structure on touch.
Passive Radar    | 0   | SCAN | — | Line-of-sight tracking in clear zones. Always on.
Free Running     | 2   | —    | — | Wall-running, climbing, parkour for the turn.
▸ GM may impose additional AP cost in full power armor
Flight           | 6   | —    | — | Move 3D at normal speed; immune to short-range melee.
▸ AP cost +2 vs lighter classes; note elevation
Interact / Force | 1   | —    | — | Doors, debris, jump-start machines.
Improvise        | 1   | —    | — | Creative move via combat wager; one attempt.
Initiative wager | var.| —    | — | Bid AP at round end for next-round Advantage.
▸ Coordinate with team before bidding

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20.
Expertise    | —    | +5 bonus applies to: Threat assessment · Heavy weapons · Fortification · Intimidation · Engineering · Medic (+3).
Convictions  | ±5/±2 | No soldier left behind ±5 · Hold the line ±5 · Protect civilians ±2.
Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
`;
