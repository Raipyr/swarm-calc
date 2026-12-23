Swarm Combat Calculator · v1.0

A single-file D&D 5.5e combat calculator built for Necromancer Wizards managing Skeleton and Zombie squads, alongside a DM Groups mode for running monster mobs.
Live Calculator: https://raipyr.github.io/swarm-calc/

Key Features


Spell Slot Tracker & Animate Dead

• Create vs. Reassert: Every 3rd+ level slot and the Undead Thralls Free 3rd card include separate +Create and +Reassert buttons so you can raise new undead or maintain existing thralls accurately. Clicking the card body or a squad's +Slot: quick-add button defaults to Create.
• 24h Control & Rest Recovery: Tracks full capacity, active undead, raised totals, and grid squares in real time, with one-click Short Rest, Long Rest, and Reassert 24h auto-allocation.

Combat Resolution Modes

• 1 Roll / Squad: Resolves an entire squad's volley with a single collective attack roll and paired unit damage, supporting Normal, Advantage, and Disadvantage.
• Individual Attacks: Rolls separate attack and damage dice for every unit in the squad, displaying only hits and crits.
• 2024 DMG Mob Rules: Uses target AC lookup tables to auto-calculate hits and apply average or rolled damage.

Targeting & Squad Management

• Even or Custom Target Splitting: Splits volleys across multiple targets, with an Even / Custom toggle to assign specific unit counts to priority targets.
• AC, Modifiers & Resistance: Supports optional target AC entry, Half Cover, Three-Quarters Cover, Shield, and independent Piercing/Bludgeoning and Necrotic resistances.
• Drag-and-Drop Merging & Splitting: Drag any squad card onto another compatible squad to merge units and HP, or use Split to divide a group.
• HP, Vitality & Saves: Tracks shared squad HP with automatic unit casualties, Undead Vitality healing, Zombie Undead Fortitude saves, and collective AoE DEX Saves.

Roll20 VTT Export & D&D Beyond Sync

• Roll20 Combat Logs: Copies formatted Roll20 templates for individual squads, full rounds, and AoE saves, with a 10-entry log history.
• Two-Way D&D Beyond Sync: Pairs with ddb-swarm-sync.user.js in Tampermonkey to sync Wizard level, INT modifier, Undead Thralls, and spell slots directly with your D&D Beyond character sheet.

Repository Files

• index.html — Standalone web application with Dark and Light themes, 1–4 column layouts, and local auto-save.
• ddb-swarm-sync.user.js — Optional Tampermonkey userscript for two-way D&D Beyond spell slot syncing.
