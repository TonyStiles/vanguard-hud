export default `
# CLASS
name: Ronin
flavor: Orcish Kindred sword-and-lightning pilot. Fast, lethal, low hull — strip shields with lightning then finish with a blade. Keep AP in reserve; Swordsight on the enemy turn protects the team.
icon: ⚡

# STATS
AP        | 10  | Action Points (refreshes each round)
SP        | 16  | Shield Points (take damage first)
HP        | 2   | Hull Points
DEF       | 3   | Defence (armour class — pierce must equal or exceed to damage hull) | start=3
MP        | 300 | Movement (outdoor / indoor) | secondary=75 steps=5,20
Willpower | 5   | Emergency resource
UltCharge | 10  | Ultimate Charge | start=0

# WILLPOWER_ACTIONS
Restore all AP
Double movement for 1 round
Restore all SP :: only if unhit last round / just lost HP
Heal 1 HP :: works at 0 HP
+3 Ult charge
Clear all status effects / stop a rout / +3 morale

# ABILITIES

## Strip Shields & AP
Stun Bolt      | 1    | MAGIC | 4/—   | Line of sight. EMP ×2 (each stack = −1 AP at target's turn start). | star
▸ Blocked: 2 dmg, EMP ×1
Ionise         | 3    | MAGIC | 6/—   | 30m area centred on YOU. EMP ×4. Check friendlies.
▸ Blocked: 3 dmg, EMP ×2
SMG fire       | 1    | RANGE | 1×8/0 | Chip SP at range. Rush: 1 free shot if target within 50m.
▸ Shields only — Pierce 0 cannot touch hull
Handgun fire   | 1    | RANGE | 1×3/0 | Quickdraw (passive): one free (0 AP) reactive shot on enemy's turn.
▸ Ask GM: what triggers Quickdraw, and how often?
FLASHKILL      | 4+U  | MAGIC | —/—   | Spend 10 Ult charge. HIT: target loses ALL SP and ALL AP. Blocked: half max. | star
▸ Opener not a hull kill. Say: "Lightning of the Severed Sky! Shatter Their Wards! FLASHKILL!"

## Break Armour
What beats what | — | INFO | — | Def 1–3: any blade (Pierce 3) · Def 4: Power Attack or Onikiri (Pierce 4) · Def 5: lightning / team effort / ask GM. Guns (Pierce 0) cannot touch hull — shields only.
Flash-Step     | 1    | MELEE | —/—   | 50m dash through obstructions; attack a hostile passed or reached. | star
▸ Ask GM: does the passing attack cost extra AP?
Long blade     | 1    | MELEE | 3/3   | Reach 3m. Unblocked hit adds EMP ×1 per 2 dmg.
Short blade    | 1    | MELEE | 2/3   | Reach 2m. Nimble: move 5m per attack or block. Swipe (1 AP): 2 cuts.
Power Attack   | 3    | MELEE | 10/4  | Two-handed long blade.
▸ Beats Defence 4
Onikiri        | 2    | MELEE | +2/+1 | Needs Battojutsu. 50m Flash-Step + blade strike (long blade = 5/4). | star
▸ Stance ends after use
Raikiri        | +1   | MELEE | as atk| Add to any Soul Weapon attack: fire a cutting wave with infinite reach. | star
▸ Normal attacks only — no wave for Flashkill or Ultimates

## Finish
Finish: blade  | 1–3  | MELEE | as above | Any blade above on a 0-HP target. Lightning cannot finish.
▸ Cheapest: basic strike (1 AP)
Counter        | 1    | MELEE | as strike | After a successful block or parry, before enemy's next action.
Stinger        | 1    | MELEE | as strike | After an evasion: move back into melee and strike.
Critical Parry | var. | MELEE | ×2 dmg    | Wager AP (+2 for long blade). Beat attacker's remaining AP = free unavoidable double-damage hit.

## Defend & React [react]
Swordsight     | 3    | REACT   | —/—  | Until next turn: ranged blocks cost 0; Flash-Step in front of ally attack within 30m for 0. | star
▸ Signature move — spend ≥1 AP to trigger Recentre first
Recentre       | free | PASSIVE | —/—  | +2 AP after your turn, for reactions only. | star
Recharge       | 2    | REACT   | —/—  | Ally within 30m (LOS) gains +2 AP.
▸ Enable a teammate
Block          | 1    | REACT   | Def:4 | Melee guard; projectiles 1 AP each (Shieldwall covers bursts).
Tactical Dodge | 1    | REACT   | —/—  | Shift 10m. Needs 10m unspent movement.
▸ Use vs UNBLOCKABLE attacks
Covering Fire  | 1    | REACT   | gun  | Shoot when enemy moves or acts in LOS.
▸ Dodgeable — Intercept (p2) is not
Clash!         | 1+   | REACT   | —/—  | Oppose enemy Ultimate: +1 tally per AP spent.
▸ Flashkill cannot start a Clash

# CHECKLIST
★ Reserve AP  | End turn with ≥1 AP — Recentre +2 = 3 total = Swordsight cost. :: Protects allies on enemy turn
⚠ Reserve MP  | Keep ≥10m unspent for Tactical Dodge. Battojutsu spends half your move. :: Don't burn all movement
Refresh        | AP back to 10. Ult +3 (unless Ultimate spent and not restarted). Check EMP/Shock stacks on AP.
Check state    | SP / HP / status. Shield Recharge (1 AP → +2 SP) if unattacked or just lost HP.
Read field     | Priority threat? Who is exposed? Stealth or unknown Defence? Use scans if needed.
⚠ Battojutsu? | Declare NOW before moving. Costs ½ move (150m out / 37.5m in). Unlocks Onikiri this turn. :: Confirm timing with GM

# PASSIVES
Tosei Dou Gusoku | Soul Weapon damage hitting SP reduced by 1 (min 1).
Unbroken Will    | Once per combat, stop a rout free.

# STATUS_EFFECTS
Burning      | 1 SP/HP dmg per stack at turn end; spreads to adjacent.
Shock / EMP  | Lose 1 AP per stack at turn start (each stack applied separately).
Slow         | Reduced movement speed.
Immobilised  | Full immobilisation at 0 HP.
Rout         | Morale 0–10; at 0 unit routs until rallied. ▸ Round 5 automatic rout check
Mental Health | 20 base; reaching 0 risks Cannibal transformation.

# EXPERTISE
Threat assessment      | +5
Duelling               | +5
Poker face             | +5
Icy calm intimidation  | +5
Monster knowledge      | +5
Resist intimidation    | +5

# CONVICTIONS
Never Break Under Terror | +5/−5
Protect the Vulnerable   | +2/−2 | Aura of Terror: −2 to reassure mortals (passive)
Fireteam loyalty         | +5/−5

# INTERCEPT
How it works     | —    | On your turn, prime any attack. It fires automatically when an enemy reacts or acts in the area you chose. AP is spent when it triggers. Cannot be evaded by dodge.
▸ Ask GM: AP reserved when set, or paid on trigger?
Melee Intercept  | —    | Triggers if a target reacts inside your remaining movement range.
▸ Keep movement unspent to extend your intercept zone
Ranged Intercept | —    | Pick 1 of 8 compass directions (telegraphed — enemy sees the target lock). Hits if they move or act inside that line.
▸ Telegraphed: a smart enemy can avoid the line
AOE Intercept    | —    | Pick a grid zone; the attack drops there when triggered.
▸ Excellent on doorways and chokepoints
Example 1        | —    | End your turn with 5 AP. Sniper keeps popping out NE. Set Ranged Intercept NE with SMG. When it fires from that line, your shots hit automatically — it cannot dodge.
Example 2        | —    | Boss may rush your healer. Set Melee Intercept with long blade and keep movement. If it reacts within your remaining range, you strike first.

# OTHER_ACTIONS
Shield Recharge   | 1   | —    | — | +2 SP. Only if unattacked last round or just lost HP. ▸ Check this during "Check state" at turn start
Beam Scan         | 3   | SCAN | — | Reveals stealth and camouflage in direct line of sight.
▸ Stealth returns if LOS breaks
Analysis          | 4   | SCAN | — | Full enemy statblock: Defence, SP, HP.
▸ Use when armour rating is unknown
Forward Scan      | 2   | SCAN | — | 90° cone through weather (5km) and foliage (500m).
Piercing Scan     | 2   | SCAN | — | See through 100m destructible walls / 50m fortified bunkers.
Seismic Scan      | 3   | SCAN | — | Reveal layout of a building or underground structure you touch.
Passive Radar     | 0   | SCAN | — | Line-of-sight tracking in clear zones. Always on.
Free Running      | 2   | —    | — | Wall-running, climbing, parkour for the turn.
Flight            | 4   | —    | — | Move 3D at normal speed; immune to short-range melee.
▸ Note elevation at end of turn
Interact / Force  | 1   | —    | — | Doors, debris, jump-start machines. Ronin cost −2 AP (Ronin minimum: 0).
Improvise         | 1   | —    | — | Creative move via combat wager; one attempt.
Pick up / Throw   | 1/1 | —    | — | Stow or hurl an object (drop is free).
Initiative wager  | var.| —    | — | Disadvantaged side bids AP at round end for next-round Advantage.
▸ Coordinate with team before bidding

# WAGERS
Skill wager  | —    | Secret bid; land within ±2 of hidden target. Easy 1–3 · Normal 4–6 · Hard 7–9 · Very Hard 10–20. Combat: 1 AP, 1 try. Out of combat: 3 tries.
Expertise    | —    | +5 bonus applies to: Threat assessment · Duelling · Poker face · Icy calm · Monster knowledge · Resist intimidation.
Convictions  | ±5/±2 | Never Break Under Terror ±5 · Protect the Vulnerable ±2 · Fireteam loyalty ±5.
▸ Aura of Terror: −2 penalty to reassure mortals
Critical Parry | var. | Wager AP (+2 for long blade). Beat attacker's remaining AP → free unavoidable double-damage hit.
Initiative   | var. | Bid AP at round end; winner gains Advantage next round.

# REST
Half-day | +2 Willpower. Swap loadout items. Minimum 4 hours.
Full-day | +5 Willpower, full HP and SP recovery, all status effects cleared. Minimum 8 hours.
`;
