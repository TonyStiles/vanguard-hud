export default `
// NOTE: The Hunter pilot record's page 6 (social dossier) is a copy of the Ronin's (Bodyguard, Orcish Kindred, Ronin expertise).
// EXPERTISE and CONVICTIONS are therefore omitted until the real Hunter values are supplied.

# CLASS
name: Hunter
flavor: Erde Kindred scout, sniper and trapper. Stay still under Ambush Predator to be untargetable, sweep rooms with cheap scans, stockpile Summoned Swords, lay traps, and Lock On for an unevadable shot. Hookshot out if cover is blown.
icon: 🎯

# STATS
AP        | 10  | Action Points (refreshes each round)
SP        | 14  | Shield Points (take damage first)
HP        | 1   | Hull Points
DEF       | 2   | Defence (armour class — pierce must equal or exceed to damage hull) | start=2
MP        | 200 | Movement (outdoor / indoor) | secondary=50 steps=5,20
Willpower | 5   | Emergency resource
UltCharge | 15  | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Restore all AP
Double movement for 1 round
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP
+3 Ult charge
Clear all status effects / stop a rout / +3 morale

# ABILITIES

## Recon & Setup
Scout Sniper | — | PASSIVE | — | All Battle Scans cost 1 AP less (see Other Actions). | star
Ambush Predator | — | PASSIVE | — | If you take NO movement this round, you cannot be targeted. Attacks, abilities and taking damage break stealth until your next turn. | star
▸ Exceptions: Gravity Bow shots and your first two suppressed shots each turn do not break stealth
Wolf Pack    | 2 | — | — | Mark a target in direct LOS. Until next round starts, the first attacking action by each friendly against it costs −1 AP.
Trapper      | 2 | — | — | Place a cloaked trap in a hex within 10m (2 hexes). Triggers when an enemy enters it, then is destroyed. Two types: Beartrap or Snare.
▸ Write the hex (and Snare direction) down for your team, hidden from the DM. Declare AP use by turn end
Beartrap     | — | INFO | 1 | Friction ward and cutting jaws: 1 dmg, cannot be evaded by movement, target immobilised until their next turn.
Snare        | — | INFO | — | Gravity launcher: throws the target 20m (4 hexes) in the direction you pre-declared.

## Lock On (stationary + stealth)
Lock On      | 0 | — | — | If you made no movement this turn and Ambush Predator is active, declare Lock On to unlock sniper abilities. One at a time. | star
▸ Moving or breaking stealth ends Lock On
Nowhere to Run | base | RANGE | gun | Requires Lock On. Fire a single shot with a firearm that cannot be evaded by movement. | star
▸ Costs the firearm's normal AP

## Strip & Hex — Animancy
Summoned Swords | 1 | MAGIC | 3/2 | Three floating pseudo-blades: 3 dmg each (3 attacks), x1 Hex each. Melee, block, or launch for 0 extra AP at any time. Stockpile them. | star
▸ Stockpile out of sight, then burst on an exposed flank
Soul Beam    | 3 | MAGIC | 4×3/3 | Charge. Dense soul-mass beam hits three times continuously, x2 Hex per hit. Must be blocked or evaded three separate times.
Dispel       | 1 | MAGIC | —/— | Tactical. Photon-wavelength thaumion pulse: x2 Hex stacks, no physical harm.
▸ Hex: 1 stack = no Ultimates, 2 = no Charge spells, 3 = no Bolt spells, 4 = no Tactical spells. −1 stack per turn
SOUL REND    | 6+U | MAGIC | —/4 | Clash Ultimate. Spend 15 Ult charge. Initial Clash tally 20. Spectral blade strike with 30m (6 hex) reach: instantly kills anything it hits. | star
▸ Can start or join a Clash. Say: "Tolling Bell! Howling Scythe! I Beseech Thee, Blade of Graves, Instrument of Death! Harvest the Wicked! SOUL REND!"

## Guns
Gravity Bow  | 1 | RANGE | 4/3 | 1 shot. Stealth Archer: x2 Hex on hit, scales with Soul Weapon damage upgrades, zero light or noise — never breaks stealth. | star
Handgun fire | 1 | RANGE | 1×3/0 | Quickdraw (passive): one free (0 AP) reactive shot on enemy's turn.
▸ Ask GM: what triggers Quickdraw, and how often?

## Melee & Throwing
Knife strike | 1 | MELEE | 2/3 | Reach 1m. Backstab: +3 dmg vs a target's back (5 total).
Swipe        | 1 | MELEE | 2/3 | Two quick cuts, must be blocked separately. No Backstab bonus.
Grapple      | 3 | MELEE | — | Unblockable. Throws target to the floor: ends their move, halves their next move, grants you a free attack.
Owl Flight   | 1 | REACT | — | Acrobatic shift to a point behind an enemy within 20m (4 hexes).
▸ Sets up Backstab
Throw (Yeet) | 1 | MELEE | 2/3 | True Soul Weapon strike at ANY range, then warps back to your hand.
Boomerang    | 2 | MELEE | 2/3 | Bounces to a 2nd and 3rd target in LOS.
Kobe         | 2 | MELEE | 2/3 | Target-tracking throw that cannot be evaded.
Curveball    | 2 | MELEE | 2/3 | Throw from an unseen angle; unblockable.
Throwing Stance | 0 | — | — | Once per turn: throwing abilities cost −1 AP, but you cannot block until your next turn.

## Defend & React [react]
Hookshot     | 1 | REACT | — | Grapple any floor, wall, object, friendly or enemy within 50m (10 hexes) and pull yourself to it. | star
▸ Escape when cover is blown
Block        | 1 | REACT | Def:4 | Melee guard; projectiles 1 AP each (Shieldwall covers bursts).
Critical Parry | var. | REACT | ×2 dmg | Knife only. Wager AP; beat attacker's remaining AP = free unavoidable double-damage hit.
Tactical Dodge | 1 | REACT | — | Shift 10m. Needs 10m unspent movement.
▸ Using it means you moved — stealth is lost
Covering Fire | 1 | REACT | gun | Shoot when enemy moves or acts in LOS.
▸ Dodgeable — Intercept (p2) is not
Clash!       | 1+ | REACT | —/— | Oppose enemy Ultimate: +1 tally per AP spent.

# CHECKLIST
★ Stay still?  | Ambush Predator only works if you take NO movement this round. Decide before moving. :: Moving costs your stealth
★ Lock On?     | Declare before acting if stationary and stealthed. Unlocks Nowhere to Run.
⚠ Stealth break | Attacks, abilities and damage break stealth until next turn. Gravity Bow and your first two suppressed shots do not. :: Ask GM what counts as suppressed
Traps          | Write trap hexes (and Snare direction) down, hidden from the DM. Declare AP use by turn end.
Refresh        | AP back to 10. Ult +3 (unless Ultimate spent and not restarted). Check Hex stacks.
Check state    | SP / HP / status. Shield Recharge (1 AP → +2 SP) if unattacked or just lost HP.
Read field     | Scan before breaching (scans are 1 AP cheaper). Which target to Wolf Pack mark?
★ Reserve AP   | Keep ≥1 AP for Hookshot or Owl Flight. :: Your way out if cover is blown

# PASSIVES
Ambush Predator  | Stationary active camouflage: no movement this round = cannot be targeted. Can start true Ambushes.
Scout Sniper     | All Battle Scans cost 1 AP less.
Raw Thaumion     | Animancy shapes raw magic into floating pseudo-weapons whose blasts lock down enemy spellcasting.
Soul Infusion    | Soul Weapons Piercing 3. Unblocked hits inflict x1 Hex per 2 dmg (round up).
Backstab         | +3 dmg when striking a target's back.
Stealth Archer   | Gravity Bow inflicts x2 Hex, makes no light or noise, never breaks stealth.
Yeet             | Thrown Soul Weapon strikes at any range for 1 AP, then returns.

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start (each stack applied separately).
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. ▸ Round 5 automatic rout check
Mental Health | 20 base; reaching 0 risks Cannibal transformation.
Hex          | Target's magic is progressively locked (1 = Ultimates, 2 = Charge, 3 = Bolt, 4 = Tactical). −1 stack per turn.

# INTERCEPT
How it works     | — | On your turn, prime any attack. It fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | — | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent to extend your intercept zone
Ranged Intercept | — | Pick 1 of 8 compass directions (telegraphed — enemy sees the target lock). Hits if they move or act inside that line.
▸ Telegraphed: a smart enemy can avoid the line
AOE Intercept    | — | Pick a grid zone; the attack drops there when triggered.
▸ Excellent on doorways and chokepoints
Example 1        | — | From stealth, you cover a window. Set a Ranged Intercept pointing at it with Gravity Bow. The moment an enemy moves into that line, your shot fires and cannot be dodged.
Example 2        | — | Enemy sneaks along a corridor you can watch. Combine a Melee Intercept with Knife and keep movement unspent. First enemy reaction inside range gets struck.
▸ Intercepts that attack may break stealth — ask GM

# OTHER_ACTIONS
Shield Recharge   | 1   | —    | — | +2 SP. Only if unattacked since your last turn or just lost HP. (1 Willpower restores all SP.) ▸ Check this during "Check state" at turn start
Passive Radar     | 0 | SCAN | — | Line-of-sight tracking in clear zones. Always on.
Forward Scan      | 1 | SCAN | — | 90° cone through weather (5km) and foliage (500m).
Piercing Scan     | 1 | SCAN | — | See through 100m destructible walls / 50m fortified bunkers.
Beam Scan         | 2 | SCAN | — | Reveals stealth and camouflage in direct line of sight.
▸ Stealth returns if LOS breaks
Seismic Scan      | 2 | SCAN | — | Reveal layout of a building or underground structure you touch.
Analysis          | 3 | SCAN | — | Full enemy statblock: Defence, SP, HP.
▸ Use when armour rating is unknown
Free Running      | 2   | —    | — | Wall-running, climbing, parkour for the turn.
Flight            | 4   | —    | — | Move 3D at normal speed; immune to short-range melee.
▸ Note elevation at end of turn
Interact / Force  | 1   | —    | — | Doors, debris, jump-start machines.
Improvise         | 1   | —    | — | Creative move via combat wager; one attempt.
Pick up / Throw   | 1/1 | —    | — | Stow or hurl an object (drop is free).
Initiative wager  | var.| —    | — | Disadvantaged side bids AP at round end for next-round Advantage.
▸ Coordinate with team before bidding

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20. Combat: 1 AP, 1 try. Out of combat: 3 tries.
Expertise    | —    | +5 bonus applies to the listed expertise niches.
Convictions  | ±5/±2 | Convictions: see GM (Hunter record's dossier page needs checking).
Critical Parry | var. | Wager AP (knife). Beat attacker's remaining AP → free unavoidable double-damage hit.
Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
`;
