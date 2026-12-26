# Swarm Combat Calculator · v1.0

A single-file D&D 2024 (5.5e) web calculator built for managing large undead armies (Necromancer Wizard *Animate Dead* / *Undead Thralls*) and DM monster groups—complete with two-way D&D Beyond spell slot syncing and one-click Roll20 macro formatting.

🔗 **Live Calculator:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## Core Features

### 1. Dual Role Modes & Concentration Tracker
* **Necromancer Mode:** Tracks Wizard Level (`5–20`), INT modifier, **Undead Thralls** (`+INT` damage, `+INT + ½ Wizard Level` max HP per unit, `+2` created/reasserted undead, and the **Free 3rd-level cast**), 3rd–9th level spell slots (`+Create` to spawn new squads or `+Re.` to reassert existing unasserted undead), **Arcane Recovery**, **Undead Vitality** healing, and 24-hour reassertion capacity.
* **Inline Concentration Pill (`Conc: Off` / `Conc: On`):** Expands right inside the Necromancer stat bar with your **CON Save modifier**, **War Caster** Advantage toggle, incoming **Damage** box (auto-calculating `DC max(10, ⌊Dmg ÷ 2⌋)`), automatic break-on-fail status, and Roll20 log export.
* **DM Groups Mode:** Custom monster group builder with editable per-unit HP, AC, Attack Bonus, Damage Modifier, DEX Save, Damage Type icons, Advantage/Disadvantage toggles, Bloodied indicators, and cycleable resistance halving (`×1 / ×2 / ×3`).

### 2. Three Attack Resolution Modes (`Custom Swarm`) + `2024 DMG Mob`
* **`1/Squad`:** Rolls `1d20 + Atk` using the combined squad damage pool (`+ Undead Thralls INT` necrotic damage). Evaluates **Critical (Nat 20)** (`2×` weapon dice), **Hit (`AC +3+`)** (`100%`), **Graze (`-3` to `+2`, tightening to `AC`–`+2` when `19 + Atk` cannot reach `AC +3` and disabled if only Nat 20 can hit)** (`50%`), and **Miss (`Nat 1` / below Graze floor / only Nat 20 can hit)** (`0`), or shows a side-by-side **Hit / Graze** preview when AC is blank.
* **`1/Target`:** Rolls a separate `d20 + Atk` for each target using that target's assigned unit damage share under the same **Hit (`AC +3+`) / Graze (`-3` to `+2`, tapering to `AC`–`+2` near max AC and disabled if only Nat 20 can hit)** thresholds.
* **`All` (Individual Attacks):** Every unit rolls its own `d20 + Atk` and weapon damage (`2×` weapon dice on Nat 20). Displays all rolls sorted highest-to-lowest with a strikethrough on misses/Nat 1s, plus a large 50/50 split **`−` / `+` Hits** stepper for quick manual adjustments.
* **`2024 DMG Mob`:** Uses the 2024 *Dungeon Master's Guide* mob lookup table to calculate automatic hits against Target AC with an option to toggle static averages vs. rolled damage dice.

### 3. Unrestricted Target Splitting & Modifiers
* **1 Target per Active Unit:** Split attacks across up to as many targets as active units (`T1–T8` quick-pips or `+` / number input).
* **Always-Active Unit Distribution:** Adjust exact unit counts and percentage shares per target (`- 3u (50%) +`) anytime 2+ targets are active, or tap **Reset Even** to rebalance.
* **Per-Target Defenses & Overrides:** Set individual Target ACs (or a squad-wide Target AC), cycle per-target **Advantage / Disadvantage (`Norm` → `Adv` → `Dis`)**, toggle **Half Cover (`-2`)**, **3/4 Cover (`-5`)**, **Shield (`-5`)**, and independent **Physical/Bludgeoning** or **Necrotic** resistances.

### 4. Grid Footprints, Individual Unit HP & AoE Saves
* **Customizable Grid Packing (`3 / sq` | `2 / sq` | `1 / sq`):** Dynamically renders the 5-ft. square bounding box (`f.sq`) and adjusts AoE exposure capacity.
* **Collapsible `Units ▾` HP Drawer:** Tracks individual unit health inside a compact drawer in the **Squad HP** header (showing a wounded count badge when units are damaged). Tap any unit chip (`#1`, `#2`, etc.) to direct damage or healing onto that specific unit first.
* **Footprint-Bound AoE Exposure:** Entering Exposed Squares (`Exp. Sq`) or tapping **All** rolls a collective DEX save (with optional **+2 Half Cover** or **+5 3/4 Cover**) and applies AoE damage individually to each affected unit (`Exp. Sq × Grid Packing`) without artificial overkill cleave.
* **Zombie Undead Fortitude:** Automatically prompts for CON saves (`DC 5 + damage`, max DC 23, skipped on Crit/Radiant) whenever Zombies drop to 0 HP.

### 5. Squad Management, Custom Presets, Mobile UX & Roll20 Export
* **Split, Merge & Touch-Safe Drag:** Split squads into new groups or merge compatible squads via buttons or by dragging the `⋮⋮` header grip (touch-safe so page scrolling never triggers accidental merges).
* **Custom Formation Presets (`💾 Presets`):** Save and reload up to 25 custom Necromancer squad formations or DM monster group encounters locally per mode.
* **Condensed Mobile Action Bar:** Features a full-width **`🎲 Roll All`** primary button on mobile paired with 10-step **Undo**, unified **`📋 Log`** (one-tap copy + 50-entry Roll20 `&{template:default}` history drawer), **`💾 Presets`**, **`🎯 Sync`**, auto-hiding **`Reset All`**, and **`Clear All`**.
* **Quick-Entry Inputs, Shortcuts & Themes:** Clicking any number input auto-highlights its value for instant typing; hold **Shift** for Advantage or **Ctrl** for Disadvantage when rolling; switch between **Dark** and **Light** themes and **1–4 column** responsive layouts.

---

## D&D Beyond Two-Way Sync (`ddb-swarm-sync.user.js`)

This repository includes an optional Tampermonkey userscript (`ddb-swarm-sync.user.js`) that syncs spell slots (`1st–9th`), **Undead Thralls** status, **INT** modifier, **Wizard Level**, and the **Free 3rd-level Animate Dead cast** directly between your D&D Beyond character sheet and the calculator.

### Setup
1. Install the **Tampermonkey** browser extension on desktop (Chrome, Edge, Firefox) or mobile (Firefox / Edge / Kiwi on Android).
2. Open [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) in this repository and click **Raw** to install it in Tampermonkey.
3. Keep both your **D&D Beyond character sheet** and **[Swarm Combat Calculator](https://raipyr.github.io/swarm-calc/)** open in the same browser.
4. Once connected, the header badge turns **`🟢 D&D Beyond Synced`** (click the badge anytime to pause or resume syncing).

> **Tip for Mobile / Tablet Browsers:** Keep your D&D Beyond tab on the **Spells** tab (or **Features & Traits** when using the Free 3rd-level cast) so mobile browsers don't suspend background DOM elements during sync.
