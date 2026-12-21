# 💀 Swarm Combat Calculator (D&D 5.5e / 2024)

A fast, browser-based combat tracker and damage calculator for **D&D 2024 (5.5e)** Necromancer Wizards and Dungeon Masters managing large groups of creatures on a grid.

🔗 **Live Calculator:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## ✨ Key Features

### Dual Role Modes
* **Necromancer Mode:** Tracks 3rd–9th level spell slots (left-to-right pip marking), **Undead Thralls** (auto-enabled at Wizard Level 6+ for +INT Necrotic damage, bonus HP, and free 3rd-level *Animate Dead*), **Undead Vitality**, **Arcane Recovery**, **24-hour Reassertion**, and a live **Raised / Active / From Slots** counter bar.
* **DM Groups Mode:** Custom monster stats (HP, AC, +Attack, +Mod, DEX, damage type), Advantage/Disadvantage toggles, **Bloodied** status indicators, and multi-stack resistance multipliers (`×1` to `×3`).
* **Context-Aware Rulings:** Dynamically filters the bottom rules panel so only rules relevant to your active mode, combat engine, AoE save setting, and crit rules are shown.

### Two Combat Resolution Engines
* **Custom Swarm Volley:** Groups units into pairs (`1d6 + 2× mod` per pair, plus flat half-pair damage for odd stragglers) with per-target DEX saves (`Fail`, `Pass ½`, `Nat 1 2×`, `Nat 20 0`) and independent physical/necrotic resistances.
* **2024 DMG Mob Rules:** Automatically calculates hit thresholds (`d20 + Atk vs. AC`) and splits average or rolled hit damage across targets.

### Grid Footprint, Squad Controls & AoE Saves
* **Live Grid & Squad Management:** Calculates 5-ft. square occupancy (**up to 3 Medium creatures per square**, `⌈Units ÷ 3⌉`) with a dynamic visual grid, inline **Split** bar, compatible-type **Merge**, auto-cleanup at `0` units, and **Clear All Squads**.
* **Incoming AoE & Undead Fortitude:** Resolves AoE damage by exposed squares, **Half / Three-Quarters Cover**, and **Row-by-Row** or **1-Roll** DEX saves—plus automatic **Undead Fortitude** CON saves for Zombies (with Crit/Radiant bypass).

### VTT Export & Quality-of-Life Tools
* **Roll20 Combat Logs:** One-click copy formats squad attacks, AoE saves, and round damage totals into Roll20 `&{template:default}` cards with a 10-entry history.
* **Custom Workspace:** Includes Undo support, 1–4 squads-per-row column layouts, light/dark themes, and automatic `localStorage` saving.

---

## 🔄 Optional: Two-Way D&D Beyond Spell Slot Sync (v2.4)

Syncs your **Wizard Level**, **Intelligence modifier**, **Undead Thralls** free 3rd-level cast, **Long/Short Rests**, and **1st–9th level spell slots** live with an open D&D Beyond character sheet.

### 1. Install the Tampermonkey Userscript
1. Install the **Tampermonkey** extension ([Chrome / Edge](https://www.tampermonkey.net/) or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)).
2. Click the direct install link below to open the Tampermonkey installation prompt:
   * 📥 **[Install D&D Beyond Swarm Sync (`ddb-swarm-sync.user.js`)](https://raw.githubusercontent.com/Raipyr/swarm-calc/main/ddb-swarm-sync.user.js)**
   * *(Manual fallback: Open [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) in this repo, copy the code, and paste it into Tampermonkey → **Create a new script**.)*
3. Click **Install** in the Tampermonkey tab.

### 2. Connect Your Tabs
1. Open your **D&D Beyond character sheet** and the **[Swarm Combat Calculator](https://raipyr.github.io/swarm-calc/)** in separate tabs of the **same browser**.
2. Once linked, the header badge updates from `⚪ D&D Beyond: Waiting` to `🟢 D&D Beyond Synced` (click it anytime to pause or resume syncing).
3. **Tab Visibility Note:** Keep your **Spells** tab (or **Features & Traits** tab) loaded on D&D Beyond so the script can read and toggle your spell slots and Undead Thralls free cast two-way.

### 📱 Android / Fire Tablet & Local File Tips
* **Android / Fire Tablet:** Use **Firefox for Android** (with the Tampermonkey add-on) or **Microsoft Edge** with both tabs open in the same window. If a background tab sleeps, switch to the D&D Beyond tab and back to wake the sync bridge.
* **Local `file:///` Path:** If opening `index.html` offline instead of GitHub Pages, enable **Allow access to file URLs** in your browser's Tampermonkey extension settings.

---

## 🚀 Running Locally (Offline)
Download `index.html` and open it directly in any modern browser—no installation or server is required. All squads, settings, and combat logs save automatically in `localStorage`.
