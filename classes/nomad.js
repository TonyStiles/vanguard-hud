export default `
# CLASS
name: Nomad
flavor: Erde Kindred quadrupedal cavalry skirmisher. The fastest unit on the board: declare Networked Command first, blink with Warp Charge, ride Momentum loops, and drop Portals to ferry the squad. Keep 1 AP for Parthian Shot.
icon: 🐎

# STATS
AP        | 10  | Action Points (refreshes each round)
SP        | 16  | Shield Points (take damage first)
HP        | 2   | Hull Points
DEF       | 3   | Defence (armour class — pierce must equal or exceed to damage hull) | start=3
MP        | 300 | Movement (outdoor / indoor) | secondary=75 steps=5,20
Willpower | 5   | Emergency resource
UltCharge | 8   | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Restore all AP
Double movement for 1 round :: stacks with Momentum and Overwhelming Speed (up to 2400m outdoors)
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP
+3 Ult charge
Clear all status effects / stop a rout / +3 morale

# ABILITIES

## Round Start & Speed
Networked Command | 0 | — | — | FIRST at start of round, before the initiative wager. Pick one until next round: Seize the Initiative (+3 wager), Evasive Manoeuvres (all friendlies get two free evasive abilities), or Harass (all friendlies get one free shooting attack). | star
▸ Always declare before the initiative wager
Momentum     | — | PASSIVE | — | Move your full 300m outdoors without sharp turns and next round's speed doubles to 600m. Lasts until you move under 200m in a turn. | star
▸ Sharp turn = 90° or more in one hex. Cannot trigger indoors
Overwhelming Speed | 2 | — | — | Stance until your next turn: doubles movement (600m, or 1200m with Momentum; 150m indoors) and all melee Soul Weapon attacks +1 dmg.
▸ Moving over 343m in a round makes a Sonic Boom that alerts enemies

## Strip & Strike — Caelumancy
Warp Charge  | 1 | MAGIC | 3/— | Bolt. Blink exactly 50m in a straight line. 3 dmg, x1 Warp, 20m knockback to everything in the path. Ignores indoor cap, chasms and floor hazards. | star
▸ Warp stacks: −1 penalty each to the target's initiative wagers. −1 stack per turn
Cavalry Charge | 1 | MELEE | basic/+1 | Move exactly 30m in a straight line on the ground, then a basic melee attack with +1 Piercing, 30m knockback, +1 impact dmg if the target hits something solid. | star
▸ Unaffected by indoor cap; cannot cross chasms without 2 AP Free Running
Isolate Accel | 6 | MAGIC | — | Charge. Trap two melee-locked combatants within 100m LOS in a 30m bubble; only the duellists act. Costs −3 AP per turn after both act, or −1 max AP per turn if you are inside.
▸ Ends on death, dismissal, or 0 AP
Portal       | 1 | REACT | — | Tactical. Open a 2m portal within 10m with a linked exit in LOS (+1 AP makes them 5m). Anything hitting one exits the other. Drains −1 AP per turn per active pair.
▸ Ferry slow allies across hazard zones
EMERGENCY EXTRACTION | 5+U | MAGIC | — | Spend 8 Ult charge. Open a 20m gateway to your last camp, last settlement, outside the combat area, or another map spot. Costs 5 AP per turn until dismissed or you hit 0 AP. Non-Clash. | star
▸ Hostiles CAN pursue through it. Say: "Fold the Horizon! Tear Open the Void Between Worlds! Bring Our Vanguard Home! EMERGENCY EXTRACTION!"

## Guns & Melee
Gravity Bow  | 1 | RANGE | 4/3 | 1 shot. Stealth Archer: x2 effect stacks, benefits from Flanker and Cavalry Charge, zero light or noise.
Heavy Machinegun | 1 | RANGE | 3×8/3 | Heavy weapon: 1 AP to ready (−40m outdoors / −10m indoors). 1 AP = 8 shots. Dushka: 10m knockback on hit; three full attacks for 2 AP.
▸ Ready it at turn end to use Covering Fire on enemy turns
Sabre strike | 1 | MELEE | 2/3 | Reach 2m. Nimble: move 5m free per attack or block. Flanker: +1 dmg vs an enemy within an ally's melee reach.
Swipe        | 1 | MELEE | 2/3 | Two quick cuts, blocked separately. No Nimble.
Stinger      | 1 | MELEE | as strike | After an evasion such as Parthian Shot, move back into melee and attack.
Throw (Yeet) | 1 | MELEE | 2/3 | Basic strike at any range; warps back to hand.
Boomerang    | 2 | MELEE | 2/3 | Bounces to a 2nd and 3rd target.
Kobe         | 2 | MELEE | 2/3 | Target-tracking throw that cannot be evaded.
Curveball    | 2 | MELEE | 2/3 | Unblockable throw from an unseen angle.
Throwing Stance | 0 | — | — | Once per turn: throwing abilities −1 AP, but you cannot block until your next turn.

## Defend & React [react]
Parthian Shot | 1 | REACT | gun | Evade exactly 30m in any direction and make one free shooting attack. Reactive or on your turn; bonus move never deducts from MP. | star
▸ Escape and punish
Block        | 1 | REACT | Def:4 | Melee guard; projectiles 1 AP each (Shieldwall covers bursts).
Counter      | 1 | REACT | as strike | After a successful block or parry, melee attack before enemy's next action.
Critical Parry | var. | REACT | ×2 dmg | Wager AP; beat attacker's remaining AP = free unavoidable double-damage hit.
Tactical Dodge | 1 | REACT | — | Shift 10m. Needs 10m unspent movement.
▸ Compare Parthian Shot — a fixed 30m with a free shot
Covering Fire | 1 | REACT | gun | Shoot when enemy moves or acts in LOS. Heavy Machinegun must be readied.
▸ Dodgeable — Intercept (p2) is not
Clash!       | 1+ | REACT | —/— | Oppose enemy Ultimate: +1 tally per AP spent.
▸ Emergency Extraction cannot start a Clash

# CHECKLIST
★ Networked Command | FIRST at round start, before the initiative wager. Seize the Initiative (+3), Evasive Manoeuvres, or Harass. :: Pick before bidding
★ Reserve AP   | Keep ≥1 AP for Parthian Shot or Portal (1 AP each, reactive). :: Frees you and your allies
⚠ Reserve MP  | Keep ≥10m unspent for Tactical Dodge. Moving over 343m triggers a Sonic Boom. :: Alerts unaware enemies
Upkeep         | Pay Portal (−1 AP per active pair) and Emergency Extraction (5 AP) first, or dismiss. :: Deducted before new spending
Momentum?      | Full 300m outdoors in a line, no sharp turns, to double next round to 600m. :: Dropping under 200m resets it
Refresh        | AP back to 10. Ult +3 (unless Ultimate spent and not restarted). Check Warp stacks on enemy initiative.
Check state    | SP / HP / status. Shield Recharge (1 AP → +2 SP) if unattacked or just lost HP.
Read field     | Where can a Portal ferry a slow ally? Any chasm or hazard to ignore with Warp Charge?

# PASSIVES
Momentum         | Full 300m outdoors without sharp turns doubles movement to 600m next round. Persists until you move under 200m in a turn.
Flanker          | Attacks against an enemy within melee reach of an ally gain +1 damage.
Aft Cargo Mount  | Quadruped frame carries Cargo Pods on the aft section; both hands stay free.
Networked Command | Round-start team command lasting until next round.
Soul Infusion    | Soul Weapons Piercing 3, weightless; basic attack 1 AP, Block 1 AP (Defence 4).
Marathon Runner  | Free half-day Rest benefits while adventuring, once every two days.
Unwavering Persistence | Retry a failed non-combat action with no consequence, once per encounter.
Restless Kinetic Drive | −2 to non-combat Stealth or Patience wagers when forced to stay still in cramped spaces.

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start (each stack applied separately).
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. ▸ Round 5 automatic rout check
Mental Health | 20 base; reaching 0 risks Cannibal transformation.
Warp         | −1 per stack to the target's initiative wagers. −1 stack per turn.

# EXPERTISE
Tactics — Overworld logistics         | +5
Tactics — Planning journeys           | +5
Persuasion — Barter and supply        | +5
Arcane — Spacetime rifts and portals  | +5
Engineering — Vehicle and chassis salvage | +5

# CONVICTIONS
Never Leave Anyone Stranded  | +5/−5
Keep the Supply Lines Open   | +2/−2
Fireteam loyalty             | +5/−5 | Restless Kinetic Drive: −2 to Stealth or Patience wagers when held still in cramped spaces (passive)

# INTERCEPT
How it works     | — | On your turn, prime any attack. It fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | — | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent to extend your intercept zone
Ranged Intercept | — | Pick 1 of 8 compass directions (telegraphed — enemy sees the target lock). Hits if they move or act inside that line.
▸ Telegraphed: a smart enemy can avoid the line
AOE Intercept    | — | Pick a grid zone; the attack drops there when triggered.
▸ Excellent on doorways and chokepoints
Example 1        | — | Enemy sniper keeps ducking in and out of the north-east ridge. Set a Ranged Intercept NE with the Heavy Machinegun. When it steps into that line, the burst fires and cannot be dodged.
Example 2        | — | Boss may rush your healer. Set a Melee Intercept with the sabre and keep movement unspent — Momentum makes your remaining range huge.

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
Interact / Force  | 1   | —    | — | Doors, debris, jump-start machines.
Improvise         | 1   | —    | — | Creative move via combat wager; one attempt.
Pick up / Throw   | 1/1 | —    | — | Stow or hurl an object (drop is free).
Initiative wager  | var.| —    | — | Disadvantaged side bids AP at round end for next-round Advantage.
▸ Coordinate with team before bidding
Movement abilities | — | — | — | Cavalry Charge, Parthian Shot and Warp Charge are unaffected by the 25% indoor cap.

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20. Combat: 1 AP, 1 try. Out of combat: 3 tries.
Expertise    | —    | +5 bonus applies to the listed expertise niches.
Convictions  | ±5/±2 | Never Leave Anyone Stranded ±5 · Keep the Supply Lines Open ±2 · Fireteam loyalty ±5.
▸ Restless Kinetic Drive: −2 to Stealth/Patience when held still

Seize the Initiative | +3 | Networked Command option: adds a flat +3 to the fireteam's initiative wager at round start.
Critical Parry | var. | Wager AP; beat attacker's remaining AP → free unavoidable double-damage hit.
Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
▸ Marathon Runner: Nomads get a free half-day Rest while adventuring, once every two days
`;
