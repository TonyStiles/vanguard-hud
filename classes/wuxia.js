export default `
# CLASS
name: Wuxia
flavor: Elven Kindred unarmed martial artist and cooperative resource engine. Switch styles for 1 AP, refill AP with every landed Divine Art hit, and pour AP or shielding into allies with Unity. Psychomancy links mind and morale.
icon: ☯

# STATS
AP        | 12  | Action Points (refreshes each round)
SP        | 12  | Shield Points (take damage first)
HP        | 1   | Hull Points
DEF       | 2   | Defence (armour class — pierce must equal or exceed to damage hull) | start=2
MP        | 250 | Movement (outdoor / indoor) | secondary=63 steps=5,20
Willpower | 5   | Emergency resource
UltCharge | 16  | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Restore all AP
Double movement for 1 round
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP
+3 Ult charge
Clear all status effects / stop a rout / +3 morale

# ABILITIES

## Styles — Ten-Thousand Paths (1 AP to switch, any time)
Coiling Snake Fang | 1 | — | — | AP-drain style. Each AP gained from Pressure Point also strips 1 AP from the target. | star
▸ Flowing Palm: blocking a melee attack strips 1 AP from the attacker. Charged Blast: 0 dmg beams, −1 target AP per AP spent (2 AP: +1 dmg, 4 AP: −2 more AP)
Dancing Crane Talon | 1 | — | — | Evasion style. One free zero-cost Block on every enemy's turn. | star
▸ Flowing Palm: 20m dodge; if you moved ≥1m and stay in reach, one free Divine Art attack. Charged Blast: kinetic bolt +1 dmg, +5m knockback, +1m AOE per AP (2 AP: +3m AOE, 4 AP: +10m knockback)
Crushing Tiger Claw | 1 | — | — | Assault style. All Divine Art melee attacks +1 damage. | star
▸ Flowing Palm: after a block, 1 AP throws the attacker 20m. Charged Blast: close-range shockwave +2 dmg and +5m range per AP (2 AP: Pierce 1, 4 AP: Pierce 2)

## Strike — Divine Art
Divine Art strike | 1 | MELEE | 1/3 | Reach 1m. Asura: THREE basic attacks for 1 AP. Each hit that deals damage regains 1 AP (Pressure Point). | star
▸ Basic Asura attacks can knock biological targets to 0 HP non-lethally
Decisive Blow | 1 | MELEE | 3/3 | Charged punch or kick, 3m reach, 20m knockback, 1 impact dmg.
Gatling Fist  | 3 | MELEE | — | For the rest of the round, Asura attacks count as automatic fire (blocking more than 1 hit per 1 AP needs a Shieldwall).
Sweep         | 3 | MELEE | — | Reactive low kick, 3m reach. Unblockable. Ends target movement, halves their next turn's.
Grapple       | 4 | MELEE | 6/— | Unblockable. Throws target to the floor: ends move, halves next move, free 6 dmg attack.
Charged Blast | var. | RANGE | var. | Your ranged attack — effect depends on the active style (see Styles). Scales with AP spent.

## Support — Unity & Psychomancy
Unity         | 0–3 | — | — | Once per turn: spend 1–3 AP to restore a friendly's SP (within 30m) by twice the AP (+2 to +6). Or sacrifice up to 6 of your own SP to restore the same amount to them for 0 AP. | star
▸ Check teammates' AP and SP each turn
Afear / Assure | 1 | MAGIC | —/— | Bolt. LOS, unblockable. x3 Nightmare or Dream: ±3 Morale (your choice). 1 AP to resist.
Mind Reader   | 4 | MAGIC | —/— | Charge. 4 AP per turn, 2 AP to resist. On hit, all your attacks against the target cannot be evaded.
▸ Upkeep each turn
Psycho Assist | 3 | MAGIC | —/— | Tactical. 3 AP per turn. While your Morale and Mental Health are higher, a linked friendly cannot lose Morale or MH and gains +1 Morale per turn (up to yours).
▸ Upkeep each turn
TRANSCENDENCE | 8+U | MAGIC | —/— | Spend 16 Ult charge. Every friendly gets Mind Reader against all hostiles; all friendly attacks are un-evadable for 2 turns (cannot be resisted). Non-Clash. | star
▸ Say: "Ten-Thousand Paths Converge! Silence the Doubt, Illuminate the Foe, Bind the Spirit! TRANSCENDENCE!"

## Defend & React [react]
Flowing Palm | 1 | REACT | — | Reactive Block upgrade — effect depends on your active style (Snake strips AP, Crane dodges 20m, Tiger throws). | star
Block        | 1 | REACT | Def:4 | Asura: block THREE incoming attacks for 1 AP.
Critical Disarm | var. | REACT | — | Defence 4 guard. Wager and spend AP; if higher than the attacker's remaining AP, dispel their Soul Weapon (1 Willpower to resist and re-summon).
▸ Fails on Slayer Gravity Cannons
Tactical Dodge | 1 | REACT | — | Shift 10m. Needs 10m unspent movement.
Clash!       | 1+ | REACT | —/— | Oppose enemy Ultimate: +1 tally per AP spent.
▸ Transcendence cannot start a Clash. No firearms, so no Covering Fire

# CHECKLIST
★ Choose style  | Snake (drain AP), Crane (free block, 20m dodge), Tiger (+1 dmg, throws). 1 AP to switch, any time. :: Match the threat
★ Unity         | Once per turn. Feed spare AP or SP to the ally who needs it. :: Watch the Witch's AP and the Champion's wards
Upkeep          | Pay Mind Reader (4 AP) and Psycho Assist (3 AP) per turn, or dismiss. :: Deducted before new spending
Refresh         | AP back to 12. Ult +3 (unless Ultimate spent and not restarted). Check Nightmare/Dream stacks.
Check state     | SP / HP / status. Tranquil: +1 SP if you took no damage last round. Shield Recharge if eligible.
Read field      | Who is low on AP or SP? Who is frightened (Assure) or must be locked down (Afear)?
⚠ Reserve AP   | Keep spare AP for Flowing Palm and reactive blocks. :: HP 1 — avoid hits

# PASSIVES
Tranquil         | Each round you take no damage, regain +1 SP.
Pressure Point   | Every Divine Art melee attack that deals damage regains +1 AP.
Asura            | Three basic attacks or three blocks for 1 AP. Can sacrifice one attack to block a counter.
Soul Infusion    | Divine Art has Piercing 3: neutron-density coating over hands and feet.
High-Speed Custom | Movement 250m; agile traversal wagers.
Mind Link        | Psychomancy requires LOS and is unblockable and unavoidable. Vanguard, Cannibals and Supernaturals spend AP to Resist; mundane mortals are helpless.
Rest Healing     | During Rest repair up to +5 Mental Health on one target (both forfeit rest bonuses; further healing costs the caster 1 MH each).

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start (each stack applied separately).
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. ▸ Round 5 automatic rout check
Mental Health | 20 base; reaching 0 risks Cannibal transformation.
Nightmare / Dream | ±1 Morale per stack (caster's choice). −1 stack per turn.

# EXPERTISE
Medicine — Combat medic            | +5
Rhetoric — Mediation               | +5
Engineering — Civilian machinery repair | +5
Arcane — The Nevernever            | +5
Humanities — Pre-Fall archives     | +5

# CONVICTIONS
Protect the Vulnerable        | +5/−5
Preserve Forgotten Knowledge  | +2/−2
Fireteam loyalty              | +5/−5 | Pacifist Hesitation: −2 to Intimidation wagers aimed at threatening mortals (passive)

# INTERCEPT
How it works     | — | On your turn, prime any attack. It fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | — | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent to extend your intercept zone
Ranged Intercept | — | Pick 1 of 8 compass directions (telegraphed — enemy sees the target lock). Hits if they move or act inside that line.
▸ Telegraphed: a smart enemy can avoid the line
AOE Intercept    | — | Pick a grid zone; the attack drops there when triggered.
▸ Excellent on doorways and chokepoints
Example 1        | — | An enemy keeps stepping in and out of reach of your ally. Set a Melee Intercept with Divine Art: the first reaction inside your remaining range is struck with all three Asura attacks.
Example 2        | — | Pair the Intercept with Crushing Tiger Claw so the intercepted strike lands at +1 damage.
▸ You carry no firearms — Ranged Intercept only works with Charged Blast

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

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20. Combat: 1 AP, 1 try. Out of combat: 3 tries.
Expertise    | —    | +5 bonus applies to the listed expertise niches.
Convictions  | ±5/±2 | Protect the Vulnerable ±5 · Preserve Forgotten Knowledge ±2 · Fireteam loyalty ±5.
▸ Pacifist Hesitation: −2 to Intimidation against threatening mortals

Critical Disarm | var. | Wager AP. Beat attacker's remaining AP → dispel their Soul Weapon.
Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
`;
