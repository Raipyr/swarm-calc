# Swarm Combat Calculator

A fast, single-file D&D 2024 (5.5e) tactical combat calculator designed for **Necromancer Wizards** managing large undead swarms (`Animate Dead` / **Undead Thralls**) as well as **Dungeon Masters** running multi-creature monster groups.

**Live App:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## Core Features

### 1. Dual Operating Modes
* **Necromancer Mode:** Tracks Wizard level (5–20), Intelligence modifier, Spell Save DC, **Undead Thralls** bonuses (`+INT` Necrotic damage per hit, `+INT + half Wizard level` max HP per undead, `+2` extra undead raised/reasserted per cast), 1st–9th level spell slots, and the **Free 3rd-Level Cast** (`1/LR`).
* **DM Groups Mode:** Quick-add presets for common 2024 monsters (Goblin Minion/Warrior, Kobold Warrior, Skeleton, Zombie, Bandit, Guard, Wolf, Stirge, Gnoll Warrior, Twig/Needle Blight) or build custom monster groups with editable HP, AC, attack bonus, damage dice/type, DEX save, and up to 3 damage resistances or immunity per target.

### 2. Attack & Damage Resolution Engines
* **Custom Swarm — `1/Squad`:** Rolls one collective `d20 + Atk` and combined squad damage pool across targets.
* **Custom Swarm — `1/Target`:** Rolls a separate `d20 + Atk` per target using each target's assigned unit share.
* **Custom Swarm — `All` (Individual Rolls):** Every unit rolls its own `d20 + Atk` and weapon damage dice independently.
* **2024 DMG Mob Rules:** Automatically calculates expected hits from Attack Bonus vs. Target AC using average damage or rolled dice.
* **Hit, Graze, Crit & Modifiers:** Supports Critical Hits (`2×` weapon dice), Graze (`50%` damage on near-misses), Target Splitting (custom unit distribution across up to 8 targets), Half Cover (`+2 AC`), 3/4 Cover (`+5 AC`), *Shield* (`+5 AC`), and physical/Necrotic resistances.
* **Keyboard Shortcuts:** Hold **Shift** when rolling for **Advantage**, or **Ctrl** for **Disadvantage**.

### 3. Grid Footprints, Squad HP & AoE Saves
* **Dynamic Grid Packing:** Toggle between **3 / sq**, **2 / sq**, or **1 / sq** packing to visualize bounding-box footprints (`5×5 ft.` squares) and occupied square counts.
* **Individual Unit HP & Undead Vitality:** Expand any squad's unit drawer to inspect wounded/bloodied units or focus damage and healing onto a specific unit. Includes one-click **Undead Vitality** healing (`Spell Level + Wizard Level` HP) and **Zombie Undead Fortitude** (`CON +3` vs. `DC 5 + damage`).
* **AoE Exposure & Concentration:** Calculates collective or individual DEX saves across exposed squares (with optional Half or 3/4 Cover) and includes an inline **Concentration Save** tracker with War Caster support.

### 4. Rests, Roll20 Export & Quality of Life
* **Short Rest & Arcane Recovery:** Tracks Arcane Recovery points (`ceil(Wizard Level / 2)`) to recover spent 1st–5th level spell slots.
* **Long Rest & 24h Reassert Planner:** Automatically calculates the minimum spell slots required to reassert control over active undead for the next 24 hours and carries over queued reassert capacity across Long Rests.
* **Roll20 Chat Templates:** One-click copy buttons export formatted `&{template:default}` cards for individual squads, full-round totals, AoE saves, and Concentration checks, backed by a 50-entry log history.
* **Presets, Undo & Themes:** Save up to 50 custom formations/encounters locally, undo up to 10 steps, drag-and-drop cards to merge or split squads, lock 1–4 columns, and switch between **Dark** and **Light** themes.

---

## Two-Way D&D Beyond Sync (`ddb-swarm-sync.user.js`)

The included Tampermonkey userscript synchronizes your D&D Beyond character sheet with the Swarm Combat Calculator in real time.

### Installation
1. Install the **Tampermonkey** extension in your desktop or mobile browser (Chrome, Edge, Firefox, or Kiwi Browser on Android/Fire OS).
2. Open the Tampermonkey Dashboard and create a new script (or update your existing **D&D Beyond Swarm Sync** script).
3. Paste the contents of [`ddb-swarm-sync.user.js`](ddb-swarm-sync.user.js) and save (`Ctrl+S`).
4. Open your D&D Beyond character sheet in one tab and [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/) in another. The header badge will switch from `⚪ D&D Beyond: Waiting` to `🟢 D&D Beyond Synced` (click the badge anytime to pause or resume sync).

### How Sync Behaves Across D&D Beyond Tabs
* **Wizard Level & Intelligence Modifier:** Automatically reads your current Wizard level and Intelligence modifier from the character sheet header/ability summary.
* **Spell Slots (1st–9th) & Undead Thralls Free 3rd Cast:** Syncs bidirectionally whenever the **Spells** tab is active on D&D Beyond. If you spend or recover slots in the calculator while viewing another D&D Beyond tab, D&D Beyond will apply those slot updates as soon as you switch to the **Spells** tab.
* **Short Rest & Arcane Recovery (`Features & Traits`):** Clicking **Short Rest** in the calculator automatically switches your D&D Beyond sheet to the **Features & Traits** tab (if not already open) and checks the **Arcane Recovery: Special** pip. Toggling the pip on **Features & Traits** also syncs back to the calculator.
* **Two-Step Long Rest Confirmation:** Clicking **Take Long Rest** -> **Confirm** in D&D Beyond's rest drawer waits until the confirmation step is clicked before resetting your calculator's spell slots, Free 3rd cast, and Arcane Recovery—preventing accidental resets from a single misclick. Clicking **Long Rest** in the calculator likewise triggers and confirms the Long Rest on D&D Beyond.
