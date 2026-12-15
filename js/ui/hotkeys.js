/* ============================================================
   UI / HOTKEYS.JS — горячие клавиши (Release 16.2)
   Полный набор клавиш для исследования, боя и служебных панелей.
   ============================================================ */

function isTypingTarget(el){
  if(!el) return false;
  const tag = (el.tagName || "").toUpperCase();
  if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if(el.isContentEditable) return true;
  return false;
}

function cycleCombatTarget(delta){
  const co = GAME.combat;
  if(!co || !Array.isArray(co.enemies) || !co.enemies.length) return false;
  const alive = co.enemies
    .map((e, i) => ({e, i}))
    .filter(x => x.e && x.e.hp > 0);
  if(!alive.length) return false;
  const current = Math.max(0, alive.findIndex(x => x.i === co.targetIndex));
  const next = alive[(current + delta + alive.length) % alive.length];
  co.targetIndex = next.i;
  if(typeof addSystem === "function"){
    const name = next.e.nameRevealed ? next.e.name : "неизвестная угроза";
    addSystem("ЦЕЛЬ", `Выбрана цель: ${name}`);
  }
  return true;
}

function switchCombatWeaponSlot(slot){
  if(typeof switchWeaponSlot === "function"){
    switchWeaponSlot(slot);
    return true;
  }
  if(GAME.combat){
    GAME.combat.weaponSlot = slot;
    if(typeof addSystem === "function") addSystem("СМЕНА ОРУЖИЯ", `Активен слот: ${slot}`);
    return true;
  }
  return false;
}

function setGameView(view){
  if(!GAME.started) return false;
  GAME.view = view;
  GAME._portraitPulse = true;
  return true;
}

function bindHotkeys(){
  if(window.__wh40HotkeysBound) return;
  window.__wh40HotkeysBound = true;

  document.addEventListener("keydown", e => {
    if(isTypingTarget(e.target)) return;

    const key = e.key;
    const lower = key.length === 1 ? key.toLowerCase() : key;
    const ctrl = e.ctrlKey || e.metaKey;

    // --- Глобальные служебные ---
    if(key === "Escape"){
      const root = document.getElementById("modalRoot");
      if(root && root.innerHTML.trim()){
        root.innerHTML = "";
        e.preventDefault();
        return;
      }
      if(document.body.classList.contains("show-right-panel")){
        document.body.classList.remove("show-right-panel");
        document.querySelectorAll('[data-toggle-panel="right"]').forEach(toggle => {
          toggle.setAttribute("aria-expanded", "false");
          toggle.textContent = "☷ СОСТОЯНИЕ";
        });
        e.preventDefault();
        return;
      }
      if(GAME._debugOpen){
        closeDebugPanel();
        e.preventDefault();
        return;
      }
    }

    if(key === "F1" || (key === "?" && !ctrl)){
      if(typeof showHelp === "function") showHelp();
      else if(typeof handleSlash === "function") handleSlash("/помощь");
      e.preventDefault();
      return;
    }

    if(key === "F2"){
      if(typeof openSaveSlotsModal === "function") openSaveSlotsModal();
      e.preventDefault();
      return;
    }

    if(key === "F3" || (ctrl && e.shiftKey && lower === "d")){
      toggleDebugPanel();
      e.preventDefault();
      return;
    }

    if(ctrl && lower === "s"){
      if(typeof saveGame === "function"){
        saveGame();
        showSaveToast("Архив обновлён");
      }
      e.preventDefault();
      return;
    }

    // --- Стартовый экран ---
    if(!GAME.started){
      if(lower === "n"){
        if(typeof beginNewCampaignFlow === "function") beginNewCampaignFlow();
        e.preventDefault();
      } else if(lower === "l"){
        if(typeof loadGame === "function" && loadGame()){
          GAME.started = true;
          if(typeof addSystem === "function") addSystem("ВОССТАНОВЛЕНИЕ АРХИВА", "Основная запись операции восстановлена.");
          renderAll();
        }
        e.preventDefault();
      }
      return;
    }

    // --- Бой ---
    if(GAME.mode === "combat"){
      switch(key){
        case "1":
          if(typeof combatAttack === "function") combatAttack();
          e.preventDefault(); break;
        case "2":
          if(typeof combatDefend === "function") combatDefend();
          e.preventDefault(); break;
        case "3":
          if(typeof combatTakeCover === "function") combatTakeCover();
          e.preventDefault(); break;
        case "4":
          if(typeof combatAim === "function") combatAim();
          e.preventDefault(); break;
        case "5":
          if(typeof combatSuppress === "function"){
            const r = combatSuppress();
            if(r && r.ok === false && r.message && typeof addSystem === "function"){
              addSystem("ПОДАВЛЯЮЩИЙ ОГОНЬ", r.message);
              renderAll();
            }
          }
          e.preventDefault(); break;
        case "6":
          if(typeof useItem === "function") useItem("Медикамент");
          e.preventDefault(); break;
        case "7":
          if(typeof combatFlee === "function") combatFlee();
          e.preventDefault(); break;
        case "Tab":
          cycleCombatTarget(e.shiftKey ? -1 : 1);
          renderAll();
          e.preventDefault(); break;
        case "q": case "Q":
          switchCombatWeaponSlot("melee");
          renderAll();
          e.preventDefault(); break;
        case "e": case "E":
          switchCombatWeaponSlot("ranged");
          renderAll();
          e.preventDefault(); break;
        case "g": case "G":
          switchCombatWeaponSlot("grenade");
          renderAll();
          e.preventDefault(); break;
      }
      return;
    }

    // --- Исследование / панели ---
    const viewMap = {
      i: "inventory",
      c: "character",
      m: "map",
      q: "quests",
      n: "investigation",
      j: "journal",
      r: "reputation",
      h: "story",
      a: "abilities",
      s: "sector",
      w: "war-council",
      p: "imperial-services",
      k: "chronicle"
    };

    if(viewMap[lower]){
      const wanted = viewMap[lower];
      const aliases = {
        "war-council": ["war-council", "warCouncil", "command", "sector-command"],
        "imperial-services": ["imperial-services", "medicae", "services"],
        "chronicle": ["chronicle", "campaign-chronicle", "story"]
      };
      const candidates = aliases[wanted] || [wanted];
      let applied = false;
      for(const v of candidates){
        if(setGameView(v)){
          applied = true;
          break;
        }
      }
      if(applied){
        renderAll();
        e.preventDefault();
      }
    }
  });
}

/* ---------- Индикатор сохранения ---------- */
function showSaveToast(message){
  let toast = document.getElementById("saveToast");
  if(!toast){
    toast = document.createElement("div");
    toast.id = "saveToast";
    toast.setAttribute("role", "status");
    toast.style.cssText = [
      "position:fixed",
      "bottom:24px",
      "right:24px",
      "z-index:9999",
      "background:rgba(12,10,8,0.92)",
      "border:1px solid #8a6a2f",
      "color:#e8d5a3",
      "font-family:monospace,serif",
      "font-size:13px",
      "letter-spacing:0.04em",
      "padding:10px 16px",
      "border-radius:2px",
      "box-shadow:0 0 18px rgba(0,0,0,0.55)",
      "opacity:0",
      "transition:opacity 0.25s ease",
      "pointer-events:none"
    ].join(";");
    document.body.appendChild(toast);
  }
  toast.textContent = "✠ " + (message || "Сохранено");
  toast.style.opacity = "1";
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => { toast.style.opacity = "0"; }, 1800);
}

/* ---------- Debug Inspector (F3) ---------- */
function toggleDebugPanel(){
  if(GAME._debugOpen) closeDebugPanel();
  else openDebugPanel();
}

function closeDebugPanel(){
  GAME._debugOpen = false;
  const el = document.getElementById("debugPanel");
  if(el) el.remove();
}

function openDebugPanel(){
  GAME._debugOpen = true;
  let el = document.getElementById("debugPanel");
  if(el) el.remove();

  el = document.createElement("div");
  el.id = "debugPanel";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Инспектор состояния");
  el.style.cssText = [
    "position:fixed",
    "top:12px",
    "right:12px",
    "width:min(420px,92vw)",
    "max-height:80vh",
    "overflow:auto",
    "z-index:10000",
    "background:rgba(8,7,6,0.96)",
    "border:1px solid #6b5424",
    "color:#d8c48a",
    "font:12px/1.45 monospace",
    "padding:12px 14px",
    "border-radius:3px",
    "box-shadow:0 8px 28px rgba(0,0,0,0.65)"
  ].join(";");

  const c = GAME.character || {};
  const w = GAME.world || {};
  const co = GAME.combat;
  const lines = [
    "✠ DEBUG INSPECTOR · F3 закрыть",
    "────────────────────────────────",
    `mode: ${GAME.mode || "—"}`,
    `view: ${GAME.view || "—"}`,
    `turn/round: ${GAME.turn ?? "—"} / ${GAME.round ?? "—"}`,
    `day ${w.day ?? "—"}  ${String(w.hour ?? 0).padStart(2,"0")}:${String(w.minute ?? 0).padStart(2,"0")}`,
    `location: ${w.current || "—"}`,
    `class: ${c.classId || c.name || "—"}  lvl ${c.level ?? "—"}`,
    `HP ${c.hp ?? "—"}/${c.maxHp ?? "—"}  Fate ${c.fate ?? "—"}`,
    `credits: ${c.credits ?? w.credits ?? "—"}`,
    `heat: ${w.heat ?? "—"}  clues: ${w.clues ?? "—"}`,
    `companions: ${(GAME.companions || []).length}`,
    `campaign: ${GAME.campaign?.scenarioId || "—"} / ${GAME.campaign?.sceneId || "—"}`
  ];

  if(co){
    lines.push("────────────────────────────────");
    lines.push(`combat round: ${co.round ?? "—"}  turn: ${co.turn || "—"}`);
    lines.push(`weapon: ${co.weaponSlot || "—"}  cover: ${co.inCover ? "yes" : "no"}  aim: ${co.aimed ? "yes" : "no"}`);
    (co.enemies || []).forEach((en, i) => {
      const mark = i === co.targetIndex ? "►" : " ";
      const nm = en.nameRevealed ? en.name : (en.type || "?");
      lines.push(`${mark} [${i}] ${nm}  HP ${en.hp}/${en.maxHp}`);
    });
  }

  if(w.warCouncil){
    lines.push("────────────────────────────────");
    lines.push("warCouncil: present");
  }
  if(w.campaignChronicle){
    const events = w.campaignChronicle.events || w.campaignChronicle.log || [];
    lines.push(`chronicle events: ${Array.isArray(events) ? events.length : "—"}`);
  }

  const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  el.innerHTML = `<pre style="margin:0;white-space:pre-wrap">${lines.map(esc).join("\n")}</pre>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" data-debug-action="refresh" style="background:#2a2214;color:#e8d5a3;border:1px solid #8a6a2f;padding:4px 10px;cursor:pointer">Обновить</button>
      <button type="button" data-debug-action="copy" style="background:#2a2214;color:#e8d5a3;border:1px solid #8a6a2f;padding:4px 10px;cursor:pointer">Копировать JSON</button>
      <button type="button" data-debug-action="close" style="background:#2a2214;color:#e8d5a3;border:1px solid #8a6a2f;padding:4px 10px;cursor:pointer">Закрыть</button>
    </div>`;

  el.querySelectorAll("[data-debug-action]").forEach(btn => {
    btn.onclick = () => {
      const a = btn.dataset.debugAction;
      if(a === "close") closeDebugPanel();
      if(a === "refresh") openDebugPanel();
      if(a === "copy"){
        try{
          const payload = {
            mode: GAME.mode,
            view: GAME.view,
            character: GAME.character,
            worldSummary: {
              day: w.day, hour: w.hour, minute: w.minute,
              current: w.current, heat: w.heat, flags: w.flags
            },
            combat: GAME.combat,
            campaign: GAME.campaign
          };
          navigator.clipboard?.writeText(JSON.stringify(payload, null, 2));
          showSaveToast("JSON скопирован");
        }catch(_){
          showSaveToast("Не удалось скопировать");
        }
      }
    };
  });

  document.body.appendChild(el);
}
