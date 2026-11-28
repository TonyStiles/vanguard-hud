export default `
# CLASS
name: Champion
flavor: Dwarven Kindred immovable frontliner and aura buffer. Hardest to kill (SP 20, HP 3). Plant Stonewalls to build cover, swap Polarity for free to buff yourself or the team, and punish anyone who closes in with Phalanx.
icon: 🛡

# STATS
AP        | 10  | Action Points (refreshes each round)
SP        | 20  | Shield Points (take damage first)
HP        | 3   | Hull Points
DEF       | 2   | Defence (armour class — pierce must equal or exceed to damage hull) | start=2
MP        | 200 | Movement (outdoor / indoor) | secondary=50 steps=5,20
Willpower | 5   | Emergency resource
UltCharge | 14  | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Restore all AP
Double movement for 1 round
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP
+3 Ult charge
Clear all status effects / stop a rout / +3 morale

# ABILITIES

## Stance & Aura
Polarity     | 0 | — | — | Switch between Offensive and Defensive mode at any time on your turn (once per turn, even mid-move). | star
▸ Offensive: buffs affect ONLY you. Defensive: 20m aura affects allies, but NOT you
One For All  | 2 | — | — | Once per turn toggle. Offensive: +4 SP per round to you alone. Defensive: 20m radius, +4 SP per round to all allies inside. | star
▸ Active part of a round? Halve cost and buff. Pay at start of turn as upkeep
Phalanx      | — | PASSIVE | — | One free reactive melee strike when you close into an enemy with a shorter weapon, or one closes into you. | star
▸ Polearm reach 6m — most enemies are inside your threat zone
Stalwart     | — | PASSIVE | — | You cannot be knocked back while blocking.

## Build — Terramancy
Stonewall    | 2 | MAGIC | — | Tactical, castable reactively. Wall 5m tall × 20m wide within 30m. Fortified cover (DEF 3+). Permanent. | star
▸ Creates cover for fragile teammates. Can also build structures out of combat (Builders)
Black Lance  | 1 | MAGIC | 3/2 | Bolt. 30m knockback, x2 Quake, +2 impact dmg. Knocks back even if blocked.
Stalagstrike | 4 | MAGIC | 5/2 | Charge. Spike from beneath, x3 Quake. Needs direct LOS. Cannot be blocked by a Soul Weapon.
VLAD         | 8+U | MAGIC | 5/2 | Spend 14 Ult charge. Every hostile within 100m is hit by up to four Stalagstrikes (5 dmg, Pierce 2, x3 Quake, unblockable by Soul Weapons). Non-Clash. | star
▸ Say: "Crushing Weight of Shattered Earth! Rise From the Deep and Impale the Wicked! VLAD!"
Quake        | — | INFO | — | −10m movement per stack when a Terramancy spell hits or is blocked. Constructs stay permanently on the battlefield.

## Charge & Strike
Charge Burst (Offensive) | 1 | MELEE | 2/— | 50m straight-line dash, 2 dmg, 30m line knockback (+2 impact dmg if target hits something solid). | star
Charge Burst (Defensive) | 1 | MELEE | 2/— | Circular 30m-radius shockwave centred on you, 2 dmg, 30m outward knockback (+2 impact).
Polearm strike | 1 | MELEE | 4/3 | Reach 6m. Unblocked hits add Quake: x1 per 2 dmg (4 dmg = x2).
Viper Flourish | 1 | MELEE | 4/3 | After blocking (or on your turn) move up to 5m and attack. Can evade an attack if 5m clears its reach.
Reversal     | 1 | MELEE | 2/— | If your polearm attack is blocked or parried: advance and fire a haft burst, 2 dmg, 10m knockback.
Dragoon Dive | 3 | MELEE | 12/4 | High leaping spear strike, 50m of movement. Cannot be used indoors.
Sweep        | 3 | MELEE | — | Reactive. 6m low swipe to trip. Unblockable. Ends target movement, halves next turn's.
Shotgun      | 1 | RANGE | 1×8/0 | One blast of 8 pellets (1 dmg each). Close Encounters: cannot be blocked or parried. −1 dmg per 20m range.
Automatic Rifle | 1 | RANGE | 1×6/1 | Select Fire (0 AP, once per turn): Burst Mode — 3 shots per AP, Pierce 2, cannot be blocked.
▸ Shields only unless Pierce ≥ Defence — Burst Pierce 2 reaches Defence 2 hulls

## Defend & React [react]
Indomitable Dash (Offensive) | 1 | REACT | Def:3 | 20m forward dash at Defence 3 for the whole step. Shieldwall: stops several projectiles from one burst. | star
Indomitable Canopy (Defensive) | 1/blocked | REACT | Def:3 | Stationary 10m-radius bubble, Defence 3, Shieldwall. 1 AP per attack blocked. | star
Block        | 1 | REACT | Def:4 | Polearm guard; projectiles 1 AP each (Shieldwall covers bursts).
Tactical Dodge | 1 | REACT | — | Shift 10m. Needs 10m unspent movement.
Covering Fire | 1 | REACT | gun | Shoot when enemy moves or acts in LOS.
▸ Dodgeable — Intercept (p2) is not
Clash!       | 1+ | REACT | —/— | Oppose enemy Ultimate: +1 tally per AP spent.
▸ VLAD cannot start a Clash

# CHECKLIST
★ Polarity      | Choose Offensive (self-only buffs, dash) or Defensive (20m ally aura, Canopy). 0 AP, switch any time this turn. :: You get no buffs in Defensive
★ One For All   | 2 AP per turn, toggle once. +4 SP per round (self or 20m allies depending on Polarity). :: Pay before new spending
⚠ Reserve AP   | Keep AP for Indomitable Dash / Canopy (1 AP each) and reactive Stonewall (2 AP). :: Cover for the squad
Refresh         | AP back to 10. Ult +3 (unless Ultimate spent and not restarted). Check Quake stacks on you.
Check state     | SP / HP / status. Shield Recharge (1 AP → +2 SP) if unattacked or just lost HP.
Read field      | Which lane needs a Stonewall? Who is exposed? Hold the front.

# PASSIVES
Stalwart            | Cannot be knocked back while blocking.
Virtuous Strength   | Heavy Weapons do not reduce your movement.
Phalanx Protocol    | Free reactive melee attack when closing into, or being closed on by, a shorter-weapon enemy.
Construct           | Terramancy spikes, walls and boulders stay permanently on the battlefield.
Builders            | Cast Stonewall out of combat to build stone or earth structures (DM discretion).
Elemental Infusion  | Unblocked Soul Weapon hits add x1 Quake per 2 dmg (round up).

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start (each stack applied separately).
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. ▸ Round 5 automatic rout check
Mental Health | 20 base; reaching 0 risks Cannibal transformation.
Quake        | −10m movement per stack. Applied when a Terramancy spell hits or is blocked.

# EXPERTISE
Engineering — Structural mechanics   | +5
Tactics — Subterranean environments  | +5
Tactics — Fighting in formation      | +5
Leadership — Lead from the front     | +5
Medicine — Combat medic              | +5
Methodology — Practical understanding | +5
Tactics — Close quarters combat      | +5

# CONVICTIONS
Protect the Innocent             | +5/−5
Structural Integrity Above All   | +2/−2
Fireteam loyalty                 | +5/−5 | Pure Heart: harm to civilians or comrades costs 1 extra Mental Health (passive)

# INTERCEPT
How it works     | — | On your turn, prime any attack. It fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | — | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent to extend your intercept zone
Ranged Intercept | — | Pick 1 of 8 compass directions (telegraphed — enemy sees the target lock). Hits if they move or act inside that line.
▸ Telegraphed: a smart enemy can avoid the line
AOE Intercept    | — | Pick a grid zone; the attack drops there when triggered.
▸ Excellent on doorways and chokepoints
Example 1        | — | Enemy flankers keep slipping toward your squishy teammate. Set a Melee Intercept with the polearm — your 6m reach and Phalanx punish anyone who reacts inside it.
Example 2        | — | A corridor needs holding. Set an AOE Intercept on the doorway zone; when something steps in, the attack drops on it and dodge cannot save it.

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
Interact / Force  | 1   | —    | — | Doors, debris, jump-start machines. Champion cost −2 AP (minimum 0). Heavy weapons do not slow you (Virtuous Strength).
Improvise         | 1   | —    | — | Creative move via combat wager; one attempt.
Pick up / Throw   | 1/1 | —    | — | Stow or hurl an object (drop is free).
Initiative wager  | var.| —    | — | Disadvantaged side bids AP at round end for next-round Advantage.
▸ Coordinate with team before bidding

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20. Combat: 1 AP, 1 try. Out of combat: 3 tries.
Expertise    | —    | +5 bonus applies to the listed expertise niches.
Convictions  | ±5/±2 | Protect the Innocent ±5 · Structural Integrity Above All ±2 · Fireteam loyalty ±5.
▸ Pure Heart: harm to civilians/comrades costs an extra Mental Health

Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
`;
