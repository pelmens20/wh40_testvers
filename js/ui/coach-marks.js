/* ============================================================
   UI / COACH-MARKS.JS — контекстные подсказки новичкам (16.4)
   Одноразовые плашки в мире, без длинных модалок.
   ============================================================ */

const COACH_SEEN_KEY = "wh40k_coach_marks_v1";

function getCoachSeen(){
  try {
    const raw = localStorage.getItem(COACH_SEEN_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch(_) { return {}; }
}

function markCoachSeen(id){
  const seen = getCoachSeen();
  seen[id] = true;
  try { localStorage.setItem(COACH_SEEN_KEY, JSON.stringify(seen)); } catch(_){}
}

function coachWasSeen(id){
  return !!getCoachSeen()[id];
}

/** Полный сброс не нужен в проде; для отладки: localStorage.removeItem('wh40k_coach_marks_v1') */

function showCoachMark(id, opts){
  if(!id || coachWasSeen(id)) return false;
  if(typeof tutorialWasSeen === "function" && !tutorialWasSeen() && id !== "welcome-actions") {
    // Пока идёт модальный туториал — не дублируем
  }
  // Veteran skip: if onboarding skipped, still allow first combat tip once unless they skip all coach
  if(opts && opts.requireStarted && (!GAME || !GAME.started)) return false;

  let host = document.getElementById("coachMarkHost");
  if(!host){
    host = document.createElement("div");
    host.id = "coachMarkHost";
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }

  const title = opts.title || "ПОДСКАЗКА";
  const body = opts.body || "";
  const tip = opts.tip || "";

  host.innerHTML = `
    <div class="coach-mark" role="status">
      <div class="coach-mark-head">
        <strong>${title}</strong>
        <button type="button" class="coach-mark-close" aria-label="Закрыть">×</button>
      </div>
      <p class="coach-mark-body">${body}</p>
      ${tip ? `<p class="coach-mark-tip">${tip}</p>` : ""}
      <div class="coach-mark-actions">
        <button type="button" class="secondary-btn coach-mark-ok">ПОНЯТНО</button>
        <button type="button" class="secondary-btn coach-mark-mute">БОЛЬШЕ НЕ ПОКАЗЫВАТЬ ТАКИЕ</button>
      </div>
    </div>`;

  const close = (muteAll) => {
    markCoachSeen(id);
    if(muteAll){
      ["welcome-actions","first-check","first-combat","investigation","save-hint"].forEach(markCoachSeen);
    }
    host.innerHTML = "";
  };

  host.querySelector(".coach-mark-close").onclick = () => close(false);
  host.querySelector(".coach-mark-ok").onclick = () => close(false);
  host.querySelector(".coach-mark-mute").onclick = () => close(true);
  return true;
}

function maybeCoachAfterRender(){
  if(typeof GAME === "undefined" || !GAME || !GAME.started) return;
  if(GAME.mode === "combat"){
    showCoachMark("first-combat", {
      title: "БОЕВОЙ КОНТУР",
      body: "Клавиши: 1 атака · 2 защита · 3 укрытие · 4 прицел · 5 подавление · 6 медикамент · 7 отход. Tab — смена цели. Q/E/G — слот оружия.",
      tip: "Изучите противника кнопкой «Изучить», прежде чем полагаться на слабости."
    });
    return;
  }
  if(GAME.view === "investigation"){
    showCoachMark("investigation", {
      title: "РАССЛЕДОВАНИЕ",
      body: "Здесь улики, допросы и выводы. Отсутствие алиби — не доказательство вины. Разделяйте факт, показание и гипотезу.",
      tip: "Клавиша N открывает этот раздел в любой момент."
    });
    return;
  }
  if(GAME.view === "story" && GAME.mode === "explore"){
    showCoachMark("welcome-actions", {
      title: "ПЕРВЫЕ ПРИКАЗЫ",
      body: "Действия сцены — кнопки в центральной панели. Выбирайте один вариант за раз. Последствия появятся в хронике.",
      tip: "F1 — памятка. Ctrl+S — сохранение."
    });
  }
}

// Hook: call after renderAll settles
(function bindCoachToRender(){
  if(typeof window === "undefined") return;
  const prev = window.renderAll;
  // Deferred: app may define renderAll later; use periodic soft check from app bind
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      if(typeof renderAllNow === "function"){
        const orig = renderAllNow;
        window.renderAllNow = function(){
          orig.apply(this, arguments);
          setTimeout(maybeCoachAfterRender, 60);
        };
      } else if(typeof renderAll === "function"){
        const orig = renderAll;
        window.renderAll = function(){
          orig.apply(this, arguments);
          setTimeout(maybeCoachAfterRender, 120);
        };
      }
    }, 0);
  });
})();
