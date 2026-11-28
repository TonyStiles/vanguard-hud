export default `
# CLASS
name: Witch
flavor: Elven Kindred twin-cell arcane artillery. Fragile (HP 1) — fight from cover, declare Circle of Power to slash spell costs, then Singularity drags the pack together and Solar Smite burns it. Always keep 1 AP for Barrier Step.
icon: 🔮

# STATS
AP        | 12  | Action Points (refreshes each round)
SP        | 10  | Shield Points (take damage first)
HP        | 1   | Hull Points
DEF       | 2   | Defence (armour class — pierce must equal or exceed to damage hull) | start=2
MP        | 200 | Movement (outdoor / indoor) | secondary=50 steps=5,20
Willpower | 5   | Emergency resource
UltCharge | 12  | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Restore all AP
Double movement for 1 round
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP
+3 Ult charge
Clear all status effects / stop a rout / +3 morale

# ABILITIES

## Set Up (start of turn)
AP costs     | — | INFO | — | Spell costs are shown Normal / Circle of Power (Sorcerer −1 already applied, minimum 1 AP per cast).
Circle of Power | 0 | — | — | Declare at the START of your turn, before moving. Movement drops to 0m. All spell AP costs a further −2 (−3 total with Sorcerer, min 1). | star
▸ Barrier Step still works. Lasts until your next turn. Pick your position BEFORE declaring
Calamity     | 2 | — | — | Declare at start of turn. Lock to ONE Magi-Cell school until next turn: its spells get +1 Dmg and +1 effect stack.
▸ You can only cast the chosen school
Twin Ritual  | 0 | — | — | Soul-link an ally within 30m. With your permission they may split or fully transfer the AP cost of their spells onto your AP pool.
▸ Agree limits with the ally — it drains YOUR AP

## Gather — Gravimancy (control)
Singularity  | 2/1 | MAGIC | — | Reactive tactical. Sustained micro-rift: 30m radius, line of sight, x3 Heavy. Pulls every hostile in the area to its centre. | star
▸ Signature combo: Singularity, then Solar Smite on the cluster
Grav Blast   | 1/1 | MAGIC | 6/4 | Shotgun-style 50m × 10m beam. x2 Heavy. Enemies within 10m of the beam are pulled into the Heavy zone.
Horizon Beam | 5/3 | MAGIC | 6/5 | Charge. Splash 4/2/1 dmg at 10/20/30m on solid targets. x3 Heavy, 50m knockback, 4 impact dmg.

## Burn — Pyromancy (damage)
Solar Smite  | 2/1 | MAGIC | +2/— | Charge. Detonates when a melee attack connects or is blocked: +2 Dmg, +6 Aflame. | star
▸ Ask GM: does each of the 3 Pattern Staff attacks carry the detonation?
Firebolt     | 1/1 | MAGIC | 3/— | x2 Aflame. Ignites a 5m radius fire zone.
Flamethrower | 1/1 | MAGIC | 2/— | 100m stream, x2 Aflame, ignites a 2m × 30m fire line. Built for repeated streaming.

## Ultimate
GRAND HEAVY  | 5/3+U | MAGIC | — | Spend 12 Ult charge. Costs 6 AP PER TURN (5 with Sorcerer, 3 in Circle of Power), +1 AP per friendly exempted. x4 Heavy (−100m movement) on all non-exempted until dismissed or you hit 0 AP. Non-Clash. | star
▸ Pay upkeep first each turn or dismiss. Say: "Collapse the Spacetime Lattice! Crush Their Stride Beneath Dying Stars! GRAND HEAVY!"
INFERNO      | 3/1+U | MAGIC | 3/— | Cell 02 ultimate option. Spend 8 Ult charge. 100m-wide plasma wave, x6 Aflame, destroys Destructible and Fortified cover.
▸ Costs 4 AP base: 3 with Sorcerer, 1 in Circle of Power

## Melee & Guns
Staff strike | 1 | MELEE | 2/3 | Reach 2m. Pattern Staff: up to 3 basic attacks OR blocks for 1 AP.
Sweep        | 1 | MELEE | 2/3 | Wide spinning arc hits ALL adjacent targets within 2m.
SMG fire     | 1 | RANGE | 1×8/0 | Rush: one free shooting attack per turn if target within 50m.
▸ Shields only — Pierce 0 cannot touch hull. Strip SP before dropping spells

## Defend & React [react]
Barrier Step | 1 | REACT | — | Move up to 30m, any direction, with Defence 2 and Shieldwall. Reactive or on your turn; bonus move never deducts from MP. | star
▸ Your escape button — keep ≥1 AP
Deflect      | 1 | REACT | Def:4 | Staff block. Halves incoming spell damage, but elemental stacks still apply.
Counter      | 1 | REACT | as strike | After a successful block or parry, a free melee strike before the enemy's next action.
Tactical Dodge | 1 | REACT | — | Shift 10m. Needs 10m unspent movement.
▸ In Circle of Power your movement is 0m, so Dodge has nothing to spend — use Barrier Step
Covering Fire | 1 | REACT | gun | Shoot when enemy moves or acts in LOS.
▸ Dodgeable — Intercept (p2) is not
Clash!       | 1+ | REACT | —/— | Oppose enemy Ultimate: +1 tally per AP spent.
▸ Grand Heavy cannot start a Clash

# CHECKLIST
★ Cover first  | Step into solid cover BEFORE casting. HP 1 — never stand exposed in an open corridor. :: Glass cannon
⚠ Circle of Power? | Declare before moving or acting. Movement becomes 0m, so position first. :: Choose your spot the turn before
Upkeep         | Pay Grand Heavy (5 AP / 3 in Circle, +1 per exempted ally) or dismiss it. :: Deducted before new spending
Calamity?      | 2 AP, declared at start of turn. Locks you to one school until next turn.
Refresh        | AP back to 12. Ult +3 (unless Ultimate spent and not restarted). Check Heavy / Aflame stacks.
Check state    | SP / HP / status. Shield Recharge (1 AP → +2 SP) if unattacked or just lost HP.
Read field     | Can Singularity cluster them? Then Solar Smite. Stealth or unknown Defence? Scan.
★ Reserve AP   | Keep ≥1 AP for Barrier Step. :: Your only escape from being targeted

# PASSIVES
Duality           | Twin Magi-Cell: cast from two disciplines at once (Gravimancy + Pyromancy).
Sorcerer          | All spell AP costs −1, minimum 1 AP per cast.
Soul Infusion     | Soul Weapons have Piercing 3, are weightless, basic attack 1 AP, Block 1 AP (Defence 4).
Pattern Staff     | Up to 3 basic attacks or blocks for 1 AP.
Spellsword        | Elven tradition: runic wards and thaumion circuits woven into weapons and interfaces.
High-Speed Custom | Light cybernetic frame built for rapid overland traversal and evasion wagers.
Heavy             | −25m movement per stack. Stacks set duration in turns; Soul Weapon hits add x1 per 2 dmg (round up).
Aflame            | 1 dmg at end of every turn; stacks drain −1 per turn unless in an ignited fire zone. Blocks only halve pyro damage.

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start (each stack applied separately).
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. ▸ Round 5 automatic rout check
Mental Health | 20 base; reaching 0 risks Cannibal transformation.

# EXPERTISE
Computers — Arcane programming      | +5
Arcane — Reality anomalies          | +5
Arcane — Wards and rune coding      | +5
Engineering — Magitech systems      | +5
Science — Magical environments      | +5

# CONVICTIONS
Knowledge Must Be Shared, Never Hoarded | +5/−5
Respect the Laws of Conservation        | +2/−2
Fireteam loyalty                        | +5/−5 | Over-Analytical Focus: −2 to Guile or Persuasion when forced to bluff or rush past an unexamined mystery (passive)

# INTERCEPT
How it works     | — | On your turn, prime any attack. It fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | — | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent to extend your intercept zone
Ranged Intercept | — | Pick 1 of 8 compass directions (telegraphed — enemy sees the target lock). Hits if they move or act inside that line.
▸ Telegraphed: a smart enemy can avoid the line
AOE Intercept    | — | Pick a grid zone; the attack drops there when triggered.
▸ Excellent on doorways and chokepoints
Example 1        | — | Enemies funnel through a doorway. Set an AOE Intercept on that zone with Firebolt. When one steps in, the fire zone drops on it automatically — and dodge cannot save it.
Example 2        | — | Your Circle of Power leaves you at 0m movement, so a Melee Intercept is weak. Prefer AOE or Ranged Intercepts while anchored.

# OTHER_ACTIONS
Shield Recharge   | 1   | —    | — | +2 SP. Only if unattacked since your last turn or just lost HP. (1 Willpower restores all SP.) ▸ Check this during "Check state" at turn start
Passive Radar     | 0 | SCAN | — | Line-of-sight tracking in clear zones. Always on.
Forward Scan      | 2 | SCAN | — | 90° cone through weather (5km) and foliage (500m).
Piercing Scan     | 2 | SCAN | — | See through 100m destructible walls / 50m fortified bunkers.
Beam Scan         | 3 | SCAN | — | Reveals stealth and camouflage in direct line of sight.
▸ Stealth returns if LOS breaks
Seismic Scan      | 3 | SCAN | — | Reveal layout of a building or underground structure you touch.
Analysis          | 4 | SCAN | — | Full enemy statblock: Defence, SP, HP.
▸ Use when armour rating is unknown
Free Running      | 2   | —    | — | Wall-running, climbing, parkour for the turn.
Flight            | 4   | —    | — | Move 3D at normal speed; immune to short-range melee.
▸ Note elevation at end of turn
Interact / Force  | 1   | —    | — | Doors, debris, jump-start machines. Witch: half AP cost to charge or jump-start machines, arc power up to your Power Level in metres (10m).
Improvise         | 1   | —    | — | Creative move via combat wager; one attempt.
Pick up / Throw   | 1/1 | —    | — | Stow or hurl an object (drop is free).
Initiative wager  | var.| —    | — | Disadvantaged side bids AP at round end for next-round Advantage.
▸ Coordinate with team before bidding

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20. Combat: 1 AP, 1 try. Out of combat: 3 tries.
Expertise    | —    | +5 bonus applies to the listed expertise niches.
Convictions  | ±5/±2 | Knowledge Must Be Shared ±5 · Respect the Laws of Conservation ±2 · Fireteam loyalty ±5.
▸ Over-Analytical Focus: −2 to Guile or Persuasion when pushing past a mystery

Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
`;
