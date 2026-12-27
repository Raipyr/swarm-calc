Swarm Combat Calculator · v1.0

A single-file D&D 2024 (5.5e) web calculator built for managing large undead armies (Necromancer Wizard Animate Dead / Undead Thralls) and DM monster groups—complete with two-way D&D Beyond spell slot syncing and one-click Roll20 macro formatting.
🔗 Live Calculator: https://raipyr.github.io/swarm-calc/

Core Features


1. Dual Role Modes & Concentration Tracker

• Necromancer Mode: Tracks Wizard Level (5–20), INT modifier, Undead Thralls (+INT damage, +INT + ½ Wizard Level max HP per unit, +2 created/reasserted undead, and the Free 3rd-level cast), 3rd–9th level spell slots (+Create to spawn new squads or +Re. to reassert existing unasserted undead), Arcane Recovery, Undead Vitality healing, and 24-hour reassertion capacity.
• Inline Concentration Pill (Conc: Off / Conc: On): Expands right inside the Necromancer stat bar with your CON Save modifier, War Caster Advantage toggle, incoming Damage box (auto-calculating DC max(10, ⌊Dmg ÷ 2⌋)), automatic break-on-fail status, and Roll20 log export.
• DM Groups Mode: Custom monster group builder with editable per-unit HP, AC, Attack Bonus, Damage Modifier, DEX Save, full Damage Type names (Piercing, Slashing, Bludgeoning, etc.), Advantage/Disadvantage toggles, Bloodied indicators, up to 3 selectable damage resistances (or Immune) per target, and 12 one-click 2024 Swarming Mob Quick-Fill presets (Goblin Minion, Goblin Warrior, Kobold Warrior, Skeleton, Zombie, Bandit, Guard, Wolf, Stirge, Gnoll Warrior, Twig Blight, and Needle Blight) complete with stat block trait notes.

2. Three Attack Resolution Modes (Custom Swarm) + 2024 DMG Mob

• 1/Squad: 1 Bonus Action controls all units across all active squads, rolling 1d20 + Atk using the combined squad damage pool (+ Undead Thralls INT necrotic damage). Evaluates Critical (Nat 20) (2× weapon dice), Hit (AC +3+) (100%), Graze (-3 to +2, tightening to AC–+2 when 19 + Atk cannot reach AC +3 and disabled if only Nat 20 can hit) (50%), and Miss (Nat 1 / below Graze floor / only Nat 20 can hit) (0), or shows a side-by-side Hit / Graze preview when AC is blank.
• 1/Target: Rolls a separate d20 + Atk for each target using that target's assigned unit damage share under the same Hit (AC +3+) / Graze (-3 to +2, tapering to AC–+2 near max AC and disabled if only Nat 20 can hit) thresholds.
• All (Individual Attacks): Every unit rolls its own d20 + Atk and weapon damage (2× weapon dice on Nat 20). Displays all rolls sorted highest-to-lowest with a strikethrough on misses/Nat 1s, plus a large 50/50 split − / + Hits stepper for quick manual adjustments.
• 2024 DMG Mob: Uses the 2024 Dungeon Master's Guide mob lookup table to calculate automatic hits against Target AC with an option to toggle static averages vs. rolled damage dice.

3. Proportional Target Splitting & AC Modifiers

• Dividing Attacks Across Targets: Split a squad's attacks across multiple targets (at least 1 unit per target); damage splits proportionally by assigned units before AC, graze, or resistances apply.
• Always-Active Unit Distribution: Adjust exact unit counts and percentage shares per target (- 3u (50%) +) anytime 2+ targets are active, or tap Reset Even to rebalance.
• Per-Target Defenses & Overrides: Set individual Target ACs (or a squad-wide Target AC), cycle per-target Advantage / Disadvantage (Norm → Adv → Dis), toggle Half Cover (+2 AC), 3/4 Cover (+5 AC), and Shield (+5 AC) (added directly to effective Target AC), and configure independent Physical/Bludgeoning or Necrotic resistances (or up to 3 resistances / Immunity in DM mode).

4. Grid Footprints, Single-Target Lowest-HP Healing & Mode-Aware AoE Saves

• Customizable Grid Packing (3 / sq | 2 / sq | 1 / sq): Dynamically renders the 5-ft. square bounding box (f.sq) and adjusts AoE exposure capacity.
• Single-Target Auto-Lowest-HP Healing (No Overflow): Healing automatically targets the living, wounded unit with the lowest current HP (unless you tap a specific unit chip in the Units ▾ drawer first) and caps at that single unit's max HP so leftover healing never spills onto other mobs.
• Mode-Aware AoE Exposure Saves: Entering Exposed Squares (Exp. Sq) or tapping All rolls 1 collective DEX save in 1/Squad and 1/Target modes, or 1 individual DEX save per exposed unit in All mode (with optional +2 Half Cover or +5 3/4 Cover), applying full or half damage per affected unit without overkill cleave.
• Zombie Undead Fortitude: Automatically prompts for CON saves (DC 5 + damage, max DC 23, skipped on Crit/Radiant) whenever Zombies drop to 0 HP.

5. Squad Management, Custom Presets, Mobile UX & Roll20 Export

• Split, Merge & Touch-Safe Drag: Split squads into new groups or merge compatible squads via buttons or by dragging the ⋮⋮ header grip (touch-safe so page scrolling never triggers accidental merges).
• Custom Formation Presets (💾 Presets): Save and reload up to 50 custom Necromancer squad formations or DM monster group encounters locally per mode (preserving custom weapon dice, stat block notes, and target resistances).
• Condensed Mobile Action Bar: Features a full-width 🎲 Roll All primary button on mobile paired with 10-step Undo, unified 📋 Log (one-tap copy + 50-entry Roll20 &{template:default} history drawer), 💾 Presets, 🎯 Sync, auto-hiding Reset All, and Clear All.
• Quick-Entry Inputs, Shortcuts & Themes: Clicking any number input auto-highlights its value for instant typing; hold Shift for Advantage or Ctrl for Disadvantage when rolling; switch between Dark and Light themes and 1–4 column responsive layouts.

D&D Beyond Two-Way Sync (ddb-swarm-sync.user.js)

This repository includes an optional Tampermonkey userscript (ddb-swarm-sync.user.js) that syncs spell slots (1st–9th), Undead Thralls status, INT modifier, Wizard Level, and the Free 3rd-level Animate Dead cast directly between your D&D Beyond character sheet and the calculator.

Setup

1. Install the Tampermonkey browser extension on desktop (Chrome, Edge, Firefox) or mobile (Firefox / Edge / Kiwi on Android).
2. Open ddb-swarm-sync.user.js in this repository and click Raw to install it in Tampermonkey.
3. Keep both your D&D Beyond character sheet and Swarm Combat Calculator open in the same browser.
4. Once connected, the header badge turns 🟢 D&D Beyond Synced (click the badge anytime to pause or resume syncing).
Tip for Mobile / Tablet Browsers: Keep your D&D Beyond tab on the Spells tab (or Features & Traits when using the Free 3rd-level cast) so mobile browsers don't suspend background DOM elements during sync.