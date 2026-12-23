# 💀 Swarm Combat Calculator · v1.0

A fast, single-file D&D 2024 (5.5e) web app for running large Necromancer undead squads and DM monster groups without slowing down combat.

**Live Calculator:** https://github.io

---

## ✨ Key Features

### 1. Dual Operating Modes
* **Necromancer Mode:** Tracks Wizard Level (`5–20`), `INT` modifier, **Undead Thralls** (`+INT` damage, `+(INT + ⌊Lvl ÷ 2⌋)` HP, `+2` summons per cast, and the **Free 3rd-level** *Animate Dead* cast), Spell Slots (`1st–9th`), **Arcane Recovery**, **Undead Vitality** healing, **24-Hour Reassertion** capacity, and **Zombie Undead Fortitude** (`CON +3 vs. DC 5 + per-Zombie damage`, automatically bypassing Crit/Radiant hits and impossible `DC > 23` saves).
* **DM Groups Mode:** Streamlined monster group tracker with customizable **HP Ea**, **AC**, **+Atk**, **+Mod**, **DEX**, **Damage Type**, **Advantage/Disadvantage** toggles, **🩸 Bloodied** indicator, and cycling resistance multipliers (`×1`, `×2`, `×3`).

### 2. Combat Resolution Engines
* **Custom Swarm — 1 Roll / Squad (Default):**
  * **Single Squad Attack Roll:** Rolls **1d20 + 5** (2024 Skeletons) or **1d20 + 3** (2024 Zombies) with **Normal**, **Advantage**, or **Disadvantage**.
  * **One-Shot Roll Hotkeys:** Hold **Shift + Click** on any roll button for a one-shot **Advantage** roll (buttons glow green), or **Ctrl + Click** for a one-shot **Disadvantage** roll (buttons glow red)—the next normal click automatically returns to **Normal**.
  * **Paired Unit Damage:** Every **2** undead roll **1d6 + 3 Piercing** (Skeletons) or **1d6 + 1 Bludgeoning** (Zombies) + **INT Necrotic** (when Undead Thralls is active). Odd stragglers add flat half-pair damage (no extra `d6`).
  * **Optional Target AC & Grazing Misses:** Leave a target's **AC** blank to view **Hit** (`100%`) and **Miss** (`50%` half damage) side-by-side, or enter an AC to auto-resolve hits and misses—misses **within 5 of AC** deal `50%` half damage, while misses by **more than 5** (or a **Natural 1**) deal **`0` damage** (highlighted in red).
  * **Criticals & Zombie Slow:** Natural `20` (with **Crits: On**) doubles all `d6` weapon dice (`★ CRIT` in green). Zombie Slam hits also apply **-10 ft. speed**.
  * **Per-Target Modifiers:** Cycle **No Cov / ½ Cov (-2) / ¾ Cov (-5)**, toggle **Shd (-5)** for the *Shield* spell, or manually override **Hit / Miss**, **Critical**, or **Nat 1**.
* **Custom Swarm — Individual Attacks:**
  * Divides the squad's units evenly across selected targets (capped by unit count and occupied squares), rolling each unit's **d20 + Atk** and **1d6 + mod** (+ **INT Necrotic** if Thralls) per hit, displaying only successful rolls (hiding misses and Natural 1s) with a quick `- / +` **Hits** stepper.
* **2024 DMG Mob Rules:**
  * Uses the official `d20 + Atk vs. AC` lookup table (`Need = AC − Atk`) to calculate automatic hits and apply average or rolled damage per hit.

### 3. Grid Footprints, AoE Saves & Squad Management
* **Dynamic Square Footprints:** Up to **3** Medium creatures per 5-ft. square (`Occupied Squares = ⌈Units ÷ 3⌉`), evenly distributed across a live square bounding-box visualizer.
* **Incoming AoE Exposure:** Enter exposed units (`0` to total squad units), AoE damage, and Save DC—with **+2 Half Cover** and **+5 3/4 Cover** toggles—to roll **1 collective DEX save** (half damage on pass), deduct casualties, and set Zombie Undead Fortitude DCs using the per-Zombie AoE damage taken.
* **Split & Merge:** Split units into a new squad or transfer them directly into another compatible squad, or merge compatible squads together with automatic `Squad 1–4+` renumbering.
* **Controls & Themes:** 10-step **Undo**, **Reset All Mods** (clears AC, Hits, Cover, Shield, Advantage/Disadvantage, and overrides), **Reset All Resistances**, **1–4 Column** layout lock (with single-row dashboard strip in 1-column view), and **Dark / Light** themes.

### 4. Roll20 VTT Chat Export
* Click **📋 Log** on any individual squad, AoE save, or **📋 Copy Log** for the entire round to copy clean `&{template:default}` Roll20 cards (including `Critical` headers, `Hit | Miss` splits, Individual hit breakdowns, and a multi-squad **Total Round Damage** summary), plus a **📜 Logs** drawer storing your last 10 copied logs.

---

## 📊 Balance Benchmark (12 Level 6 Undead Thrall Skeletons • `+5` Atk • `63` Hit)

| Target AC | Needed `d20` | 2024 DMG Mob Avg (`10.5`/hit) | Custom Swarm Avg (`50%` within `5` of AC) |
| :--- | :--- | :--- | :--- |
| **AC 10** | 5+ (80%) | **63.0 dmg** (6 hits) | **57.8 dmg** |
| **AC 12** | 7+ (70%) | **63.0 dmg** (6 hits) | **53.0 dmg** |
| **AC 15** | 10+ (55%) | **63.0 dmg** (6 hits) | **44.3 dmg** |
| **AC 16** | 11+ (50%) | **63.0 dmg** (6 hits) | **41.2 dmg** |
| **AC 18** | 13+ (40%) | **42.0 dmg** (4 hits) | **34.9 dmg** |
| **AC 20** | 15+ (30%) | **31.5 dmg** (3 hits) | **28.6 dmg** |
| **AC 22** | 17+ (20%) | **21.0 dmg** (2 hits) | **22.3 dmg** |

---

## 🔄 Optional D&D Beyond Two-Way Spell Slot Sync

The calculator supports live two-way spell slot syncing with your D&D Beyond character sheet via the included Tampermonkey userscript (`ddb-swarm-sync.user.js`).

### Setup
1. Install the **Tampermonkey** browser extension.
2. Create a new userscript and paste the contents of [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js).
3. Open your **D&D Beyond character sheet** in one tab and the **Swarm Combat Calculator** in another tab.

### Sync Requirements & Tab Visibility
* **Keep Spell Slots Visible on D&D Beyond:** For two-way slot reading and spending to stay active, keep the **Spells** tab (1st–9th level slots) visible on your D&D Beyond sheet.
* **Undead Thralls Free Cast (`3rd Level`):** To sync the **Free 3rd (+X)** *Animate Dead* checkbox, ensure the **Features & Traits** tab (or the *Animate Dead* Free Cast box under **Spells**) has been opened/rendered on your character sheet.
* **Pause / Resume Sync:** Click the **D&D Beyond** status badge in the calculator header anytime to pause or resume syncing.
