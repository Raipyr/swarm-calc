Swarm Combat Calculator · v1.0

A fast, single-file D&D 5.5e (2024) combat calculator built for Necromancer Wizards managing squads of Skeletons and Zombies—plus a DM Groups mode for running monster mobs.
Live Calculator: https://raipyr.github.io/swarm-calc/

Key Features


1. Spell Slot Tracker & Animate Dead Scaling

• Dual +Create & +Reassert Buttons: Every 3rd+ level spell slot and the Undead Thralls Free 3rd card include separate buttons for raising new undead versus maintaining control:
	• +Create: Spawns 1 undead (+2 with Undead Thralls, +2 per slot level above 3rd — e.g., 3 at 3rd level, 5 at 4th). Clicking the card body or a squad's +Slot: quick-add button defaults to Create.
	• +Reassert: Asserts control over 4 undead (+2 with Undead Thralls, +2 per slot level above 3rd — e.g., 6 at 3rd level, 8 at 4th).
• 24h Control & Rest Recovery: Tracks Full Cap, Active, Raised, From Slots, and Grid squares in real time, with one-click Short Rest (Arcane Recovery), Long Rest, and Reassert 24h auto-allocation.

2. Three Combat Resolution Modes

• 1 Roll / Squad (Custom Swarm): Rolls 1d20 + 5 (Skeletons) or 1d20 + 3 (Zombies) with Normal, Advantage, or Disadvantage. Every 2 undead deal 1d6 + 3 Piercing or 1d6 + 1 Bludgeoning + INT Necrotic (if Undead Thralls), with odd stragglers adding flat half-pair damage.
• Individual Attacks: Each unit rolls its own d20 + Atk and 1d6 + mod (+ INT Necrotic), displaying only successful hits and crits.
• 2024 DMG Mob Rules: Uses d20 + Atk vs. AC lookup tables to auto-calculate hits and apply average or rolled damage per hit.

3. Multi-Target Splitting, Modifiers & Squad Management

• Even or Custom Per-Target Splitting: Supports up to ⌈Units ÷ 3⌉ targets (max 8). Toggle Even to Custom inside the target box to adjust per-target unit weights (- [Units] +) and focus fire on priority targets.
• AC, Cover, Shield & Resistance: Leave AC blank to view Hit (100%, doubling d6 dice on a Nat 20 and applying -10 ft. speed on Zombie Slam) and Miss (25% damage, or 0 on a Nat 1 / miss by >5) side-by-side—or enter a target AC and toggle ½ Cover (-2), ¾ Cover (-5), Shield (-5), and independent Resist P/B / Resist Necrotic per target.
• Whole-Card Drag-and-Drop Merging & Split: Drag any squad card onto another compatible squad (Skeletons with Skeletons, Zombies with Zombies, or any group in DM Groups mode) to merge units and HP, or use Split to divide a squad into a new or existing group.
• Shared HP, Undead Vitality & Fortitude: Tracks shared squad HP with automatic unit removal at each HP threshold, Undead Vitality slot-free healing buttons, Zombie Undead Fortitude CON save rollers, and collective AoE DEX Save resolution.

4. Roll20 VTT Export & D&D Beyond Sync

• Roll20 Combat Logs: Copies formatted &{template:default} combat summaries for individual squads, full rounds, and AoE saves, keeping a 10-entry log history for quick re-copying.
• Two-Way D&D Beyond Sync (Optional): Pairs with ddb-swarm-sync.user.js in Tampermonkey to sync Wizard level, INT modifier, Undead Thralls, and 1st–9th level spell slots directly with your D&D Beyond character sheet.

Repository Files

• index.html — Complete standalone web application (Dark & Light themes, 1–4 column layout, local auto-save).
• ddb-swarm-sync.user.js — Optional Tampermonkey userscript for two-way D&D Beyond spell slot syncing.
