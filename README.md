# Swarm Combat Calculator · v1.0

A fast, single-file D&D 2024 (5.5e) web app for running large undead armies as a Necromancer Wizard or managing big monster hordes as a DM—complete with live D&D Beyond spell slot syncing and one-click Roll20 combat logs.

🔗 **Live Calculator:** [https://raipyr.github.io/swarm-calc/](https://raipyr.github.io/swarm-calc/)

---

## Core Features

### 1. Necromancer & DM Modes

* **Necromancer Mode:** Tracks your Wizard Level, INT modifier, spell slots, **Arcane Recovery**, and **Undead Thralls** bonuses automatically. Spend slots to spawn new Skeleton or Zombie squads (`+Create`) or refresh your 24-hour control over existing ones (`+Re.`), and heal your undead with **Undead Vitality** whenever you cast a Necromancy spell.
* **Concentration Tracker (`Conc: Off` / `Conc: On`):** Built right into the top bar so you can enter incoming damage, automatically roll your CON save (with optional **War Caster** advantage), and see immediately if your spell stays up.
* **DM Groups Mode:** Build and run custom monster groups with editable stats, full damage type names (`Piercing`, `Slashing`, `Bludgeoning`, etc.), Bloodied alerts, and up to **3 damage resistances** (or **Immunity**) per target. Need a horde fast? One-click **2024 Quick-Fill** buttons drop in ready-to-run swarming mobs (*Goblin Minion*, *Goblin Warrior*, *Kobold Warrior*, *Skeleton*, *Zombie*, *Bandit*, *Guard*, *Wolf*, *Stirge*, *Gnoll Warrior*, *Twig Blight*, and *Needle Blight*) along with their key stat block traits.

### 2. Flexible Attack Rolling

* **1/Squad (Fastest):** One Bonus Action controls all units across your active squads. Roll one attack for the whole squad against a target's AC to resolve **Critical Hits**, **Hits** (`AC +3+`), **Grazes** (`-3` to `+2` for half damage), or **Misses**—or leave AC blank to see Hit and Graze damage side by side. Against very high ACs where no non-crit roll can reach `AC +3`, Graze turns off and any roll meeting AC scores a full regular Hit so damage matches `All` mode identically.
* **1/Target:** Rolls a separate attack for each target a squad is shooting or swinging at, using only the damage from the units assigned to that target under the same Hit, Graze, and high-AC regular Hit rules.
* **All (Individual Rolls):** Every unit rolls its own `d20` attack and weapon damage, sorting hits highest-to-lowest so you can see every roll at a glance or adjust total hits with quick `−` / `+` buttons.
* **2024 DMG Mob Rules:** Automatically calculates how many creatures hit based on Target AC using the 2024 *Dungeon Master's Guide* mob rules, with a toggle to use static average damage or roll hit dice.

### 3. Splitting Targets & Defense Modifiers

* **Dividing Attacks:** Split a squad's attacks across multiple targets (at least 1 unit per target) and adjust how many units focus on each target. Damage splits proportionally before AC, graze, or resistances are applied.
* **Cover, *Shield* & Resistances:** Toggle **Half Cover (`+2 AC`)**, **3/4 Cover (`+5 AC`)**, and ***Shield* (`+5 AC`)** to raise a target's effective AC, and switch on damage resistances or immunities per target to automatically halve or zero out incoming damage.

### 4. Grid Footprints, Single-Target Healing & AoE Saves

* **Visual Grid Footprints (`3 / sq` | `2 / sq` | `1 / sq`):** Shows how many 5-ft. squares your squad occupies on the battlemap and lets you pack 1 to 3 creatures per square.
* **Smart Single-Target Healing:** Healing automatically goes to the wounded unit with the lowest current HP—or whichever specific unit you tap inside the **`Units ▾`** drawer—and stops at that unit's max HP so extra healing never spills over onto other creatures.
* **Incoming AoE Saves:** Enter how many squares are caught in a spell or breath weapon (or tap **All**). In `1/Squad` or `1/Target` mode, it rolls one collective DEX save for the group; in `All` mode, every exposed unit rolls its own individual save.
* **Zombie Undead Fortitude:** Whenever Zombies drop to 0 HP, the card prompts you to roll their CON saves (`DC 5 + damage`, skipped on Crits or Radiant damage) and automatically puts survivors back on their feet at 1 HP.

### 5. Squad Management, Presets & Roll20 Export

* **Split, Merge & Drag:** Split one squad into two, merge compatible squads together, or drag a card's `⋮⋮` handle onto another squad to combine them.
* **Saved Presets (`💾 Presets`):** Save up to **50** favorite undead formations or DM monster encounters in your browser so you can load them in one tap next session.
* **One-Tap Roll20 Logs & Undo:** Copy clean, formatted Roll20 templates for any single squad or your entire army at once, browse your last 50 rolls in the log history, and undo up to 10 steps if you misclick.
* **Keyboard Shortcuts & Themes:** Hold **Shift** for Advantage or **Ctrl** for Disadvantage when rolling, switch between **Dark** and **Light** mode, and lock your layout to **1–4 columns**.

---

## D&D Beyond Two-Way Sync (`ddb-swarm-sync.user.js`)

If you play on D&D Beyond, the optional Tampermonkey script (`ddb-swarm-sync.user.js`) keeps your spell slots, **Undead Thralls** toggle, **INT** modifier, **Wizard Level**, and **Free 3rd-level cast** synced automatically between your character sheet and the calculator.

### Quick Setup

1. Install the **Tampermonkey** extension in your browser (Chrome, Edge, Firefox, or Kiwi on Android).
2. Open [`ddb-swarm-sync.user.js`](./ddb-swarm-sync.user.js) in this repository and click **Raw** to install it.
3. Keep both your **D&D Beyond character sheet** and **[Swarm Combat Calculator](https://raipyr.github.io/swarm-calc/)** open in the same browser.
4. Once linked, the badge at the top turns **`🟢 D&D Beyond Synced`** (tap it anytime to pause or resume syncing).

> **Mobile / Tablet Tip:** Keep D&D Beyond open to your **Spells** tab (or **Features & Traits** when using your Free 3rd-level cast) so your browser keeps the page active while syncing.
