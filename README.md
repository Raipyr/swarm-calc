# 💀 Swarm Combat Calculator · v1.0

A fast, single-file combat manager and damage calculator built for **D&D 2024 (5.5e)** Necromancer Wizards and Dungeon Masters running large undead squads or monster groups.

🔗 **Live Calculator:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## ✨ Key Features

### ⚔️ Dual Combat Modes & Stricter Mob-Aligned Math
* **Custom Swarm — 1 Roll / Squad:** Rolls a single collective `1d20 + Atk` for the entire squad using the full statblock damage pool (plus **Undead Thralls INT** bonus when active):
  * **Full Hit (100% Pool):** Meets or beats Target AC (`AC + 0`), or rolls a **Natural 20** (doubles weapon damage dice before flat modifiers).
  * **Graze (50% Pool):** Misses Target AC by **1 to 3 points (`AC − 3` through `AC − 1`)**, excluding Natural 1s.
  * **High-AC Graze Cap (0%):** If `Target AC − Effective Attack Bonus > 18`, Grazes deal **0 damage** so small squads do not bypass high-AC thresholds.
  * **Miss (0 Damage):** Natural 1, or missing Target AC by more than 3 (`< AC − 3`).
* **Custom Swarm — Individual Attacks:** Rolls `1d20 + Atk` per unit using **static average statblock damage** (`6.5` Piercing for Skeletons, `5.5` Bludgeoning for Zombies, plus `+INT` Necrotic when Thralls is active, with no critical dice) and whole-unit floor rounding toward official Mob Rules.
* **2024 DMG Mob Rules:** Automatically calculates hit ratios (`Need X+`, `1 per Y units`) and total damage across any AC bracket, with an option to roll individual hit dice or use static averages.
* **Necromancer & DM Groups Views:** Switch seamlessly between **Necromancer** mode (spell slot management, Undead Thralls, Undead Vitality, and Undead Fortitude) and **DM Groups** mode (customizable monster statblocks, damage types, and `×1/×2/×3` resistance halving).

### 📊 2024 (5.5e) Undead Statblocks
* **Skeleton (`Skel Bow` / `Skel Sword`):** `+5` to hit • `1d6 + 3` Piercing (`6.5` avg) • `AC 14` • `13 HP` (`+ INT + ½ Wizard Lvl` with Undead Thralls) • `30 ft.` speed.
* **Zombie (`Zombie Slam`):** `+3` to hit • `1d8 + 1` Bludgeoning (`5.5` avg) • `AC 8` • `15 HP` (`+ INT + ½ Wizard Lvl` with Undead Thralls) • `20 ft.` speed • Automated **Undead Fortitude** (`CON +3 vs. DC 5 + damage`, bypassed on Crit/Radiant or DC > 23).

### 🎯 Multi-Target Splitting, Modifiers & Grid Footprint
* **Multi-Target Splitting:** Split squad volleys across up to **⌈Units ÷ 3⌉** targets (max **8**), using either automatic even splits or custom per-target unit counts, with **🎯 Sync Targets** to copy names and ACs across squads.
* **Cover, Shield & Resistances:** Per-target toggles for **Half Cover (`-2`)**, **Three-Quarters Cover (`-5`)**, **Shield (`-5`)**, **Piercing/Bludgeoning Resistance**, and **Necrotic Resistance**.
* **Dynamic Grid Footprint:** Toggle between **3 / sq** (packed Medium creatures) and **1 / sq** (standard grid) with an auto-scaling square bounding box visual and collective **Incoming AoE DEX Save** tracker (including Half and 3/4 Cover bonuses).
* **Drag-and-Drop Squad Management:** Drag cards onto compatible squads to merge, drag into empty space to split, or use the **Split** and **Merge** buttons.

### 🔮 Spell Slots, Arcane Recovery & 24h Control
* **2fr / 1fr Slot Buttons:** Every 3rd–9th level slot chip (and the **Free 3rd** Undead Thralls cast) features dedicated **`+Create`** (`1 + 2/slot + 2 Thralls`) and **`+Reassert`** (`4 + 2/slot + 2 Thralls`) buttons.
* **Rest & Control Tracking:** Built-in **Short Rest (Arcane Recovery)** slot restoration, **Long Rest** reset, **Reassert 24h** auto-calculator, and **Unasserted Control** warning banner.
* **Roll Shortcuts & Roll20 Logs:** Hold **Shift** while clicking Roll for **Advantage** or **Ctrl** for **Disadvantage** (rolls stay locked when adjusting units or toggles until explicitly rerolled). Automatically formats `&{template:default}` Roll20 chat macros and saves your last **50** logs in **📜 Logs**.

---

## 🔄 Two-Way D&D Beyond Sync (Tampermonkey)

The calculator includes built-in `CustomEvent` listeners (`swarm-sync-in` / `swarm-sync-out`) for two-way spell slot, character level, Intelligence modifier, and Free Cast syncing with a **D&D Beyond** character sheet via [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) (v2.4):

1. Install the **Tampermonkey** browser extension.
2. Open [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) in this repository and install it into Tampermonkey.
3. Keep both your **D&D Beyond character sheet** and **[Swarm Combat Calculator](https://raipyr.github.io/swarm-calc/)** open in the same browser—spending or recovering slots on either page syncs automatically (click the **D&D Beyond** status badge in the calculator header anytime to pause or resume sync).

---

## 🚀 Local Usage

No build tools, dependencies, or server setup required—download `index.html` and open it directly in any desktop or mobile browser. All squad states, theme preferences (`Dark` / `Light`), column locks, and roll logs persist automatically in `localStorage` with 10-step **↩ Undo** support.
