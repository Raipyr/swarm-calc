# Swarm Combat Calculator · v1.0

A fast, single-file D&D 5.5e (2024) web calculator for running Necromancer undead hordes and DM monster groups without bogging down combat.

---

## Core Features

### 1. Dual Operating Modes
* **Necromancer Mode:** Tracks Wizard level (5–20), Intelligence modifier, spell slots (3rd–9th level), the **Undead Thralls** free 3rd-level cast, **Undead Vitality** healing, 24-hour reassertion caps, and *Arcane Recovery* on Short Rests.
* **DM Groups Mode:** Create custom monster groups with editable per-unit HP, AC, attack bonus, damage modifier, DEX save, and 13 selectable damage types (with hover/tap tooltips).

### 2. Three Combat Resolution Engines
* **Custom Swarm (1 Roll / Squad):**
  * Rolls a single `1d20 + Atk` for the entire squad using the full squad damage pool from each undead's 2024 statblock (**Skeletons:** `+5` to hit, `1d6 + 3` Piercing; **Zombies:** `+3` to hit, `1d8 + 1` Bludgeoning) plus `INT` Necrotic damage per unit when **Undead Thralls** is active.
  * **Hit / Graze / Miss Resolution:** Deals **100% damage** when beating target AC by `5+` (with **Nat 20: 2x dice damage**), **50% Graze damage** when within `±5` of target AC, and **0 damage** on a Natural 1 or a miss by more than `5`.
  * **Quick Modifiers:** Enter a squad-wide or per-target AC and toggle **Half Cover (-2)**, **3/4 Cover (-5)**, and the ***Shield* spell (-5)**, plus **Even** or **Custom** per-target unit splits.
* **Custom Swarm (Individual Attacks):** Rolls separate `d20 + Atk` and damage dice for every individual unit in the squad, automatically sorting and displaying hits.
* **2024 DMG Mob Rules:** Uses `d20 + Atk vs. AC` lookup tables to auto-calculate hits and apply average or rolled damage per hit.

### 3. Grid Footprint, Defense & Squad Management
* **5-ft. Square Footprints (`3 / sq` or `1 / sq`):** Switch between swarm packing (**up to 3 Medium creatures per 5-ft. square**) and standard spacing (**1 creature per 5-ft. square**), updating occupied squares, target caps, and AoE exposure on a live visual grid.
* **Incoming AoE & Shared HP:** Rolls a collective DEX save (with **+2 Half Cover** and **+5 3/4 Cover** toggles) across exposed squares, removes casualties automatically as shared HP crosses unit thresholds, and tracks **Zombie Undead Fortitude** (`CON +3 vs. DC 5 + damage`, with Crit/Radiant bypass).
* **Drag-and-Drop & Splitting:** Drag a card onto a compatible squad to merge, drag into empty space to split, or use the **Split / Merge** buttons.

### 4. VTT Export, Auto-Logging & Shortcuts
* **Roll20 Macro Export & Auto-Log History:** Every roll automatically appends a formatted `&{template:default}` Roll20 macro to the **50-entry log history** (`Logs (X/50)`) without overwriting your clipboard until you click **Copy Log** or **Re-Copy**.
* **Roll Shortcuts:** Hold **Shift** while clicking Roll for **Advantage**, or hold **Ctrl** for **Disadvantage**.
* **Quality of Life:** Includes a 10-step **Undo** stack, **1–4 Column** layout lock (including single-row horizontal strip mode), and **Dark / Light** themes.

---

## Optional: D&D Beyond Two-Way Sync

The calculator listens for `swarm-sync-in` and dispatches `swarm-sync-out` browser events so a companion Tampermonkey userscript can sync spell slots, Wizard level, INT modifier, and the *Undead Thralls* free 3rd-level cast with D&D Beyond.

1. Keep both your **D&D Beyond character sheet** and the **Swarm Combat Calculator** open in the same browser.
2. Ensure your **Spells** tab (or right-hand Spell Slots sidebar) is visible on D&D Beyond so the script can read and toggle 3rd–9th level slots and your 1/LR *Undead Thralls* free cast.
3. Click the **D&D Beyond** status pill in the calculator header at any time to pause or resume syncing.
