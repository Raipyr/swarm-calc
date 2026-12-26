# Swarm Combat Calculator · v1.0

A single-file D&D 2024 (5.5e) web calculator for managing large undead armies (Necromancer Wizard *Animate Dead* / *Undead Thralls*) and DM monster groups, with optional two-way D&D Beyond spell slot syncing and one-click Roll20 macro export.

🔗 **Live Calculator:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## Core Features

### 1. Roles & Resource Tracking
* **Necromancer Mode:** Tracks Wizard level, INT modifier, **Undead Thralls** bonuses, 3rd–9th level spell slots (`+Create` and `+Re.`), **Arcane Recovery**, **Undead Vitality** healing, 24-hour reassertion capacity, and an inline **Concentration** tracker with War Caster support.
* **DM Groups Mode:** Custom monster group builder with editable HP, AC, attack bonus, damage modifier, DEX save, damage type icons, Advantage/Disadvantage toggles, Bloodied indicators, and multi-stage resistance halving (`÷2`, `÷4`, `÷8`).

### 2. Attack Resolution Modes
* **`1/Squad` & `1/Target` (Custom Swarm):** Rolls collective `d20 + Atk` checks for the whole squad or per target using combined statblock damage pools (`+ Undead Thralls INT` necrotic damage).
  * **Crit (Nat 20):** 100% damage with `2×` weapon dice.
  * **Hit (`AC +3+`):** 100% damage.
  * **Graze (`-3` to `+2`):** 50% damage, tapering to `AC`–`+2` against high-AC targets and disabled when only a Natural 20 can hit.
  * **Miss (`Nat 1` / below Graze):** 0 damage.
* **`All` (Individual Attacks):** Every unit rolls its own `d20 + Atk` and weapon damage against Target AC, with manual **`−` / `+` Hits** adjustment buttons.
* **`2024 DMG Mob`:** Calculates automatic hits from the 2024 *Dungeon Master's Guide* mob lookup table using static averages or rolled damage dice.

### 3. Target Splitting & Defenses
* **Target Distribution:** Split attacks across up to 1 target per active unit and adjust exact unit shares per target.
* **Modifiers & Resistances:** Set squad-wide or per-target ACs and toggle per-target Advantage/Disadvantage, **Half Cover (`-2`)**, **3/4 Cover (`-5`)**, **Shield (`-5`)**, and independent **Piercing/Bludgeoning** or **Necrotic** resistances.

### 4. Grid Footprints, HP & AoE Saves
* **Grid Packing (`3 / sq` | `2 / sq` | `1 / sq`):** Renders live 5-ft. square footprints and scales AoE exposure capacity.
* **Squad & Unit HP:** Track shared squad HP or expand the **Units** drawer to focus damage or healing on individual creatures.
* **AoE Saves & Undead Fortitude:** Roll collective DEX saves for exposed squares (with cover toggles) and automated CON saves when Zombies drop to 0 HP.

### 5. Squad Controls, Presets & Roll20 Export
* **Squad Management:** Split, merge, or drag-and-drop compatible squads, and save up to 25 custom formations or encounters locally.
* **Workflow Tools:** One-click Roll20 `&{template:default}` combat log copy with 50-entry history, 10-step **Undo**, `Shift` (Advantage) / `Ctrl` (Disadvantage) roll shortcuts, Dark/Light themes, and 1–4 column layouts.

---

## D&D Beyond Two-Way Sync (`ddb-swarm-sync.user.js`)

Install [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) via **Tampermonkey** to sync character level, INT modifier, **Undead Thralls**, 3rd–9th level spell slots, and your free 3rd-level *Animate Dead* cast between D&D Beyond and the calculator.

1. Install **Tampermonkey** in your browser, open [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js), and click **Raw** to install.
2. Keep your D&D Beyond character sheet and the **[Swarm Combat Calculator](https://raipyr.github.io/swarm-calc/)** open in the same browser until the badge turns **`🟢 D&D Beyond Synced`**.
3. On mobile/tablet browsers, keep D&D Beyond on the **Spells** tab (or **Features & Traits** when using the free 3rd-level cast) so background elements stay active.
