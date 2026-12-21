# 💀 Swarm Combat Calculator (D&D 5.5e / 2024)

A fast, browser-based combat tracker and damage calculator for **D&D 2024 (5.5e)** Necromancer Wizards and Dungeon Masters managing large groups of creatures on a grid.

🔗 **Live Calculator:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## ✨ Key Features

* **Dual Role Modes & Context-Aware Rulings:**
  * **Necromancer Mode:** Tracks spell slots (3rd–9th level in the calculator UI, syncing 1st–9th from D&D Beyond), **Undead Thralls** bonuses (+INT Necrotic damage, extra HP, free 3rd-level *Animate Dead*), **Undead Vitality** healing, **Arcane Recovery**, **24-hour Reassertion** capacity, and a live **Raised / Active / From Slots** undead counter bar.
  * **DM Groups Mode:** Custom monster stats (HP, AC, +Attack, +Mod, DEX, damage type), Advantage/Disadvantage toggles, **Bloodied** status indicators, and multi-stack resistance multipliers (`×1` to `×3`).
  * **Mode-Filtered Rulings:** Automatically hides irrelevant Necromancer or Mob rules at the bottom of the page when switching between **Necromancer / DM Groups** or **Custom Swarm / 2024 DMG Mob Rules**.
* **Two Combat Resolution Engines:**
  * **Custom Swarm Volley:** Groups units into pairs (`1d6 + 2× mod` per pair, plus flat half-pair damage for odd stragglers) with per-target DEX saves (`Fail`, `Pass ½`, `Nat 1 2×`, `Nat 20 0`) and independent physical/necrotic resistances.
  * **2024 DMG Mob Rules:** Automatically calculates hit thresholds (`d20 + Atk vs. AC`) and splits average or rolled hit damage across targets.
* **Squad Management & Grid Footprint:**
  * **Live Grid & Squad Controls:** Automatically calculates 5-ft. square occupancy (**up to 3 Medium creatures per square**, `⌈Units ÷ 3⌉`) with a dynamic bounding-box visual grid, inline **Split** bar, compatible-type **Merge**, auto-cleanup at `0` units, and **Clear All Squads**.
  * **Incoming AoE Saves:** Resolves incoming AoE blasts by exposed squares, **Half / Three-Quarters Cover**, and **Row-by-Row** or **1-Roll** DEX saves—plus automatic **Undead Fortitude** CON saves for Zombies (with Crit/Radiant bypass).
* **Roll20 & VTT Combat Logs:** One-click copy formats squad attacks, AoE saves, and round damage totals directly into Roll20 `&{template:default}` cards, with a 10-entry log history.

---

## 🔄 Optional: Two-Way D&D Beyond Spell Slot Sync (v2.4)

The calculator includes a built-in sync listener (`D&D Beyond: Waiting`) that links your **Wizard Level**, **Intelligence modifier**, **Undead Thralls** free 3rd-level cast, **Long/Short Rests**, and **1st–9th level spell slots** live with an open D&D Beyond character sheet.

### 1. Install the Tampermonkey Userscript
1. Install the **Tampermonkey** extension for your browser ([Chrome / Edge](https://www.tampermonkey.net/) or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)).
2. Click the direct install link below—Tampermonkey will automatically open an installation prompt:
   * 📥 **[Install D&D Beyond Swarm Sync (`ddb-swarm-sync.user.js`)](https://raw.githubusercontent.com/Raipyr/swarm-calc/main/ddb-swarm-sync.user.js)**
   * *(Manual fallback: Open [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) in this repo, copy the code, and paste it into Tampermonkey → **Create a new script**.)*
3. Click **Install** in the Tampermonkey tab.

### 2. Connect Your Tabs & Sync Undead Thralls
1. Open your **D&D Beyond character sheet** in one tab and the **[Swarm Combat Calculator](https://raipyr.github.io/swarm-calc/)** in another tab of the **same browser**.
2. Once connected, the top header badge changes from `⚪ D&D Beyond: Waiting` to `🟢 D&D Beyond Synced`.
3. **Syncing the Undead Thralls Free Cast:** On your D&D Beyond sheet, ensure the **Spells** tab (3rd-level *Animate Dead*) or **Features & Traits** tab (Undead Thralls checkbox) is loaded so Tampermonkey can read and toggle the free cast checkbox two-way.
4. Click the status badge in the calculator header anytime to **pause or resume** syncing.

### 📱 Android / Fire Tablet & Local File Tips
* **Android / Fire Tablet:** Use **Firefox for Android** (with the Tampermonkey add-on) or **Microsoft Edge**. Keep both tabs open in the same browser window; if your tablet puts background tabs to sleep, switch briefly to the D&D Beyond tab and back to wake the sync bridge.
* **Running from a Local `file:///` Path:** If you open `index.html` offline from your computer instead of the GitHub Pages link, open your browser's Extension settings for Tampermonkey and enable **Allow access to file URLs**.

---

## 🚀 Running Locally (Offline)
No installation or server is required—download `index.html` and open it directly in any modern web browser. All squads, settings, and combat logs save automatically to your browser's `localStorage`.
