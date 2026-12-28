// ==UserScript==
// @name         D&D Beyond Swarm Sync
// @include      /^https:\/\/(www\.)?dndbeyond\.com\/.*/
// @match        *://*.github.io/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// ==/UserScript==

(function () {
  'use strict';
  const isDDB = location.hostname.includes('dndbeyond.com');
  const isCalc = !isDDB && document.title.includes('Swarm Combat Calculator');
  if (!isDDB && !isCalc) return;
  let suppressRead = false;

  // --- 1. D&D BEYOND SIDE ---
  if (isDDB) {
    let pendingSlots = null;
    let pendingFc = null;
    let pendingFcTries = 0;
    let pendingAr = null;
    let pendingArTries = 0;
    let lastSent = '';
    let lastHandledTs = GM_getValue('calc_to_ddb', null)?.ts || 0;
    let lastTabJumpTs = 0;
    let longRestArmedTs = 0;

    function isPipUsed(b) {
      if (!b) return false;
      if (b.tagName === 'BUTTON') {
        return b.disabled ||
          b.getAttribute('aria-disabled') === 'true' ||
          b.classList.contains('ct-button--disabled') ||
          /\bused\b/i.test(b.textContent || '') ||
          /\(Used\)/i.test(b.closest('tr, [class*="spell" i]')?.innerText || '');
      }
      return b.getAttribute('aria-checked') === 'true' ||
        b.classList.contains('ct-slot-manager__slot--used');
    }

    function switchToFeaturesTab() {
      if (Date.now() - lastTabJumpTs < 1200) return false;
      const candidates = Array.from(document.querySelectorAll('button, [role="tab"], a, li, div, span')).filter(el => {
        if (el.offsetParent === null) return false;
        const txt = (el.textContent || '').trim();
        return /^FEATURES\s*(?:&|AND)\s*TRAITS$/i.test(txt);
      });
      candidates.sort((a, b) => a.querySelectorAll('*').length - b.querySelectorAll('*').length);
      const tab = candidates[0];
      if (tab) {
        lastTabJumpTs = Date.now();
        clickSlot(tab);
        tab.click?.();
        return true;
      }
      return false;
    }

    function findSlotGroups() {
      const map = new Map();

      const lvlHeaders = Array.from(document.querySelectorAll('*')).filter(el =>
        el.children.length === 0 && /^([1-9])(?:ST|ND|RD|TH)\s+LEVEL$/i.test((el.textContent || '').trim())
      );

      lvlHeaders.forEach(hdr => {
        const lvl = parseInt(hdr.textContent.trim()[0], 10);
        if (map.has(lvl)) return;
        let row = hdr.parentElement;
        for (let i = 0; i < 5 && row; i++) {
          if (row.closest('.ct-spell-slot-manager')) break;
          const boxes = Array.from(row.querySelectorAll('.ct-slot-manager__slot--interactive, [role="checkbox"]'));
          if (boxes.length >= 1 && boxes.length <= 4) {
            map.set(lvl, boxes);
            break;
          }
          row = row.parentElement;
        }
      });

      document.querySelectorAll('.ct-spell-slot-manager__level').forEach(row => {
        const nameEl = row.querySelector('.ct-spell-slot-manager__level-name');
        const m = (nameEl?.textContent || '').trim().match(/^([1-9])(?:st|nd|rd|th)/i);
        if (!m) return;
        const lvl = parseInt(m[1], 10);
        const boxes = Array.from(row.querySelectorAll('.ct-slot-manager__slot--interactive, [role="checkbox"]'));
        if (boxes.length && !map.has(lvl)) map.set(lvl, boxes);
      });

      return Array.from(map.entries()).map(([lvl, boxes]) => ({ lvl, boxes }));
    }

    function findFreeUseBox() {
      for (const block of document.querySelectorAll('.ct-feature-snippet__limited-use, [class*="limited-use" i]')) {
        const txt = block.innerText || block.parentElement?.innerText || '';
        if (/Animate Dead|Undead Thralls/i.test(txt)) {
          const box = block.querySelector('[role="checkbox"], .ct-slot-manager__slot--interactive');
          if (box) return box;
        }
      }

      const candidates = Array.from(document.querySelectorAll('*')).filter(el =>
        el.children.length === 0 && /Undead Thralls|Animate Dead/i.test((el.textContent || '').trim())
      );
      for (const lbl of candidates) {
        let row = lbl.parentElement;
        for (let i = 0; i < 7 && row; i++) {
          const rowTxt = row.innerText || '';
          if (/Undead Thralls/i.test(rowTxt) && /1\s*\/\s*LR|Long Rest|USE/i.test(rowTxt)) {
            const box = row.querySelector('[role="checkbox"], .ct-slot-manager__slot--interactive');
            if (box) return box;
            const useBtn = Array.from(row.querySelectorAll('button, [role="button"]')).find(b =>
              /^(USE|USED)$/i.test((b.textContent || '').trim())
            );
            if (useBtn) return useBtn;
          }
          row = row.parentElement;
        }
      }
      return null;
    }

    function findArcaneRecoveryBox() {
      const candidates = Array.from(document.querySelectorAll('*')).filter(el =>
        el.children.length === 0 && /^Arcane Recovery(?::\s*Special|\s*\(Special\))?$/i.test((el.textContent || '').trim())
      );
      for (const lbl of candidates) {
        let boxContainer = lbl.parentElement;
        for (let i = 0; i < 4 && boxContainer; i++) {
          const boxes = Array.from(boxContainer.querySelectorAll('[role="checkbox"].ct-slot-manager__slot--interactive, [role="checkbox"][aria-label="use"], .ct-slot-manager__slot--interactive'));
          if (boxes.length === 1) return boxes[0];
          boxContainer = boxContainer.parentElement;
        }
      }
      return null;
    }

    function clickSlot(el) {
      el.focus?.();
      const nodes = [el, el.firstElementChild, el.parentElement].filter(Boolean);
      for (const n of nodes) {
        const pKey = Object.keys(n).find(k => k.startsWith('__reactProps'));
        if (pKey && typeof n[pKey]?.onClick === 'function') {
          n[pKey].onClick({
            preventDefault() {},
            stopPropagation() {},
            nativeEvent: new MouseEvent('click', { bubbles: true }),
            target: n,
            currentTarget: n
          });
          return;
        }
      }
      const fiberKey = Object.keys(el).find(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance'));
      let fiber = fiberKey ? el[fiberKey] : null;
      for (let i = 0; i < 12 && fiber; i++) {
        if (typeof fiber.memoizedProps?.onClick === 'function') {
          fiber.memoizedProps.onClick({
            preventDefault() {},
            stopPropagation() {},
            nativeEvent: new MouseEvent('click', { bubbles: true }),
            target: el,
            currentTarget: el
          });
          return;
        }
        fiber = fiber.return;
      }
      ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(t =>
        el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window }))
      );
      el.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', code: 'Space', keyCode: 32, bubbles: true }));
    }

    function applyToDDB(msg) {
      if (!msg) return false;
      if (msg.rest === 'long') {
        const btn = Array.from(document.querySelectorAll('button, [role="button"]')).find(b => /Long Rest/i.test(b.textContent));
        if (btn) {
          clickSlot(btn);
          setTimeout(() => {
            const confirmBtn = Array.from(document.querySelectorAll('button, [role="button"]')).find(b => /(Take|Complete)\s*Long\s*Rest/i.test(b.textContent));
            if (confirmBtn) {
              clickSlot(confirmBtn);
              setTimeout(() => {
                if (confirmBtn.isConnected) clickSlot(confirmBtn);
              }, 250);
            }
          }, 400);
          return true;
        }
      }

      let delay = 0;

      if (msg.used) {
        const groups = findSlotGroups();
        if (groups.length) {
          pendingSlots = null;
          groups.forEach(({ lvl, boxes }) => {
            const targetUsed = msg.used[lvl] || 0;
            boxes.forEach((b, idx) => {
              if (isPipUsed(b) !== (idx < targetUsed)) {
                setTimeout(() => clickSlot(b), delay);
                delay += 120;
              }
            });
          });
        } else {
          pendingSlots = msg.used;
        }
      }

      if (typeof msg.fc === 'boolean') {
        const fcBox = findFreeUseBox();
        if (fcBox) {
          const currentlyUsed = isPipUsed(fcBox);
          const isLockedButton = fcBox.tagName === 'BUTTON' && (fcBox.disabled || fcBox.getAttribute('aria-disabled') === 'true');
          if (currentlyUsed === msg.fc || isLockedButton) {
            pendingFc = null;
            pendingFcTries = 0;
          } else {
            pendingFc = null;
            pendingFcTries = 0;
            setTimeout(() => clickSlot(fcBox), delay);
            delay += 120;
          }
        } else {
          pendingFc = msg.fc;
          pendingFcTries++;
          if (pendingFcTries > 5) {
            pendingFc = null;
            pendingFcTries = 0;
          }
        }
      }

      if (typeof msg.arUsed === 'boolean') {
        const arBox = findArcaneRecoveryBox();
        if (arBox) {
          const currentlyUsed = isPipUsed(arBox);
          const isLockedButton = arBox.tagName === 'BUTTON' && (arBox.disabled || arBox.getAttribute('aria-disabled') === 'true');
          if (currentlyUsed === msg.arUsed || isLockedButton) {
            pendingAr = null;
            pendingArTries = 0;
          } else {
            pendingAr = null;
            pendingArTries = 0;
            setTimeout(() => clickSlot(arBox), delay);
          }
        } else if (msg.rest === 'short' || msg.arUsed === true) {
          pendingAr = msg.arUsed;
          pendingArTries++;
          if (pendingArTries === 1) {
            switchToFeaturesTab();
          }
          if (pendingArTries > 6) {
            pendingAr = null;
            pendingArTries = 0;
          }
        } else {
          pendingAr = null;
          pendingArTries = 0;
        }
      }

      if (pendingAr !== null) {
        setTimeout(() => {
          if (pendingAr !== null) applyToDDB({ arUsed: pendingAr, rest: msg.rest });
        }, 450);
      }

      return true;
    }

    function readIntMod() {
      const testEl = document.querySelector('[data-testid*="intelligence" i], [data-testid*="int-ability" i], [class*="ability-summary--int" i]');
      if (testEl) {
        const m = (testEl.innerText || '').match(/([+-]\s*\d{1,2})/);
        if (m) return parseInt(m[1].replace(/\s+/g, ''), 10);
      }

      const intLabels = Array.from(document.querySelectorAll('*')).filter(el =>
        el.children.length === 0 && /^INTELLIGENCE$/i.test((el.textContent || '').trim())
      );
      for (const lbl of intLabels) {
        let box = lbl.parentElement;
        for (let i = 0; i < 6 && box; i++) {
          const txt = (box.innerText || '').trim();
          if (/STRENGTH|DEXTERITY|CONSTITUTION|WISDOM|CHARISMA/i.test(txt)) break;
          const modMatch = txt.match(/([+-]\s*\d{1,2})/);
          if (modMatch) {
            const v = parseInt(modMatch[1].replace(/\s+/g, ''), 10);
            if (v >= -5 && v <= 10) return v;
          }
          box = box.parentElement;
        }
      }
      return null;
    }

    function readDDB(force = false) {
      if (suppressRead) return;
      if (pendingSlots !== null || pendingFc !== null || pendingAr !== null) {
        const hadSlots = pendingSlots !== null;
        const hadFc = pendingFc !== null;
        const hadAr = pendingAr !== null;
        applyToDDB({ used: pendingSlots, fc: pendingFc, arUsed: pendingAr });
        if ((hadSlots && pendingSlots === null) || (hadFc && pendingFc === null) || (hadAr && pendingAr === null)) {
          suppressRead = true;
          setTimeout(() => { suppressRead = false; lastSent = ''; }, 1000);
          return;
        }
      }

      const bodyTxt = document.body.innerText || '';
      let lvl = null;
      const lvlTxt = bodyTxt.match(/Wizard\s+(\d+)/i) || bodyTxt.match(/Level\s+(\d+)/i);
      if (lvlTxt) lvl = Math.max(1, Math.min(20, parseInt(lvlTxt[1], 10)));

      const intMod = readIntMod();

      let used = null;
      const groups = findSlotGroups();
      if (groups.length) {
        used = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
        groups.forEach(({ lvl: l, boxes }) => { used[l] = boxes.filter(isPipUsed).length; });
      }

      const fcBox = findFreeUseBox();
      const fcVal = (lvl !== null && lvl < 6) ? false : (fcBox ? isPipUsed(fcBox) : null);
      const arBox = findArcaneRecoveryBox();
      const arVal = arBox ? isPipUsed(arBox) : null;
      const thrallsEligible = lvl !== null ? lvl >= 6 : null;

      const stateKey = JSON.stringify({ lvl, int: intMod, used, fc: fcVal, arUsed: arVal, thralls: thrallsEligible });
      if (!force && stateKey === lastSent) return;
      lastSent = stateKey;

      if (used !== null || lvl !== null || intMod !== null || fcVal !== null || arVal !== null) {
        GM_setValue('ddb_to_calc', {
          ts: Date.now(),
          lvl,
          int: intMod,
          used,
          fc: fcVal,
          arUsed: arVal,
          thralls: thrallsEligible
        });
      }
    }

    function triggerCalcLongRest() {
      longRestArmedTs = 0;
      suppressRead = true;
      setTimeout(() => { suppressRead = false; lastSent = ''; }, 2000);
      const bodyTxt = document.body.innerText || '';
      let lvl = null;
      const lvlTxt = bodyTxt.match(/Wizard\s+(\d+)/i) || bodyTxt.match(/Level\s+(\d+)/i);
      if (lvlTxt) lvl = Math.max(1, Math.min(20, parseInt(lvlTxt[1], 10)));
      const intMod = readIntMod();
      const zeroUsed = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
      const thrallsEligible = lvl !== null ? lvl >= 6 : null;
      lastSent = JSON.stringify({ lvl, int: intMod, used: zeroUsed, fc: false, arUsed: false, thralls: thrallsEligible });
      GM_setValue('ddb_to_calc', {
        ts: Date.now(),
        rest: 'long',
        lvl,
        int: intMod,
        used: zeroUsed,
        fc: false,
        arUsed: false,
        thralls: thrallsEligible
      });
    }

    // Two-step confirmation for D&D Beyond's "Take Long Rest" -> "Confirm" button
    document.addEventListener('click', e => {
      const btn = e.target?.closest?.('button, [role="button"], .ct-button--confirm');
      if (!btn) return;
      const txt = (btn.innerText || btn.textContent || '').trim();
      const isTakeLongRest = /(Take|Complete)\s*Long\s*Rest/i.test(txt);
      const isConfirmBtn = /Confirm/i.test(txt) ||
        btn.classList.contains('ct-button--confirming') ||
        btn.classList.contains('ct-button--confirmed') ||
        !!e.target?.closest?.('.ct-button__confirming, .ct-button__confirmed');
      const isArmed = longRestArmedTs > 0 && (Date.now() - longRestArmedTs < 10000);

      if (isArmed && (isConfirmBtn || isTakeLongRest)) {
        triggerCalcLongRest();
      } else if (isTakeLongRest) {
        longRestArmedTs = Date.now();
      } else {
        longRestArmedTs = 0;
      }
    }, true);

    setInterval(() => {
      const msg = GM_getValue('calc_to_ddb', null);
      if (!msg || !msg.ts || msg.ts <= lastHandledTs) return;
      lastHandledTs = msg.ts;
      suppressRead = true;
      setTimeout(() => { suppressRead = false; lastSent = ''; }, 1500);
      applyToDDB(msg);
    }, 400);

    let timer = null;
    const obs = new MutationObserver(() => {
      if (suppressRead) return;
      clearTimeout(timer);
      timer = setTimeout(() => readDDB(false), 250);
    });
    obs.observe(document.body, { childList: true, subtree: true, attributes: true });
    setTimeout(() => readDDB(true), 1500);
    setInterval(() => { if (!suppressRead) readDDB(false); }, 3000);
  }

  // --- 2. SWARM CALCULATOR SIDE ---
  if (isCalc) {
    const bootTs = Date.now();
    let applyingFromDDB = false;
    let lastInTs = 0;

    const pushIn = msg => {
      if (!msg || (msg.ts && msg.ts <= lastInTs)) return;
      if (msg.ts) lastInTs = msg.ts;
      applyingFromDDB = true;
      window.dispatchEvent(new CustomEvent('swarm-sync-in', { detail: msg }));
      setTimeout(() => { applyingFromDDB = false; }, 150);
    };

    const cached = GM_getValue('ddb_to_calc', null);
    if (cached) setTimeout(() => pushIn(cached), 300);

    window.addEventListener('swarm-sync-out', e => {
      if (applyingFromDDB || Date.now() - bootTs < 2000) return;
      GM_setValue('calc_to_ddb', Object.assign({ ts: Date.now(), rand: Math.random() }, e.detail));
    });

    setInterval(() => {
      const msg = GM_getValue('ddb_to_calc', null);
      if (msg) pushIn(msg);
    }, 500);
  }
})();
